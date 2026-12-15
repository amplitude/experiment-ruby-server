# Release dependencies

This repository publishes through the plugins listed in `release.config.js`.
The upstream semantic-release package also installs its default npm publisher,
even with an explicit plugin list. That plugin pulls a second npm CLI and its
bundled dependencies into the project.

The root file dependency and npm override resolve that unused plugin to this
private guard. Loading it throws so an accidental change to the publish target
cannot report success. The runner still uses npm to install the release tools.

After updating the release dependencies, run `npm ci` followed by
`node tools/no-npm-publish/check.cjs`. Verify the release preview before rollout.
If upstream makes the plugin optional, remove both entries, regenerate the
lockfile and verify that npm and tar stay out of the project dependency tree.
