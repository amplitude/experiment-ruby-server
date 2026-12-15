const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { plugins } = require('../../release.config.js');
const { packages } = require('../../package-lock.json');

// Check both the lock and the resolution seen by semantic-release after npm ci.
for (const path of Object.keys(packages)) {
  assert.doesNotMatch(path, /(^|\/)node_modules\/(npm|tar)$/);
}
const fromRelease = createRequire(require.resolve('semantic-release'));
assert.throws(() => fromRelease('@semantic-release/npm'), /Publishing this SDK to npm is disabled/);
for (const entry of plugins) {
  const name = Array.isArray(entry) ? entry[0] : entry;
  assert.notEqual(name, '@semantic-release/npm');
  require.resolve(name);
}
