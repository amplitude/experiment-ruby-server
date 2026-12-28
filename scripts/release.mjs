import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { appendFileSync, lstatSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const env = process.env;
const { MODE, BRANCH, REVISION, PREPARE_RUN_ID, RECEIPT_RUN_ID, GITHUB_RUN_ID, GEM_ID } = env;
const { bindRelease, requireArtifact } = await import(env.SDK_PUBLISHER_API);
assert(BRANCH === 'main' || BRANCH === 'beta');
const { api, validateRequest, openRelease, markPrepared, plan: approvedPlan, verifyMerge, receipt } = bindRelease({
  repository: 'amplitude/experiment-ruby-server', repositoryId: 479489426, branch: BRANCH,
});
const beta = BRANCH === 'beta';
const id = /^[1-9]\d{0,14}$/, sha = /^[a-f0-9]{40}$/;
const lane = beta ? /^\d+\.\d+\.\d+-beta\.[1-9]\d*$/ : /^\d+\.\d+\.\d+$/;
const output = (key, value) => appendFileSync(env.GITHUB_OUTPUT, key + '=' + value + '\n');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const save = (path, data) => writeFileSync(path, JSON.stringify(data), { flag: 'wx' });

async function prepare() {
  await validateRequest();
  assert(MODE === 'prepare' && !env.RELEASE_PR && !PREPARE_RUN_ID && !RECEIPT_RUN_ID);
  const { sourceSha, version, previousVersion, notes, files } = JSON.parse(readFileSync('candidate/candidate.json'));
  assert(sourceSha === REVISION && lane.test(version) && notes);
  assert(/^\d+\.\d+\.\d+$/.test(previousVersion) || lane.test(previousVersion));
  const previous = await api('/releases/tags/v' + previousVersion);
  assert(previous.published_at && !previous.draft && previous.prerelease === previousVersion.includes('-beta.'),
    'Finish previous release first');
  const plan = await openRelease({ sourceSha, version, notes, files,
    head: 'sdk-publisher/' + BRANCH + '/' + version + '/' + GITHUB_RUN_ID + '/' + sourceSha,
    title: 'chore(release): ' + version, paths: ['CHANGELOG.md', 'lib/experiment/version.rb'] });
  save('release-plan.json', plan);
  output('pr', plan.releasePr);
  appendFileSync(env.GITHUB_STEP_SUMMARY, 'https://github.com/amplitude/experiment-ruby-server/pull/' + plan.releasePr + '\n');
}

async function saveReceipt() {
  await validateRequest();
  assert(MODE === 'publish' && id.test(PREPARE_RUN_ID) && !RECEIPT_RUN_ID);
  assert(/^rg_oidc_akr_[a-z0-9]{20}$/.test(env.RUBYGEMS_ROLE), 'Configure the RubyGems OIDC role before reserving a tag');
  const plan = await approvedPlan();
  await verifyMerge(plan);
  const { version } = plan;
  assert(lane.test(version));
  assert(!await api('/git/ref/tags/v' + version, null, true), 'Release reserved. Use recover with the original publish run.');
  assert.equal((await registry(version)).status, 404, 'Gem version already exists or could not be checked');

  await requireArtifact(GEM_ID, 'gem');
  const file = 'amplitude-experiment-' + version.replace('-', '.') + '.gem';
  assert.deepEqual(readdirSync('package'), [file]);
  const path = 'package/' + file;
  const stat = lstatSync(path);
  assert(stat.isFile() && stat.nlink === 1 && stat.size > 0 && stat.size < 32 * 1024 * 1024);
  const digest = hash(readFileSync(path));
  output('filename', file);
  save('release-receipt.json', { plan, merge: REVISION, artifact: GEM_ID, digest });
  output('digest', digest);
}

// The immutable tag binds the original publication attempt and its approved gem bytes.
function record(run, data) {
  return { run, prepare: PREPARE_RUN_ID, digest: data.digest, receiptHash: hash(JSON.stringify(data)) };
}

async function checkedReceipt(run) {
  const data = await receipt(run);
  const { plan, artifact, digest } = data;
  assert(lane.test(plan.version) && id.test(artifact) && /^[a-f0-9]{64}$/.test(digest));
  const tag = 'v' + plan.version;
  const ref = await api('/git/ref/tags/' + tag);
  assert(ref.ref === 'refs/tags/' + tag && ref.object.type === 'tag' && sha.test(ref.object.sha));
  const object = await api('/git/tags/' + ref.object.sha);
  assert(object.tag === tag && object.object.type === 'commit' && object.object.sha === REVISION);
  assert.deepEqual(JSON.parse(object.message), record(run, data));
  return data;
}

async function reserve() {
  assert(MODE === 'publish' && !RECEIPT_RUN_ID && env.GITHUB_RUN_ATTEMPT === '1');
  await requireArtifact(env.RECEIPT_ID, 'release-receipt-479489426');
  const saved = await receipt(GITHUB_RUN_ID);
  assert.deepEqual(saved, JSON.parse(readFileSync('release-receipt.json')));
  const tag = 'v' + saved.plan.version;
  const object = await api('/git/tags', { tag, message: JSON.stringify(record(GITHUB_RUN_ID, saved)), object: REVISION, type: 'commit' });
  assert(sha.test(object.sha));
  await api('/git/refs', { ref: 'refs/tags/' + tag, sha: object.sha });
  await checkedReceipt(GITHUB_RUN_ID);
}

function registry(version) {
  assert(lane.test(version));
  return fetch('https://rubygems.org/api/v2/rubygems/amplitude-experiment/versions/' + version.replace('-', '.') + '.json?platform=ruby',
    { redirect: 'error', signal: AbortSignal.timeout(30000) });
}

async function verify() {
  await validateRequest();
  assert((MODE === 'publish' && !RECEIPT_RUN_ID) || (MODE === 'recover' && id.test(RECEIPT_RUN_ID)));
  const data = await checkedReceipt(RECEIPT_RUN_ID || GITHUB_RUN_ID);
  const { version } = data.plan;
  let response = await registry(version);
  for (let i = 0; response.status === 404 && i < 12; i++) {
    await sleep(10000);
    response = await registry(version);
  }
  assert(response.ok, 'Gem not verified. Recover after reconciling the original upload.');
  const gem = await response.json();
  assert(gem.name === 'amplitude-experiment' && gem.platform === 'ruby' && gem.prerelease === beta &&
    gem.version === version.replace('-', '.') && gem.sha === data.digest, 'Unexpected RubyGems publication');
  save('verified.json', data);
}

async function finalize() {
  const data = await checkedReceipt(RECEIPT_RUN_ID || GITHUB_RUN_ID);
  assert.deepEqual(data, JSON.parse(readFileSync('verified.json')));
  const tag = 'v' + data.plan.version;
  const result = await api('/releases/tags/' + tag, null, true) ??
    await api('/releases', { tag_name: tag, name: tag, target_commitish: REVISION, body: data.plan.notes, prerelease: beta });
  assert(result.tag_name === tag && !result.draft && result.prerelease === beta &&
    result.body.replaceAll('\r\n', '\n').trim() === data.plan.notes, 'Conflicting GitHub Release');
}

await ({ prepare, saveReceipt, reserve, verify, finalize,
  ready: () => markPrepared(JSON.parse(readFileSync('release-plan.json')), env.PLAN_ID),
})[process.argv[2]]();
