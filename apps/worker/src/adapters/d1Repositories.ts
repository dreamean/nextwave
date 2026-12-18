/**
 * Cloudflare D1 repository adapters (SRP: pure SQLite row mapping & persistence, zero domain scoring rules).
 * Depends on: Cloudflare D1Database binding, @nextwave/shared, ports/repositories.ts.
 * Excludes: domain consensus scoring, webhook dispatch, and R2 object storage.
 */

import {
  parsePositiveInt,
  type ChangelogEntry,
  type CommunitySubmissionInput,
  type CommunitySubmissionRecord,
  type DatasetSummary,
  type OccupationQueryParams,
  type OccupationRecord,
  type SourceCitation,
  type WebhookSubscriptionInput
} from '@nextwave/shared';
import type {
  IChangelogRepository,
  IDatasetSummaryRepository,
  IOccupationRepository,
  IRateLimiter,
  ISubmissionRepository,
  ISubscriptionRepository,
  StoredWebhookSubscription
} from '../ports/repositories.js';

interface OccupationRow {
  slug: string;
  code: string;
  classification_system: string;
  region: string;
  title_zh: string;
  title_en: string;
  sector_id: string;
  sub_category_zh: string;
  sub_category_en: string;
  tier: string;
  verification_status: string;
  barrier_tags_json: string;
  summary_zh: string | null;
  summary_en: string | null;
  official_url: string | null;
  consensus_score: number | null;
  score_min: number | null;
  score_max: number | null;
  empirical_applicability: number | null;
  human_expert_exposure: number | null;
  employment_count: number | null;
  employment_group_estimate: number | null;
  employment_group_label: string | null;
  median_pay_usd: number | null;
  outlook_pct: number | null;
  entry_education: string | null;
  verified_layoff_count: number | null;
  citations_json: string;
  missing_fields_json: string;
  updated_at: string;
}

function mapOccupationRow(row: OccupationRow): OccupationRecord {
  return {
    slug: row.slug,
    code: row.code,
    classificationSystem: row.classification_system as OccupationRecord['classificationSystem'],
    region: row.region as OccupationRecord['region'],
    titleZh: row.title_zh,
    titleEn: row.title_en,
    sectorId: row.sector_id as OccupationRecord['sectorId'],
    subCategoryZh: row.sub_category_zh,
    subCategoryEn: row.sub_category_en,
    tier: row.tier as OccupationRecord['tier'],
    verificationStatus: row.verification_status as OccupationRecord['verificationStatus'],
    barrierTags: safeJsonParse(row.barrier_tags_json, []),
    summaryZh: row.summary_zh,
    summaryEn: row.summary_en,
    officialUrl: row.official_url,
    metrics: {
      consensusScore: row.consensus_score,
      scoreMin: row.score_min,
      scoreMax: row.score_max,
      empiricalApplicability: row.empirical_applicability,
      humanExpertExposure: row.human_expert_exposure,
      employmentCount: row.employment_count,
      employmentGroupEstimate: row.employment_group_estimate,
      employmentGroupLabel: row.employment_group_label,
      medianPayUsd: row.median_pay_usd,
      outlookPct: row.outlook_pct,
      entryEducation: row.entry_education,
      verifiedLayoffCount: row.verified_layoff_count
    },
    citations: safeJsonParse<SourceCitation[]>(row.citations_json, []),
    missingFields: safeJsonParse<string[]>(row.missing_fields_json, []),
    updatedAt: row.updated_at
  };
}

function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function escapeSqlLike(raw: string): string {
  return raw.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}

/**
 * D1OccupationRepository: parameterized CRUD queries over the D1 occupations table (SRP).
 */
export class D1OccupationRepository implements IOccupationRepository {
  constructor(private readonly db: D1Database) {}

  async query(params: OccupationQueryParams) {
    const where: string[] = [];
    const bindings: unknown[] = [];

    if (params.region && params.region !== 'ALL') {
      where.push('region = ?');
      bindings.push(params.region);
    }
    if (params.sector && params.sector !== 'ALL') {
      where.push('sector_id = ?');
      bindings.push(params.sector);
    }
    if (params.tier && params.tier !== 'ALL') {
      where.push('tier = ?');
      bindings.push(params.tier);
    }
    if (params.barrier && params.barrier !== 'ALL') {
      where.push("barrier_tags_json LIKE ? ESCAPE '\\'");
      bindings.push(`%"${escapeSqlLike(params.barrier)}"%`);
    }
    if (params.sourceId) {
      where.push("citations_json LIKE ? ESCAPE '\\'");
      bindings.push(`%"sourceId":"${escapeSqlLike(params.sourceId)}"%`);
    }
    if (params.onlyMultiSource) {
      where.push('citation_count >= 2');
    }
    if (params.onlyUnverified) {
      where.push("verification_status = 'unverified'");
    }
    if (params.q && params.q.trim().length > 0) {
      const pattern = `%${escapeSqlLike(params.q.trim().toLowerCase())}%`;
      where.push(
        `(LOWER(title_zh) LIKE ? ESCAPE '\\' OR LOWER(title_en) LIKE ? ESCAPE '\\' OR LOWER(code) LIKE ? ESCAPE '\\' OR LOWER(slug) LIKE ? ESCAPE '\\' OR LOWER(sub_category_zh) LIKE ? ESCAPE '\\' OR LOWER(sub_category_en) LIKE ? ESCAPE '\\' OR LOWER(COALESCE(summary_zh, '')) LIKE ? ESCAPE '\\' OR LOWER(COALESCE(summary_en, '')) LIKE ? ESCAPE '\\')`
      );
      bindings.push(pattern, pattern, pattern, pattern, pattern, pattern, pattern, pattern);
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';
    const orderSql = this.buildOrderClause(params.sortBy);
    const limit = parsePositiveInt(params.limit, 50, 1, 200);
    const requestedPage = parsePositiveInt(params.page, 1, 1, 10000);

    const countRow = await this.db
      .prepare(`SELECT COUNT(*) AS cnt FROM occupations ${whereSql}`)
      .bind(...bindings)
      .first<{ cnt: number }>();

    const total = Number(countRow?.cnt ?? 0);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(requestedPage, totalPages);
    const safeOffset = (safePage - 1) * limit;

    const result = await this.db
      .prepare(`SELECT * FROM occupations ${whereSql} ${orderSql} LIMIT ? OFFSET ?`)
      .bind(...bindings, limit, safeOffset)
      .all<OccupationRow>();

    return {
      items: (result.results ?? []).map(mapOccupationRow),
      total,
      page: safePage,
      limit,
      totalPages
    };
  }

  async getBySlug(slug: string): Promise<OccupationRecord | null> {
    const row = await this.db
      .prepare('SELECT * FROM occupations WHERE slug = ?')
      .bind(slug)
      .first<OccupationRow>();
    return row ? mapOccupationRow(row) : null;
  }

  async listAll(limit = 5000): Promise<OccupationRecord[]> {
    const safeLimit = parsePositiveInt(limit, 5000, 1, 10000);
    const result = await this.db
      .prepare('SELECT * FROM occupations ORDER BY (consensus_score IS NULL) ASC, consensus_score DESC, code ASC LIMIT ?')
      .bind(safeLimit)
      .all<OccupationRow>();
    return (result.results ?? []).map(mapOccupationRow);
  }

  async upsert(record: OccupationRecord): Promise<OccupationRecord> {
    const m = record.metrics;
    await this.db
      .prepare(
        `INSERT OR REPLACE INTO occupations (
          slug, code, classification_system, region, title_zh, title_en, sector_id,
          sub_category_zh, sub_category_en, tier, verification_status, barrier_tags_json,
          summary_zh, summary_en, official_url, consensus_score, score_min, score_max,
          empirical_applicability, human_expert_exposure, employment_count,
          employment_group_estimate, employment_group_label, median_pay_usd,
          outlook_pct, entry_education, verified_layoff_count, citation_count,
          citations_json, missing_fields_json, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        record.slug,
        record.code,
        record.classificationSystem,
        record.region,
        record.titleZh,
        record.titleEn,
        record.sectorId,
        record.subCategoryZh,
        record.subCategoryEn,
        record.tier,
        record.verificationStatus,
        JSON.stringify(record.barrierTags),
        record.summaryZh,
        record.summaryEn,
        record.officialUrl,
        m.consensusScore,
        m.scoreMin,
        m.scoreMax,
        m.empiricalApplicability,
        m.humanExpertExposure,
        m.employmentCount,
        m.employmentGroupEstimate,
        m.employmentGroupLabel,
        m.medianPayUsd,
        m.outlookPct,
        m.entryEducation,
        m.verifiedLayoffCount,
        record.citations.length,
        JSON.stringify(record.citations),
        JSON.stringify(record.missingFields),
        record.updatedAt
      )
      .run();
    return record;
  }

  private buildOrderClause(sortBy: OccupationQueryParams['sortBy']): string {
    switch (sortBy) {
      case 'score_asc':
        return 'ORDER BY (consensus_score IS NULL) ASC, consensus_score ASC, citation_count DESC, code ASC';
      case 'citations_desc':
        return 'ORDER BY citation_count DESC, (consensus_score IS NULL) ASC, consensus_score DESC, code ASC';
      case 'employment_desc':
        return 'ORDER BY COALESCE(employment_count, employment_group_estimate, -1) DESC, consensus_score DESC, code ASC';
      case 'title_asc':
        return 'ORDER BY title_zh ASC';
      case 'score_desc':
      default:
        return 'ORDER BY (consensus_score IS NULL) ASC, consensus_score DESC, citation_count DESC, code ASC';
    }
  }
}

/**
 * D1ChangelogRepository: reads and appends versioned changelog entries in D1 (SRP).
 */
export class D1ChangelogRepository implements IChangelogRepository {
  constructor(private readonly db: D1Database) {}

  async list(limit = 30): Promise<ChangelogEntry[]> {
    const safeLimit = parsePositiveInt(limit, 30, 1, 100);
    const result = await this.db
      .prepare('SELECT * FROM changelog_entries ORDER BY published_at DESC LIMIT ?')
      .bind(safeLimit)
      .all<{
        id: string;
        version: string;
        published_at: string;
        kind: ChangelogEntry['kind'];
        title_zh: string;
        title_en: string;
        summary_zh: string;
        summary_en: string;
        affected_slugs_json: string;
        source_url: string | null;
      }>();

    return (result.results ?? []).map((r) => ({
      id: r.id,
      version: r.version,
      publishedAt: r.published_at,
      kind: r.kind,
      titleZh: r.title_zh,
      titleEn: r.title_en,
      summaryZh: r.summary_zh,
      summaryEn: r.summary_en,
      affectedSlugs: safeJsonParse<string[]>(r.affected_slugs_json, []),
      sourceUrl: r.source_url
    }));
  }

  async append(entry: ChangelogEntry): Promise<void> {
    await this.db
      .prepare(
        'INSERT OR REPLACE INTO changelog_entries (id, version, published_at, kind, title_zh, title_en, summary_zh, summary_en, affected_slugs_json, source_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(
        entry.id,
        entry.version,
        entry.publishedAt,
        entry.kind,
        entry.titleZh,
        entry.titleEn,
        entry.summaryZh,
        entry.summaryEn,
        JSON.stringify(entry.affectedSlugs),
        entry.sourceUrl
      )
      .run();
  }
}

/**
 * D1DatasetSummaryRepository: persists aggregate dataset summary & provenance metadata in D1 (SRP).
 */
export class D1DatasetSummaryRepository implements IDatasetSummaryRepository {
  constructor(private readonly db: D1Database) {}

  async getSummary(): Promise<DatasetSummary | null> {
    const row = await this.db
      .prepare("SELECT value_json FROM dataset_meta WHERE key = 'summary'")
      .first<{ value_json: string }>();
    return row ? safeJsonParse<DatasetSummary | null>(row.value_json, null) : null;
  }

  async saveSummary(summary: DatasetSummary): Promise<void> {
    await this.db
      .prepare("INSERT OR REPLACE INTO dataset_meta (key, value_json, updated_at) VALUES ('summary', ?, ?)")
      .bind(JSON.stringify(summary), summary.generatedAt)
      .run();
  }
}

/**
 * D1SubmissionRepository: persists and updates community evidence submissions in D1 (SRP).
 */
export class D1SubmissionRepository implements ISubmissionRepository {
  constructor(private readonly db: D1Database) {}

  async list(opts: { status?: string; occupationSlug?: string; limit?: number }): Promise<CommunitySubmissionRecord[]> {
    const where: string[] = [];
    const bindings: unknown[] = [];
    if (opts.status) {
      where.push('status = ?');
      bindings.push(opts.status);
    }
    if (opts.occupationSlug) {
      where.push('occupation_slug = ?');
      bindings.push(opts.occupationSlug);
    }
    const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';
    const limit = parsePositiveInt(opts.limit, 30, 1, 100);
    const res = await this.db
      .prepare(`SELECT * FROM community_submissions ${whereSql} ORDER BY created_at DESC LIMIT ?`)
      .bind(...bindings, limit)
      .all<Record<string, unknown>>();
    return (res.results ?? []).map(mapSubmissionRow);
  }

  async getById(id: string): Promise<CommunitySubmissionRecord | null> {
    const row = await this.db
      .prepare('SELECT * FROM community_submissions WHERE id = ?')
      .bind(id)
      .first<Record<string, unknown>>();
    return row ? mapSubmissionRow(row) : null;
  }

  async create(input: CommunitySubmissionInput): Promise<CommunitySubmissionRecord> {
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    await this.db
      .prepare(
        `INSERT INTO community_submissions (
          id, submission_type, occupation_slug, proposed_title_zh, proposed_title_en,
          region, sector_id, proposed_score, evidence_kind, source_title, source_url,
          rationale, submitter_handle, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review', ?)`
      )
      .bind(
        id,
        input.submissionType,
        input.occupationSlug,
        input.proposedTitleZh,
        input.proposedTitleEn,
        input.region,
        input.sectorId,
        input.proposedScore,
        input.evidenceKind,
        input.sourceTitle,
        input.sourceUrl,
        input.rationale,
        input.submitterHandle,
        createdAt
      )
      .run();

    return {
      ...input,
      id,
      status: 'pending_review',
      reviewerNote: null,
      createdAt,
      reviewedAt: null
    };
  }

  async updateStatus(
    id: string,
    status: 'verified' | 'rejected',
    reviewerNote: string | null
  ): Promise<CommunitySubmissionRecord | null> {
    const reviewedAt = new Date().toISOString();
    await this.db
      .prepare('UPDATE community_submissions SET status = ?, reviewer_note = ?, reviewed_at = ? WHERE id = ?')
      .bind(status, reviewerNote, reviewedAt, id)
      .run();
    return this.getById(id);
  }
}

function mapSubmissionRow(row: Record<string, unknown>): CommunitySubmissionRecord {
  return {
    id: String(row.id),
    submissionType: String(row.submission_type) as CommunitySubmissionRecord['submissionType'],
    occupationSlug: row.occupation_slug ? String(row.occupation_slug) : null,
    proposedTitleZh: String(row.proposed_title_zh),
    proposedTitleEn: String(row.proposed_title_en),
    region: String(row.region) as CommunitySubmissionRecord['region'],
    sectorId: String(row.sector_id) as CommunitySubmissionRecord['sectorId'],
    proposedScore: row.proposed_score !== null && row.proposed_score !== undefined ? Number(row.proposed_score) : null,
    evidenceKind: String(row.evidence_kind) as CommunitySubmissionRecord['evidenceKind'],
    sourceTitle: String(row.source_title),
    sourceUrl: String(row.source_url),
    rationale: String(row.rationale),
    submitterHandle: row.submitter_handle ? String(row.submitter_handle) : null,
    status: String(row.status) as CommunitySubmissionRecord['status'],
    reviewerNote: row.reviewer_note ? String(row.reviewer_note) : null,
    createdAt: String(row.created_at),
    reviewedAt: row.reviewed_at ? String(row.reviewed_at) : null
  };
}

/**
 * D1SubscriptionRepository: stores reverse-subscription webhook targets & delivery audit logs (SRP).
 */
export class D1SubscriptionRepository implements ISubscriptionRepository {
  constructor(private readonly db: D1Database) {}

  async create(
    input: WebhookSubscriptionInput,
    signingSecret: string,
    unsubscribeToken: string
  ): Promise<StoredWebhookSubscription> {
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    await this.db
      .prepare(
        `INSERT INTO webhook_subscriptions (
          id, channel, endpoint_url, label, filter_json, signing_secret, unsubscribe_token, active, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)`
      )
      .bind(
        id,
        input.channel,
        input.endpointUrl,
        input.label,
        JSON.stringify(input.filter),
        signingSecret,
        unsubscribeToken,
        createdAt
      )
      .run();

    return {
      ...input,
      id,
      signingSecret,
      signingSecretPreview: `${signingSecret.slice(0, 8)}...`,
      unsubscribeToken,
      active: true,
      lastChangelogId: null,
      lastDeliveredAt: null,
      failureCount: 0,
      createdAt
    };
  }

  async listActive(): Promise<StoredWebhookSubscription[]> {
    const res = await this.db
      .prepare('SELECT * FROM webhook_subscriptions WHERE active = 1 ORDER BY created_at DESC LIMIT 200')
      .all<Record<string, unknown>>();
    return (res.results ?? []).map((row) => {
      const secret = String(row.signing_secret);
      return {
        id: String(row.id),
        channel: String(row.channel) as StoredWebhookSubscription['channel'],
        endpointUrl: String(row.endpoint_url),
        label: row.label ? String(row.label) : null,
        filter: safeJsonParse(String(row.filter_json), {
          region: 'ALL',
          sectorId: 'ALL',
          tier: 'ALL',
          occupationSlug: null
        }),
        signingSecret: secret,
        signingSecretPreview: `${secret.slice(0, 8)}...`,
        unsubscribeToken: String(row.unsubscribe_token),
        active: Number(row.active) === 1,
        lastChangelogId: row.last_changelog_id ? String(row.last_changelog_id) : null,
        lastDeliveredAt: row.last_delivered_at ? String(row.last_delivered_at) : null,
        failureCount: Number(row.failure_count ?? 0),
        createdAt: String(row.created_at)
      };
    });
  }

  async deactivate(id: string, unsubscribeToken: string): Promise<boolean> {
    const res = await this.db
      .prepare('UPDATE webhook_subscriptions SET active = 0 WHERE id = ? AND unsubscribe_token = ?')
      .bind(id, unsubscribeToken)
      .run();
    return (res.meta?.changes ?? 0) > 0;
  }

  async recordDelivery(opts: {
    subscriptionId: string;
    changelogId: string;
    ok: boolean;
    httpStatus: number | null;
    errorMessage: string | null;
    deactivateOnThreshold?: boolean;
  }): Promise<void> {
    const now = new Date().toISOString();
    await this.db
      .prepare(
        'INSERT INTO webhook_deliveries (id, subscription_id, changelog_id, http_status, ok, error_message, delivered_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(
        crypto.randomUUID(),
        opts.subscriptionId,
        opts.changelogId,
        opts.httpStatus,
        opts.ok ? 1 : 0,
        opts.errorMessage,
        now
      )
      .run();

    if (opts.ok) {
      await this.db
        .prepare(
          'UPDATE webhook_subscriptions SET last_changelog_id = ?, last_delivered_at = ?, failure_count = 0 WHERE id = ?'
        )
        .bind(opts.changelogId, now, opts.subscriptionId)
        .run();
    } else {
      await this.db
        .prepare(
          `UPDATE webhook_subscriptions
           SET failure_count = failure_count + 1,
               active = CASE WHEN ? = 1 AND failure_count + 1 >= 5 THEN 0 ELSE active END
           WHERE id = ?`
        )
        .bind(opts.deactivateOnThreshold ? 1 : 0, opts.subscriptionId)
        .run();
    }
  }
}

/**
 * D1RateLimiter: single-statement atomic SQLite sliding-window anti-abuse quota (eliminates TOCTOU race) (SRP).
 */
export class D1RateLimiter implements IRateLimiter {
  constructor(private readonly db: D1Database) {}

  async consume(bucketKey: string, maxHits: number, windowSeconds: number) {
    const nowSec = Math.floor(Date.now() / 1000);
    const nextReset = nowSec + windowSeconds;
    const row = await this.db
      .prepare(
        `INSERT INTO rate_limits (bucket_key, hits, window_reset_at)
         VALUES (?, 1, ?)
         ON CONFLICT(bucket_key) DO UPDATE SET
           hits = CASE WHEN rate_limits.window_reset_at <= ? THEN 1 ELSE rate_limits.hits + 1 END,
           window_reset_at = CASE WHEN rate_limits.window_reset_at <= ? THEN ? ELSE rate_limits.window_reset_at END
         RETURNING hits`
      )
      .bind(bucketKey, nextReset, nowSec, nowSec, nextReset)
      .first<{ hits: number }>();

    const hits = Number(row?.hits ?? 1);
    return {
      allowed: hits <= maxHits,
      remaining: Math.max(0, maxHits - hits)
    };
  }
}
