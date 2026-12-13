# Velltron Automotive Engineering Group — Security Specification

## 1. Data Invariants
1. **Approved Gallery Isolation**: Public visitors may only read or list `vehicleImages` documents where `status == 'APPROVED'`. Unapproved (`PENDING`, `REJECTED`) assets are strictly restricted to verified administrators.
2. **Enquiry PII Confidentiality**: Client enquiries contain PII (`email`, `phone`, `contactName`, `vin`). Unauthenticated or non-admin users may submit (`create`) an enquiry with `status == 'NEW'` and `createdAt == request.time`, but are strictly forbidden from reading, listing, updating, or deleting any enquiry document.
3. **Admin RBAC Integrity**: Only verified administrators (`request.auth.token.email_verified == true` and either the bootstrapped admin email `germanautoexpertskampala@gmail.com` or an existing `/admins/{uid}` document) may create/modify/delete manufacturers, manage vehicle images, or view/update enquiries. Users cannot self-assign admin privileges.
4. **Immutable Audit Fields & Server Timestamps**: `createdAt` on all documents and `createdByUid` on `vehicleImages` are immutable after creation and validated against `request.time`.
5. **Bounded Strings & Arrays**: Every string field enforces explicit `.size()` bounds; `distinctiveFeatures` is bounded to `<= 10` string entries. Document IDs match `^[a-zA-Z0-9_-]+$` and `<= 128` chars.

## 2. The "Dirty Dozen" Adversarial Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Pending Image Read**: Anonymous `get` on `/vehicleImages/pending-1` (`status: 'PENDING'`) -> `PERMISSION_DENIED`.
2. **Unauthenticated Unfiltered Image List**: Anonymous `list` on `/vehicleImages` without `where('status', '==', 'APPROVED')` -> `PERMISSION_DENIED`.
3. **Enquiry PII Scraping**: Anonymous or non-admin authenticated user attempts `list` or `get` on `/enquiries` -> `PERMISSION_DENIED`.
4. **Self-Assigned Admin Escalation**: Non-admin authenticated user attempts `create` on `/admins/{uid}` -> `PERMISSION_DENIED`.
5. **Spoofed Unverified Admin Email**: Authenticated user with `email: 'germanautoexpertskampala@gmail.com'` and `email_verified: false` attempts admin write -> `PERMISSION_DENIED`.
6. **Shadow Field Injection on Enquiry**: Public enquiry submission includes an unexpected field `isApproved: true` -> Rejected by `hasOnly` gate.
7. **Status Shortcutting on Enquiry Create**: Public enquiry submission sets `status: 'QUOTED'` instead of `'NEW'` -> `PERMISSION_DENIED`.
8. **Backdated Timestamp on Enquiry**: Public enquiry submission sets `createdAt` to a client-supplied past timestamp instead of `request.time` -> `PERMISSION_DENIED`.
9. **Resource Poisoning via Oversized ID**: Client attempts `create` on `/enquiries/` with a 500-character ID or invalid characters (`../hack`) -> Rejected by `isValidId()`.
10. **Oversized Message Payload**: Client submits enquiry with 10,000-character `message` (>3,000 limit) -> `PERMISSION_DENIED`.
11. **Unbounded Array Injection**: Admin or spoofed payload attempts to write 50 items into `distinctiveFeatures` or non-string first item -> `PERMISSION_DENIED`.
12. **Immutable Field Tampering**: Update on `/vehicleImages/{id}` attempts to modify `createdAt` or `createdByUid` -> `PERMISSION_DENIED`.
