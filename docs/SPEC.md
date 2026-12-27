# SPEC: private space for two

## 1. Product
Positioning: not "a safer WhatsApp" but **a private place where two people keep their relationship**. Chat brings them in; memories and letters give them a reason to stay. These are hypotheses to test with real couples.

Platforms: Android and iOS from one codebase. Test Android first.

## 2. MVP scope
| Feature | Acceptance criteria |
|---|---|
| Sign up | Email one-time code or Google/Apple sign-in. User confirms they are 18+. |
| Pairing | Single-use invite link or code, expires in 24h. Inviter confirms the person who accepted. Both can compare a safety number or scan a QR. |
| One couple only | A user has at most one active couple; a couple has exactly two members. Enforced in the database and checked by the client. |
| Chat | End-to-end encrypted text, reply, reaction, delete. Offline outbox, retry, ordering, no duplicates. |
| Photos and voice notes | Encrypted on device before upload. EXIF and location removed. Max 25 MB. |
| Memories | Save a message or photo to a shared timeline with date and note. |
| Letters | Write, decorate and send a letter, with an optional "open on" date. The date is enforced by the app, not by cryptography, and the UI must not claim otherwise. |
| Themes | 4 free shared themes. Either person can change it. |
| Privacy | App lock (biometric or PIN), hidden notification content, export my data. |
| Leaving | Unlink, block the invite, delete account in-app. |

**Not in MVP:** calls, video messages, movie or music sync, stickers store, payments, web app, AI features, multiple devices per account.

## 3. Screens
Welcome, sign in, verify code, profile, invite partner, accept invite, confirm connection, shared home, chat, media viewer, voice recorder, memories, letter composer and reader, appearance, profile, privacy and security, device, export, unlink, delete account.

Onboarding: one sentence of value, sign in, invite, waiting state that lets the user draft a first letter, confirmation moment, shared home.

## 4. Design direction
Warm, intimate, calm. Grown-up, not childish or covered in hearts.
- Light: background #FBF7F4, surface #FFFFFF, text #2A2230, primary #7A3E65, accent #E07A5F.
- Dark: background #17131A, surface #221C26, text #F3EDF2, primary #D79AC0, accent #F09A82.
- Check contrast (WCAG AA) and adjust values that fail.
- Type: Fraunces for headings and letters, Inter for UI, Hind Siliguri for Bangla.
- Motion: 200–300 ms, soft springs, one special moment for pairing and for opening a letter.
- Home shows: partner, latest message, one memory from the past, any waiting letter. No feed.
- Tabs: Home, Chat, Memories, Us (appearance and settings).

## 5. Architecture
The server is a mailbox for ciphertext. No P2P in the MVP.

- E2EE: Messaging Layer Security (RFC 9420) with a two-member group, subject to the Phase 1 spike. Candidates: OpenMLS or mls-rs through a native module. libsignal is AGPL-3.0, so do not use it without a written license decision.
- The client refuses to send if the group does not hold exactly the two verified device keys.
- Media: random key per file, authenticated encryption on device, ciphertext to Storage, key and hash sent inside the encrypted message.
- Delivery: client stores in outbox, inserts into `mailbox`, Realtime signals the recipient, recipient decrypts, saves, acknowledges, server deletes. Unacknowledged items expire after 30 days and the sender is told.
- Push: content-free ("New message"). The device fetches and decrypts.
- Keys: private keys in Keychain/Keystore; local database encrypted.
- Backup (Phase 6): encrypted with a random recovery code shown once, key derived with Argon2id. Losing both device and code means history is lost, and the UI says so plainly.

## 6. Server tables
`profiles`, `devices`, `key_packages`, `invitations`, `couples`, `couple_members`, `mailbox`, `media_objects`, `push_tokens`, `backups`, `security_events`.

The server can see: account email, who is paired, device public keys, IP addresses in provider logs, timestamps and ciphertext sizes. State this in the privacy screen.

## 7. Unlinking
- Immediate and one-sided. New delivery stops and server copies for the couple are deleted.
- The person unlinking chooses to export or erase their local copy. The other person gets a neutral notice and the same choice.
- The app cannot guarantee deletion of what the other person has already received, exported or screenshotted. Say this.
- Both accounts stay independent.

## 8. Later phases (do not build yet)
Video messages, watch-together using official embedded players only, shared playlists, paid themes and stickers through App Store / Play billing, multi-device.
