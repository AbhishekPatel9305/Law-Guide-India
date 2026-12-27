# Law Guide India — Content Management System (CMS) Architecture

This document defines the secure editorial CMS architecture to adopt when Law Guide India expands from a static curated site into a multi-editor backend platform.

## 1. Roles & Permissions (RBAC)
| Role | Capabilities |
| --- | --- |
| `author` | Create/edit drafts for guides, glossary terms, templates, and section notes. Cannot publish or verify. |
| `legal_reviewer` | Verify citations, check Gazette amendments, move records from `pending_review` → `verified`, or flag `outdated`. |
| `publisher` | Publish/unpublish verified records to the live public index and trigger static/ISR rebuilds. |
| `admin` | Manage users, roles, source tiers, API keys, backups, and inspect full `audit_log`. |

## 2. Editorial Verification Workflow
`draft` → `pending_review` → `verified` → `published` → *(on amendment/repeal)* `outdated` → *(updated)* `pending_review`

Rules:
- Public API serves **only** `published` records.
- No record enters `published` without at least one Tier-1 or Tier-2 `official_sources` row and a `verification_records` entry.
- Machine-translated legal text is **blocked** from auto-publishing; it remains `pending_review` until a human bilingual reviewer approves.

## 3. Recommended API Surface (REST, versioned under `/api/v1`)
- Public read-only (cacheable via CDN):
  - `GET /api/v1/search?q=&type=&jurisdiction=`
  - `GET /api/v1/acts`, `GET /api/v1/acts/{slug}`, `GET /api/v1/acts/{slug}/sections/{no}`
  - `GET /api/v1/constitution/articles`
  - `GET /api/v1/guides`, `GET /api/v1/guides/{slug}`
  - `GET /api/v1/cases`, `GET /api/v1/glossary`, `GET /api/v1/templates`, `GET /api/v1/updates`
- Authenticated editorial routes (strict RBAC + CSRF + rate limiting):
  - `POST/PATCH /api/v1/admin/{entity}`
  - `POST /api/v1/admin/{entity}/{id}/verify`
  - `POST /api/v1/admin/{entity}/{id}/publish`
  - `POST /api/v1/admin/{entity}/{id}/flag-outdated`
  - `GET /api/v1/admin/audit-log`

## 4. Security Controls
- Argon2id password hashing + MFA for `legal_reviewer`, `publisher`, and `admin`.
- HttpOnly + Secure + SameSite=Lax sessions (short TTL + rotation on login).
- Parameterized SQL queries only (no string interpolation).
- Strict server-side schema validation (Zod / JSON Schema) and HTML sanitization against XSS.
- Rate limiting on auth and search endpoints.
- Environment-based secrets (zero secrets committed to Git).
- Minimal logging: never log user-submitted legal queries or sensitive personal text.
