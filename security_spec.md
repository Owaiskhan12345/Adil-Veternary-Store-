# Security Specification — Adil Veterinary Store & Knowledge Center

## 1. Data Invariants
1. **Admin Authority Invariant**: Only verified admins (`request.auth.token.email_verified == true` and either matching the bootstrapped admin email `owaiskhanmmd1@gmail.com` or having an active `/admins/{uid}` document) can write to `diseases`, `articles`, `vaccinationSchedules`, or `products`.
2. **Public Catalog Visibility Invariant**: Non-admin visitors can only `get` or `list` documents in `diseases`, `articles`, `vaccinationSchedules`, and `products` when `resource.data.published == true`. Drafts (`published == false`) are strictly restricted to admins.
3. **PII Isolation Invariant**: The `inquiries` collection contains farmer phone numbers and names. Only the owning signed-in user (`resource.data.ownerId == request.auth.uid`) or an admin may read or list an inquiry.
4. **Validation Blueprint & Anti-Update-Gap Invariant**: Every write runs through `isValid[Entity](incoming())`, enforcing exact key allowlists (`hasAll` + `hasOnly`), string length bounds, bounded list sizes, `isValidId()` path validation, and server timestamp integrity (`request.time`).
5. **Immutable Ownership & Timestamps**: `authorUid`/`ownerId` and `createdAt` can never change on update.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unverified Admin Email Spoof**: `{ uid: "fake", email: "owaiskhanmmd1@gmail.com" }` with `email_verified: false` -> `PERMISSION_DENIED`.
2. **Self-Assigned Admin Escalation**: Regular user attempts `setDoc(/admins/{uid}, { uid, email, displayName, createdAt })` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Disease Create**: Admin or non-admin submits extra undocumented field `isVerified: true` -> `PERMISSION_DENIED` (`hasOnly` rejection).
4. **Non-Admin Disease Modification**: Signed-in non-admin attempts `updateDoc(/diseases/fmd, { published: false })` -> `PERMISSION_DENIED`.
5. **Unpublished Draft Scraping**: Public user queries `diseases` without `where('published', '==', true)` or requests a draft document -> `PERMISSION_DENIED`.
6. **ID Poisoning (1.5KB Document ID)**: Attacker attempts `setDoc(/inquiries/<1500 chars>, ...)` -> `PERMISSION_DENIED` (`isValidId` fails).
7. **Denial-of-Wallet Oversized String**: Attacker submits `message` > 1500 chars or `imageUrl` > 500 chars -> `PERMISSION_DENIED`.
8. **Unbounded Array Exhaustion**: Attempt to write > 9 categories or > 25 searchKeywords in `diseases` -> `PERMISSION_DENIED`.
9. **Client Timestamp Forgery**: Payload supplies a past/future `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
10. **PII Cross-User Read**: Signed-in User B attempts `getDoc(/inquiries/inq_user_a)` -> `PERMISSION_DENIED`.
11. **Inquiry Owner Spoofing**: User A creates `/inquiries/inq1` with `ownerId: "user_b"` -> `PERMISSION_DENIED`.
12. **Terminal State Bypass on Inquiry**: User A tries to change `status` from `reviewed` back to `submitted` or alter `farmerName` after submission -> `PERMISSION_DENIED`.
