### PR Commit Title Conventions

PR titles should follow [conventional commit standards](https://www.conventionalcommits.org/en/v1.0.0/).

#### Commit Types

- `feat(<optional scope>)`: New features (minimum minor release)
- `fix(<optional scope>)`: Bug fixes (minimum patch release)
- `perf(<optional scope>)`: Performance improvement
- `docs(<optional scope>)`: Documentation updates
- `test(<optional scope>)`: Test updates
- `refactor(<optional scope>)`: Code change that neither fixes a bug nor adds a feature
- `style(<optional scope>)`: Code style changes (e.g. formatting, commas, semi-colons)
- `build(<optional scope>)`: Changes that affect the build system or external dependencies (e.g. Yarn, Npm)
- `ci(<optional scope>)`: Changes to our CI configuration files and scripts
- `chore(<optional scope>)`: Other changes that don't modify src or test files
- `revert(<optional scope>)`: Revert commit

### Release [Amplitude Internal]

Release managers use Universal Publisher v1 in the private `amplitude/sdk-publisher` repository. The SDK’s [release planner](scripts/plan.mjs) uses [semantic-release](https://github.com/semantic-release/semantic-release) plugins to analyze commits, determine the version bump, and generate the changelog.

1. Run `dry-run` to preview the next version and changelog.
2. Run `prepare` to open a release PR in this repository. Review the changes, wait for checks to pass, and squash-merge the PR.
3. Manually run `publish` with the merged PR number. The workflow publishes `amplitude-experiment` to RubyGems, verifies the published gem, and creates the GitHub Release.

See the [internal release runbook](https://github.com/amplitude/sdk-publisher/blob/main/docs/experiment-ruby-server.md) for dispatch inputs and recovery instructions.

#### Release Conditions [Amplitude Internal]

- `BREAKING CHANGES` in the body will do a major release
  ```
  feat(cookies): Create new cookie format

  BREAKING CHANGES: Breaks old cookie format
  ```
- Else `feat` in title will do a `minor` release
  `feat(cookies): some changes`
- Else `fix` or `perf` in title will do a `patch` release
  `fix: null check bug`
- Else no release
  `docs: update website`
