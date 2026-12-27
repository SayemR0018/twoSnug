# ADR 001: Encryption library

## Status

Proposed. The spike described below does not start until this ADR is approved. This document does not say GO or NO-GO. That judgment waits for the spike evidence.

## Date

2026-12-27

## Context

The spec requires Messaging Layer Security (RFC 9420) for a two-member group. The client must refuse to send unless that group holds exactly the two verified device keys. Private keys stay in the platform keystore. Plaintext never reaches the server. The project rules forbid homemade cryptography, a fake `CryptoService`, and libsignal unless there is a written license decision. libsignal is AGPL-3.0, so it is out.

There is no maintained React Native package that is itself an MLS implementation. A package whose name contains "MLS" still has to be checked against the crate it actually links, the date of that crate, and where the secret state lives.

## Options

### OpenMLS

- Repository: [openmls/openmls](https://github.com/openmls/openmls). Crate `openmls` 0.10.0, changelog date 2026-11-23. crates.io records a later metadata update on 2026-12-22. License: MIT.
- Maintainers: Phoenix R&D and CE Labs. The busiest recent contributors are Franziskus Kiefer, Raphael Robert, and Konrad Kohbrok.
- Audit: Security Research Labs, report v1.2 dated 11 March 2026, sponsored by the Sovereign Tech Agency. Public report: [SRL-OpenMLS security assurance assessment](https://blog.openmls.tech/SRL-OpenMLS_security_assurance_assessment.pdf). Eight findings. The high finding was improper authentication of MACs. The maintainers say seven findings were fixed in 0.7.3 and 0.8.1. One low finding, S1-3, is still acknowledged: a storage-provider error can leave memory and disk in different group states. The audit did not cover crypto providers, storage providers, or a delivery service. Those remain application work. 0.10.0 also includes later fixes for GHSA-gc79-23g3-8g52, GHSA-p276-g3f3-wwgh, and GHSA-94v4-rg25-x625.
- Platforms: Rust library. CI builds `aarch64-linux-android`, `armv7-linux-androideabi`, `x86_64-linux-android`, `i686-linux-android`, and `aarch64-apple-ios`, and does not run tests on those targets. There is no official Android, iOS, or React Native SDK.
- Native work: an Expo native module we write. Rust static libraries built with the Android NDK and with Xcode for iOS. A C ABI, then either UniFFI or a Nitro module, so JavaScript only sees opaque bytes. Group state persisted by the app in the encrypted local database. Private keys in Keychain or Keystore. A failed persist must discard the in-memory group, because of S1-3. Cipher suite for the spike: `MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519`, the mandatory suite. The `openmls` 0.10.0 tag vendors `openmls_rust_crypto` 0.7.0 (MIT). Those two versions are the pin. The `test-utils` feature stays out of the app binary. On 27 Dec 2026 this machine has `rustc` 1.101.0 and `cargo` 1.101.0, with the Android targets `aarch64-linux-android`, `armv7-linux-androideabi`, and `x86_64-linux-android`. The Android SDK has platform 37 (`platforms/android-37.0`, also linked as `android-37`), build-tools 37.0.0, platform-tools, and NDK 27.3.13750724. Java on PATH is 22.0.1; the React Native docs for this SDK ask for JDK 17. There is no emulator and no phone attached. The spike still does not start until this ADR is approved, and it still needs two real devices.

### mls-rs

- Repository: [awslabs/mls-rs](https://github.com/awslabs/mls-rs). Crate `mls-rs` 0.58.2, published 2026-12-19. License: Apache-2.0 OR MIT. GitHub has no GitHub Release objects; crates.io is the release record.
- Maintainers: Tom Leavy, Stephane Raux, and mulmarta, publishing from AWS.
- Audit: none. The README says the library has been checked for RFC 9420 conformance and has not had a third-party security audit. Issue 376 (August 2026) asked for an audit and for production mobile guidance. A maintainer did not answer. A user reported a private UniFFI layer on iOS and WASM in a browser, which is not evidence of an audit.
- Platforms: Rust, plus in-tree `mls-rs-uniffi` that can generate Kotlin and Swift. The published crate `mls-rs-uniffi` is 0.1.0 from 2024-03-26 and depends on an old `mls-rs`. The current wrapper lives in the repository and is not the crate on crates.io. Crypto providers include OpenSSL, AWS-LC, Rust Crypto (ciphersuites 1–3, X.509 marked experimental), and CryptoKit on Apple. WASM exists. There is no React Native package.
- Native work: the same Expo module as OpenMLS, with one advantage and one trap. The advantage is an in-tree UniFFI wrapper and a CryptoKit provider. The trap is that installing `mls-rs-uniffi` from crates.io would link a 2024 protocol crate. A spike would have to build the wrapper from a pinned git revision of the whole `mls-rs` family, because mismatched codec crates fail to decode.

### Packages that are not a choice

- `mls4rn` 0.2.0 (2026-08-22, MIT, one GitHub star) runs an OpenMLS WebAssembly build inside a hidden WebView and can persist sessions in AsyncStorage. Its own README calls it a functional prototype that is not hardened for production. Hermes has no WebAssembly runtime, so the secret state sits in a WebView and crosses `postMessage` as base64. That is the wrong place for key material. The package does not name the OpenMLS version it bundled.
- The Margelo article of 10 September 2026 shows a sound shape (Rust, then a C ABI, then JSI, JavaScript only holds opaque snapshots) and pins OpenMLS 0.5. That version is years behind 0.10.0 and predates the SRLabs fixes. The article is an architecture note, not a dependency.
- SkyChat and similar apps embed OpenMLS with their own UniFFI layer. They are examples of the native work, not libraries to depend on.

## Decision

Use OpenMLS 0.10.0, pinned, through a native module that this repository owns. JavaScript enters only at `src/crypto/CryptoService.ts`. No other module imports a crypto crate. Do not use `mls4rn`, WebAssembly in a WebView, or `mls-rs-uniffi` 0.1.0.

OpenMLS is the recommendation because a public third-party audit exists and the Android and iOS targets already build in its CI. mls-rs is newer and has a friendlier binding sketch, and it has no public audit. For a product that stores a couple's messages, the audit outweighs the unpublished UniFFI wrapper. mls-rs stays the fallback only if the OpenMLS spike cannot produce a working two-device group. Falling back still requires this ADR to be revised. It does not allow a JavaScript implementation.

## Spike, after approval

The spike is throwaway and lives behind `CryptoService`. It is not the chat feature.

- Two real devices create a two-member group and refuse a send when the group does not hold exactly those two verified device keys.
- They exchange ciphertext through one test server table. The table stores ciphertext and public MLS artifacts only.
- Group state survives an app restart. A storage failure does not keep the unsaved in-memory group.
- A 20 MB file is encrypted on device and decrypted on the other device. The file key and hash travel inside an MLS message. The file ciphertext is not an MLS application message of 20 MB unless the spike shows that is required.
- Tests, on the real library: tampered ciphertext is rejected, a replay is rejected, an out-of-order message is either decrypted correctly or rejected without corrupting the group, adding a third member is refused by the app before a commit is sent, and wiping local state makes later messages undecryptable until a new group is created. The UI of a later phase must say that history is then gone.

## Consequences

- The Android and iOS builds need a Rust toolchain and an NDK. That work is larger than an npm dependency, and it is the work the spec already required.
- GO or NO-GO is a result of the spike, not of this document. NO-GO is an acceptable result. If the native module cannot be built, or the library cannot pass the tests above, the product does not ship a substitute cipher.
- An outside audit still has to cover the native module, the storage provider, keystore use, the delivery table, and the file encryption format. The SRLabs report does not cover those, and it does not cover 0.10.0 line by line.
