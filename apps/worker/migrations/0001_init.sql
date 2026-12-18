-- nextwave D1 SQLite Schema (Migration 0001)
-- Normalized, indexed tables optimized for Cloudflare D1 free-tier read/write quotas.

CREATE TABLE IF NOT EXISTS dataset_meta (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS occupations (
  slug TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  classification_system TEXT NOT NULL,
  region TEXT NOT NULL,
  title_zh TEXT NOT NULL,
  title_en TEXT NOT NULL,
  sector_id TEXT NOT NULL,
  sub_category_zh TEXT NOT NULL,
  sub_category_en TEXT NOT NULL,
  tier TEXT NOT NULL,
  verification_status TEXT NOT NULL,
  barrier_tags_json TEXT NOT NULL,
  summary_zh TEXT,
  summary_en TEXT,
  official_url TEXT,
  consensus_score REAL,
  score_min REAL,
  score_max REAL,
  empirical_applicability REAL,
  human_expert_exposure REAL,
  employment_count INTEGER,
  employment_group_estimate INTEGER,
  employment_group_label TEXT,
  median_pay_usd INTEGER,
  outlook_pct REAL,
  entry_education TEXT,
  verified_layoff_count INTEGER,
  citation_count INTEGER NOT NULL DEFAULT 0,
  citations_json TEXT NOT NULL,
  missing_fields_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_occ_region_tier ON occupations(region, tier);
CREATE INDEX IF NOT EXISTS idx_occ_sector_score ON occupations(sector_id, consensus_score DESC);
CREATE INDEX IF NOT EXISTS idx_occ_score_desc ON occupations(consensus_score DESC, citation_count DESC);
CREATE INDEX IF NOT EXISTS idx_occ_verification ON occupations(verification_status, updated_at DESC);

CREATE TABLE IF NOT EXISTS changelog_entries (
  id TEXT PRIMARY KEY,
  version TEXT NOT NULL,
  published_at TEXT NOT NULL,
  kind TEXT NOT NULL,
  title_zh TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_zh TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  affected_slugs_json TEXT NOT NULL,
  source_url TEXT
);

CREATE INDEX IF NOT EXISTS idx_changelog_pub ON changelog_entries(published_at DESC);

CREATE TABLE IF NOT EXISTS community_submissions (
  id TEXT PRIMARY KEY,
  submission_type TEXT NOT NULL,
  occupation_slug TEXT,
  proposed_title_zh TEXT NOT NULL,
  proposed_title_en TEXT NOT NULL,
  region TEXT NOT NULL,
  sector_id TEXT NOT NULL,
  proposed_score REAL,
  evidence_kind TEXT NOT NULL,
  source_title TEXT NOT NULL,
  source_url TEXT NOT NULL,
  rationale TEXT NOT NULL,
  submitter_handle TEXT,
  status TEXT NOT NULL DEFAULT 'pending_review',
  reviewer_note TEXT,
  created_at TEXT NOT NULL,
  reviewed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_sub_status_created ON community_submissions(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sub_slug ON community_submissions(occupation_slug);

CREATE TABLE IF NOT EXISTS webhook_subscriptions (
  id TEXT PRIMARY KEY,
  channel TEXT NOT NULL,
  endpoint_url TEXT NOT NULL,
  label TEXT,
  filter_json TEXT NOT NULL,
  signing_secret TEXT NOT NULL,
  unsubscribe_token TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  last_changelog_id TEXT,
  last_delivered_at TEXT,
  failure_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_hooks_active ON webhook_subscriptions(active);

CREATE TABLE IF NOT EXISTS webhook_deliveries (
  id TEXT PRIMARY KEY,
  subscription_id TEXT NOT NULL,
  changelog_id TEXT NOT NULL,
  http_status INTEGER,
  ok INTEGER NOT NULL,
  error_message TEXT,
  delivered_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS rate_limits (
  bucket_key TEXT PRIMARY KEY,
  hits INTEGER NOT NULL DEFAULT 0,
  window_reset_at INTEGER NOT NULL
);
