# Changelog

## [2.3.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v2.2.0...v2.3.0) (2027-01-02)


### Features

* swap in more Awana verses and test for overlaps ([#275](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/275)) ([8a07f92](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/8a07f92dff7fe92d3ea934d0e5bf7f41a157f76e))

## [2.2.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v2.1.0...v2.2.0) (2027-01-02)


### Features

* balance 2027 verse of the day list and add John 1 plan ([#274](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/274)) ([dbe7a3e](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/dbe7a3ef4712e996979b7b758b311e9a950defef))
* limit 2027 verse of the day entries to 3 verses ([#273](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/273)) ([fec2045](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/fec2045b7423399900387a9e0f525364a8911686))
* limit verse of the day plans to 2 verses per day ([#271](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/271)) ([4ead1da](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/4ead1dab28dd4a1524f992a621e9fe0f35a4c0f5))

## [2.1.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v2.0.0...v2.1.0) (2026-12-31)


### Features

* add cache-control headers for api responses ([#263](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/263)) ([2ac56d7](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/2ac56d71e85953315ff0f33c6a5d26251439430a))
* add verse of the day list for 2027 ([#259](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/259)) ([8558f02](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/8558f02ca11f5f02cb9c5cb2a2c0f8bb5d6ea5eb))
* restrict cors to configured allowed origins ([#265](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/265)) ([8cecb0f](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/8cecb0f0ec1df690360b349ed0222cc1b778f902))
* tighten eslint rules and improve cache ([#264](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/264)) ([8e15ddf](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/8e15ddf540e478fa102a75d158e444c36ca32b7c))


### Bug Fixes

* coerce search pagination params and rename contentType to sort ([#266](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/266)) ([18bf857](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/18bf8574657ca4210aba05094c9606872896d756))
* harden auth, error handling, startup, and api client ([#261](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/261)) ([ac3e22c](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/ac3e22c677d37034f64f90e5507dc04f1a4deb27))

## [2.0.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.22.0...v2.0.0) (2026-12-09)


### ⚠ BREAKING CHANGES

* prefer get requests ([#252](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/252))

### Features

* add endpoints for listing chapters and verses ([#249](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/249)) ([f022010](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/f022010c20e55a4184c591219527d49a06ff87fa))
* prefer get requests ([#252](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/252)) ([acc3a72](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/acc3a72d67922df4b4f423c922d4f5289f9de24d))

## [1.22.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.21.1...v1.22.0) (2026-11-17)


### Features

* add api endpoint for awana books ([#237](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/237)) ([9053aa5](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/9053aa5936105a7ee58079a8d926be2368691a3a))

## [1.21.1](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.21.0...v1.21.1) (2026-11-06)


### Bug Fixes

* display verse numbers and titles by default ([#233](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/233)) ([f52b0e2](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/f52b0e2550f26b4f27c5b0ba42236d564a63519c))

## [1.21.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.20.0...v1.21.0) (2026-11-04)


### Features

* add version to health check response ([#230](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/230)) ([908835d](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/908835d681529ab9457d8de34ff05c49cc7a3933))


### Bug Fixes

* return a 404 when a verse is not found ([#232](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/232)) ([79610a5](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/79610a55c8eb06547b7d698090494f6419e68e25))

## [1.20.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.19.1...v1.20.0) (2026-11-04)


### Features

* add e2e test suite ([#225](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/225)) ([dd821ac](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/dd821acb71bd1093479b078ab50a08989360551e))
* use api-bible-sdk package ([#228](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/228)) ([ac67efd](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/ac67efd2a8996e551017fb39018f4229bd738e0b))

## [1.19.1](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.19.0...v1.19.1) (2026-10-29)


### Bug Fixes

* use zod to improve verse reference validation ([#219](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/219)) ([b2d11b3](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/b2d11b37caa02c53c69991aa7afa8596c1c98974))

## [1.19.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.18.0...v1.19.0) (2026-09-25)


### Features

* improve health check endpoint  ([#207](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/207)) ([0f376a3](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/0f376a3d6f68e7826f20205a564dacd3c4a80efd))

## [1.18.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.17.0...v1.18.0) (2026-09-23)


### Features

* replace vitest with node test runner ([#201](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/201)) ([f49c1a3](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/f49c1a3ab871269933e7d6940bb3f9a235c6e9bd))

## [1.17.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.16.0...v1.17.0) (2026-09-14)


### Features

* update verses for september ([#199](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/199)) ([32fe5ba](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/32fe5bacccc879dbd7e184fea80d95fe72f84245))

## [1.16.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.15.0...v1.16.0) (2026-09-04)


### Features

* update verses for August ([#182](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/182)) ([19cb24e](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/19cb24e327a128762753e01c42eabb31759b2fda))
* update verses for August and stricter verse parser ([#194](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/194)) ([2c26a04](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/2c26a04bcecea21b38021ab9b117e14a12155f92))

## [1.15.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.14.0...v1.15.0) (2026-06-27)


### Features

* update verses for July ([#177](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/177)) ([b10aa79](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/b10aa79baeb2ee5eda7418f3cea2d59903010724))

## [1.14.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.13.0...v1.14.0) (2026-06-06)


### Features

* update verses for June ([#162](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/162)) ([a25e600](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/a25e600c051191a4fd394745fc856a5fc22dfd82))

## [1.13.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.12.0...v1.13.0) (2026-05-02)


### Features

* update verses for May ([#156](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/156)) ([4acf338](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/4acf3386942f2e4fa8fca30bfc36b6bd85cfe31c))

## [1.12.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.11.0...v1.12.0) (2026-04-04)


### Features

* update verses for April ([#144](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/144)) ([535951e](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/535951e4b76d974dc1df2dc830097621e6aad25f))

## [1.11.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.10.0...v1.11.0) (2026-03-24)


### Features

* update april verses part1 ([#133](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/133)) ([39ca93d](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/39ca93de44f6a1e69b19474a9703a62932160046))

## [1.10.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.9.0...v1.10.0) (2026-03-06)


### Features

* finish verse updates for march 2026 ([#129](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/129)) ([bda213d](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/bda213dfbde950568fdbe2255423333d5755556d))

## [1.9.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.8.0...v1.9.0) (2026-02-24)


### Features

* update Verse of the Day verses for march ([#125](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/125)) ([0a30c0e](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/0a30c0e3146c52fe1420cd293a33c2feda70fdd9))

## [1.8.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.7.0...v1.8.0) (2026-02-06)


### Features

* verse of the day updates for march ([#117](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/117)) ([f39df95](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/f39df959d935a01687175567ce9a494a8d4d70f9))

## [1.7.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.6.0...v1.7.0) (2026-02-04)


### Features

* update verses for febuary and march ([#115](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/115)) ([44b8e20](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/44b8e200c7917220957c08aacba5b888e8c0f5f1))

## [1.6.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.5.0...v1.6.0) (2026-01-28)


### Features

* remove unused content from bible list fixture ([#97](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/97)) ([f297887](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/f297887dc60cf5882041afbb3e7d79cbf43e3f8f))
* update verse of the day verses for febuary ([#108](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/108)) ([05cc4b3](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/05cc4b38a35b6785285c6b3f36dd453075e076b8))

## [1.5.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.4.0...v1.5.0) (2026-01-13)


### Features

* use json as the default contentType ([#94](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/94)) ([af640b5](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/af640b5108315ef61bbc2025eca4cb5deac44b31))

## [1.4.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.3.0...v1.4.0) (2026-01-09)


### Features

* add task for reviewing verses by book category ([#87](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/87)) ([248e3d1](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/248e3d1c6ec77262d9da95a95243c75152e10fa2))

## [1.3.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.2.0...v1.3.0) (2026-01-08)


### Features

* update verse list for january ([#85](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/85)) ([3b6a885](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/3b6a885387f9cc3a3f32daa7edb47cf2bdfd8970))

## [1.2.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.1.1...v1.2.0) (2026-01-06)


### Features

* update verses for verse of the day list for holidays ([#83](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/83)) ([9621416](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/9621416d12571b43fef6d79ed52715685c622721))

## [1.1.1](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.1.0...v1.1.1) (2025-12-31)


### Bug Fixes

* exclude titles from verse of the day passages ([#78](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/78)) ([29944e9](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/29944e90a3312a001847df975c79d68037e533b0))

## [1.1.0](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.0.2...v1.1.0) (2025-12-31)


### Features

* update verse of the day verses for January 2026 ([#76](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/76)) ([d30b2d7](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/d30b2d76e018524bfb490e98cea6ad3cddb5cdc9))

## [1.0.2](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.0.1...v1.0.2) (2025-12-22)


### Bug Fixes

* update verses for January 2026 ([#68](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/68)) ([50ccd08](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/50ccd08cbef03bfe62e0931829aee40dfa66965c))

## [1.0.1](https://github.com/CodingForChrist/memorize-bible-verses-api-server/compare/v1.0.0...v1.0.1) (2025-12-19)


### Bug Fixes

* normalize the book name Revelation ([#66](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/66)) ([c283c8d](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/c283c8d97cbaee850faccf8780834082198b669d))

## 1.0.0 (2025-12-18)


### Features

* add CI workflow with github actions ([#1](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/1)) ([ae7b918](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/ae7b91811a138c184c2255cf5ebf61c3f45a0758))
* add in-memory mode for api ([#4](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/4)) ([2c8911d](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/2c8911d6afa980c4ba9e0840ba6b61b78918dac8))
* add new endpoint for the verse of the day verse list ([#65](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/65)) ([f8572f1](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/f8572f16799448214bf54997777153841ce3a9ed))
* add support for more bible translations ([#41](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/41)) ([18c46f5](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/18c46f51dd73964ae98c7c67514be1e7ee9f80ca))
* add support for NLT ([#37](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/37)) ([fe00aba](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/fe00aba0520059e2d5c8591af96222e2989184b7))
* improve validation logic with zod ([#5](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/5)) ([117af09](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/117af093dbac17523cc886d0e059e4975a7f3af6))
* return original verse reference with Verse of the Day endpoint ([38b5c49](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/38b5c49dc8e8b9d3ca78140763d9e7915aec8fd4))
* update API endpoint design with API.Bible ([#13](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/13)) ([6861c17](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/6861c17c405f3a4bea9c223e2b8467ac6e5fb4e0))
* update to new pilot bible api ([#7](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/7)) ([6a67312](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/6a673127e9b4d94c511191aefec4f305f3b75ba2))


### Bug Fixes

* move dependabot file to root .github folder ([#44](https://github.com/CodingForChrist/memorize-bible-verses-api-server/issues/44)) ([55d6a04](https://github.com/CodingForChrist/memorize-bible-verses-api-server/commit/55d6a0469d19e8e71ba3abc7a366209eee4a457e))
