# ADR 0002: Interactive frontend preview

## Status

Accepted for the frontend preview.

## Decision

Use the existing Expo Router routes and React context for temporary sample data. The responsive shell uses a sidebar on wider screens and bottom navigation on smaller screens. Theme and language choices live in memory during the preview.

Use native views for original decorative artwork. Keep the existing dependencies and lockfile unchanged.

Dashboard cards read from the same state as the feature screens. Memory editing, message composition and letter reading use local component state and explicit validation. Shared design primitives provide labels, focus treatment and feedback. The walkthrough explains the planned account experience without connecting an account.

The visual system pairs plum surfaces with warm neutrals, serif headings and readable UI text. The same tokens support four palettes in both color schemes. English and Bangla share the same screen structure.

## Consequences

Sample messages, memories and letters disappear on reload. Setup and account actions are visual previews and do not connect to a backend. Production persistence, account flows and delivery require separate implementation.
