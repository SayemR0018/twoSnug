# twoSnug

A calm, private digital space for two people. The product combines conversation, a shared memory timeline and letters.

## Frontend preview

The current app is an Expo and React Native preview with English and Bangla, four appearance palettes, light and dark modes, and responsive navigation. Messages, reactions, memories, letters and preferences are held in memory for the current session. Reloading resets them. The web view is for frontend development and review. Android and iOS are the intended product platforms.

The preview does not connect accounts, pair partners, deliver messages, upload media or persist content. The setup walkthrough and account options explain these limits in the interface. A future phase must implement the product requirements in [the specification](docs/SPEC.md).

## Run locally

Use Node.js 22.13 or newer with the repository's existing dependencies available.

~~~sh
npm run web
~~~

Open the URL printed by Expo. For native development, use the existing development-build scripts with the appropriate Android or iOS toolchain. Native device behavior requires device verification.

~~~sh
npm run android
npm run ios
~~~

## Checks

~~~sh
npm run typecheck
npm run lint
npm run test -- --runInBand
node node_modules/expo/bin/cli export --platform web
~~~

See [frontend verification and scope](docs/frontend-preview.md), [deployment preparation](docs/deployment.md), [design decisions](docs/adr/0002-frontend-preview.md) and [product research](docs/product/competitor-research.md).

The latest [responsive journey decision](docs/adr/0004-responsive-journeys.md) documents the chat shell and collection layouts.
