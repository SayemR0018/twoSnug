# ADR 0003: Preview interactions and build

## Status

Accepted for the frontend preview.

## Decision

Keep the session-only state provider and stable update callbacks. Sort memories by date and creation order. Retain the source message ID when saving a message as a memory so repeated saves do not create duplicates.

Show memory details and editors in focused views, returning to the timeline explicitly. Navigation and profile shortcuts expose focus and selection states. Allow native orientation changes for tablet layouts.

Keep Expo server output for the web preview. Run the local Expo export in CI alongside the existing checks.

## Consequences

The preview resets on reload and does not synchronize between people. Account and pairing flows, durable storage, delivery, media and shared preferences remain deferred. The web export does not establish native release readiness.
