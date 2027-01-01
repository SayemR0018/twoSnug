# ADR 0004: Responsive preview journeys

## Status

Accepted for the frontend preview.

## Decision

Use a single dashboard introduction and reserve the sidebar for wider screens. Keep the chat composer outside the scrolling conversation, with the same navigation shell used by other routes. Scroll to the latest message after sending or focusing the composer. Retain the unfinished chat draft in the preview provider across navigation without updating the entire context on each keystroke.

Use focused letter and memory editors, responsive collection cards, and stationery covers. Group settings into two columns when space permits. Share text actions and semantic feedback across screens, and format counts in the selected language.

## Consequences

The chat route owns its layout so its composer can remain visible. Other routes continue to use the shared route layout. The preview remains session-only. Native keyboard, screen-reader and large-text behavior still require device verification.
