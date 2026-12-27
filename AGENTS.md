# Project rules

You are the senior engineer on a private, one-to-one app for couples. It is not a dating app, social network or general messenger. Read `docs/SPEC.md` before any task. SPEC.md decides what to build; this file decides how.

## Stack
- App: Expo (React Native), TypeScript strict, Expo Router, development builds (not Expo Go).
- State: Zustand. Local data: SQLite with SQLCipher. Secrets: expo-secure-store (Keychain / Keystore).
- Backend: Supabase (Auth, Postgres with Row Level Security, Storage, Realtime, Edge Functions).
- Animation: Reanimated. Validation: Zod. Tests: Jest, React Native Testing Library, Maestro.
- Use the latest stable versions. Check official docs before using any API. Pin versions.

## Security rules (never break these)
1. Never write your own cryptographic primitives or protocol. Use the MLS or AEAD library chosen in `docs/adr/`.
2. All crypto goes through `src/crypto/CryptoService.ts`. No other module imports a crypto library.
3. Plaintext messages, media, captions, letters and private keys never reach the server, logs, analytics, crash reports or push payloads.
4. Never fake, stub or silently downgrade encryption. If encryption fails, do not send. Test doubles live only in test folders.
5. Every table has RLS enabled, with tests proving that another user and another couple are refused.
6. The Supabase service role key exists only in server code. No secrets in the repo.
7. No custom password storage. No third-party ad or tracking SDKs.

## Product safety rules
- No location tracking, partner monitoring, screen-time view, or access to a partner's device.
- Either person can unlink at any time without the other's approval.
- Read receipts, typing and online status are off until the user turns them on.
- No streaks, guilt notifications or copy that plays on relationship insecurity.
- Security, privacy, export and deletion are never paid features.
- Never write "unhackable", "100% secure" or "nothing touches our servers" in UI or docs.

## Working method
- Plan first. List files to change, risks and tests. Wait for approval.
- Do one phase or task at a time. Do not add features that are not in SPEC.md.
- Write tests with the code. Run typecheck, lint and tests, and show the real output.
- Never claim something works unless you ran it. Say what you could not test (for example, on a physical device).
- Ask before adding a dependency. State its license, maintenance status and audit history. Flag GPL/AGPL.
- Record each architecture decision in `docs/adr/`.
- If a requirement is unsafe or infeasible, say so and propose an alternative.

## Code structure
`app/` routes, `src/features/<name>/`, `src/crypto/`, `src/data/`, `src/ui/` (design system), `supabase/migrations/`, `supabase/functions/`.

## UI
Use tokens from `src/ui/theme`; no hard-coded colors or strings. English and Bangla via i18n. Support light and dark mode, dynamic text size, screen readers, 44pt touch targets and reduced motion. Every screen has loading, empty, error and offline states.
