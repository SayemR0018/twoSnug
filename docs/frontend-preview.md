# Frontend preview

## Scope

The Expo Router shell provides Home, Chat, Memories, Letters and Us. A setup walkthrough is available from Us. The dashboard reads the current preview state. Chat supports composition, replies, reactions, deletion of your own sample messages and saving a message as a memory. Memories can be created, viewed and edited. Letters can be written and read, with an optional opening date and a choice of four stationery designs. The walkthrough can save a first-letter draft that can be resumed in Letters. The preview profile name can be edited in Us and appears in the shared interface.

All content and preferences are session-only. Reloading or restarting resets the preview. The opening date controls the reader in the interface. Account setup, partner delivery, media upload, export and account deletion are not connected. Native device behavior and shared settings remain future work.

## Design and accessibility

The layout uses a sidebar on wider screens and a bottom bar on smaller screens. Shared components use theme tokens, labeled inputs, visible focus states and feedback announcements. Text supports English and Bangla. The appearance controls switch between light and dark and four palettes. The artwork is decorative and rendered with native views.

## Verification

Run the following with the existing dependencies.

~~~sh
npm run typecheck
npm run lint
npm run test -- --runInBand
node node_modules/expo/bin/cli export --platform web
~~~

Tests cover navigation at mobile, tablet and desktop widths, localized home content, theme contrast, message interactions, memory editing and letter validation and opening dates. Browser preview checks supplement automated tests. Physical-device keyboard behavior, screen-reader experience and native builds require device testing.

The frontend passed TypeScript, ESLint and 26 Jest tests across 8 suites. The production web export completed. Browser review included 390, 800 and 1280 pixel widths, the memory form, light and dark appearance, Bangla settings, and letter composition and collection layouts.

Memory entries are ordered by date, with newer entries first on the same day. Opening a memory or letter moves to its focused view. Saving a conversation message to memories preserves its text and prevents duplicate saves in the session.

The chat composer stays visible while the conversation scrolls and retains unfinished replies when switching screens. Letter composition hides the collection until the editor closes, and the collection uses stationery covers. Settings and collections adapt to the available width. Counts use the selected language's number formatting.

## Subsequent work

Connect the approved account and pairing flows and implement durable storage and delivery in the relevant future phases. Add media workflows and complete native accessibility and device verification before treating the app as ready for release.

## Deferred requirements

Security implementation and auditing, authentication and authorization implementation and testing, dependency installation or upgrades, and tasks requiring unavailable credentials or external services remain deferred. Existing configurations and routes are preserved. These requirements are outside the current preview verification.
