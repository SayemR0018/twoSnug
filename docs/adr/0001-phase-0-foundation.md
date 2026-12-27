# ADR 0001: Phase 0 foundation

## Status

Accepted

## Context

The app needs a pinned toolchain before any product feature. Expo's changelog on 16 December 2026 still describes SDK 59 as a beta, with a stable release planned for early January 2027. The light accent in the spec, `#E07A5F`, does not meet WCAG AA as white text or as text on the cream background. Encryption has no chosen library yet.

## Decision

- Use Expo SDK 58 (React Native 0.88) with Expo Router, TypeScript strict mode, and a development build (`expo-dev-client`). Do not target Expo Go.
- Keep the spec palette. Text on an accent fill uses ink `#2A2230` in light mode and `#17131A` in dark mode. A unit test fails if white text is treated as passing on the light accent.
- Load Fraunces, Inter, and Hind Siliguri. Bangla UI uses Hind Siliguri, including headings, because Fraunces does not cover Bengali.
- English and Bangla ship as typed catalogs with the same keys. The device language selects Bangla when the code starts with `bn`; every other language uses English.
- Initialize a local Supabase project only. No tables, auth screens, or client SDK. The anon key stays in `.env`, which is gitignored. The service role key is not part of the app.
- Do not add `CryptoService`, Zustand, Zod, or Reanimated until a feature needs them. Reanimated is an optional peer of Expo Router.

## Consequences

SDK 59 waits until Expo publishes stable release notes. Chat cannot send until a real MLS or AEAD library is chosen and recorded in a later ADR. The local stack boots only where Docker is installed. An Android development build needs Android SDK 37 and JDK 17.
