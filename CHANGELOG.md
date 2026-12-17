## [1.10.3](https://github.com/amplitude/experiment-ruby-server/compare/v1.10.2...v1.10.3) (2026-12-17)


### Bug Fixes

* use seconds for the read timeout of local flag and cohort fetches ([#106](https://github.com/amplitude/experiment-ruby-server/issues/106)) ([7b8fe63](https://github.com/amplitude/experiment-ruby-server/commit/7b8fe636cc0bd104a422fb643a293670cf6daea6))

## [1.10.2](https://github.com/amplitude/experiment-ruby-server/compare/v1.10.1...v1.10.2) (2026-12-12)


### Bug Fixes

* collect cohort IDs from every condition in a segment ([#100](https://github.com/amplitude/experiment-ruby-server/issues/100)) ([81efc59](https://github.com/amplitude/experiment-ruby-server/commit/81efc592527166b764e59ed66efb2cb1d5963ca4))

## [1.10.1](https://github.com/amplitude/experiment-ruby-server/compare/v1.10.0...v1.10.1) (2026-05-08)


### Bug Fixes

* include experiment key on local-eval exposure events ([#93](https://github.com/amplitude/experiment-ruby-server/issues/93)) ([f821d35](https://github.com/amplitude/experiment-ruby-server/commit/f821d35bf93e16ee7ace7fa33a67cc17025f69a7)), closes [amplitude/experiment-node-server#83](https://github.com/amplitude/experiment-node-server/issues/83)

# [1.10.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.9.0...v1.10.0) (2026-04-29)


### Features

* match array properties element-wise for non-set operators ([#92](https://github.com/amplitude/experiment-ruby-server/issues/92)) ([51a9738](https://github.com/amplitude/experiment-ruby-server/commit/51a9738d6ef3407c5a06337c1e6e5c81bba8b7e2))

# [1.9.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.8.0...v1.9.0) (2026-01-07)


### Features

* add exposure service ([#75](https://github.com/amplitude/experiment-ruby-server/issues/75)) ([632a0f4](https://github.com/amplitude/experiment-ruby-server/commit/632a0f4fc52ca017b9338229416885fc5f4d84b4))

# [1.8.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.7.1...v1.8.0) (2025-12-15)


### Features

* add assignment and exposure events tracking options ([#73](https://github.com/amplitude/experiment-ruby-server/issues/73)) ([6b6bb2c](https://github.com/amplitude/experiment-ruby-server/commit/6b6bb2c3478f579e0f184a23ebdc08e6e0e95e69))

## [1.7.1](https://github.com/amplitude/experiment-ruby-server/compare/v1.7.0...v1.7.1) (2025-12-04)


### Bug Fixes

* package evaluation code into AmplitudeExperiment::Evaluation module ([#77](https://github.com/amplitude/experiment-ruby-server/issues/77)) ([6ed539a](https://github.com/amplitude/experiment-ruby-server/commit/6ed539a9dea38e4aa3b04db6e3f8b3939b7d7bf7))

# [1.7.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.6.0...v1.7.0) (2025-11-03)


### Features

* allow configs to take in user provided logger instances for client logging behavior ([#74](https://github.com/amplitude/experiment-ruby-server/issues/74)) ([9d3167d](https://github.com/amplitude/experiment-ruby-server/commit/9d3167df2372ee2b4bb8bc972b603e3de9fd0be6))

# [1.6.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.5.0...v1.6.0) (2025-06-10)


### Bug Fixes

* update gemspec and release action ([8bd973b](https://github.com/amplitude/experiment-ruby-server/commit/8bd973b58bd6b8c37e031507b7f7b0d845a59a08))


### Features

* added connect timeout ([#72](https://github.com/amplitude/experiment-ruby-server/issues/72)) ([94d2a94](https://github.com/amplitude/experiment-ruby-server/commit/94d2a949e4355c71f37496619c731a77b5eea501))
* local evaluation reimplementation in pure ruby ([#69](https://github.com/amplitude/experiment-ruby-server/issues/69)) ([2a26335](https://github.com/amplitude/experiment-ruby-server/commit/2a263357c003372218a80beb230e9830f3e6ee9c))

# [1.5.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.4.0...v1.5.0) (2024-08-27)


### Features

* support cohort targeting for local evaluation  ([#68](https://github.com/amplitude/experiment-ruby-server/issues/68)) ([f7a8de0](https://github.com/amplitude/experiment-ruby-server/commit/f7a8de0bdaa8d8358ba30c6eb10a935f03b6e806))

# [1.4.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.3.1...v1.4.0) (2024-07-29)


### Features

* local evaluation v2 ([#67](https://github.com/amplitude/experiment-ruby-server/issues/67)) ([4c883ad](https://github.com/amplitude/experiment-ruby-server/commit/4c883adca90d88cf4c034877220fbd3ddad9a4a9))

## [1.3.1](https://github.com/amplitude/experiment-ruby-server/compare/v1.3.0...v1.3.1) (2024-06-28)


### Bug Fixes

* fix memory leak with local evaluation ([#66](https://github.com/amplitude/experiment-ruby-server/issues/66)) ([50bdcfe](https://github.com/amplitude/experiment-ruby-server/commit/50bdcfef5b358eabe0f2f22cc7e5246c1a1afd1b))

# [1.3.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.2.6...v1.3.0) (2024-05-17)


### Features

* fetch v2 for remote evaluation client ([#64](https://github.com/amplitude/experiment-ruby-server/issues/64)) ([9091b5d](https://github.com/amplitude/experiment-ruby-server/commit/9091b5de34f14fae7697ec25a1701977291449f9))

## [1.2.6](https://github.com/amplitude/experiment-ruby-server/compare/v1.2.5...v1.2.6) (2024-01-29)


### Bug Fixes

* Improve remote evaluation fetch retry logic ([#59](https://github.com/amplitude/experiment-ruby-server/issues/59)) ([81feed1](https://github.com/amplitude/experiment-ruby-server/commit/81feed1df1e37793cf48f41ed5e240549bc3c390))

## [1.2.5](https://github.com/amplitude/experiment-ruby-server/compare/v1.2.4...v1.2.5) (2023-11-30)


### Bug Fixes

* add IP address property to user object ([#56](https://github.com/amplitude/experiment-ruby-server/issues/56)) ([c61403a](https://github.com/amplitude/experiment-ruby-server/commit/c61403a05144c0f592aa75ece5c7f9e3dccd9528))

## [1.2.4](https://github.com/amplitude/experiment-ruby-server/compare/v1.2.3...v1.2.4) (2023-10-17)


### Bug Fixes

* Add error handling to local evaluation flag poller ([#55](https://github.com/amplitude/experiment-ruby-server/issues/55)) ([4df62a7](https://github.com/amplitude/experiment-ruby-server/commit/4df62a71c4a6bda4a0895956f657167c07586575))

## [1.2.3](https://github.com/amplitude/experiment-ruby-server/compare/v1.2.2...v1.2.3) (2023-09-25)


### Bug Fixes

* Update AmplitudeCookies util to support new cookie format ([#53](https://github.com/amplitude/experiment-ruby-server/issues/53)) ([8336cf8](https://github.com/amplitude/experiment-ruby-server/commit/8336cf83f1535ba50ec1e2a8dffd1d9e4e60d181))

## [1.2.2](https://github.com/amplitude/experiment-ruby-server/compare/v1.2.1...v1.2.2) (2023-09-19)


### Bug Fixes

* Do not track empty assignment events ([#52](https://github.com/amplitude/experiment-ruby-server/issues/52)) ([fccabdf](https://github.com/amplitude/experiment-ruby-server/commit/fccabdf0a6e2d63c53f2faa6b6b37bdf9361a394))

## [1.2.1](https://github.com/amplitude/experiment-ruby-server/compare/v1.2.0...v1.2.1) (2023-09-13)


### Bug Fixes

* RemoteEvaluationClient variant fetch timeout ([#51](https://github.com/amplitude/experiment-ruby-server/issues/51)) ([b4bf159](https://github.com/amplitude/experiment-ruby-server/commit/b4bf159f9d51cb6f47f538ab6b047d29010cbca9))

# [1.2.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.1.5...v1.2.0) (2023-09-12)


### Features

* Automatic assignment tracking ([#48](https://github.com/amplitude/experiment-ruby-server/issues/48)) ([c4e4c1c](https://github.com/amplitude/experiment-ruby-server/commit/c4e4c1cbb4a0168bee38db57102d70669634bf38))

## [1.1.5](https://github.com/amplitude/experiment-ruby-server/compare/v1.1.4...v1.1.5) (2023-08-29)


### Bug Fixes

* Variant result parsing for local evaluation ([#49](https://github.com/amplitude/experiment-ruby-server/issues/49)) ([0f4709a](https://github.com/amplitude/experiment-ruby-server/commit/0f4709ada74e8ff7e3af0bb59d0c43497ae32e4a))

## [1.1.4](https://github.com/amplitude/experiment-ruby-server/compare/v1.1.3...v1.1.4) (2023-07-12)


### Bug Fixes

* use a separate connection per deployment ([#46](https://github.com/amplitude/experiment-ruby-server/issues/46)) ([504e8a2](https://github.com/amplitude/experiment-ruby-server/commit/504e8a2531652a995931c5021c79c26c2a6bef19))

## [1.1.3](https://github.com/amplitude/experiment-ruby-server/compare/v1.1.2...v1.1.3) (2023-06-13)


### Bug Fixes

* support multiple instances keyed by api key ([#45](https://github.com/amplitude/experiment-ruby-server/issues/45)) ([e2fb480](https://github.com/amplitude/experiment-ruby-server/commit/e2fb48058f7acefd44474ec4ec1ccced922d42e5))

## [1.1.2](https://github.com/amplitude/experiment-ruby-server/compare/v1.1.1...v1.1.2) (2023-06-10)


### Bug Fixes

* better handling of exceptions from evaluation library ([#43](https://github.com/amplitude/experiment-ruby-server/issues/43)) ([898b223](https://github.com/amplitude/experiment-ruby-server/commit/898b223b4c002ff4e63269ee71823bad44717396))

## [1.1.1](https://github.com/amplitude/experiment-ruby-server/compare/v1.1.0...v1.1.1) (2023-05-22)


### Bug Fixes

* pass logger to fetcher rather than debug flag ([#39](https://github.com/amplitude/experiment-ruby-server/issues/39)) ([8ec9194](https://github.com/amplitude/experiment-ruby-server/commit/8ec919459cc049483588ebbe7155b29a1108c84c))

# [1.1.0](https://github.com/amplitude/experiment-ruby-server/compare/v1.0.2...v1.1.0) (2023-03-14)


### Features

* flag dependencies ([#36](https://github.com/amplitude/experiment-ruby-server/issues/36)) ([ac92f86](https://github.com/amplitude/experiment-ruby-server/commit/ac92f865e11d072c166161af945b2461d0d8cfce))

## [1.0.2](https://github.com/amplitude/experiment-ruby-server/compare/v1.0.1...v1.0.2) (2023-01-27)


### Bug Fixes

* late require native binaries so remote code does not load them ([#35](https://github.com/amplitude/experiment-ruby-server/issues/35)) ([9073e2d](https://github.com/amplitude/experiment-ruby-server/commit/9073e2da6ccc2f8cfe7ed99d65b2b74c31f73154))

## [1.0.1](https://github.com/amplitude/experiment-ruby-server/compare/v1.0.0...v1.0.1) (2022-12-12)


### Bug Fixes

* add local evaluation repo info ([#32](https://github.com/amplitude/experiment-ruby-server/issues/32)) ([7684dcf](https://github.com/amplitude/experiment-ruby-server/commit/7684dcf9a760c6f7c3d37842dbb95dde0be91652))

# 1.0.0 (2022-12-12)


### Bug Fixes

* add arch for Docker (linux) on M1 Mac ([#28](https://github.com/amplitude/experiment-ruby-server/issues/28)) ([bc229a6](https://github.com/amplitude/experiment-ruby-server/commit/bc229a6293e7a978b489a7ed04fb9b1f104b2096))
* fix empty payload error ([#11](https://github.com/amplitude/experiment-ruby-server/issues/11)) ([e3c617c](https://github.com/amplitude/experiment-ruby-server/commit/e3c617c2cfcc67cd78462e0eb9e141230b944600))
* fix loadError for loading local evaluation function ([#21](https://github.com/amplitude/experiment-ruby-server/issues/21)) ([b25a659](https://github.com/amplitude/experiment-ruby-server/commit/b25a659e6aab0d8ac6b5f9828a940bdacd74db03))
* fix local evaluation poller interval issue ([#26](https://github.com/amplitude/experiment-ruby-server/issues/26)) ([abb7899](https://github.com/amplitude/experiment-ruby-server/commit/abb78990155d3329d8cc5f9e4889cc2111eac3a0))
* include version to resolve name error ([#7](https://github.com/amplitude/experiment-ruby-server/issues/7)) ([e7a4049](https://github.com/amplitude/experiment-ruby-server/commit/e7a40493950475c97de80f1dfb562b2218869905))
* Use correct format for string interpolation ([#27](https://github.com/amplitude/experiment-ruby-server/issues/27)) ([7e94960](https://github.com/amplitude/experiment-ruby-server/commit/7e94960eed039f3345c61cc23b8727878b58236b))
* use response.code instead of response.status when logging error ([#23](https://github.com/amplitude/experiment-ruby-server/issues/23)) ([3cdcb34](https://github.com/amplitude/experiment-ruby-server/commit/3cdcb342b50550d6e876241f08951f7e1a76ff43))


### Features

* add ampltiude cookie support ([#6](https://github.com/amplitude/experiment-ruby-server/issues/6)) ([196eed0](https://github.com/amplitude/experiment-ruby-server/commit/196eed0c75b0d6cf230ac1f0a9f34e70dc9ba755))
* add docs action ([#3](https://github.com/amplitude/experiment-ruby-server/issues/3)) ([412376d](https://github.com/amplitude/experiment-ruby-server/commit/412376d41aba4f112487402c1ee88d4ac0b39ea9))
* add local evaluation header ([#24](https://github.com/amplitude/experiment-ruby-server/issues/24)) ([04995c6](https://github.com/amplitude/experiment-ruby-server/commit/04995c61b4d09a952d63b286f75bd9538a0dfd34))
* add logger and debug support ([#4](https://github.com/amplitude/experiment-ruby-server/issues/4)) ([f627089](https://github.com/amplitude/experiment-ruby-server/commit/f6270895f28887b27bffec8b2c2c9f67169d8698))
* docs and tests update ([#5](https://github.com/amplitude/experiment-ruby-server/issues/5)) ([4251c45](https://github.com/amplitude/experiment-ruby-server/commit/4251c455498e20e8be1c1f51b8afe08c6f97709a))
* force user with sdk library ([#15](https://github.com/amplitude/experiment-ruby-server/issues/15)) ([cf98e83](https://github.com/amplitude/experiment-ruby-server/commit/cf98e83c32b77025ae759457d46150753bce47fd))
* http connection reuse ([#8](https://github.com/amplitude/experiment-ruby-server/issues/8)) ([88a0444](https://github.com/amplitude/experiment-ruby-server/commit/88a0444abbec2d33f35ce7457484c327e3f42ef4))
* local evaluation ([#16](https://github.com/amplitude/experiment-ruby-server/issues/16)) ([b049781](https://github.com/amplitude/experiment-ruby-server/commit/b0497817f331a6bc8cb962b36c1068b56150fa9a))
* setup barebone basic classes ([#2](https://github.com/amplitude/experiment-ruby-server/issues/2)) ([a9e9e03](https://github.com/amplitude/experiment-ruby-server/commit/a9e9e03ba4979e5b3aba67d49d9c94cc4ee2c62b))
* setup basic repo file and workflow ([#1](https://github.com/amplitude/experiment-ruby-server/issues/1)) ([448a2b4](https://github.com/amplitude/experiment-ruby-server/commit/448a2b4dec4b5df15c18d60ec2cc1e282e0ac15d))
* update namespace ([#13](https://github.com/amplitude/experiment-ruby-server/issues/13)) ([ceb4848](https://github.com/amplitude/experiment-ruby-server/commit/ceb4848083f82877d9fcd2227bb3bdc2bfaad5e4))
