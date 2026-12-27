-- Law Guide India — Normalized PostgreSQL Database Schema (Future Backend / CMS)
-- Designed for statutory versioning, amendment tracking, multilingual content, and editorial verification.

CREATE TABLE languages (
  code         VARCHAR(10) PRIMARY KEY,       -- 'en', 'hi', 'bn', 'mr', etc.
  name_en      VARCHAR(80) NOT NULL,
  name_native  VARCHAR(80) NOT NULL,
  is_scheduled BOOLEAN NOT NULL DEFAULT TRUE,
  ui_ready     BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE topics (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         VARCHAR(100) UNIQUE NOT NULL,
  name         VARCHAR(160) NOT NULL,
  description  TEXT,
  sort_order   INT NOT NULL DEFAULT 0
);

CREATE TABLE jurisdictions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code         VARCHAR(20) UNIQUE NOT NULL,   -- 'IN', 'IN-UP', 'IN-MH', 'IN-LD'
  name         VARCHAR(120) NOT NULL,
  kind         VARCHAR(20) NOT NULL CHECK (kind IN ('Central', 'State', 'Union Territory')),
  india_code_handle VARCHAR(60)
);

CREATE TABLE official_sources (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  publisher    VARCHAR(200) NOT NULL,         -- e.g. India Code, e-Gazette, Supreme Court of India
  url          TEXT NOT NULL,
  source_tier  SMALLINT NOT NULL CHECK (source_tier BETWEEN 1 AND 4),
  amendment_cutoff DATE,
  last_checked DATE
);

CREATE TABLE acts (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             VARCHAR(160) UNIQUE NOT NULL,
  title            TEXT NOT NULL,
  short_name       VARCHAR(160),
  act_number       VARCHAR(60),
  enactment_year   INT,
  commencement_date DATE,
  topic_id         UUID REFERENCES topics(id),
  jurisdiction_id  UUID NOT NULL REFERENCES jurisdictions(id),
  status           VARCHAR(30) NOT NULL CHECK (status IN ('Active', 'Partially Replaced', 'Replaced', 'Repealed', 'Draft')),
  overview         TEXT NOT NULL,
  scope_notes      TEXT,
  official_source_id UUID REFERENCES official_sources(id),
  replaces_note    TEXT,
  verification_state VARCHAR(24) NOT NULL DEFAULT 'pending_review'
                     CHECK (verification_state IN ('verified', 'pending_review', 'outdated', 'draft')),
  last_verified_at TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE chapters (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  act_id       UUID NOT NULL REFERENCES acts(id) ON DELETE CASCADE,
  chapter_no   VARCHAR(30) NOT NULL,
  title        TEXT NOT NULL,
  sort_order   INT NOT NULL DEFAULT 0
);

CREATE TABLE sections (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  act_id             UUID NOT NULL REFERENCES acts(id) ON DELETE CASCADE,
  chapter_id         UUID REFERENCES chapters(id) ON DELETE SET NULL,
  section_number     VARCHAR(30) NOT NULL,
  heading            TEXT NOT NULL,
  official_text      TEXT,                     -- NULL unless verified from Gazette / official text
  simple_explanation TEXT NOT NULL,
  detailed_note      TEXT,
  applicability      TEXT,
  exceptions         TEXT,
  penalty_summary    TEXT,
  legacy_mapping     TEXT,
  keywords           TEXT,
  search_vector      TSVECTOR,
  verification_state VARCHAR(24) NOT NULL DEFAULT 'pending_review',
  last_verified_at   TIMESTAMPTZ,
  UNIQUE (act_id, section_number)
);
CREATE INDEX idx_sections_search ON sections USING GIN (search_vector);

CREATE TABLE amendments (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  act_id           UUID NOT NULL REFERENCES acts(id) ON DELETE CASCADE,
  amending_act     TEXT NOT NULL,
  gazette_ref      TEXT,
  effective_date   DATE,
  summary          TEXT NOT NULL,
  official_source_id UUID REFERENCES official_sources(id)
);

CREATE TABLE constitution_articles (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_number   VARCHAR(30) UNIQUE NOT NULL,
  part_code        VARCHAR(20) NOT NULL,
  group_name       VARCHAR(100) NOT NULL,
  title            TEXT NOT NULL,
  summary          TEXT NOT NULL,
  explanation      TEXT NOT NULL,
  amendment_note   TEXT,
  last_verified_at TIMESTAMPTZ
);

CREATE TABLE legal_guides (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             VARCHAR(160) UNIQUE NOT NULL,
  topic_id         UUID REFERENCES topics(id),
  language_code    VARCHAR(10) NOT NULL REFERENCES languages(code) DEFAULT 'en',
  title            TEXT NOT NULL,
  summary          TEXT NOT NULL,
  body_json        JSONB NOT NULL,             -- Structured 12-part guide sections
  status           VARCHAR(24) NOT NULL DEFAULT 'draft'
                   CHECK (status IN ('draft', 'pending_review', 'verified', 'published', 'outdated')),
  last_verified_at TIMESTAMPTZ,
  UNIQUE (slug, language_code)
);

CREATE TABLE case_laws (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             VARCHAR(160) UNIQUE NOT NULL,
  title            TEXT NOT NULL,
  citation         VARCHAR(120) NOT NULL,
  alt_citation     VARCHAR(120),
  court            VARCHAR(180) NOT NULL,
  judgment_date    DATE,
  topic_id         UUID REFERENCES topics(id),
  legal_issue      TEXT NOT NULL,
  neutral_summary  TEXT NOT NULL,
  principles       JSONB NOT NULL DEFAULT '[]'::jsonb,
  official_source_id UUID REFERENCES official_sources(id),
  last_verified_at TIMESTAMPTZ
);

CREATE TABLE case_law_act_links (
  case_id          UUID REFERENCES case_laws(id) ON DELETE CASCADE,
  act_id           UUID REFERENCES acts(id) ON DELETE CASCADE,
  PRIMARY KEY (case_id, act_id)
);

CREATE TABLE glossary_terms (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             VARCHAR(120) UNIQUE NOT NULL,
  language_code    VARCHAR(10) NOT NULL REFERENCES languages(code) DEFAULT 'en',
  term             VARCHAR(160) NOT NULL,
  category         VARCHAR(100),
  simple_def       TEXT NOT NULL,
  detailed_def     TEXT,
  example_text     TEXT,
  related_framework TEXT
);

CREATE TABLE document_templates (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             VARCHAR(120) UNIQUE NOT NULL,
  title            TEXT NOT NULL,
  category         VARCHAR(100) NOT NULL,
  template_kind    VARCHAR(24) NOT NULL CHECK (template_kind IN ('draft', 'checklist')),
  body_template    TEXT NOT NULL,
  law_reference    TEXT,
  jurisdiction_note TEXT
);

CREATE TABLE admin_users (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email            VARCHAR(255) UNIQUE NOT NULL,
  full_name        VARCHAR(160) NOT NULL,
  password_hash    TEXT NOT NULL,              -- Argon2id / bcrypt only
  role             VARCHAR(24) NOT NULL CHECK (role IN ('author', 'legal_reviewer', 'publisher', 'admin')),
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE verification_records (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type      VARCHAR(40) NOT NULL,       -- 'act', 'section', 'guide', 'case_law', 'constitution'
  entity_id        UUID NOT NULL,
  verified_by      UUID NOT NULL REFERENCES admin_users(id),
  official_source_id UUID REFERENCES official_sources(id),
  state            VARCHAR(24) NOT NULL CHECK (state IN ('verified', 'pending_review', 'outdated')),
  notes            TEXT,
  verified_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_log (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id         UUID REFERENCES admin_users(id),
  action           VARCHAR(60) NOT NULL,       -- 'create', 'update', 'publish', 'unpublish', 'flag_outdated'
  entity_type      VARCHAR(40) NOT NULL,
  entity_id        UUID NOT NULL,
  diff_json        JSONB,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);
