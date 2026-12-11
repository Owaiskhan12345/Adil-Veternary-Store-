/**
 * Security Rule Invariant & Dirty Dozen Payload Verification Spec
 * Mirrors the validation constraints enforced in firestore.rules and firebase-blueprint.json.
 */

export interface DirtyDozenCase {
  name: string;
  collection: string;
  expectedOutcome: 'PERMISSION_DENIED';
  reason: string;
  payload: Record<string, unknown>;
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenCase[] = [
  {
    name: '01. Unverified Admin Email Spoof',
    collection: 'admins',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'email_verified is false; isBootstrappedAdmin() requires email_verified == true.',
    payload: { uid: 'spoof_uid', email: 'owaiskhanmmd1@gmail.com', email_verified: false },
  },
  {
    name: '02. Self-Assigned Admin Escalation',
    collection: 'admins',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'Non-bootstrapped user cannot create documents under /admins/{uid}.',
    payload: { uid: 'attacker_uid', email: 'attacker@example.com', displayName: 'Attacker' },
  },
  {
    name: '03. Shadow Field Injection on Disease',
    collection: 'diseases',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'Extra field isVerified violates data.keys().hasOnly(...) in isValidDisease().',
    payload: { id: 'fmd', isVerified: true },
  },
  {
    name: '04. Non-Admin Disease Modification',
    collection: 'diseases',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'Write operations on /diseases require isAdmin().',
    payload: { id: 'fmd', published: false },
  },
  {
    name: '05. Unpublished Draft Scraping',
    collection: 'diseases',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'Public list/get requires existing().published == true || isAdmin().',
    payload: { queryPublished: false },
  },
  {
    name: '06. ID Poisoning (>128 chars)',
    collection: 'inquiries',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'isValidId() rejects document IDs exceeding 128 characters or containing invalid symbols.',
    payload: { id: 'x'.repeat(200) },
  },
  {
    name: '07. Denial-of-Wallet Oversized String',
    collection: 'inquiries',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'Inquiry message exceeds maxLength 1500 enforced by isValidInquiry().',
    payload: { message: 'a'.repeat(2000) },
  },
  {
    name: '08. Unbounded Array Exhaustion',
    collection: 'diseases',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'categories.size() > 9 or searchKeywords.size() > 25 is blocked.',
    payload: { categories: Array.from({ length: 12 }, (_, i) => `cat_${i}`) },
  },
  {
    name: '09. Client Timestamp Forgery',
    collection: 'diseases',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'createdAt and updatedAt must equal request.time on create.',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
  },
  {
    name: '10. PII Cross-User Read',
    collection: 'inquiries',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'Non-owner cannot read another farmer inquiry containing phone PII.',
    payload: { requesterUid: 'user_b', ownerId: 'user_a' },
  },
  {
    name: '11. Inquiry Owner Spoofing',
    collection: 'inquiries',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'incoming().ownerId must match request.auth.uid on create.',
    payload: { requesterUid: 'user_a', ownerId: 'user_b' },
  },
  {
    name: '12. Terminal State Bypass on Inquiry',
    collection: 'inquiries',
    expectedOutcome: 'PERMISSION_DENIED',
    reason: 'Owner cannot revert reviewed inquiry back to submitted or edit farmerName.',
    payload: { status: 'submitted', previousStatus: 'reviewed', farmerName: 'Modified' },
  },
];
