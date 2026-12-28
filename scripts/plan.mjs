import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import analyzer from '@semantic-release/commit-analyzer';
import generator from '@semantic-release/release-notes-generator';
import changelog from '@semantic-release/changelog';
import semver from 'semver';
import config from '../release.config.js';

const { BRANCH: branch, REVISION: sourceSha } = process.env;
assert(branch === 'main' || branch === 'beta');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
assert.equal(git('rev-parse', '--is-shallow-repository').trim(), 'false');
for (const ref of ['HEAD', 'refs/remotes/origin/' + branch]) assert.equal(git('rev-parse', ref).trim(), sourceSha);
assert.equal(git('status', '--porcelain'), '', 'Expected a clean source checkout');
const paths = ['CHANGELOG.md', 'lib/experiment/version.rb'];
for (const path of paths) {
  assert.equal(realpathSync(path), resolve(path), 'Symlink in release path');
  const file = statSync(path);
  assert(file.isFile() && file.nlink === 1, 'Expected regular release files');
}

const beta = branch === 'beta';
const previous = git('tag', '--merged', 'HEAD').split('\n')
  .filter(tag => /^v\d+\.\d+\.\d+(-beta\.[1-9]\d*)?$/.test(tag) && semver.valid(tag) &&
    (beta || !semver.prerelease(tag))).sort(semver.rcompare)[0];
assert(previous, 'Missing reachable release tag');
const last = previous.slice(1);
const ruby = readFileSync(paths[1], 'utf8');
const assignment = "  VERSION = '" + last.replace('-', '.') + "'.freeze";
assert.deepEqual(ruby.match(/^[ \t]*VERSION\s*=.*$/gm), [assignment], 'Unexpected gem version');

// Use the existing, locked semantic-release plugins without loading publishing credentials.
const plugins = Object.fromEntries(config.plugins.filter(Array.isArray));
const context = { cwd: resolve(import.meta.dirname, '..'), logger: { log() {} },
  options: { repositoryUrl: 'https://github.com/amplitude/experiment-ruby-server' },
  lastRelease: { version: last, gitTag: previous } };
const log = git('log', '--no-show-signature', '-z', '--format=%H%x00%s%x00%B', 'refs/tags/' + previous + '..HEAD', '--');
const commits = Array.from(log.matchAll(/([0-9a-f]{40})\0([^\0]*)\0([^\0]*)\0/g),
  ([, hash, subject, message]) => ({ hash, subject, message: message.trim() }));
const type = await analyzer.analyzeCommits(plugins['@semantic-release/commit-analyzer'], {
  ...context, commits: commits.filter(c => !/\[skip\s+release\]|\[release\s+skip\]/i.test(c.message)),
});

let version = '';
if (type) {
  version = semver.inc(last, type);
  if (beta) {
    // semantic-release 17 takes the higher of the next beta and a new prerelease line.
    const next = semver.inc(last, 'prerelease');
    version += '-beta.1';
    if (semver.prerelease(last) && semver.gt(next, version)) version = next;
  }
  const nextRelease = { version, gitTag: 'v' + version, gitHead: sourceSha };
  assert(!git('tag', '--list', nextRelease.gitTag).trim(), 'Version already tagged');
  const notes = (await generator.generateNotes(plugins['@semantic-release/release-notes-generator'],
    { ...context, commits, nextRelease })).trim();
  assert(notes, 'Missing release notes');
  writeFileSync(paths[1], ruby.replace(assignment, "  VERSION = '" + version.replace('-', '.') + "'.freeze"));
  await changelog.prepare(plugins['@semantic-release/changelog'],
    { cwd: process.cwd(), nextRelease: { ...nextRelease, notes }, logger: console });
  const files = Object.fromEntries(paths.map(path => [path, readFileSync(path, 'base64')]));
  writeFileSync('../candidate.json', JSON.stringify({ sourceSha, previousVersion: last, version, notes, files }), { flag: 'wx' });
}
appendFileSync(process.env.GITHUB_OUTPUT, 'version=' + version + '\n');
