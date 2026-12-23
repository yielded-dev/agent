# @yielded/agent-storage-cloudflare

## 0.1.0-beta.194

### Patch Changes

- [#1151](https://github.com/yielded-dev/agent/pull/1151) [`36ecf05`](https://github.com/yielded-dev/agent/commit/36ecf05c871747e84fd8eb4f061b5385d563dafa) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Upgrade to Effect 4.2 (`peerDependencies` now require `effect` `^4.2.0`), preserve tool `modelOutput` through `AgentRuntime` and durable `ToolCallSettled` records, and batch multi-statement SQL operations with `SqlClient.batch`.
- Updated dependencies [[`36ecf05`](https://github.com/yielded-dev/agent/commit/36ecf05c871747e84fd8eb4f061b5385d563dafa)]:
  - @yielded/agent@0.1.0-beta.194
  - @yielded/agent-storage-sql@0.1.0-beta.194

## 0.1.0-beta.193

### Patch Changes

- Updated dependencies [[`332f527`](https://github.com/yielded-dev/agent/commit/332f527d00b322f6fe0f01c77c06f5e0e519adc3)]:
  - @yielded/agent@0.1.0-beta.193
  - @yielded/agent-storage-sql@0.1.0-beta.193

## 0.1.0-beta.192

### Patch Changes

- Updated dependencies [[`d4edd24`](https://github.com/yielded-dev/agent/commit/d4edd24e5e46e313782c01cf132a79b410a84770), [`56cdc99`](https://github.com/yielded-dev/agent/commit/56cdc99f0ac42ada9ebdae9609ff7aa27c1b1a58), [`67c3aec`](https://github.com/yielded-dev/agent/commit/67c3aecff2f1372367340d0db57c1dff56aca970)]:
  - @yielded/agent@0.1.0-beta.192
  - @yielded/agent-storage-sql@0.1.0-beta.192

## 0.1.0-beta.191

### Patch Changes

- [#1117](https://github.com/yielded-dev/agent/pull/1117) [`c056984`](https://github.com/yielded-dev/agent/commit/c0569842948f9d3674f41c5334228f496df2e889) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Upgrade to Effect 4.1 and effect-cf 0.59. BEHAVIOR CHANGE: Replace custom Crypto layers with the required `Digest` and `SecureRandom` services from `effect/crypto`; `NodeCrypto.layer` and `BrowserCrypto.layer` supply both.
- Updated dependencies [[`c056984`](https://github.com/yielded-dev/agent/commit/c0569842948f9d3674f41c5334228f496df2e889)]:
  - @yielded/agent@0.1.0-beta.191
  - @yielded/agent-storage-sql@0.1.0-beta.191

## 0.1.0-beta.190

### Patch Changes

- [#1112](https://github.com/yielded-dev/agent/pull/1112) [`d4ee454`](https://github.com/yielded-dev/agent/commit/d4ee45458c002d5511612cd309d48a043ffdebcf) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Repair SQL work-index upgrades while preserving unfinished operations and unresolved external outcomes. SQL discovery advances incomplete upgrades in bounded passes; Cloudflare maintenance continues them automatically, including previously parked recovery.
- Updated dependencies [[`7a36ba2`](https://github.com/yielded-dev/agent/commit/7a36ba23d39fc0a17fc63dc816ab58f70a04136d), [`e7abd30`](https://github.com/yielded-dev/agent/commit/e7abd300d3c5b4bb3bc011e92468b54afc687e73), [`ac0a76a`](https://github.com/yielded-dev/agent/commit/ac0a76a8c20759d842121076238ebc992ea1e280), [`af2dabd`](https://github.com/yielded-dev/agent/commit/af2dabd8f13ed2cb60787872b68f62fdd916d8b0), [`cc6c913`](https://github.com/yielded-dev/agent/commit/cc6c91312a2bd2f092095380b44212e57035be7d), [`d4ee454`](https://github.com/yielded-dev/agent/commit/d4ee45458c002d5511612cd309d48a043ffdebcf)]:
  - @yielded/agent@0.1.0-beta.190
  - @yielded/agent-storage-sql@0.1.0-beta.190

## 0.1.0-beta.189

### Patch Changes

- [#1078](https://github.com/yielded-dev/agent/pull/1078) [`2899b5b`](https://github.com/yielded-dev/agent/commit/2899b5bfbf3f7959f54eabedf8b05fa48e5d96a5) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Commit peer messages, worker reports, and parent updates atomically with their pending deliveries through paired native storage. Drain unresolved source publications with the previous release before upgrading an existing SQL store.

- [#1076](https://github.com/yielded-dev/agent/pull/1076) [`ea1c3fb`](https://github.com/yielded-dev/agent/commit/ea1c3fbf276566faabdd326a6792ce492ab5b876) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse shared SQL schedule storage on Cloudflare while preserving atomic alarm updates and native record limits.
- Updated dependencies [[`2899b5b`](https://github.com/yielded-dev/agent/commit/2899b5bfbf3f7959f54eabedf8b05fa48e5d96a5), [`b0ad3e8`](https://github.com/yielded-dev/agent/commit/b0ad3e8158ad5d0094749bda4ef6848a897b76a8), [`c906edf`](https://github.com/yielded-dev/agent/commit/c906edff7b327d925542e3d4cf82dd3c2624081a), [`37b958b`](https://github.com/yielded-dev/agent/commit/37b958b321a0db45f4a907aedeb8f2bc38defd9b), [`0b8eac1`](https://github.com/yielded-dev/agent/commit/0b8eac17011a6c2039a2ca3646f00affb2c2468d), [`eec9362`](https://github.com/yielded-dev/agent/commit/eec93627fdde15cf0944458ac83f61e9d7ed7cc7), [`b31e5f1`](https://github.com/yielded-dev/agent/commit/b31e5f1dbbe27b194f3256e2ba731ecb66ea1b7d), [`10b6040`](https://github.com/yielded-dev/agent/commit/10b60405b31d869bad6bc538f8696e8ec8ba0e8e), [`5a7dc22`](https://github.com/yielded-dev/agent/commit/5a7dc2224ee4d9842bf46ff28445a7b85228d3bf), [`98e2a67`](https://github.com/yielded-dev/agent/commit/98e2a67726cadf4ed955579ea145d89b7e580129), [`64146b5`](https://github.com/yielded-dev/agent/commit/64146b510b6069986ea31ab485a6cc5b5afeec81), [`a22bd71`](https://github.com/yielded-dev/agent/commit/a22bd7128bcd42b2c1f15a65eb57cb2df3f53b05), [`ea1c3fb`](https://github.com/yielded-dev/agent/commit/ea1c3fbf276566faabdd326a6792ce492ab5b876), [`2b25a65`](https://github.com/yielded-dev/agent/commit/2b25a653a8d8c576975506ce7c0ae0cce635aa44)]:
  - @yielded/agent@0.1.0-beta.189
  - @yielded/agent-storage-sql@0.1.0-beta.189

## 0.1.0-beta.188

### Minor Changes

- [#1060](https://github.com/yielded-dev/agent/pull/1060) [`36ba1bc`](https://github.com/yielded-dev/agent/commit/36ba1bc1cb477ee152e7f6edabccf9f331a0f66a) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Retire generic `ThreadCheckpoint` storage and `ThreadProjection` replay APIs, including their TravelPlanner helpers. Discard only the retired derived cache in the layout 28 → 29 upgrade, preserving conversation and operational bytes and retaining supported older upgrades.

  BEHAVIOR CHANGE: Keep application projections in application-owned storage; `ExecutionCheckpoint` and `PromptCheckpoint` remain supported.

### Patch Changes

- [#1058](https://github.com/yielded-dev/agent/pull/1058) [`e0bd59c`](https://github.com/yielded-dev/agent/commit/e0bd59cca79f9dbbc591736cef5dbb3b584f64f2) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Use shared ledger row and observation-offset codecs while preserving native sequence decoding, value limits, and storage diagnostics.
- Updated dependencies [[`9243e4c`](https://github.com/yielded-dev/agent/commit/9243e4c9cf91a89809b0e65544004f9e0f580368), [`04b5b3d`](https://github.com/yielded-dev/agent/commit/04b5b3d80741806b02ae332ed710bb0283895a3a), [`100ea4c`](https://github.com/yielded-dev/agent/commit/100ea4ce5e631fd412a1587d4a6453611fa0ad00), [`fcf63d5`](https://github.com/yielded-dev/agent/commit/fcf63d5d8be7a0b363f13e99d09e1647a88bad27), [`117fda5`](https://github.com/yielded-dev/agent/commit/117fda5d33d0a0c6c6620efcbbe5080e4a503fdc), [`1532ba3`](https://github.com/yielded-dev/agent/commit/1532ba39292e62e0b131ebb534a52dc3e98869ad), [`36ba1bc`](https://github.com/yielded-dev/agent/commit/36ba1bc1cb477ee152e7f6edabccf9f331a0f66a), [`eaf9f15`](https://github.com/yielded-dev/agent/commit/eaf9f158658dac20811dc252a9a2ecbd9b042309), [`e0bd59c`](https://github.com/yielded-dev/agent/commit/e0bd59cca79f9dbbc591736cef5dbb3b584f64f2), [`2113410`](https://github.com/yielded-dev/agent/commit/2113410f1c30ecc7761245b57e43bef769ec73dd), [`8732a30`](https://github.com/yielded-dev/agent/commit/8732a3055232349fd23f4d7deda82e179d6c9080), [`e19b934`](https://github.com/yielded-dev/agent/commit/e19b934f19ca3f551d045bc76e25924f34636ae0)]:
  - @yielded/agent@0.1.0-beta.188
  - @yielded/agent-storage-sql@0.1.0-beta.188

## 0.1.0-beta.187

### Patch Changes

- Updated dependencies [[`3e18bdd`](https://github.com/yielded-dev/agent/commit/3e18bdd9b3a4a45928ea2d1b88abc008e52b860f), [`b5654bb`](https://github.com/yielded-dev/agent/commit/b5654bb685ec47e482e977ee521b8b217dfd0446)]:
  - @yielded/agent@0.1.0-beta.187
  - @yielded/agent-storage-sql@0.1.0-beta.187

## 0.1.0-beta.186

### Patch Changes

- [#1014](https://github.com/yielded-dev/agent/pull/1014) [`481ab30`](https://github.com/yielded-dev/agent/commit/481ab30de77b9dad7137b84a2b1c6d4b2168ec4f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Import Effect modules by subpath so bundlers can drop unused Effect code.
- Updated dependencies [[`b0d1062`](https://github.com/yielded-dev/agent/commit/b0d10629a17a063cc0a131a2b1854dd7c9d506f9), [`481ab30`](https://github.com/yielded-dev/agent/commit/481ab30de77b9dad7137b84a2b1c6d4b2168ec4f), [`357e8fa`](https://github.com/yielded-dev/agent/commit/357e8fa30805ebfe43e3248a5158fc1f365ee398)]:
  - @yielded/agent@0.1.0-beta.186
  - @yielded/agent-storage-sql@0.1.0-beta.186

## 0.1.0-beta.185

### Patch Changes

- Updated dependencies []:
  - @yielded/agent@0.1.0-beta.185
  - @yielded/agent-storage-sql@0.1.0-beta.185

## 0.1.0-beta.184

### Patch Changes

- Updated dependencies []:
  - @yielded/agent@0.1.0-beta.184
  - @yielded/agent-storage-sql@0.1.0-beta.184

## 0.1.0-beta.183

### Patch Changes

- Updated dependencies [[`4d89b3d`](https://github.com/yielded-dev/agent/commit/4d89b3d70c61d5f9e070c586729e724dd278a329), [`e8c7dc5`](https://github.com/yielded-dev/agent/commit/e8c7dc52ca1f4ed5075a1cc6ba3ceb49dc9da2e4), [`07edb0e`](https://github.com/yielded-dev/agent/commit/07edb0ea3856d9cb05048b1f79531588f1fad0d7), [`35940af`](https://github.com/yielded-dev/agent/commit/35940afbde243fff4a9f5e10093e01e23050f545), [`016b10a`](https://github.com/yielded-dev/agent/commit/016b10a2353959fa5acde797e2e5b7c124761578), [`5a7b1f0`](https://github.com/yielded-dev/agent/commit/5a7b1f02dcb1b24586ee59f859bb19a2e0e9c8e3)]:
  - @yielded/agent@0.1.0-beta.183
  - @yielded/agent-storage-sql@0.1.0-beta.183

## 0.1.0-beta.182

### Patch Changes

- Updated dependencies [[`0499026`](https://github.com/yielded-dev/agent/commit/0499026905364b68aff14e9d2392789de8bbdd26)]:
  - @yielded/agent@0.1.0-beta.182
  - @yielded/agent-storage-sql@0.1.0-beta.182

## 0.1.0-beta.181

### Patch Changes

- Updated dependencies [[`f14a1a7`](https://github.com/yielded-dev/agent/commit/f14a1a7623d5d27ee7f89942289a09ec3cdc1f42)]:
  - @yielded/agent@0.1.0-beta.181
  - @yielded/agent-storage-sql@0.1.0-beta.181

## 0.1.0-beta.180

### Patch Changes

- [#971](https://github.com/yielded-dev/agent/pull/971) [`cfbf457`](https://github.com/yielded-dev/agent/commit/cfbf45778fe611219ac8b034c3c5d40daa339674) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Avoid loading the optional memory adapter for Thread storage ownership, and derive archive, remote-port, and admin encoders only when used.
- Updated dependencies [[`22a7b63`](https://github.com/yielded-dev/agent/commit/22a7b63faa7593e6d74be3203fa147848a63198f), [`cfbf457`](https://github.com/yielded-dev/agent/commit/cfbf45778fe611219ac8b034c3c5d40daa339674)]:
  - @yielded/agent@0.1.0-beta.180
  - @yielded/agent-storage-sql@0.1.0-beta.180

## 0.1.0-beta.179

### Patch Changes

- Updated dependencies [[`a25ebd4`](https://github.com/yielded-dev/agent/commit/a25ebd49fd150098ee616afd20c9f8796fd4bd34)]:
  - @yielded/agent@0.1.0-beta.179
  - @yielded/agent-storage-sql@0.1.0-beta.179

## 0.1.0-beta.178

### Patch Changes

- [#962](https://github.com/yielded-dev/agent/pull/962) [`36954c7`](https://github.com/yielded-dev/agent/commit/36954c75ae6190ff7d2872a065bc5b10c40b1823) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce fresh durable Run preparation by reading root identity and empty execution evidence together under the current owner. Reuse captured startup and checkpoint values while preserving recovery validation and atomic persistence before model dispatch.

- [#964](https://github.com/yielded-dev/agent/pull/964) [`9441dec`](https://github.com/yielded-dev/agent/commit/9441dece81f72f9a3fe2e58fd0241a5cfff997a9) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Start fresh durable Runs with less work before the first model request.
- Updated dependencies [[`007f63f`](https://github.com/yielded-dev/agent/commit/007f63f5a09e8e749203066ec8e124896d9140ec), [`7e904df`](https://github.com/yielded-dev/agent/commit/7e904df67f5ca9fb8a1eaa04c14b4947ae0dcc9f), [`36954c7`](https://github.com/yielded-dev/agent/commit/36954c75ae6190ff7d2872a065bc5b10c40b1823), [`9441dec`](https://github.com/yielded-dev/agent/commit/9441dece81f72f9a3fe2e58fd0241a5cfff997a9)]:
  - @yielded/agent@0.1.0-beta.178
  - @yielded/agent-storage-sql@0.1.0-beta.178

## 0.1.0-beta.177

### Patch Changes

- Updated dependencies [[`6a77744`](https://github.com/yielded-dev/agent/commit/6a77744c006df578203285778ed38c06fce18b21)]:
  - @yielded/agent@0.1.0-beta.177
  - @yielded/agent-storage-sql@0.1.0-beta.177

## 0.1.0-beta.176

### Patch Changes

- [#943](https://github.com/yielded-dev/agent/pull/943) [`9958974`](https://github.com/yielded-dev/agent/commit/9958974f756a136da8c991d2a8c229fbe96fa213) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Commit fresh Cloudflare Run inputs, original context, and applied markers atomically before model dispatch. Preserve configured projections and lifecycle publication while avoiding a second initial checkpoint write.

- [#947](https://github.com/yielded-dev/agent/pull/947) [`7024a76`](https://github.com/yielded-dev/agent/commit/7024a76f18726e3a9cdbcb9379a2d6da9e1486b9) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse one initialized journal for the local Thread store and submission ledger within each Durable Object.

- [#944](https://github.com/yielded-dev/agent/pull/944) [`7227117`](https://github.com/yielded-dev/agent/commit/72271179c4b87edae3fae33f26cff6141e2b3e77) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse validated ledger rows during admission and recovery, and simplify sequential recovery preparation.

- [#945](https://github.com/yielded-dev/agent/pull/945) [`9701409`](https://github.com/yielded-dev/agent/commit/9701409f8060db88864f947295e668205ada858f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce storage transaction and record preparation overhead while preserving validation, rollback and canonical data.

- [#942](https://github.com/yielded-dev/agent/pull/942) [`8a82272`](https://github.com/yielded-dev/agent/commit/8a82272f3ac6d75c6296e070d88f93529a2f1c66) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce repeated validation and dictionary work during durable turns. Capture canonical records by index and read execution arrays once, preserving their bounds even with custom iterators or getters.
- Updated dependencies [[`fefb1e1`](https://github.com/yielded-dev/agent/commit/fefb1e1cab7d60dbe0fdd2a5cc01a04106570e5b), [`9958974`](https://github.com/yielded-dev/agent/commit/9958974f756a136da8c991d2a8c229fbe96fa213), [`9701409`](https://github.com/yielded-dev/agent/commit/9701409f8060db88864f947295e668205ada858f), [`8a82272`](https://github.com/yielded-dev/agent/commit/8a82272f3ac6d75c6296e070d88f93529a2f1c66)]:
  - @yielded/agent@0.1.0-beta.176
  - @yielded/agent-storage-sql@0.1.0-beta.176

## 0.1.0-beta.175

### Patch Changes

- [#923](https://github.com/yielded-dev/agent/pull/923) [`a03fa6c`](https://github.com/yielded-dev/agent/commit/a03fa6c247f07b80d1e12d49bd9fc884de9bfdfc) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Validate Cloudflare storage layouts once per Object owner while retaining strict compatibility and upgrade checks.

- [#926](https://github.com/yielded-dev/agent/pull/926) [`ca850e3`](https://github.com/yielded-dev/agent/commit/ca850e30cc38567a11df099a95f36b5c99a82f92) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce repeated validation and intermediate allocations during Cloudflare turns.

- [#916](https://github.com/yielded-dev/agent/pull/916) [`619d472`](https://github.com/yielded-dev/agent/commit/619d472c7ab5b857a1ae21d5737cd79ba3db6aee) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Coalesce receipt admission and readiness for initialized Cloudflare Threads to avoid a redundant storage transaction while preserving initialization, recovery, and lifecycle publication.

- [#913](https://github.com/yielded-dev/agent/pull/913) [`b27e6bc`](https://github.com/yielded-dev/agent/commit/b27e6bcd8b8d9cbc3ddea766a6ca77cf2546567b) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce Cloudflare storage writes for canonical appends while preserving existing records, receipts, and recovery.

- [#917](https://github.com/yielded-dev/agent/pull/917) [`61a1553`](https://github.com/yielded-dev/agent/commit/61a1553a4b6a380c85585bec8dbab8094ea15358) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce empty maintenance waves, repeated decoding and per-Run service construction during durable Cloudflare turns. Preserve scoped cancellation, receipts and recovery.

- [#921](https://github.com/yielded-dev/agent/pull/921) [`c592692`](https://github.com/yielded-dev/agent/commit/c5926920601470230cc07a163cd3de343806be45) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse verified state held by the current owner when starting durable Cloudflare turns. Retain canonical validation and recovery when the view is absent or no longer matches.

- [#908](https://github.com/yielded-dev/agent/pull/908) [`e0ebc70`](https://github.com/yielded-dev/agent/commit/e0ebc704f871971a7c83ebae9d30bc1e7996fea9) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce commit overhead for model responses and readonly tool results on Cloudflare while preserving durable replay, recovery, and existing stores.

- [#932](https://github.com/yielded-dev/agent/pull/932) [`460b2c5`](https://github.com/yielded-dev/agent/commit/460b2c519b464f9a05510885737c528fc6d4a14b) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Validate captured record fragments and submission snapshots once during storage operations while retaining their complete schema checks.

- [#918](https://github.com/yielded-dev/agent/pull/918) [`aec3129`](https://github.com/yielded-dev/agent/commit/aec312956c5df7651bba378e9f1eba8b43a1668f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Retain unchanged prompt checkpoint chunks when refreshing cached conversation history.

- [#928](https://github.com/yielded-dev/agent/pull/928) [`a64a59f`](https://github.com/yielded-dev/agent/commit/a64a59f7471798706a75c7b59c4ae32c98cd0fc8) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse storage and live-text codecs across Thread operations to reduce repeated schema construction while preserving validation.
- Updated dependencies [[`4a4c74d`](https://github.com/yielded-dev/agent/commit/4a4c74dc5458347165eedf785c316168f78e840a), [`ca850e3`](https://github.com/yielded-dev/agent/commit/ca850e30cc38567a11df099a95f36b5c99a82f92), [`619d472`](https://github.com/yielded-dev/agent/commit/619d472c7ab5b857a1ae21d5737cd79ba3db6aee), [`b27e6bc`](https://github.com/yielded-dev/agent/commit/b27e6bcd8b8d9cbc3ddea766a6ca77cf2546567b), [`6d7aa0e`](https://github.com/yielded-dev/agent/commit/6d7aa0eed29be8da53fd5b129726afb2e0e4577e), [`0a0d58c`](https://github.com/yielded-dev/agent/commit/0a0d58c8ffeb161317f4f25eec8c28dd698c4984), [`61a1553`](https://github.com/yielded-dev/agent/commit/61a1553a4b6a380c85585bec8dbab8094ea15358), [`c592692`](https://github.com/yielded-dev/agent/commit/c5926920601470230cc07a163cd3de343806be45), [`e0ebc70`](https://github.com/yielded-dev/agent/commit/e0ebc704f871971a7c83ebae9d30bc1e7996fea9), [`72aea39`](https://github.com/yielded-dev/agent/commit/72aea39efec9a914621961d0465dfc6b6a097bbe), [`864a897`](https://github.com/yielded-dev/agent/commit/864a897aca150b64b1e2e8fab297963078857fcf), [`460b2c5`](https://github.com/yielded-dev/agent/commit/460b2c519b464f9a05510885737c528fc6d4a14b), [`195c9c3`](https://github.com/yielded-dev/agent/commit/195c9c350afa23a934da03d6fef18a91919a8fb5), [`efd458b`](https://github.com/yielded-dev/agent/commit/efd458b44b183e6e16b4436a013bbc1bffbed898), [`ba869fb`](https://github.com/yielded-dev/agent/commit/ba869fbb61a045d9b2e447394c3b42952b241ae1), [`a64a59f`](https://github.com/yielded-dev/agent/commit/a64a59f7471798706a75c7b59c4ae32c98cd0fc8), [`ac9620b`](https://github.com/yielded-dev/agent/commit/ac9620be4c3e50a77b3762b071543a588ae2484c), [`cc50268`](https://github.com/yielded-dev/agent/commit/cc502681dcaff9440a49780a49b68c615d96063f), [`4236b5c`](https://github.com/yielded-dev/agent/commit/4236b5c14a5745de69b949a9e35a3c24ccaf7b92)]:
  - @yielded/agent@0.1.0-beta.175
  - @yielded/agent-storage-sql@0.1.0-beta.175

## 0.1.0-beta.174

### Patch Changes

- [#896](https://github.com/yielded-dev/agent/pull/896) [`fcfecdb`](https://github.com/yielded-dev/agent/commit/fcfecdb7b1116e97543f164356d4322ecf646434) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce per-turn durable storage and journal overhead while preserving captured values and recovery behavior.
- Updated dependencies [[`0090e61`](https://github.com/yielded-dev/agent/commit/0090e61fb1e46ef2f574d79fde36e4cc3769bb41), [`fcfecdb`](https://github.com/yielded-dev/agent/commit/fcfecdb7b1116e97543f164356d4322ecf646434), [`525b995`](https://github.com/yielded-dev/agent/commit/525b995025dba1ac26e5a06451fd24d6d28ab7c4)]:
  - @yielded/agent@0.1.0-beta.174
  - @yielded/agent-storage-sql@0.1.0-beta.174

## 0.1.0-beta.173

### Patch Changes

- Updated dependencies [[`8bdd737`](https://github.com/yielded-dev/agent/commit/8bdd73764fc3964303ef1015e7d24eb6a0757a56)]:
  - @yielded/agent-storage-sql@0.1.0-beta.173
  - @yielded/agent@0.1.0-beta.173

## 0.1.0-beta.172

### Patch Changes

- [#876](https://github.com/yielded-dev/agent/pull/876) [`55f2b7d`](https://github.com/yielded-dev/agent/commit/55f2b7d9859f6688dd5f37bd49c9ce5205274569) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce redundant record decoding and encoding in storage reads, SQL maintenance, and thread export while preserving complete wire values and schema validation.
- Updated dependencies [[`23a7565`](https://github.com/yielded-dev/agent/commit/23a7565a8e59d517a0ee274454d71a552aa88abd), [`55f2b7d`](https://github.com/yielded-dev/agent/commit/55f2b7d9859f6688dd5f37bd49c9ce5205274569), [`559de65`](https://github.com/yielded-dev/agent/commit/559de65edbd78f58d991f63a14da2f3c55e4ee6f), [`ffb7e63`](https://github.com/yielded-dev/agent/commit/ffb7e63d1358bc245eb3173700cf879d96a49bec)]:
  - @yielded/agent@0.1.0-beta.172
  - @yielded/agent-storage-sql@0.1.0-beta.172

## 0.1.0-beta.171

### Patch Changes

- [#880](https://github.com/yielded-dev/agent/pull/880) [`3c534a1`](https://github.com/yielded-dev/agent/commit/3c534a1b4c5e3f4c425447c5dd785c95c5857b92) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse captured tool-cycle commits and settled prompt records, and retain each active Run continuation once. BEHAVIOR CHANGE: Execution checkpoints use wire version 2; native stores upgrade atomically from layouts 25 or 26 to 27, which older releases cannot reopen.
- Updated dependencies [[`9c0a400`](https://github.com/yielded-dev/agent/commit/9c0a400c82b725514c7397485bac3bddeeb984f5), [`3c534a1`](https://github.com/yielded-dev/agent/commit/3c534a1b4c5e3f4c425447c5dd785c95c5857b92)]:
  - @yielded/agent@0.1.0-beta.171
  - @yielded/agent-storage-sql@0.1.0-beta.171

## 0.1.0-beta.170

### Minor Changes

- [#868](https://github.com/yielded-dev/agent/pull/868) [`63bb8b5`](https://github.com/yielded-dev/agent/commit/63bb8b5bbbc18abec209ca173661ee35f6d27a9b) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Remove per-Thread conversation quotas and reuse messaging and subscription capacity after work settles or its retention window expires, preserving exact receipts and host capacity bounds. Upgrade released layout-25 stores and standalone Cloudflare subscription stores v3 atomically on open; custom Thread stores must count peer sends at the request's `nowMillis`.

### Patch Changes

- [#872](https://github.com/yielded-dev/agent/pull/872) [`8554d50`](https://github.com/yielded-dev/agent/commit/8554d509163e4ff8380d04a1478da67ff99a87a6) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Remove repeated checks, reads, and unused policy preparation from durable tool cycles.
- Updated dependencies [[`7dbe5be`](https://github.com/yielded-dev/agent/commit/7dbe5bec64097562991d8f4126797d4590a03084), [`8554d50`](https://github.com/yielded-dev/agent/commit/8554d509163e4ff8380d04a1478da67ff99a87a6), [`63bb8b5`](https://github.com/yielded-dev/agent/commit/63bb8b5bbbc18abec209ca173661ee35f6d27a9b)]:
  - @yielded/agent@0.1.0-beta.170
  - @yielded/agent-storage-sql@0.1.0-beta.170

## 0.1.0-beta.169

### Patch Changes

- Updated dependencies []:
  - @yielded/agent@0.1.0-beta.169
  - @yielded/agent-storage-sql@0.1.0-beta.169

## 0.1.0-beta.168

### Minor Changes

- [#856](https://github.com/yielded-dev/agent/pull/856) [`d7429a6`](https://github.com/yielded-dev/agent/commit/d7429a6178c8407d43d1b4db41734f322023b899) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Persist only current Run state while a single process owns each Thread, and retire it at settlement. BEHAVIOR CHANGE: use matching packages on fresh layout-25 stores with thread@6 records and activity progress format 2; replace `ThreadIdentity.admissions` with `hasAdmissions`; transfers require an idle Thread and a completed archive, and distributed ownership, tamper evidence and historical progress replay are no longer supported.

- [#768](https://github.com/yielded-dev/agent/pull/768) [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Publish settlement intent atomically in the canonical log and remove the separate settlement reservation protocol. Combine eligible SQL receipt finalization with publication and exclusive-session input markers with their canonical append.

  BEHAVIOR CHANGE: custom durable assemblies must provide a co-owned `SettlementPublisher`; pair Memory ledger and thread layers with `Layer.provideMerge`, and use fresh thread storage or format 16.

- [#768](https://github.com/yielded-dev/agent/pull/768) [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Capture canonical appends before asynchronous work so later caller mutations cannot change the persisted value or invalidate its digest. Reuse captured record JSON across hashing and SQL writes, and commit eligible readonly responses with their completed results.

  BEHAVIOR CHANGE: custom SQL adapters must prepare raw append requests with `prepareSqlAppend`; `RawAppendRequest` is now a typed value instead of a Schema factory, and `RawRecord` is removed.

- [#768](https://github.com/yielded-dev/agent/pull/768) [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Recover unfinished tools from their committed model declarations and remove the separate preparation write and outstanding-operation index.

  BEHAVIOR CHANGE: a crash after declaration can leave a mutating tool outcome unknown; durable Runs require unique tool call IDs and reject responses exceeding 4,096 distinct IDs with `RunJournalError` before commit or dispatch; thread stores require fresh storage or format 16. Use runtime `explain` in place of `readOutstanding`, and `DeclaredToolCallEvidence` in custom reconcilers.

  Supply JSON tool arguments and results in history used by function-based approval hooks.

- [#768](https://github.com/yielded-dev/agent/pull/768) [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Prevent recovery from reverting joined input while its host is still processing it. Recheck canonical input after acquiring recovery ownership and fence rollback against the current host.

  BEHAVIOR CHANGE: Custom `SubmissionLedger` adapters must validate a supplied `RevertJoiningRequest.guard` atomically with rollback; requests without a guard retain their existing behavior.

- [#800](https://github.com/yielded-dev/agent/pull/800) [`cd15a98`](https://github.com/yielded-dev/agent/commit/cd15a98fb4c7bd741ac69fcb983492df1a4b4b6e) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Remove cumulative Thread record, worker-input, peer-message, and delivery limits while preserving live capacity and per-Run bounds, and refuse batches whose expanded identities and references cannot fit a complete transfer page. **BEHAVIOR CHANGE:** Use fresh layout-21 stores and `effect-agent/thread@3` records, provide `ThreadExportSource` for `streamExport({ threadId })`, and configure compaction within retained model-context bounds.

- [#768](https://github.com/yielded-dev/agent/pull/768) [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Bind durable Attempts to scoped storage sessions and reduce repeated ownership and tail reads in managed Node hosts.

  BEHAVIOR CHANGE: provide `RunStorage` in manual runtime assemblies and provide `ThreadReader` for canonical read helpers (stock adapters include it). Managed Node hosts keep `SqlClient`, `ThreadStore`, and `SubmissionLedger` private and reject custom SQLite triggers; compose application SQL with a separate client.

### Patch Changes

- [#801](https://github.com/yielded-dev/agent/pull/801) [`2461681`](https://github.com/yielded-dev/agent/commit/2461681593d911b28900ebe916b1c0d21ad3ebf0) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Keep work and recovery continuations representable for accepted Thread identities and reject oversized fresh admissions before retaining work. Bound fresh Memory identities independently of imported facts and preserve exact receipt replays when UUID generation is unavailable.

- [#792](https://github.com/yielded-dev/agent/pull/792) [`d95dbb3`](https://github.com/yielded-dev/agent/commit/d95dbb3c462a28ba92205bc77734f66734c9e491) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Resume durable Runs from canonical continuations and referenced context, expose `@yielded/agent/run-continuation`, and remove `ThreadStore.recoveryCheckpoints`. **BEHAVIOR CHANGE:** use fresh layout-21 storage and `effect-agent/thread@3` archives; predecessor stores and formats are rejected.

- [#816](https://github.com/yielded-dev/agent/pull/816) [`d449cd5`](https://github.com/yielded-dev/agent/commit/d449cd5efface20b6527f6e11f56fd6987408b5a) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce SQL adapter work on each durable turn without changing storage formats, validation, or producer fencing.

- [#862](https://github.com/yielded-dev/agent/pull/862) [`2188d64`](https://github.com/yielded-dev/agent/commit/2188d6447cf46c8f6942b93fcea66274da28e434) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Update Effect platform and SQL dependencies to 4.0.3 and require Effect 4.0.3 for the updated Crypto API. Preserve typed SQLite initialization failures.

- [#804](https://github.com/yielded-dev/agent/pull/804) [`b237c75`](https://github.com/yielded-dev/agent/commit/b237c75373c864895409fbb829ccf67ad3875ee5) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Apply saved-context limits after compaction so new Runs can follow long compacted Runs. Reject unrepresentable queued facts before admission and detect orphan or out-of-range canonical data during Cloudflare startup verification.

- [#855](https://github.com/yielded-dev/agent/pull/855) [`f689a35`](https://github.com/yielded-dev/agent/commit/f689a35e494a2c14770a4e644173cde693146c5c) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse verified prompt history across consecutive durable Runs and seed it from a persisted Cloudflare checkpoint after eviction. Amortize checkpoint refreshes while rebuilding from canonical history whenever the cached prefix or suffix cannot be verified.

- [#784](https://github.com/yielded-dev/agent/pull/784) [`80deef0`](https://github.com/yielded-dev/agent/commit/80deef0af2af790c68c2fda8701b3fed77c07db9) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce tracing overhead by keeping operation spans and removing private helper spans and stack frames. BEHAVIOR CHANGE: Update filters that use private helper span names to use the enclosing agent, model, tool, storage, or recovery operation.

- [#810](https://github.com/yielded-dev/agent/pull/810) [`5e3e3a7`](https://github.com/yielded-dev/agent/commit/5e3e3a7aef84807253a1c8b5a0087ff748b1e864) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Store durable context as verified canonical ranges, eliminate duplicate hot SQL batch payloads, and skip unused token estimates. **BEHAVIOR CHANGE:** use fresh stores for the revised unreleased `effect-agent/thread@3` format; custom adapters must provide narrow `readPrompt` and snapshot-bound full history reads.

- [#786](https://github.com/yielded-dev/agent/pull/786) [`8dd7b6a`](https://github.com/yielded-dev/agent/commit/8dd7b6ab18e4f5dd6970b830b5d8aa602f522f52) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Export complete Thread archives and atomically import them into empty Threads with rebuilt ledger state and preserved admission facts.

  BEHAVIOR CHANGE: Quiesce the source and export/import into fresh storage for the layout-16 cutover; import only the current record format and convert archives explicitly for future semantic changes. Keep the source on destination admission conflicts or unsupported external obligations, and re-export older archives that lack batch identities. Decode custom exports through `ThreadExportRecord` to retain their wire, and pair the memory ledger and delivery store with the same `MemoryThreadStoreLive`.

- [#815](https://github.com/yielded-dev/agent/pull/815) [`32f8a07`](https://github.com/yielded-dev/agent/commit/32f8a0785ab3f639c86be27ed9ef0ae7a8e184ba) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce Durable Object append overhead by reusing captured byte widths and validated thread rows.

- [#786](https://github.com/yielded-dev/agent/pull/786) [`8dd7b6a`](https://github.com/yielded-dev/agent/commit/8dd7b6ab18e4f5dd6970b830b5d8aa602f522f52) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Track table layouts separately from record formats and apply pending layout steps atomically when opening supported storage.

  BEHAVIOR CHANGE: Opening layout 16 advances its layout header to 17 without rewriting records; use the read-only export entry point when preserving the source for a format change.

- [#815](https://github.com/yielded-dev/agent/pull/815) [`32f8a07`](https://github.com/yielded-dev/agent/commit/32f8a0785ab3f639c86be27ed9ef0ae7a8e184ba) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Avoid repeated work-index catalog probes within a storage session, invalidating schema presence after maintenance, rebuilds, and failed queries.

- [#798](https://github.com/yielded-dev/agent/pull/798) [`bdaaf49`](https://github.com/yielded-dev/agent/commit/bdaaf49643e8bfd3a4a72e7bfc7cacc640993486) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Discover unfinished Thread work through `@yielded/agent/thread-work`, recover bounded pages, and explicitly rebuild disposable indexes. **BEHAVIOR CHANGE:** follow `runRecovery().cursor` to finish a scan and use fresh layout-21 stores; factual effect closure remains available after execution decisions and Run settlement and must agree with any committed tool result.
- Updated dependencies [[`d7429a6`](https://github.com/yielded-dev/agent/commit/d7429a6178c8407d43d1b4db41734f322023b899), [`bdaaf49`](https://github.com/yielded-dev/agent/commit/bdaaf49643e8bfd3a4a72e7bfc7cacc640993486), [`2461681`](https://github.com/yielded-dev/agent/commit/2461681593d911b28900ebe916b1c0d21ad3ebf0), [`fadafe5`](https://github.com/yielded-dev/agent/commit/fadafe50ea795d8f479723661d1b02153f881c94), [`8c05714`](https://github.com/yielded-dev/agent/commit/8c05714de84d68961b14e5ab7a3b7d809599563f), [`80deef0`](https://github.com/yielded-dev/agent/commit/80deef0af2af790c68c2fda8701b3fed77c07db9), [`1903e2c`](https://github.com/yielded-dev/agent/commit/1903e2ce0e62f6839e1cb881ef9970d2c5070656), [`d95dbb3`](https://github.com/yielded-dev/agent/commit/d95dbb3c462a28ba92205bc77734f66734c9e491), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`32f8a07`](https://github.com/yielded-dev/agent/commit/32f8a0785ab3f639c86be27ed9ef0ae7a8e184ba), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`80deef0`](https://github.com/yielded-dev/agent/commit/80deef0af2af790c68c2fda8701b3fed77c07db9), [`7e16332`](https://github.com/yielded-dev/agent/commit/7e16332061bfe394208257025a4ca903ed9f4f90), [`80deef0`](https://github.com/yielded-dev/agent/commit/80deef0af2af790c68c2fda8701b3fed77c07db9), [`32f8a07`](https://github.com/yielded-dev/agent/commit/32f8a0785ab3f639c86be27ed9ef0ae7a8e184ba), [`d449cd5`](https://github.com/yielded-dev/agent/commit/d449cd5efface20b6527f6e11f56fd6987408b5a), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`2188d64`](https://github.com/yielded-dev/agent/commit/2188d6447cf46c8f6942b93fcea66274da28e434), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`9437078`](https://github.com/yielded-dev/agent/commit/9437078991252ae70d835dc192787ab8f479612e), [`fadafe5`](https://github.com/yielded-dev/agent/commit/fadafe50ea795d8f479723661d1b02153f881c94), [`80deef0`](https://github.com/yielded-dev/agent/commit/80deef0af2af790c68c2fda8701b3fed77c07db9), [`b237c75`](https://github.com/yielded-dev/agent/commit/b237c75373c864895409fbb829ccf67ad3875ee5), [`cd15a98`](https://github.com/yielded-dev/agent/commit/cd15a98fb4c7bd741ac69fcb983492df1a4b4b6e), [`80deef0`](https://github.com/yielded-dev/agent/commit/80deef0af2af790c68c2fda8701b3fed77c07db9), [`28e922d`](https://github.com/yielded-dev/agent/commit/28e922d68c03c51a40879ae4942c6920fd4c7f1c), [`f7652ff`](https://github.com/yielded-dev/agent/commit/f7652ff8197999e0155d6182b13cf8f70f552be2), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`f689a35`](https://github.com/yielded-dev/agent/commit/f689a35e494a2c14770a4e644173cde693146c5c), [`b246f8a`](https://github.com/yielded-dev/agent/commit/b246f8aaa3a92d5f82934b1fc7a82356d1ad6664), [`80deef0`](https://github.com/yielded-dev/agent/commit/80deef0af2af790c68c2fda8701b3fed77c07db9), [`2f062d4`](https://github.com/yielded-dev/agent/commit/2f062d4ed30afa9b11fb7d24cb3508d10358f3bd), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`5e3e3a7`](https://github.com/yielded-dev/agent/commit/5e3e3a7aef84807253a1c8b5a0087ff748b1e864), [`8dd7b6a`](https://github.com/yielded-dev/agent/commit/8dd7b6ab18e4f5dd6970b830b5d8aa602f522f52), [`f38cc1a`](https://github.com/yielded-dev/agent/commit/f38cc1a8582515341b6e255d6b509331b0059a21), [`51bb46c`](https://github.com/yielded-dev/agent/commit/51bb46c6f240c579cf26e72f6127a434c8697a34), [`8dd7b6a`](https://github.com/yielded-dev/agent/commit/8dd7b6ab18e4f5dd6970b830b5d8aa602f522f52), [`a4a1c4b`](https://github.com/yielded-dev/agent/commit/a4a1c4bb50cd037b114fcdaaf595492b775a2ad2), [`d449cd5`](https://github.com/yielded-dev/agent/commit/d449cd5efface20b6527f6e11f56fd6987408b5a), [`32f8a07`](https://github.com/yielded-dev/agent/commit/32f8a0785ab3f639c86be27ed9ef0ae7a8e184ba), [`d95dbb3`](https://github.com/yielded-dev/agent/commit/d95dbb3c462a28ba92205bc77734f66734c9e491), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`32f8a07`](https://github.com/yielded-dev/agent/commit/32f8a0785ab3f639c86be27ed9ef0ae7a8e184ba), [`45f0eeb`](https://github.com/yielded-dev/agent/commit/45f0eeb8c72835716d4538ef925a649dc02a9734), [`fadafe5`](https://github.com/yielded-dev/agent/commit/fadafe50ea795d8f479723661d1b02153f881c94), [`bdaaf49`](https://github.com/yielded-dev/agent/commit/bdaaf49643e8bfd3a4a72e7bfc7cacc640993486), [`8214498`](https://github.com/yielded-dev/agent/commit/8214498e8dfffde58773837fef3aa0c1fde07e9f), [`a1fda46`](https://github.com/yielded-dev/agent/commit/a1fda46d689a278beaf60fbbcfe4a19048005ced), [`32f8a07`](https://github.com/yielded-dev/agent/commit/32f8a0785ab3f639c86be27ed9ef0ae7a8e184ba)]:
  - @yielded/agent@0.1.0-beta.168
  - @yielded/agent-storage-sql@0.1.0-beta.168

## 0.1.0-beta.167

### Patch Changes

- Updated dependencies [[`776aaca`](https://github.com/yielded-dev/agent/commit/776aaca3809ca5959327ebff5623d525503e8e34)]:
  - @yielded/agent@0.1.0-beta.167
  - @yielded/agent-storage-sql@0.1.0-beta.167

## 0.1.0-beta.166

### Minor Changes

- [#766](https://github.com/yielded-dev/agent/pull/766) [`a1fb42a`](https://github.com/yielded-dev/agent/commit/a1fb42a651eccef46b8775fe4373d3f04d85e8de) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Move Effect Agent to `@yielded/agent` and its `@yielded/agent-*` adapters. Update dependencies and import prefixes together; APIs, service identities, and stored formats remain unchanged.

### Patch Changes

- [#749](https://github.com/yielded-dev/agent/pull/749) [`08d1384`](https://github.com/yielded-dev/agent/commit/08d1384e625091d83a6cb6eeb9c95e28cff2cc69) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Require Effect 4.0.0 and use its current module paths and encoding APIs. Require `effect-cf@^0.53.0` for the Cloudflare adapter.

  BEHAVIOR CHANGE: upgrade Effect and matching provider, platform, SQL, and Atom packages to 4.0.0; replace `effect/unstable/*` imports with `effect/*` and use `effect/http-api` for HTTP APIs. Cloudflare logical alarms now back off from one second and park for hourly recovery after eight attempts without reported source progress.

- Updated dependencies [[`00995dd`](https://github.com/yielded-dev/agent/commit/00995dd9049e11190588b143a32ba5c520686e7f), [`2cfa8f7`](https://github.com/yielded-dev/agent/commit/2cfa8f75258edd32898958e264e549a737368c9e), [`08d1384`](https://github.com/yielded-dev/agent/commit/08d1384e625091d83a6cb6eeb9c95e28cff2cc69), [`a1fb42a`](https://github.com/yielded-dev/agent/commit/a1fb42a651eccef46b8775fe4373d3f04d85e8de)]:
  - @yielded/agent@0.1.0-beta.166
  - @yielded/agent-storage-sql@0.1.0-beta.166

## 0.1.0-beta.165

### Patch Changes

- Updated dependencies [[`c426ed7`](https://github.com/danieljvdm/effect-agent/commit/c426ed78de30b9b186b4967e2e42bd19870ddc84), [`9d5f4d7`](https://github.com/danieljvdm/effect-agent/commit/9d5f4d7baac8e7311efa07b088f074406264bbc3), [`4ac924a`](https://github.com/danieljvdm/effect-agent/commit/4ac924aa14e3cfbfdac9ffaa7026164115943f11), [`656f964`](https://github.com/danieljvdm/effect-agent/commit/656f9643beecce1b6233e02672987ba413b5c5fc), [`de31c1e`](https://github.com/danieljvdm/effect-agent/commit/de31c1ece882beed14880628636c6bbd04f2ba52)]:
  - effect-agent@0.1.0-beta.165
  - @effect-agent/storage-sql@0.1.0-beta.165

## 0.1.0-beta.164

### Patch Changes

- Updated dependencies [[`d3ef7ea`](https://github.com/danieljvdm/effect-agent/commit/d3ef7ea8d24e6d7a5d4d057d497badfc72d3f5de)]:
  - effect-agent@0.1.0-beta.164
  - @effect-agent/storage-sql@0.1.0-beta.164

## 0.1.0-beta.163

### Patch Changes

- Updated dependencies [[`58f80d2`](https://github.com/danieljvdm/effect-agent/commit/58f80d2c1d2a832eba47176e24cc05010ee056a8)]:
  - effect-agent@0.1.0-beta.163
  - @effect-agent/storage-sql@0.1.0-beta.163

## 0.1.0-beta.162

### Patch Changes

- [#737](https://github.com/danieljvdm/effect-agent/pull/737) [`aa50237`](https://github.com/danieljvdm/effect-agent/commit/aa502375beb6e45a0979cb46a8324dccf6c22304) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Batch lifecycle publication acknowledgements, and reduce recovery queries and redundant maintenance for exclusive SQLite owners. Preserve exact identities, persisted retry budgets, and compatibility with custom publication storage.

- Updated dependencies [[`aa50237`](https://github.com/danieljvdm/effect-agent/commit/aa502375beb6e45a0979cb46a8324dccf6c22304)]:
  - effect-agent@0.1.0-beta.162
  - @effect-agent/storage-sql@0.1.0-beta.162

## 0.1.0-beta.161

### Patch Changes

- Updated dependencies [[`ff7f6c3`](https://github.com/danieljvdm/effect-agent/commit/ff7f6c30988b3c714f8cf4f4d26748c6baea1ccb)]:
  - effect-agent@0.1.0-beta.161
  - @effect-agent/storage-sql@0.1.0-beta.161

## 0.1.0-beta.160

### Patch Changes

- [#731](https://github.com/danieljvdm/effect-agent/pull/731) [`9a0b5bf`](https://github.com/danieljvdm/effect-agent/commit/9a0b5bf0f8f7a862f805b889a7305664e82ccaf5) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reuse eligible compacted Thread context across fresh durable Runs, refreshing it from new canonical records while preserving full replay for incompatible histories. Validate stored checkpoints through indexed canonical batch lookups.

- [#733](https://github.com/danieljvdm/effect-agent/pull/733) [`8c25dfd`](https://github.com/danieljvdm/effect-agent/commit/8c25dfdd2a16271df44bdfae4258b0d5c7114c38) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Coalesce Cloudflare maintenance scheduling writes within each transaction and reuse its queue view without changing retry, publication, or recovery behavior.

- Updated dependencies [[`9a0b5bf`](https://github.com/danieljvdm/effect-agent/commit/9a0b5bf0f8f7a862f805b889a7305664e82ccaf5), [`8c25dfd`](https://github.com/danieljvdm/effect-agent/commit/8c25dfdd2a16271df44bdfae4258b0d5c7114c38)]:
  - effect-agent@0.1.0-beta.160
  - @effect-agent/storage-sql@0.1.0-beta.160

## 0.1.0-beta.159

### Patch Changes

- [#724](https://github.com/danieljvdm/effect-agent/pull/724) [`8a839e6`](https://github.com/danieljvdm/effect-agent/commit/8a839e685444bff89ba236e0de316adf40ee010f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Remove obsolete runtime aliases, frozen context tools, and unused storage failpoint controls. Use indexed canonical reads for selected Thread records instead of decoding a cached full history.

  BEHAVIOR CHANGE: Use `Subagent.make`, `ContextTools.toolkit` with `ContextTools.layer`, and the registered `runResolvedWorker` in place of `Subagent.define`, legacy context tools, and `runWorker`; classify delegation with `DelegationTool` metadata instead of name helpers. Replace the removed `DoStorageFailpointTestControl` and SQLite testing module with the corresponding storage failpoint service Layers.

- Updated dependencies [[`4e78cc4`](https://github.com/danieljvdm/effect-agent/commit/4e78cc4c0011b9d60146397fa6e0143c70b8c9ca), [`04889a9`](https://github.com/danieljvdm/effect-agent/commit/04889a95338a4f786bdd7fdf45f23236e4dbb1ef), [`b6d171d`](https://github.com/danieljvdm/effect-agent/commit/b6d171de3d385960a062ce7f8e3415ffe22bbb93), [`8a839e6`](https://github.com/danieljvdm/effect-agent/commit/8a839e685444bff89ba236e0de316adf40ee010f), [`976f337`](https://github.com/danieljvdm/effect-agent/commit/976f3371a63b7a9f1a92b26f88371350042735b3)]:
  - effect-agent@0.1.0-beta.159
  - @effect-agent/storage-sql@0.1.0-beta.159

## 0.1.0-beta.158

### Patch Changes

- [#720](https://github.com/danieljvdm/effect-agent/pull/720) [`9a7d358`](https://github.com/danieljvdm/effect-agent/commit/9a7d3581930b1a36fed318d13c966ff8efc4baa5) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Park accepted message deliveries without status polling and acknowledge native sources on terminal settlement. Bound no-progress Cloudflare maintenance and reuse canonical hydration codecs and a bounded multi-page cache.

  BEHAVIOR CHANGE: generic host envelopes need an exact terminal `Complete` acknowledgement or explicit receipt recovery. Draining a host lane resets its scheduling budget; eight unchanged self-rearming passes park pending work for hourly recovery and report once through the installed error reporter. New source-transaction `recordProgress` or a strictly increasing retained commit cursor resumes it immediately. Canonical hydration retention is bounded by one shared eight-MiB serialized-byte budget per isolate.

- Updated dependencies [[`9a7d358`](https://github.com/danieljvdm/effect-agent/commit/9a7d3581930b1a36fed318d13c966ff8efc4baa5), [`a52c77f`](https://github.com/danieljvdm/effect-agent/commit/a52c77fe67ac7f729f3ea1c637474f4b8036b2dd)]:
  - effect-agent@0.1.0-beta.158
  - @effect-agent/storage-sql@0.1.0-beta.158

## 0.1.0-beta.157

### Patch Changes

- [#715](https://github.com/danieljvdm/effect-agent/pull/715) [`b6ec526`](https://github.com/danieljvdm/effect-agent/commit/b6ec526daf05a71d318fec0b31c5b31db54fed35) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Publish committed Run and Subagent start progress while native execution continues. Reduce SQLite statements for warm Durable Object turns while preserving recovery and ownership fencing.

- Updated dependencies [[`b6ec526`](https://github.com/danieljvdm/effect-agent/commit/b6ec526daf05a71d318fec0b31c5b31db54fed35), [`ee41eb7`](https://github.com/danieljvdm/effect-agent/commit/ee41eb7ef96a9edfa7e8d2dd4b2a50b8944f7af3)]:
  - effect-agent@0.1.0-beta.157
  - @effect-agent/storage-sql@0.1.0-beta.157

## 0.1.0-beta.156

### Patch Changes

- [#713](https://github.com/danieljvdm/effect-agent/pull/713) [`d2d83a2`](https://github.com/danieljvdm/effect-agent/commit/d2d83a2fa815fe11224421e64135145ed58e7bca) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reduce Durable Object SQLite work with shared write-through reads and asynchronous lifecycle batches after native execution, preserving durable receipts across eviction. Use the SQL Memory Layer's `SqlMemoryBatchWriter.changeMany` to commit up to 128 ordered commands atomically and combine their writes.

- Updated dependencies [[`d2d83a2`](https://github.com/danieljvdm/effect-agent/commit/d2d83a2fa815fe11224421e64135145ed58e7bca)]:
  - effect-agent@0.1.0-beta.156
  - @effect-agent/storage-sql@0.1.0-beta.156

## 0.1.0-beta.155

### Patch Changes

- Updated dependencies []:
  - @effect-agent/storage-sql@0.1.0-beta.155
  - effect-agent@0.1.0-beta.155

## 0.1.0-beta.154

### Patch Changes

- [#709](https://github.com/danieljvdm/effect-agent/pull/709) [`2eed5a3`](https://github.com/danieljvdm/effect-agent/commit/2eed5a3c1b79fb83ffcea275575eb65fb95851ef) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Keep ownership and maintenance caches consistent when Durable Object instrumentation wraps SQL handles. Prevent valid attempts from being rejected and newly scheduled work from being missed.

- Updated dependencies [[`826fb91`](https://github.com/danieljvdm/effect-agent/commit/826fb911a7dfd6548182e02f103c747f1a9a567f)]:
  - effect-agent@0.1.0-beta.154
  - @effect-agent/storage-sql@0.1.0-beta.154

## 0.1.0-beta.153

### Patch Changes

- [#703](https://github.com/danieljvdm/effect-agent/pull/703) [`801bfaf`](https://github.com/danieljvdm/effect-agent/commit/801bfaf8f6f0d9f409fa31120c679ecb005def8c) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Record expected ownership cleanup, stale fences, and append contention as successful storage span outcomes and skip unnecessary write transactions. Preserve concrete error and cause tags on real storage failures without adding payloads to trace attributes.

- [#706](https://github.com/danieljvdm/effect-agent/pull/706) [`8085bda`](https://github.com/danieljvdm/effect-agent/commit/8085bda3355ef97bc3f7ed82612a105581648440) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Keep Cloudflare thread and submission state in bounded write-through memory, reuse decoded journal projections, and serve warm recovery snapshots without SQLite reads. Quiesce port operations during direct SQL maintenance and call `DoThreadStore.invalidate(ctx.storage)` before resuming them; adapter writes maintain the cache automatically, and stored data needs no reset.

- Updated dependencies [[`4e16d81`](https://github.com/danieljvdm/effect-agent/commit/4e16d81311ad26f1666fdedd23bb409f2100a669), [`6f9e913`](https://github.com/danieljvdm/effect-agent/commit/6f9e91364cd03174bb8cf0223d0e7b468c3d7c1e), [`8085bda`](https://github.com/danieljvdm/effect-agent/commit/8085bda3355ef97bc3f7ed82612a105581648440)]:
  - effect-agent@0.1.0-beta.153
  - @effect-agent/storage-sql@0.1.0-beta.153

## 0.1.0-beta.152

### Patch Changes

- Updated dependencies [[`cff65f6`](https://github.com/danieljvdm/effect-agent/commit/cff65f61b7b46fb00ebecd1a6242c1d04cf0bd24)]:
  - effect-agent@0.1.0-beta.152
  - @effect-agent/storage-sql@0.1.0-beta.152

## 0.1.0-beta.151

### Patch Changes

- [#696](https://github.com/danieljvdm/effect-agent/pull/696) [`61cb29f`](https://github.com/danieljvdm/effect-agent/commit/61cb29f025fedd14483e013d7b33d099439b8074) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Admit background workers through one destination RPC and read child completion receipts concurrently only when capacity could block admission.

  BEHAVIOR CHANGE: Upgrade the framework and Cloudflare packages together; custom routed hosts must install `routedWorkerAdmissionLayer` and provide `WakeScheduler` and `DurableRuntimeFailpoint` to owner-side port handlers under their maintenance gate. Existing records and retry receipts require no reset.

- Updated dependencies [[`61cb29f`](https://github.com/danieljvdm/effect-agent/commit/61cb29f025fedd14483e013d7b33d099439b8074)]:
  - effect-agent@0.1.0-beta.151
  - @effect-agent/storage-sql@0.1.0-beta.151

## 0.1.0-beta.150

### Patch Changes

- Updated dependencies []:
  - @effect-agent/storage-sql@0.1.0-beta.150
  - effect-agent@0.1.0-beta.150

## 0.1.0-beta.149

### Patch Changes

- Updated dependencies [[`08e4acf`](https://github.com/danieljvdm/effect-agent/commit/08e4acf1cd791b0a615f5ba751b698e915c3b8be)]:
  - effect-agent@0.1.0-beta.149
  - @effect-agent/storage-sql@0.1.0-beta.149

## 0.1.0-beta.148

### Patch Changes

- Updated dependencies [[`f2726bb`](https://github.com/danieljvdm/effect-agent/commit/f2726bb4f48848a7cbaa0878a9911f68220b8255)]:
  - effect-agent@0.1.0-beta.148
  - @effect-agent/storage-sql@0.1.0-beta.148

## 0.1.0-beta.147

### Patch Changes

- Updated dependencies [[`27877c8`](https://github.com/danieljvdm/effect-agent/commit/27877c820b42cbffcbeecca42dc7c4b6f4a382cc), [`af24505`](https://github.com/danieljvdm/effect-agent/commit/af2450560f185e75d725a425349e9f611741645c)]:
  - effect-agent@0.1.0-beta.147
  - @effect-agent/storage-sql@0.1.0-beta.147

## 0.1.0-beta.146

### Patch Changes

- [#681](https://github.com/danieljvdm/effect-agent/pull/681) [`9252c1a`](https://github.com/danieljvdm/effect-agent/commit/9252c1ad4707035308ff72527ed303a685027a28) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Publish retained lifecycle facts asynchronously in ordered owner batches without delaying model attempts, with atomic receipts and bounded retries that park exhausted work.

  BEHAVIOR CHANGE: Implement `LifecyclePublicationHandler.publish(batch)` for a nonempty array of at most eight facts and commit the entire batch idempotently in one host transaction; custom lifecycle storage implementations must return bounded owner batches, replace `defer` with `claim`, and implement `retryParked` instead of `pendingDeadlineFor`.

- Updated dependencies [[`9252c1a`](https://github.com/danieljvdm/effect-agent/commit/9252c1ad4707035308ff72527ed303a685027a28), [`c2fc81a`](https://github.com/danieljvdm/effect-agent/commit/c2fc81a2882deec908868955d1325fdec400b979)]:
  - effect-agent@0.1.0-beta.146
  - @effect-agent/storage-sql@0.1.0-beta.146

## 0.1.0-beta.145

### Patch Changes

- Updated dependencies []:
  - @effect-agent/storage-sql@0.1.0-beta.145
  - effect-agent@0.1.0-beta.145

## 0.1.0-beta.144

### Patch Changes

- Updated dependencies []:
  - @effect-agent/storage-sql@0.1.0-beta.144
  - effect-agent@0.1.0-beta.144

## 0.1.0-beta.143

### Patch Changes

- [#669](https://github.com/danieljvdm/effect-agent/pull/669) [`c68edc7`](https://github.com/danieljvdm/effect-agent/commit/c68edc7aa1cdedb92ad6f31b63ba048bb718b2c6) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add an optional typed lifecycle publication handler with atomically retained native obligations and acknowledgement retries through existing Cloudflare maintenance. Publish application records from exact native admissions and transitions without scanning execution history.

- Updated dependencies [[`c68edc7`](https://github.com/danieljvdm/effect-agent/commit/c68edc7aa1cdedb92ad6f31b63ba048bb718b2c6)]:
  - effect-agent@0.1.0-beta.143
  - @effect-agent/storage-sql@0.1.0-beta.143

## 0.1.0-beta.142

### Patch Changes

- [#597](https://github.com/danieljvdm/effect-agent/pull/597) [`161aab3`](https://github.com/danieljvdm/effect-agent/commit/161aab335dbbb9bf704d005bf95015be2e04858b) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Share SQL persistence implementations through `@effect-agent/storage-sql` while preserving SQLite storage formats and adapter APIs. BEHAVIOR CHANGE: import SQL subscription, message-delivery, native-read, and upgrade helpers from `@effect-agent/storage-sql` instead of `effect-agent`, and pass custom transactions through the factory options.

- Updated dependencies [[`03831c5`](https://github.com/danieljvdm/effect-agent/commit/03831c5554b568bbf87ba79dcf1f030444d35e90), [`161aab3`](https://github.com/danieljvdm/effect-agent/commit/161aab335dbbb9bf704d005bf95015be2e04858b)]:
  - @effect-agent/storage-sql@0.1.0-beta.142
  - effect-agent@0.1.0-beta.142

## 0.1.0-beta.141

### Patch Changes

- Updated dependencies [[`e6127e4`](https://github.com/danieljvdm/effect-agent/commit/e6127e44d10f7103929abe65217f0ad837ce0d9f)]:
  - effect-agent@0.1.0-beta.141

## 0.1.0-beta.140

### Patch Changes

- Updated dependencies [[`6d16773`](https://github.com/danieljvdm/effect-agent/commit/6d1677383d3377a0a399baeaec4c661d51b15878)]:
  - effect-agent@0.1.0-beta.140

## 0.1.0-beta.139

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.139

## 0.1.0-beta.138

### Patch Changes

- Updated dependencies [[`00355c1`](https://github.com/danieljvdm/effect-agent/commit/00355c1871e8fdab22ae1dbb1f03c1f35171f357)]:
  - effect-agent@0.1.0-beta.138

## 0.1.0-beta.137

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.137

## 0.1.0-beta.136

### Patch Changes

- Updated dependencies [[`a8c32dc`](https://github.com/danieljvdm/effect-agent/commit/a8c32dcc652192d81afbebf4f5940bf26fcc332c)]:
  - effect-agent@0.1.0-beta.136

## 0.1.0-beta.135

### Patch Changes

- [#637](https://github.com/danieljvdm/effect-agent/pull/637) [`8fc53ad`](https://github.com/danieljvdm/effect-agent/commit/8fc53ad9eb6b110ca6faaaebbb6dbba08e3c292f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Allow hosts to hand off at completed Turn boundaries to the next independent input while retaining each Run's authority, receipts and obligations. Install matching runtime and storage packages before enabling `SubmissionScheduling.yieldTo`.

- Updated dependencies [[`8fc53ad`](https://github.com/danieljvdm/effect-agent/commit/8fc53ad9eb6b110ca6faaaebbb6dbba08e3c292f)]:
  - effect-agent@0.1.0-beta.135

## 0.1.0-beta.134

### Patch Changes

- [#631](https://github.com/danieljvdm/effect-agent/pull/631) [`d210027`](https://github.com/danieljvdm/effect-agent/commit/d210027cd1103cb5a13da03e7054e504c0159e2d) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Require Effect 4.0.0-rc.117 and update the model examples to GPT-6.

- Updated dependencies [[`d210027`](https://github.com/danieljvdm/effect-agent/commit/d210027cd1103cb5a13da03e7054e504c0159e2d)]:
  - effect-agent@0.1.0-beta.134

## 0.1.0-beta.133

### Patch Changes

- [#625](https://github.com/danieljvdm/effect-agent/pull/625) [`9420943`](https://github.com/danieljvdm/effect-agent/commit/942094390475ef980d2edba50ed50c6e26af000d) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Reject foreign submission identities and misplaced stored rows in local-only Thread Object lookups while preserving colocated threads and local absence.

- [#624](https://github.com/danieljvdm/effect-agent/pull/624) [`c5a487b`](https://github.com/danieljvdm/effect-agent/commit/c5a487beef98a5dfa6adb9a3e2edf542fccea90a) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Read canonical worker identity and its producer fence in one bounded owner snapshot instead of four serial remote reads. Custom ThreadStore adapters must implement `readIdentity`; deploy matching Cloudflare client and owner packages for the new read-only operation.

- Updated dependencies [[`450bac0`](https://github.com/danieljvdm/effect-agent/commit/450bac01e8e4fa937961e53f2231cfaa525167a4), [`c5a487b`](https://github.com/danieljvdm/effect-agent/commit/c5a487beef98a5dfa6adb9a3e2edf542fccea90a), [`e336239`](https://github.com/danieljvdm/effect-agent/commit/e336239226540001e6e4876c6f5dffc57b785769)]:
  - effect-agent@0.1.0-beta.133

## 0.1.0-beta.132

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.132

## 0.1.0-beta.131

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.131

## 0.1.0-beta.130

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.130

## 0.1.0-beta.129

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.129

## 0.1.0-beta.128

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.128

## 0.1.0-beta.127

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.127

## 0.1.0-beta.126

### Patch Changes

- Updated dependencies [[`bf955bb`](https://github.com/danieljvdm/effect-agent/commit/bf955bbf275901e560d93cf0a054cfbf51aa9420), [`81a78cd`](https://github.com/danieljvdm/effect-agent/commit/81a78cd2bbd932b939b942eedea53c8e2894480e)]:
  - effect-agent@0.1.0-beta.126

## 0.1.0-beta.125

### Patch Changes

- Updated dependencies [[`34d7c5f`](https://github.com/danieljvdm/effect-agent/commit/34d7c5ff9392fd6fb1db348257fd22dea58a337c)]:
  - effect-agent@0.1.0-beta.125

## 0.1.0-beta.124

### Patch Changes

- Updated dependencies [[`d8bd6db`](https://github.com/danieljvdm/effect-agent/commit/d8bd6db4d21dbb0ae53132d52db7fa3fa6ef9f76)]:
  - effect-agent@0.1.0-beta.124

## 0.1.0-beta.123

### Patch Changes

- Updated dependencies [[`72e07a3`](https://github.com/danieljvdm/effect-agent/commit/72e07a35010564acb411845e250fa5d552edef0d)]:
  - effect-agent@0.1.0-beta.123

## 0.1.0-beta.122

### Patch Changes

- Updated dependencies [[`83fb830`](https://github.com/danieljvdm/effect-agent/commit/83fb83078a95a5fb60fffa0ea818dca98d4e88bd)]:
  - effect-agent@0.1.0-beta.122

## 0.1.0-beta.121

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.121

## 0.1.0-beta.120

### Patch Changes

- Updated dependencies [[`037d29a`](https://github.com/danieljvdm/effect-agent/commit/037d29a754034551520c8df9cb41bfb7660cde40)]:
  - effect-agent@0.1.0-beta.120

## 0.1.0-beta.119

### Patch Changes

- Updated dependencies [[`5c11bea`](https://github.com/danieljvdm/effect-agent/commit/5c11bea7ec185136b3453d317a0fea20f015a3a8)]:
  - effect-agent@0.1.0-beta.119

## 0.1.0-beta.118

### Patch Changes

- Updated dependencies [[`ff29420`](https://github.com/danieljvdm/effect-agent/commit/ff2942050eae59ad3ccc9731caaf809e13d957f1)]:
  - effect-agent@0.1.0-beta.118

## 0.1.0-beta.117

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.117

## 0.1.0-beta.116

### Patch Changes

- Updated dependencies [[`c29c38c`](https://github.com/danieljvdm/effect-agent/commit/c29c38cc4ebaf81c700911b83a57073005c6bdfa)]:
  - effect-agent@0.1.0-beta.116

## 0.1.0-beta.115

### Patch Changes

- [#568](https://github.com/danieljvdm/effect-agent/pull/568) [`1c33f81`](https://github.com/danieljvdm/effect-agent/commit/1c33f812e4339f1b5757d2721aa8318c8119aa51) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add durable worker-wide stop and indexed summaries with exact accepted and applied input identities. Replay retained starts before public input preparation and drain up to 32 accepted worker inputs at each safe steering boundary.

- [#571](https://github.com/danieljvdm/effect-agent/pull/571) [`432036c`](https://github.com/danieljvdm/effect-agent/commit/432036cedbe59e8ecbdcd4c71417b730d5b781df) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add opt-in terminal worker assignments that remain steerable while waiting and permanently reject new work after completion, failure, or cancellation. Preserve existing reusable workers and upgrade native storage seals without resetting retained data.

- Updated dependencies [[`1c33f81`](https://github.com/danieljvdm/effect-agent/commit/1c33f812e4339f1b5757d2721aa8318c8119aa51), [`d1313aa`](https://github.com/danieljvdm/effect-agent/commit/d1313aaf2a1be18b34e5ebfa680ed12f4cef31bc), [`432036c`](https://github.com/danieljvdm/effect-agent/commit/432036cedbe59e8ecbdcd4c71417b730d5b781df)]:
  - effect-agent@0.1.0-beta.115

## 0.1.0-beta.114

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.114

## 0.1.0-beta.113

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.113

## 0.1.0-beta.112

### Patch Changes

- [#556](https://github.com/danieljvdm/effect-agent/pull/556) [`ab5030d`](https://github.com/danieljvdm/effect-agent/commit/ab5030d9814a5c47f6facfdf89fe5799bdba6b00) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Isolate Thread recovery faults with history-independent status and bounded retries, let Cloudflare dispatch fresh Threads while old cleanup is pending, and keep Node startup closed on blocked recovery. Preserve content-free storage diagnostics.

  BEHAVIOR CHANGE: Call `runtime.runRecovery()` instead of yielding `runtime.runRecovery`; its result contains ordinary Submission `reports` and one `blocked` fault per failed Thread. Blocked Threads remain ineligible for claims; pass `{ threadId }` to recover only a selected Thread.

  `SubmissionLedger.scanNonterminal` now emits control-only `SubmissionWorkItem` entries. Use `lookup` or `loadRecoverySnapshot` for selected execution payloads.

- [#558](https://github.com/danieljvdm/effect-agent/pull/558) [`6716f8c`](https://github.com/danieljvdm/effect-agent/commit/6716f8c5915fee466c89d9d82159fd8f2b67ece4) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Require Effect rc.116 and replace the local decision and TypeSafe APIs with native `Decision`, `DecisionModel`, and `@effect/ai-typesafe`, retaining `AutoModel` for thread selection.

  BEHAVIOR CHANGE: Import decisions from `effect/unstable/ai` and configure TypeSafe with `TypeSafeClient.layerConfig()`; AutoModel requires at least two profiles, writes version 2 selection records, and rejects version 1 records without reselection or mutation. Retain the previous runtime for active version 1 threads or explicitly upgrade their records in your storage adapter; native probability sums must be within `1e-6` of 1.

- Updated dependencies [[`ab5030d`](https://github.com/danieljvdm/effect-agent/commit/ab5030d9814a5c47f6facfdf89fe5799bdba6b00), [`6716f8c`](https://github.com/danieljvdm/effect-agent/commit/6716f8c5915fee466c89d9d82159fd8f2b67ece4)]:
  - effect-agent@0.1.0-beta.112

## 0.1.0-beta.111

### Patch Changes

- Updated dependencies [[`b2cf08c`](https://github.com/danieljvdm/effect-agent/commit/b2cf08c14d3c455990724fb30062bdd5544dcabb)]:
  - effect-agent@0.1.0-beta.111

## 0.1.0-beta.110

### Patch Changes

- Updated dependencies [[`c2ae9e7`](https://github.com/danieljvdm/effect-agent/commit/c2ae9e777766fba0e14e8a472bc833d2122c2b10), [`a1957c4`](https://github.com/danieljvdm/effect-agent/commit/a1957c457777e7f8eeb7b51ab8833f41593c3ecf), [`2582969`](https://github.com/danieljvdm/effect-agent/commit/25829699c09a4cc862b650e4e30e5edc0fbb4fc0)]:
  - effect-agent@0.1.0-beta.110

## 0.1.0-beta.109

### Patch Changes

- Updated dependencies [[`cdbe786`](https://github.com/danieljvdm/effect-agent/commit/cdbe786861e9ba10ecb1dccf3b26f47170a8245e)]:
  - effect-agent@0.1.0-beta.109

## 0.1.0-beta.108

### Patch Changes

- Updated dependencies [[`92bd9e2`](https://github.com/danieljvdm/effect-agent/commit/92bd9e26c181c07f84371a372d8885cd4db4667a)]:
  - effect-agent@0.1.0-beta.108

## 0.1.0-beta.107

### Patch Changes

- Updated dependencies [[`cfb6e1e`](https://github.com/danieljvdm/effect-agent/commit/cfb6e1e04b9e80d276f918f29c369cddec5b917c)]:
  - effect-agent@0.1.0-beta.107

## 0.1.0-beta.106

### Patch Changes

- Updated dependencies [[`992d062`](https://github.com/danieljvdm/effect-agent/commit/992d062a095995bd8f328a01cc784b6a9a7ffc72)]:
  - effect-agent@0.1.0-beta.106

## 0.1.0-beta.105

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.105

## 0.1.0-beta.104

### Patch Changes

- [#530](https://github.com/danieljvdm/effect-agent/pull/530) [`caf7e7e`](https://github.com/danieljvdm/effect-agent/commit/caf7e7ea69448fb820f9e95cffe480cbb458d500) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Preserve each invocation's tracing context and sampling decision when running registered attempts or preparing reports. Remove per-poll, digest, and response-part helper spans while retaining operation boundaries and errors, and allow hosts to use effect-cf 0.45.

- Updated dependencies [[`caf7e7e`](https://github.com/danieljvdm/effect-agent/commit/caf7e7ea69448fb820f9e95cffe480cbb458d500)]:
  - effect-agent@0.1.0-beta.104

## 0.1.0-beta.103

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.103

## 0.1.0-beta.102

### Patch Changes

- Updated dependencies [[`be0dcaf`](https://github.com/danieljvdm/effect-agent/commit/be0dcafb69e0641d8b82ff174fee53a53e367f18)]:
  - effect-agent@0.1.0-beta.102

## 0.1.0-beta.101

### Patch Changes

- [#517](https://github.com/danieljvdm/effect-agent/pull/517) [`6a4f4f8`](https://github.com/danieljvdm/effect-agent/commit/6a4f4f870fe87ebb0d3cc76905dcadd77c9a29ef) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Expose bounded outstanding-operation and pending-delivery reads, exact canonical record locators, and native worker/peer admission lookups. Retain uncertain external outcomes after abort and retire worker inputs only after their effects are resolved.

- Updated dependencies [[`6a4f4f8`](https://github.com/danieljvdm/effect-agent/commit/6a4f4f870fe87ebb0d3cc76905dcadd77c9a29ef)]:
  - effect-agent@0.1.0-beta.101

## 0.1.0-beta.100

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.100

## 0.1.0-beta.99

### Patch Changes

- Updated dependencies [[`e1f06bb`](https://github.com/danieljvdm/effect-agent/commit/e1f06bbd3f66478c9223c5888696cd8c6e75fc37)]:
  - effect-agent@0.1.0-beta.99

## 0.1.0-beta.98

### Patch Changes

- [#507](https://github.com/danieljvdm/effect-agent/pull/507) [`95c962f`](https://github.com/danieljvdm/effect-agent/commit/95c962f8ee45c35f877d0bb21f82d4f6bac6759c) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Continue accepted requests with current Agent bindings, retaining original operations and outcomes while allowing later input around unknown work under one Thread lease. BEHAVIOR CHANGE: replace historical binding manifests with per-operation replay versions and deploy matching runtime and storage packages together.

- Updated dependencies [[`95c962f`](https://github.com/danieljvdm/effect-agent/commit/95c962f8ee45c35f877d0bb21f82d4f6bac6759c)]:
  - effect-agent@0.1.0-beta.98

## 0.1.0-beta.97

### Patch Changes

- Updated dependencies [[`385f119`](https://github.com/danieljvdm/effect-agent/commit/385f1197eb41e8114c5daf5b6763824450095cf5)]:
  - effect-agent@0.1.0-beta.97

## 0.1.0-beta.96

### Patch Changes

- Updated dependencies [[`771498b`](https://github.com/danieljvdm/effect-agent/commit/771498b1952794b8f2f19d1e35b604937bffcc3c)]:
  - effect-agent@0.1.0-beta.96

## 0.1.0-beta.95

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.95

## 0.1.0-beta.94

### Patch Changes

- Updated dependencies [[`373d188`](https://github.com/danieljvdm/effect-agent/commit/373d18828f2fc2851614cf2612c5e71e91075c88), [`bbb709c`](https://github.com/danieljvdm/effect-agent/commit/bbb709c9beff0b8f2e6b67d05e0f8223a7cb6f93)]:
  - effect-agent@0.1.0-beta.94

## 0.1.0-beta.93

### Patch Changes

- Updated dependencies [[`319c156`](https://github.com/danieljvdm/effect-agent/commit/319c156be5a85a2d490cf79531f94591881436f8)]:
  - effect-agent@0.1.0-beta.93

## 0.1.0-beta.92

### Patch Changes

- [#487](https://github.com/danieljvdm/effect-agent/pull/487) [`054b1c3`](https://github.com/danieljvdm/effect-agent/commit/054b1c3a7e7a6571fc82caedc4ae8835c5aacfb4) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Require Effect rc.115 across the packages and effect-cf 0.43.0 for Cloudflare hosts.

- Updated dependencies [[`054b1c3`](https://github.com/danieljvdm/effect-agent/commit/054b1c3a7e7a6571fc82caedc4ae8835c5aacfb4)]:
  - effect-agent@0.1.0-beta.92

## 0.1.0-beta.91

### Patch Changes

- Updated dependencies [[`b60b07e`](https://github.com/danieljvdm/effect-agent/commit/b60b07e307dc366637f5247fb788b24b17c554eb)]:
  - effect-agent@0.1.0-beta.91

## 0.1.0-beta.90

### Patch Changes

- Updated dependencies []:
  - effect-agent@0.1.0-beta.90

## 0.1.0-beta.89

### Patch Changes

- Updated dependencies [[`983a558`](https://github.com/danieljvdm/effect-agent/commit/983a558703a187285ff9c900792defc8f15984a1)]:
  - effect-agent@0.1.0-beta.89

## 0.1.0-beta.88

### Patch Changes

- Updated dependencies [[`5e24e87`](https://github.com/danieljvdm/effect-agent/commit/5e24e8782203aef836c8b4ba49e72468d7d510b1)]:
  - effect-agent@0.1.0-beta.88

## 0.1.0-beta.87

### Patch Changes

- Updated dependencies [[`0be6edf`](https://github.com/danieljvdm/effect-agent/commit/0be6edfa8c73822f59184e6177a265c56c3ac1cd)]:
  - effect-agent@0.1.0-beta.87

## 0.1.0-beta.86

### Minor Changes

- [#466](https://github.com/danieljvdm/effect-agent/pull/466) [`6560df2`](https://github.com/danieljvdm/effect-agent/commit/6560df20d900627d28d745ea11e9759774bb9cf0) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Consolidate agent definitions, execution, capabilities, and sandbox contracts into `effect-agent`, and use kebab-case public module paths across framework packages.

  BEHAVIOR CHANGE: Replace `@effect-agent/core`, `@effect-agent/engine`, `@effect-agent/capabilities`, and `@effect-agent/sandbox` dependencies with `effect-agent`; migrate direct imports such as `effect-agent/AgentRuntime` to `effect-agent/agent-runtime` and upgrade framework packages together.

### Patch Changes

- Updated dependencies [[`1112b1b`](https://github.com/danieljvdm/effect-agent/commit/1112b1bfb388be600c9326737d10608660698ef3), [`6560df2`](https://github.com/danieljvdm/effect-agent/commit/6560df20d900627d28d745ea11e9759774bb9cf0), [`6560df2`](https://github.com/danieljvdm/effect-agent/commit/6560df20d900627d28d745ea11e9759774bb9cf0), [`6560df2`](https://github.com/danieljvdm/effect-agent/commit/6560df20d900627d28d745ea11e9759774bb9cf0)]:
  - effect-agent@0.1.0-beta.86

## 0.1.0-beta.85

### Minor Changes

- [#459](https://github.com/danieljvdm/effect-agent/pull/459) [`eab5b7c`](https://github.com/danieljvdm/effect-agent/commit/eab5b7c0ea2c52bf81e947253a8387a4b1e78c9d) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Opt into durable typed parent completion messages with `Subagent.background(Research, { start: true, followUp: true, reportToParent: true })`, without an application input union, mapper, or reporting registration. Pass a custom reporting descriptor as `reportToParent` when an application-specific input format is needed.

- [#459](https://github.com/danieljvdm/effect-agent/pull/459) [`eab5b7c`](https://github.com/danieljvdm/effect-agent/commit/eab5b7c0ea2c52bf81e947253a8387a4b1e78c9d) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Accept Agent definitions directly in background subagent tools and declare typed intermediate updates on Agents. Deliver opted-in worker findings to the parent before completion, with durable retention, ordering, and bounded backpressure.

### Patch Changes

- Updated dependencies [[`eab5b7c`](https://github.com/danieljvdm/effect-agent/commit/eab5b7c0ea2c52bf81e947253a8387a4b1e78c9d), [`eab5b7c`](https://github.com/danieljvdm/effect-agent/commit/eab5b7c0ea2c52bf81e947253a8387a4b1e78c9d)]:
  - @effect-agent/core@0.1.0-beta.85
  - @effect-agent/thread@0.1.0-beta.85

## 0.1.0-beta.84

### Patch Changes

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.84
  - @effect-agent/thread@0.1.0-beta.84

## 0.1.0-beta.83

### Patch Changes

- Updated dependencies [[`d349fa1`](https://github.com/danieljvdm/effect-agent/commit/d349fa181bb3ecc88823aeef4ae9075a12d21f1f)]:
  - @effect-agent/thread@0.1.0-beta.83
  - @effect-agent/core@0.1.0-beta.83

## 0.1.0-beta.82

### Patch Changes

- Updated dependencies [[`c7fb67c`](https://github.com/danieljvdm/effect-agent/commit/c7fb67c0607f9a7e7a31e4f90ba3b20c7e6079aa)]:
  - @effect-agent/thread@0.1.0-beta.82
  - @effect-agent/core@0.1.0-beta.82

## 0.1.0-beta.81

### Patch Changes

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.81
  - @effect-agent/thread@0.1.0-beta.81

## 0.1.0-beta.80

### Patch Changes

- [#440](https://github.com/danieljvdm/effect-agent/pull/440) [`227b5e8`](https://github.com/danieljvdm/effect-agent/commit/227b5e8a98ce4d1b303bacbeaf35c15ff45f6c75) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Host multiple logical Threads inside an application Durable Object using its existing SQL client and one shared alarm, with addressed controls, recovery across local lanes, and isolated native migration history. **BEHAVIOR CHANGE:** Define custom `ThreadObjectNamespace` services with `get(threadId)` to resolve each logical endpoint.

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.80
  - @effect-agent/thread@0.1.0-beta.80

## 0.1.0-beta.79

### Patch Changes

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.79
  - @effect-agent/thread@0.1.0-beta.79

## 0.1.0-beta.78

### Patch Changes

- [#426](https://github.com/danieljvdm/effect-agent/pull/426) [`b8bae94`](https://github.com/danieljvdm/effect-agent/commit/b8bae94a03ffa5bec9e01a4ea779993512ca19ac) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add authorized, bounded exact-key current document reads through `CloudflareMemoryClient.get`, returning explicit absence or withdrawal tombstones while preserving typed access, storage, and transport failures.

- Updated dependencies [[`301ead3`](https://github.com/danieljvdm/effect-agent/commit/301ead3c88dbd5b6fc40e31e53f11745235d3977), [`84fe655`](https://github.com/danieljvdm/effect-agent/commit/84fe65580c35a91707eda809b7e47d90402179a9), [`c8163c1`](https://github.com/danieljvdm/effect-agent/commit/c8163c14194b256653db98821c58c493bdebe21a)]:
  - @effect-agent/thread@0.1.0-beta.78
  - @effect-agent/core@0.1.0-beta.78

## 0.1.0-beta.77

### Patch Changes

- Updated dependencies [[`84d6684`](https://github.com/danieljvdm/effect-agent/commit/84d66844e24e7fbdc5dc3f54a5d3a7a6127cdd99)]:
  - @effect-agent/core@0.1.0-beta.77
  - @effect-agent/thread@0.1.0-beta.77

## 0.1.0-beta.76

### Patch Changes

- Updated dependencies [[`3eef297`](https://github.com/danieljvdm/effect-agent/commit/3eef297d2343989a830d5d2b88e0b863b54c91fd)]:
  - @effect-agent/core@0.1.0-beta.76
  - @effect-agent/thread@0.1.0-beta.76

## 0.1.0-beta.75

### Patch Changes

- Updated dependencies [[`71afa3d`](https://github.com/danieljvdm/effect-agent/commit/71afa3d64f1cef889b46bea6a352d4e6f8446e32)]:
  - @effect-agent/core@0.1.0-beta.75
  - @effect-agent/thread@0.1.0-beta.75

## 0.1.0-beta.74

### Patch Changes

- Updated dependencies [[`cf10ec3`](https://github.com/danieljvdm/effect-agent/commit/cf10ec32e2d94402d417b05358bf96715e8c5401)]:
  - @effect-agent/core@0.1.0-beta.74
  - @effect-agent/thread@0.1.0-beta.74

## 0.1.0-beta.73

### Patch Changes

- Updated dependencies [[`da6971d`](https://github.com/danieljvdm/effect-agent/commit/da6971d450c7ed73b88c8ae74ac8376aee6c1254)]:
  - @effect-agent/core@0.1.0-beta.73
  - @effect-agent/thread@0.1.0-beta.73

## 0.1.0-beta.72

### Patch Changes

- Updated dependencies [[`08571ea`](https://github.com/danieljvdm/effect-agent/commit/08571eacf1483fbc0008106e6753138ad75eb011)]:
  - @effect-agent/core@0.1.0-beta.72
  - @effect-agent/thread@0.1.0-beta.72

## 0.1.0-beta.71

### Patch Changes

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.71
  - @effect-agent/thread@0.1.0-beta.71

## 0.1.0-beta.70

### Patch Changes

- [#397](https://github.com/danieljvdm/effect-agent/pull/397) [`3230353`](https://github.com/danieljvdm/effect-agent/commit/323035380f8296fc731a224f79f2717724b7f889) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Index unfinished submissions and seek between recovery scan pages with an automatic data-preserving storage upgrade. Replay settled outcomes without acquiring a write transaction.

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.70
  - @effect-agent/thread@0.1.0-beta.70

## 0.1.0-beta.69

### Patch Changes

- Updated dependencies [[`e37a126`](https://github.com/danieljvdm/effect-agent/commit/e37a12613f25225c3ae8544dc384f4f7da4adc03), [`f497de2`](https://github.com/danieljvdm/effect-agent/commit/f497de24ad24ba12b2eebf29f4473b4b89f90158), [`9c98161`](https://github.com/danieljvdm/effect-agent/commit/9c98161d5a1026f2dc3d0fb395ea4a0bf6323fdd)]:
  - @effect-agent/core@0.1.0-beta.69
  - @effect-agent/thread@0.1.0-beta.69

## 0.1.0-beta.68

### Patch Changes

- Updated dependencies [[`4ca6361`](https://github.com/danieljvdm/effect-agent/commit/4ca6361c2085b5b77d1835c2b61ca1e67d2f8e6c)]:
  - @effect-agent/thread@0.1.0-beta.68
  - @effect-agent/core@0.1.0-beta.68

## 0.1.0-beta.67

### Patch Changes

- Updated dependencies [[`8c0fe3b`](https://github.com/danieljvdm/effect-agent/commit/8c0fe3bf4f5a2ff84bd3ae6a44abd18b89f6bc1f)]:
  - @effect-agent/thread@0.1.0-beta.67
  - @effect-agent/core@0.1.0-beta.67

## 0.1.0-beta.66

### Patch Changes

- Updated dependencies [[`05f105d`](https://github.com/danieljvdm/effect-agent/commit/05f105dba7ee6ea5d605ef41bb39db913dc08254)]:
  - @effect-agent/thread@0.1.0-beta.66
  - @effect-agent/core@0.1.0-beta.66

## 0.1.0-beta.65

### Patch Changes

- Updated dependencies [[`4d8a33a`](https://github.com/danieljvdm/effect-agent/commit/4d8a33a82ebae221bcb62e9cec4d53a0e76f6bd8)]:
  - @effect-agent/thread@0.1.0-beta.65
  - @effect-agent/core@0.1.0-beta.65

## 0.1.0-beta.64

### Patch Changes

- [#380](https://github.com/danieljvdm/effect-agent/pull/380) [`620d7d3`](https://github.com/danieljvdm/effect-agent/commit/620d7d38dd94b95c29d2e07a79b445a6fbccd648) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Resume durable runs from disposable recovery checkpoints while preserving canonical side-effect obligations and cumulative accounting. Support up to 131,072 canonical records in storage, exports, and verification, with preserving upgrades for supported SQLite and Durable Object stores.

- Updated dependencies [[`620d7d3`](https://github.com/danieljvdm/effect-agent/commit/620d7d38dd94b95c29d2e07a79b445a6fbccd648), [`a5bcce2`](https://github.com/danieljvdm/effect-agent/commit/a5bcce2bcb8683735284b24dd026391237cf70d9)]:
  - @effect-agent/core@0.1.0-beta.64
  - @effect-agent/thread@0.1.0-beta.64

## 0.1.0-beta.63

### Patch Changes

- Updated dependencies [[`d0f36bf`](https://github.com/danieljvdm/effect-agent/commit/d0f36bfc21e821fcc34caacf3c39f1e904a5d1c9)]:
  - @effect-agent/thread@0.1.0-beta.63
  - @effect-agent/core@0.1.0-beta.63

## 0.1.0-beta.62

### Patch Changes

- Updated dependencies [[`46e8ad2`](https://github.com/danieljvdm/effect-agent/commit/46e8ad22fa9f436ce155a6696ddf8e11cec2931c)]:
  - @effect-agent/thread@0.1.0-beta.62
  - @effect-agent/core@0.1.0-beta.62

## 0.1.0-beta.61

### Patch Changes

- Updated dependencies [[`21431ae`](https://github.com/danieljvdm/effect-agent/commit/21431ae6cacd78e6330b1017c2768f4f9c347b7a)]:
  - @effect-agent/core@0.1.0-beta.61
  - @effect-agent/thread@0.1.0-beta.61

## 0.1.0-beta.60

### Patch Changes

- Updated dependencies [[`bed4e71`](https://github.com/danieljvdm/effect-agent/commit/bed4e7170ab2d9b2ef3fbf3c7c3a8fa16e0d803d)]:
  - @effect-agent/thread@0.1.0-beta.60
  - @effect-agent/core@0.1.0-beta.60

## 0.1.0-beta.59

### Patch Changes

- Updated dependencies [[`cb1d297`](https://github.com/danieljvdm/effect-agent/commit/cb1d297d3464850b5e4645a0d3b3a5062a1ba71b)]:
  - @effect-agent/core@0.1.0-beta.59
  - @effect-agent/thread@0.1.0-beta.59

## 0.1.0-beta.58

### Patch Changes

- Updated dependencies [[`daca525`](https://github.com/danieljvdm/effect-agent/commit/daca52585983bb90b6c43a29e4a44a28c8de1743)]:
  - @effect-agent/thread@0.1.0-beta.58
  - @effect-agent/core@0.1.0-beta.58

## 0.1.0-beta.57

### Minor Changes

- [#358](https://github.com/danieljvdm/effect-agent/pull/358) [`4ff21e2`](https://github.com/danieljvdm/effect-agent/commit/4ff21e2a4c3735be34955e7d5caf64f623d33f81) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Deliver typed peer messages and worker reports independently of active agent runs, with frozen input, bounded retries, and separate acceptance and processing status. Recover delivery through scoped Node polling and Cloudflare alarms while preserving existing thread data on supported storage upgrades.

### Patch Changes

- Updated dependencies [[`4ff21e2`](https://github.com/danieljvdm/effect-agent/commit/4ff21e2a4c3735be34955e7d5caf64f623d33f81), [`4ff21e2`](https://github.com/danieljvdm/effect-agent/commit/4ff21e2a4c3735be34955e7d5caf64f623d33f81)]:
  - @effect-agent/core@0.1.0-beta.57
  - @effect-agent/thread@0.1.0-beta.57

## 0.1.0-beta.56

### Patch Changes

- Updated dependencies []:
  - @effect-agent/thread@0.1.0-beta.56
  - @effect-agent/core@0.1.0-beta.56

## 0.1.0-beta.55

### Patch Changes

- Updated dependencies [[`2259fc0`](https://github.com/danieljvdm/effect-agent/commit/2259fc05eec3bfac2a92a8d055953f3482e54735)]:
  - @effect-agent/thread@0.1.0-beta.55
  - @effect-agent/core@0.1.0-beta.55

## 0.1.0-beta.54

### Patch Changes

- [#353](https://github.com/danieljvdm/effect-agent/pull/353) [`e9c7591`](https://github.com/danieljvdm/effect-agent/commit/e9c75913024f09b74cdbb1bd4f25b15c87acf06e) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Keep admission identities and applied input markers consistent across storage adapters, and reject checkpoints whose payload disagrees with stored metadata. Read SQLite recovery snapshots without acquiring a write lock.

- Updated dependencies [[`e9c7591`](https://github.com/danieljvdm/effect-agent/commit/e9c75913024f09b74cdbb1bd4f25b15c87acf06e), [`e9c7591`](https://github.com/danieljvdm/effect-agent/commit/e9c75913024f09b74cdbb1bd4f25b15c87acf06e)]:
  - @effect-agent/core@0.1.0-beta.54
  - @effect-agent/thread@0.1.0-beta.54

## 0.1.0-beta.53

### Patch Changes

- [#347](https://github.com/danieljvdm/effect-agent/pull/347) [`6b4839f`](https://github.com/danieljvdm/effect-agent/commit/6b4839f6ab14adcf82c72159152ab5fe2a946f97) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Upgrade supported beta49/beta50 persistent stores in place while preserving pending work, canonical history, receipts, and alarm state. Preserve unknown historical occurrence times when replaying retained events.

- Updated dependencies [[`d93903e`](https://github.com/danieljvdm/effect-agent/commit/d93903ec923da7a9841b5ab1a72bba5c0a0fb34b), [`6b4839f`](https://github.com/danieljvdm/effect-agent/commit/6b4839f6ab14adcf82c72159152ab5fe2a946f97)]:
  - @effect-agent/thread@0.1.0-beta.53
  - @effect-agent/core@0.1.0-beta.53

## 0.1.0-beta.52

### Patch Changes

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.52
  - @effect-agent/thread@0.1.0-beta.52

## 0.1.0-beta.51

### Patch Changes

- [#341](https://github.com/danieljvdm/effect-agent/pull/341) [`75898ae`](https://github.com/danieljvdm/effect-agent/commit/75898aef60b09945d90bfe5674b5153edb0717eb) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add revisioned subscription management, bounded event retention, and explicit recovery of parked admissions. Fence fresh destination admission by host policy and retain one unsettled submission per optional admission group until canonical settlement.

  BEHAVIOR CHANGE: Reset incompatible development storage and update custom stores for required configuration revisions and retry generations.

- Updated dependencies [[`75898ae`](https://github.com/danieljvdm/effect-agent/commit/75898aef60b09945d90bfe5674b5153edb0717eb)]:
  - @effect-agent/thread@0.1.0-beta.51
  - @effect-agent/core@0.1.0-beta.51

## 0.1.0-beta.50

### Patch Changes

- Updated dependencies [[`207e910`](https://github.com/danieljvdm/effect-agent/commit/207e9108d25f25a204324b0f6217fea89de569cf), [`0438a7b`](https://github.com/danieljvdm/effect-agent/commit/0438a7b9c58869a91870d3df44dc163ec790a929), [`207e910`](https://github.com/danieljvdm/effect-agent/commit/207e9108d25f25a204324b0f6217fea89de569cf)]:
  - @effect-agent/thread@0.1.0-beta.50
  - @effect-agent/core@0.1.0-beta.50

## 0.1.0-beta.49

### Patch Changes

- [#327](https://github.com/danieljvdm/effect-agent/pull/327) [`b285e5b`](https://github.com/danieljvdm/effect-agent/commit/b285e5b06a52ac7fc4e3c7fc0ff232650e33857f) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Poll durable abort intent without loading unrelated recovery state. Implement `SubmissionLedger.readAbortIntent` in custom ledger adapters.

- Updated dependencies [[`b285e5b`](https://github.com/danieljvdm/effect-agent/commit/b285e5b06a52ac7fc4e3c7fc0ff232650e33857f), [`b285e5b`](https://github.com/danieljvdm/effect-agent/commit/b285e5b06a52ac7fc4e3c7fc0ff232650e33857f), [`b285e5b`](https://github.com/danieljvdm/effect-agent/commit/b285e5b06a52ac7fc4e3c7fc0ff232650e33857f)]:
  - @effect-agent/thread@0.1.0-beta.49
  - @effect-agent/core@0.1.0-beta.49

## 0.1.0-beta.48

### Patch Changes

- [#321](https://github.com/danieljvdm/effect-agent/pull/321) [`e640747`](https://github.com/danieljvdm/effect-agent/commit/e6407479ae233527685928bead040dbfe5153a22) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Stream durable history and bound Cloudflare journal read payloads while removing unused startup modules and temporary encodings. Bound alarm execution time and let durable runs yield between committed turns while preserving recovery and original run budgets.

- [#322](https://github.com/danieljvdm/effect-agent/pull/322) [`8899bdb`](https://github.com/danieljvdm/effect-agent/commit/8899bdbcbbd16c5b7f9981564939f64729b73015) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Keep SQL memory admission work bounded as retained history grows, charge replacements by their byte delta, and preserve existing exact-result receipts. Add optional withdrawal capacity reserves within hard storage limits; deploy exclusively upgraded writers before relying on reserves.

- Updated dependencies [[`e640747`](https://github.com/danieljvdm/effect-agent/commit/e6407479ae233527685928bead040dbfe5153a22), [`8899bdb`](https://github.com/danieljvdm/effect-agent/commit/8899bdbcbbd16c5b7f9981564939f64729b73015)]:
  - @effect-agent/thread@0.1.0-beta.48
  - @effect-agent/core@0.1.0-beta.48

## 0.1.0-beta.47

### Patch Changes

- Updated dependencies [[`e6ff3bc`](https://github.com/danieljvdm/effect-agent/commit/e6ff3bcd1b5ce0f2348de668853482ba9d5e126b)]:
  - @effect-agent/core@0.1.0-beta.47
  - @effect-agent/thread@0.1.0-beta.47

## 0.1.0-beta.46

### Minor Changes

- [#313](https://github.com/danieljvdm/effect-agent/pull/313) [`c1a6e6a`](https://github.com/danieljvdm/effect-agent/commit/c1a6e6a915be73a49b2c266e2df74256f44c25e2) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Import module namespaces from package roots, or import declarations from their explicit PascalCase module paths, following the package map's migration examples. Discard unused modules from audited packages when bundling consumers.
  BEHAVIOR CHANGE: Replace flat declaration imports, lowercase aggregate paths, cross-package aliases, and internal helper imports with their documented owning modules; use `MemoryThreadStoreLive` instead of `MemoryStorageLive`.

### Patch Changes

- Updated dependencies [[`c1a6e6a`](https://github.com/danieljvdm/effect-agent/commit/c1a6e6a915be73a49b2c266e2df74256f44c25e2), [`cebe728`](https://github.com/danieljvdm/effect-agent/commit/cebe728685cf9f45c1d9579273222a865bb8109d)]:
  - @effect-agent/core@0.1.0-beta.46
  - @effect-agent/thread@0.1.0-beta.46

## 0.1.0-beta.45

### Patch Changes

- Updated dependencies [[`c8812c2`](https://github.com/danieljvdm/effect-agent/commit/c8812c221004bfbeded7a56a03f13102e282f4e0)]:
  - @effect-agent/thread@0.1.0-beta.45
  - @effect-agent/core@0.1.0-beta.45

## 0.1.0-beta.44

### Patch Changes

- [#307](https://github.com/danieljvdm/effect-agent/pull/307) [`f8365ee`](https://github.com/danieljvdm/effect-agent/commit/f8365eee4048076ced0a79b9149efc29297b7c41) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Upgrade to Effect rc.112 and `effect-cf` 0.40.0 while preserving MCP transports and Cloudflare host behavior.

  BEHAVIOR CHANGE: Upgrade Effect and its provider/platform/SQL packages to rc.112 or a compatible version. In Cloudflare hosts, provide `effect-cf@^0.40.0` and enable `nodejs_compat` for its async context support.

- Updated dependencies [[`f8365ee`](https://github.com/danieljvdm/effect-agent/commit/f8365eee4048076ced0a79b9149efc29297b7c41)]:
  - @effect-agent/core@0.1.0-beta.44
  - @effect-agent/thread@0.1.0-beta.44

## 0.1.0-beta.43

### Patch Changes

- Updated dependencies [[`361c643`](https://github.com/danieljvdm/effect-agent/commit/361c643bfd1ac40095bc1d63d4d84c5a0afbf3d0)]:
  - @effect-agent/thread@0.1.0-beta.43
  - @effect-agent/core@0.1.0-beta.43

## 0.1.0-beta.42

### Patch Changes

- Updated dependencies []:
  - @effect-agent/core@0.1.0-beta.42
  - @effect-agent/thread@0.1.0-beta.42

## 0.1.0-beta.41

### Minor Changes

- [#284](https://github.com/danieljvdm/effect-agent/pull/284) [`e21d6da`](https://github.com/danieljvdm/effect-agent/commit/e21d6da596b97c98ace533c3fa42fe9767d127e1) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add optional namespace-owned Cloudflare memory with bounded batch recall, authoritative semantic-candidate validation, and durable conditional writes shared across Threads. Limit semantic recall output with `maxOutputBytes`, counting repeated attribution and metadata.

  BEHAVIOR CHANGE: Construct access and document scopes with `MemoryScope.make` or decode them with its Schema; Cloudflare memory clients require the existing branded `Principal`, capped at 256 characters.

  BEHAVIOR CHANGE: Replace `recallMemory` with `Memory.recall` for multi-source composition, or use `client.recall(candidates, limits)` for a bound Cloudflare memory client. The old function is removed without an alias.

### Patch Changes

- Updated dependencies [[`e21d6da`](https://github.com/danieljvdm/effect-agent/commit/e21d6da596b97c98ace533c3fa42fe9767d127e1), [`edfa7dc`](https://github.com/danieljvdm/effect-agent/commit/edfa7dc6693dea2a84366f5053826ffa87f7c587)]:
  - @effect-agent/core@0.1.0-beta.41
  - @effect-agent/thread@0.1.0-beta.41

## 0.1.0-beta.40

### Patch Changes

- Updated dependencies [[`720e6d9`](https://github.com/danieljvdm/effect-agent/commit/720e6d952cf14cf61a6550c01473938fd46a1e74), [`720e6d9`](https://github.com/danieljvdm/effect-agent/commit/720e6d952cf14cf61a6550c01473938fd46a1e74), [`018f1ad`](https://github.com/danieljvdm/effect-agent/commit/018f1ad8455a0075b9cf764f85fe9b6972f07eb7), [`018f1ad`](https://github.com/danieljvdm/effect-agent/commit/018f1ad8455a0075b9cf764f85fe9b6972f07eb7)]:
  - @effect-agent/thread@0.1.0-beta.40

## 0.1.0-beta.39

### Minor Changes

- [#241](https://github.com/danieljvdm/effect-agent/pull/241) [`dd85dc0`](https://github.com/danieljvdm/effect-agent/commit/dd85dc07e2513e2ec56316fd7609e137d6c3f6fa) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add durable once and continuous event subscriptions that deliver Schema-defined input through ordinary Thread admission. Provide owner-scoped management Tools and a GitHub workflow run completion source with missed-webhook reconciliation.

  BEHAVIOR CHANGE: Reset incompatible private-development SQLite databases before opening them with storage version 6.

- [#249](https://github.com/danieljvdm/effect-agent/pull/249) [`f8de2d8`](https://github.com/danieljvdm/effect-agent/commit/f8de2d8a022e81eac9c357b361dd567fb65ac239) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Import specialized testing utilities and fixtures from their documented subpaths, and use failpoint controls from `/testing` with `TestControl.layer` in place of `Failpoint.layerTest`; keep migration loaders internal.
  Import Browser Run adapters from their dedicated Cloudflare subpaths and install `@cloudflare/puppeteer` explicitly when using `/interactive-browser`.

- [#252](https://github.com/danieljvdm/effect-agent/pull/252) [`0d88d90`](https://github.com/danieljvdm/effect-agent/commit/0d88d90443e7d35e34799f4458d274fde99e0859) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Provide canonical thread history to `AgentRuntime.run`, `start`, and `stream` through `PersistentHistory.layer` without admitting durable work. Make checkpoint storage an optional `ThreadStore.checkpoints` capability.

  BEHAVIOR CHANGE: Provide `ThreadHistory.layerTransient` for transient execution or `PersistentHistory.layer` with a ThreadStore for retained history. Use `store.checkpoints.save` and `store.checkpoints.load` after checking capability availability. `UserInputRecorded.submissionId` is present only for durably accepted input.

- [#263](https://github.com/danieljvdm/effect-agent/pull/263) [`95865d7`](https://github.com/danieljvdm/effect-agent/commit/95865d78f55546d42f562f2f13509bbfc198c091) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Rename `@effect-agent/session` to `@effect-agent/thread` and rename the Conversation framework API to Thread.

  BEHAVIOR CHANGE: Rename Conversation identifiers, fields, record families and tags, and the durable-admin `--conversation` selector to their Thread equivalents. Reset incompatible alpha storage before upgrading.

### Patch Changes

- [#256](https://github.com/danieljvdm/effect-agent/pull/256) [`ac70e21`](https://github.com/danieljvdm/effect-agent/commit/ac70e212c7d9741ce48bd9b2a4dbd355f9dac72e) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Declare `effect` as a required `^4.0.0-rc.111` peer across all public packages so they share the application's runtime and accept compatible upgrades. Keep `effect` in application dependencies at a version satisfying the framework's and providers' peer ranges.

- Updated dependencies [[`e6d05f5`](https://github.com/danieljvdm/effect-agent/commit/e6d05f51783035cec4f99247de2f064e730770ca), [`34ca82e`](https://github.com/danieljvdm/effect-agent/commit/34ca82e86191bc85229bd32886b8cfaf9a2edce9), [`dd85dc0`](https://github.com/danieljvdm/effect-agent/commit/dd85dc07e2513e2ec56316fd7609e137d6c3f6fa), [`f4f37c3`](https://github.com/danieljvdm/effect-agent/commit/f4f37c37fa1b650341c6e18ee3a22cd6f518bfd2), [`e0aa7d9`](https://github.com/danieljvdm/effect-agent/commit/e0aa7d9442ca2ec62df8195a2f9cce7b52af5257), [`7bab6c0`](https://github.com/danieljvdm/effect-agent/commit/7bab6c053b01398a0f1898374103997da6550268), [`f8de2d8`](https://github.com/danieljvdm/effect-agent/commit/f8de2d8a022e81eac9c357b361dd567fb65ac239), [`0d88d90`](https://github.com/danieljvdm/effect-agent/commit/0d88d90443e7d35e34799f4458d274fde99e0859), [`95865d7`](https://github.com/danieljvdm/effect-agent/commit/95865d78f55546d42f562f2f13509bbfc198c091), [`655bf5f`](https://github.com/danieljvdm/effect-agent/commit/655bf5f217dce1865c97ce613246c27846bfaf8a), [`ac70e21`](https://github.com/danieljvdm/effect-agent/commit/ac70e212c7d9741ce48bd9b2a4dbd355f9dac72e), [`dd85dc0`](https://github.com/danieljvdm/effect-agent/commit/dd85dc07e2513e2ec56316fd7609e137d6c3f6fa), [`dd85dc0`](https://github.com/danieljvdm/effect-agent/commit/dd85dc07e2513e2ec56316fd7609e137d6c3f6fa)]:
  - @effect-agent/thread@0.1.0-beta.39

## 0.1.0-beta.38

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.38

## 0.1.0-beta.37

### Minor Changes

- [#212](https://github.com/danieljvdm/effect-agent/pull/212) [`242b601`](https://github.com/danieljvdm/effect-agent/commit/242b601c6d14c3448c2a3acdc28b97b48e27cf92) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add durable schedules for typed Agent input with owner authorization, one-shot, interval and cron timing, and recovery through ordinary Submission admission on Node and Cloudflare.

  BEHAVIOR CHANGE: Reset older private-development SQLite databases for storage version 5, and provide `effect-cf ^0.37.0` to Cloudflare hosts.

### Patch Changes

- [#218](https://github.com/danieljvdm/effect-agent/pull/218) [`b43cf38`](https://github.com/danieljvdm/effect-agent/commit/b43cf38093f716cefc998241183ca2059ee83fe0) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Separate scheduling management from driver authority, expose explicit public status, and fix DST delivery, failed-record starvation, and repeated resume. Allow positive host interval minimums and release operational capacity when schedules finish while retaining creation replay guarantees.

  BEHAVIOR CHANGE: Cloudflare consumers yield `Scheduling` from `CloudflareSchedulingClient.layer`; local drivers use `ScheduleDriver.layer`. Status omits persisted input and admission internals, and `dueBatchSize` bounds a query page within a sweep.

- Updated dependencies [[`242b601`](https://github.com/danieljvdm/effect-agent/commit/242b601c6d14c3448c2a3acdc28b97b48e27cf92), [`b43cf38`](https://github.com/danieljvdm/effect-agent/commit/b43cf38093f716cefc998241183ca2059ee83fe0)]:
  - @effect-agent/session@0.1.0-beta.37

## 0.1.0-beta.36

### Patch Changes

- [#214](https://github.com/danieljvdm/effect-agent/pull/214) [`082c258`](https://github.com/danieljvdm/effect-agent/commit/082c2584573c1ffbfa7d5b7166f4243e996816eb) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Allow durably authorized aborts to settle unknown submissions and release queued followers without replaying uncertain tools. Quiesce Cloudflare maintenance for ready followers behind an unresolved external wait.

- Updated dependencies [[`082c258`](https://github.com/danieljvdm/effect-agent/commit/082c2584573c1ffbfa7d5b7166f4243e996816eb)]:
  - @effect-agent/session@0.1.0-beta.36

## 0.1.0-beta.35

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.35

## 0.1.0-beta.34

### Patch Changes

- [#202](https://github.com/danieljvdm/effect-agent/pull/202) [`cf4a8d9`](https://github.com/danieljvdm/effect-agent/commit/cf4a8d9c645d5d8a2e552f4bb4902af4253d91ee) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Align the Effect family with rc.111 to decode nested OpenAI error events, and preserve transformed Tool parameters under its encoded response contract.

- [#205](https://github.com/danieljvdm/effect-agent/pull/205) [`baecd08`](https://github.com/danieljvdm/effect-agent/commit/baecd08f1d6f2c0698e16487cdcccf2f6ffcebca) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Add opt-in native Conversation RPC tracing with binding/method client spans, transient current-span propagation, and typed receiver invocation hooks. Remove routine storage codec, failpoint-wrapper, and engine identifier-helper spans while preserving validation, failures, and I/O tracing.

  BEHAVIOR CHANGE: Upgrade the host's `effect-cf` dependency to `^0.34.0` for the native tracing contract.

- Updated dependencies [[`cf4a8d9`](https://github.com/danieljvdm/effect-agent/commit/cf4a8d9c645d5d8a2e552f4bb4902af4253d91ee), [`cf4a8d9`](https://github.com/danieljvdm/effect-agent/commit/cf4a8d9c645d5d8a2e552f4bb4902af4253d91ee), [`aa3ebfb`](https://github.com/danieljvdm/effect-agent/commit/aa3ebfb4fd1e69be77c433a881ddecb3567c36c2)]:
  - @effect-agent/session@0.1.0-beta.34

## 0.1.0-beta.33

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.33

## 0.1.0-beta.32

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.32

## 0.1.0-beta.31

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.31

## 0.1.0-beta.30

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.30

## 0.1.0-beta.29

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.29

## 0.1.0-beta.28

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.28

## 0.1.0-beta.27

### Patch Changes

- Updated dependencies [[`773264b`](https://github.com/danieljvdm/effect-agent/commit/773264b75759c4456e1e549d2172bbe39610a8c1)]:
  - @effect-agent/session@0.1.0-beta.27

## 0.1.0-beta.26

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.26

## 0.1.0-beta.25

### Patch Changes

- [#142](https://github.com/danieljvdm/effect-agent/pull/142) [`b6804dd`](https://github.com/danieljvdm/effect-agent/commit/b6804dd60cc83b569d0e87b88521952c20ba9b7d) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Validate storage configuration before acquiring SQLite resources, and compare replayed persisted JSON by Schema semantics instead of serialized key order. Keep Cloudflare transport failures typed under hostile foreign values and narrow routed responses with operation schemas.

- Updated dependencies [[`b6804dd`](https://github.com/danieljvdm/effect-agent/commit/b6804dd60cc83b569d0e87b88521952c20ba9b7d)]:
  - @effect-agent/session@0.1.0-beta.25

## 0.1.0-beta.24

### Patch Changes

- Updated dependencies [[`6e3f56f`](https://github.com/danieljvdm/effect-agent/commit/6e3f56fbadd831372124578b027ea2bd5ff8f008)]:
  - @effect-agent/session@0.1.0-beta.24

## 0.1.0-beta.23

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.23

## 0.1.0-beta.22

### Patch Changes

- Updated dependencies [[`ce8b39c`](https://github.com/danieljvdm/effect-agent/commit/ce8b39ce8f716c0a11c6394d136b67cb9be84588)]:
  - @effect-agent/session@0.1.0-beta.22

## 0.1.0-beta.21

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.21

## 0.1.0-beta.20

### Patch Changes

- [#111](https://github.com/danieljvdm/effect-agent/pull/111) [`c715f9f`](https://github.com/danieljvdm/effect-agent/commit/c715f9f8e436fa85e8c1ef2b27f640e637ea52e4) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Align every public package with the Effect 4.0.0-rc.110 family.

- [#111](https://github.com/danieljvdm/effect-agent/pull/111) [`c715f9f`](https://github.com/danieljvdm/effect-agent/commit/c715f9f8e436fa85e8c1ef2b27f640e637ea52e4) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Fix `validateMcpDiscovery` reporting a permanent schema drift for MCP tools whose parameters or success type is a named, refined Schema (a branded ID, a bounded string, a `Schema.Class`) — both schema derivations now resolve a top-level `$ref` before comparison.

- Updated dependencies [[`7c093ec`](https://github.com/danieljvdm/effect-agent/commit/7c093ecfd900a0c55163fce76b0609d04434fa73), [`c715f9f`](https://github.com/danieljvdm/effect-agent/commit/c715f9f8e436fa85e8c1ef2b27f640e637ea52e4), [`c715f9f`](https://github.com/danieljvdm/effect-agent/commit/c715f9f8e436fa85e8c1ef2b27f640e637ea52e4)]:
  - @effect-agent/session@0.1.0-beta.20

## 0.1.0-beta.19

### Patch Changes

- [#105](https://github.com/danieljvdm/effect-agent/pull/105) [`b8beef5`](https://github.com/danieljvdm/effect-agent/commit/b8beef5624f6704b0e52b5023babd1272d6b0603) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Require every failed canonical `SubmissionSettled` record to carry the exact bounded generic
  `{ errorTag, message }` diagnostic and expose it as `Settlement.failure`. Joined failure fanout,
  recovery, durable adapter finalization, and idempotent replay preserve the host's canonical
  diagnostic byte-for-byte. Result-less completed joins and aborted settlements remain explicitly
  valid; malformed private-development failed records now fail closed at Schema decode.
- Updated dependencies [[`9e31de4`](https://github.com/danieljvdm/effect-agent/commit/9e31de4c5f63ebc7eefbce33d3e0ed2052538f26), [`b8beef5`](https://github.com/danieljvdm/effect-agent/commit/b8beef5624f6704b0e52b5023babd1272d6b0603)]:
  - @effect-agent/session@0.1.0-beta.19

## 0.1.0-beta.18

### Patch Changes

- Updated dependencies [[`f36fd40`](https://github.com/danieljvdm/effect-agent/commit/f36fd409f8a34e13c87646fd857a4060ac89e89d)]:
  - @effect-agent/session@0.1.0-beta.18

## 0.1.0-beta.17

### Patch Changes

- Updated dependencies [[`016df57`](https://github.com/danieljvdm/effect-agent/commit/016df574fa8c0f362468d848ae830d72532cbcaf)]:
  - @effect-agent/session@0.1.0-beta.17

## 0.1.0-beta.16

### Patch Changes

- Updated dependencies [[`e4b32b5`](https://github.com/danieljvdm/effect-agent/commit/e4b32b54061e58de57d5c27f06f8ef2a821ccb38)]:
  - @effect-agent/session@0.1.0-beta.16

## 0.1.0-beta.15

### Patch Changes

- [#97](https://github.com/danieljvdm/effect-agent/pull/97) [`38ac06e`](https://github.com/danieljvdm/effect-agent/commit/38ac06eea0956d7bef4576c5e527c6053f5a86f0) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Make Cloudflare Conversation maintenance durably incremental and quiescent ([#93](https://github.com/danieljvdm/effect-agent/issues/93)). Stable
  externally-driven waits now clear their alarm after acknowledging the observed maintenance
  generation, while pre-armed public and routed mutations, restart recovery, and bounded autonomous
  rearming preserve liveness. A caught-up forced alarm takes an O(1) maintenance-record path without
  recovery, ledger scans, or canonical-history reads. Child settlements also commit the parent's
  durable wake before child ledger finalization, preventing eviction from losing a quiescent join.
- Updated dependencies [[`38ac06e`](https://github.com/danieljvdm/effect-agent/commit/38ac06eea0956d7bef4576c5e527c6053f5a86f0)]:
  - @effect-agent/session@0.1.0-beta.15

## 0.1.0-beta.14

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.14

## 0.1.0-beta.13

### Patch Changes

- Updated dependencies [[`68b48c9`](https://github.com/danieljvdm/effect-agent/commit/68b48c932b6a76d2c8ed0f04cc87c123a9fd11e4)]:
  - @effect-agent/session@0.1.0-beta.13

## 0.1.0-beta.12

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.12

## 0.1.0-beta.11

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.11

## 0.1.0-beta.10

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.10

## 0.1.0-beta.9

### Patch Changes

- Updated dependencies [[`91ff50d`](https://github.com/danieljvdm/effect-agent/commit/91ff50df5480a0ccdfb8e0a00db39a1576e6c34b)]:
  - @effect-agent/session@0.1.0-beta.9

## 0.1.0-beta.8

### Patch Changes

- Updated dependencies []:
  - @effect-agent/session@0.1.0-beta.8

## 0.1.0-beta.7

### Patch Changes

- Updated dependencies [[`5c49b78`](https://github.com/danieljvdm/effect-agent/commit/5c49b786604b3e8389cdc2c54d4f5cb284eac2b7), [`afe755a`](https://github.com/danieljvdm/effect-agent/commit/afe755a331172ffca9ceee7dd82bb452c6ccbb8a)]:
  - @effect-agent/session@0.1.0-beta.7

## 0.1.0-beta.6

### Patch Changes

- Updated dependencies [[`e13ee6e`](https://github.com/danieljvdm/effect-agent/commit/e13ee6e7817549e99837d06e86caf2dea8656aa8)]:
  - @effect-agent/session@0.1.0-beta.6

## 0.0.1-beta.5

### Patch Changes

- [#19](https://github.com/danieljvdm/effect-agent/pull/19) [`a063031`](https://github.com/danieljvdm/effect-agent/commit/a063031c6b1f1637d947ae193a410b6bb9e8a9fc) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Align every public package with Effect 4.0.0-beta.107. Also expose per-incarnation Cloudflare
  Binding capture with live Durable Object context and derived identities, and prevent incomplete
  application Tool batches from a failed or aborted Run from poisoning prompts for later Runs.
- Updated dependencies [[`a063031`](https://github.com/danieljvdm/effect-agent/commit/a063031c6b1f1637d947ae193a410b6bb9e8a9fc)]:
  - @effect-agent/session@0.0.1-beta.5

## 0.0.1-beta.4

### Patch Changes

- [#13](https://github.com/danieljvdm/effect-agent/pull/13) [`f4e3786`](https://github.com/danieljvdm/effect-agent/commit/f4e378635a794d4c17192ee3de011697ccec3a3b) Thanks [@danieljvdm](https://github.com/danieljvdm)! - Introduce the `effect-agent` umbrella package: the framework's complete pure
  surface — schema-first authoring (core), the bounded interpreter (engine),
  and operational capabilities — as one dependency-clean root package,
  mirroring how `effect` fronts the `@effect/*` satellites. Platform adapters
  remain scoped. The umbrella is version-fixed to its three constituents.
- Updated dependencies [[`f4e3786`](https://github.com/danieljvdm/effect-agent/commit/f4e378635a794d4c17192ee3de011697ccec3a3b)]:
  - @effect-agent/session@0.0.1-beta.4

## 0.0.1-beta.3

### Patch Changes

- Adopt the MIT license across every published package, and ship the Cloudflare
  packages with type declarations for the first time: their Durable Object
  class factory now carries an explicit `ConversationObjectClass` return type,
  which unblocks TypeScript declaration emit (TS4094). Supersedes the
  0.0.1-beta.2 round (and the Cloudflare pair's 0.0.1-beta.0), which was
  published out of band from an uncommitted tree, still UNLICENSED, and without
  `.d.mts` for the Cloudflare packages.
- Updated dependencies []:
  - @effect-agent/session@0.0.1-beta.3
