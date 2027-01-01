# Deployment preparation

## Scope

The current build is an interactive frontend preview. Content and preferences live in memory and reset when the app reloads. Account access, pairing, shared delivery, media, durable storage and account controls remain deferred. The preview must not be used to collect real private content.

## Web preview

Use Node.js 22.13 or newer and the existing project dependencies. From the repository root, run the checks and export using the local Expo CLI.

~~~sh
npm run typecheck
npm run lint
npm run test -- --runInBand
node node_modules/expo/bin/cli export --platform web
node node_modules/expo/bin/cli serve --port 8082
~~~

Open the URL printed by the server. The export writes `dist/client` and `dist/server`. The configured server output requires a host that supports Expo Router server rendering and serves the client assets alongside the server bundle. A static-only upload of `dist/client` is insufficient for this configuration. See [Expo's publishing guide](https://docs.expo.dev/guides/publishing-websites/).

## Native builds

Android and iOS use Expo development builds. The existing `npm run android` and `npm run ios` scripts require the respective native toolchains and a configured device or simulator. iOS builds require macOS and Xcode. Verify layout, keyboard behavior, accessibility and both orientations on actual target devices before release.

## Release prerequisites

- Provide the required native build environments and distribution accounts.
- Complete the deferred account, pairing, delivery, persistence and media capabilities in their appropriate phases.
- Verify shared settings, offline delivery and device behavior once those capabilities exist.
- Select and verify a production hosting target for the server output if a web preview is deployed.

The successful web export establishes that the preview bundles. It does not establish native release readiness or a deployed backend.
