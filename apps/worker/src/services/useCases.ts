/**
 * Business use-case services for nextwave Worker (SRP + DIP + ISP: pure orchestration depending exclusively on narrow ports).
 * Depends on: @nextwave/shared, ports/repositories.ts.
 * Excludes: Hono HTTP context and Cloudflare SDK concrete adapters.
 */

import {
  buildAtomXml,
  buildJsonFeed,
  buildRssXml,
  EXPOSURE_TIERS,
  occupationsAndChangelogToFeedItems,
  reconcileVerifiedSubmission,
  SECTORS,
  serializeOccupationsToCsv,
  validateCommunitySubmission,
  validateWebhookSubscription,
  type ChangelogEntry,
  type DatasetSummary,
  type ExposureTierId,
  type OccupationQueryParams,
  type OccupationRecord,
  type SectorId
} from '@nextwave/shared';
import type {
  IChangelogRepository,
  IDatasetSummaryRepository,
  IOccupationRepository,
  IRateLimiter,
  ISnapshotStore,
  ISubmissionRepository,
  ISubscriptionRepository,
  IWebhookDispatcher,
  WebhookEventPayload
} from '../ports/repositories.js';

/**
 * OccupationQueryService: handles public read queries, snapshots, and filtered feeds (SRP).
 */
export class OccupationQueryService {
  constructor(
    private readonly occupations: IOccupationRepository,
    private readonly changelog: IChangelogRepository,
    private readonly summaryRepo: IDatasetSummaryRepository,
    private readonly submissions: ISubmissionRepository,
    private readonly snapshots: ISnapshotStore
  ) {}

  async listOccupations(params: OccupationQueryParams) {
    const [result, summary] = await Promise.all([
      this.occupations.query(params),
      this.summaryRepo.getSummary()
    ]);
    return {
      data: result.items,
      meta: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
        datasetVersion: summary?.version ?? 'uninitialized',
        apiMode: 'worker_d1' as const
      }
    };
  }

  async getOccupationDetail(slug: string) {
    const occupation = await this.occupations.getBySlug(slug);
    if (!occupation) return null;
    const communitySubmissions = await this.submissions.list({ occupationSlug: slug, limit: 20 });
    return { occupation, communitySubmissions };
  }

  async getSummary() {
    return this.summaryRepo.getSummary();
  }

  async listChangelog(limit = 30) {
    return this.changelog.list(limit);
  }

  async getSnapshot(format: 'json' | 'csv') {
    const cached = await this.snapshots.getLatest(format);
    if (cached) return cached;

    const all = await this.occupations.listAll(5000);
    const body = format === 'json' ? JSON.stringify(all) : serializeOccupationsToCsv(all);
    await this.snapshots.putLatest(format, body);
    return {
      body,
      contentType: format === 'json' ? 'application/json; charset=utf-8' : 'text/csv; charset=utf-8',
      etag: `"generated-${all.length}"`
    };
  }

  async buildFilteredFeed(
    format: 'rss' | 'atom' | 'json',
    siteUrl: string,
    feedUrl: string,
    params: OccupationQueryParams
  ) {
    const [{ items }, entriesLog] = await Promise.all([
      this.occupations.query({ ...params, limit: 40, page: 1 }),
      this.changelog.list(10)
    ]);
    const filterSummary = [
      params.region && params.region !== 'ALL' ? params.region : null,
      params.sector && params.sector !== 'ALL' ? params.sector : null,
      params.tier && params.tier !== 'ALL' ? params.tier : null,
      params.q ? `q=${params.q}` : null
    ]
      .filter(Boolean)
      .join(' · ');

    const feedOpts = {
      siteUrl,
      feedUrl,
      title: filterSummary ? `nextwave (${filterSummary})` : 'nextwave — Verified AI Occupational Shift Feed',
      description: 'Open, verifiable occupational AI displacement & irreplaceability observatory.',
      updatedAt: entriesLog[0]?.publishedAt ?? items[0]?.updatedAt ?? new Date().toISOString()
    };

    const entries = occupationsAndChangelogToFeedItems(
      siteUrl,
      filterSummary ? [] : entriesLog,
      items,
      45
    );

    if (format === 'rss') {
      return { body: buildRssXml(feedOpts, entries), contentType: 'application/rss+xml; charset=utf-8' };
    }
    if (format === 'atom') {
      return { body: buildAtomXml(feedOpts, entries), contentType: 'application/atom+xml; charset=utf-8' };
    }
    return {
      body: JSON.stringify(buildJsonFeed(feedOpts, entries), null, 2),
      contentType: 'application/feed+json; charset=utf-8'
    };
  }
}

/**
 * SubmissionService: validates, rate-limits, records, and idempotently reconciles community evidence (SRP).
 */
export class SubmissionService {
  constructor(
    private readonly submissions: ISubmissionRepository,
    private readonly occupations: IOccupationRepository,
    private readonly changelog: IChangelogRepository,
    private readonly summaryRepo: IDatasetSummaryRepository,
    private readonly snapshots: ISnapshotStore,
    private readonly rateLimiter: IRateLimiter
  ) {}

  async listRecent(opts: { status?: string; occupationSlug?: string; limit?: number }) {
    return this.submissions.list(opts);
  }

  async submit(rawBody: unknown, clientKey: string) {
    const quota = await this.rateLimiter.consume(`submit:${clientKey}`, 10, 3600);
    if (!quota.allowed) {
      return { ok: false as const, status: 429 as const, errors: ['Submission rate limit reached. Try again later.'] };
    }

    const validated = validateCommunitySubmission(rawBody);
    if (!validated.ok) {
      return { ok: false as const, status: 400 as const, errors: validated.errors };
    }

    const record = await this.submissions.create(validated.data);
    return { ok: true as const, status: 201 as const, data: record };
  }

  async review(id: string, status: 'verified' | 'rejected', reviewerNote: string | null) {
    const existing = await this.submissions.getById(id);
    if (!existing) return null;

    // Idempotency guard: prevent duplicate reconciliation if already settled with same status
    if (existing.status === status) {
      const currentOcc = existing.occupationSlug
        ? await this.occupations.getBySlug(existing.occupationSlug)
        : null;
      return { submission: existing, occupation: currentOcc, alreadyProcessed: true };
    }

    const updated = await this.submissions.updateStatus(id, status, reviewerNote);
    if (!updated) return null;

    let updatedOccupation: OccupationRecord | null = null;
    if (status === 'verified') {
      const nowIso = new Date().toISOString();
      const targetExisting = updated.occupationSlug
        ? await this.occupations.getBySlug(updated.occupationSlug)
        : null;
      const reconciled = reconcileVerifiedSubmission(targetExisting, updated, nowIso);
      updatedOccupation = await this.occupations.upsert(reconciled);

      const entry: ChangelogEntry = {
        id: `community-${updated.id.slice(0, 8)}`,
        version: `community.${nowIso.slice(0, 10).replace(/-/g, '.')}`,
        publishedAt: nowIso,
        kind: 'community_verified',
        titleZh: `社区核验更新：${updated.proposedTitleZh}`,
        titleEn: `Community verified update: ${updated.proposedTitleEn}`,
        summaryZh: `${updated.sourceTitle} — ${updated.rationale.slice(0, 200)}`,
        summaryEn: `${updated.sourceTitle} — ${updated.rationale.slice(0, 200)}`,
        affectedSlugs: [updatedOccupation.slug],
        sourceUrl: updated.sourceUrl
      };
      await this.changelog.append(entry);
      await this.snapshots.invalidate();
      await this.refreshSummaryCounts(nowIso);
    }

    return { submission: updated, occupation: updatedOccupation, alreadyProcessed: false };
  }

  private async refreshSummaryCounts(nowIso: string): Promise<void> {
    const prevSummary = await this.summaryRepo.getSummary();
    if (!prevSummary) return;
    const all = await this.occupations.listAll(5000);
    const tierCounts = Object.fromEntries(EXPOSURE_TIERS.map((t) => [t.id, 0])) as Record<ExposureTierId, number>;
    const sectorCounts = Object.fromEntries(SECTORS.map((s) => [s.id, 0])) as Record<SectorId, number>;
    const regionCounts = { CN: 0, US: 0, GLOBAL: 0 };
    let verifiedCount = 0;
    let unverifiedCount = 0;
    let multiSourceCount = 0;

    for (const occ of all) {
      tierCounts[occ.tier] = (tierCounts[occ.tier] ?? 0) + 1;
      sectorCounts[occ.sectorId] = (sectorCounts[occ.sectorId] ?? 0) + 1;
      regionCounts[occ.region] = (regionCounts[occ.region] ?? 0) + 1;
      if (occ.verificationStatus === 'verified') verifiedCount += 1;
      else unverifiedCount += 1;
      if (occ.citations.length >= 2) multiSourceCount += 1;
    }

    const nextSummary: DatasetSummary = {
      ...prevSummary,
      generatedAt: nowIso,
      totalOccupations: all.length,
      verifiedCount,
      unverifiedCount,
      multiSourceCount,
      tierCounts,
      regionCounts,
      sectorCounts
    };
    await this.summaryRepo.saveSummary(nextSummary);
  }
}

/**
 * SubscriptionService: manages reverse-subscription webhooks and dispatches verified changelog notifications (SRP).
 */
export class SubscriptionService {
  constructor(
    private readonly subscriptions: ISubscriptionRepository,
    private readonly occupations: IOccupationRepository,
    private readonly changelog: IChangelogRepository,
    private readonly rateLimiter: IRateLimiter,
    private readonly dispatcher: IWebhookDispatcher
  ) {}

  async subscribe(rawBody: unknown, clientKey: string, siteUrl: string) {
    const quota = await this.rateLimiter.consume(`sub:${clientKey}`, 15, 3600);
    if (!quota.allowed) {
      return { ok: false as const, status: 429 as const, errors: ['Too many subscription requests.'] };
    }

    const validated = validateWebhookSubscription(rawBody);
    if (!validated.ok) {
      return { ok: false as const, status: 400 as const, errors: validated.errors };
    }

    const signingSecret = `nwsec_${generateRandomHex(24)}`;
    const unsubscribeToken = `nwunsub_${generateRandomHex(16)}`;
    const created = await this.subscriptions.create(validated.data, signingSecret, unsubscribeToken);

    return {
      ok: true as const,
      status: 201 as const,
      data: {
        id: created.id,
        channel: created.channel,
        endpointUrl: created.endpointUrl,
        label: created.label,
        filter: created.filter,
        active: created.active,
        createdAt: created.createdAt,
        signingSecret,
        unsubscribeToken,
        unsubscribeUrl: `${siteUrl.replace(/\/$/, '')}/api/v1/subscriptions/${created.id}?token=${unsubscribeToken}`
      }
    };
  }

  async unsubscribe(id: string, token: string): Promise<boolean> {
    if (!token) return false;
    return this.subscriptions.deactivate(id, token);
  }

  async dispatchPending(siteUrl: string): Promise<{ checked: number; delivered: number; failed: number }> {
    const [activeSubs, entries] = await Promise.all([
      this.subscriptions.listActive(),
      this.changelog.list(1)
    ]);

    const latest = entries[0];
    if (!latest || activeSubs.length === 0) {
      return { checked: activeSubs.length, delivered: 0, failed: 0 };
    }

    const affectedRecords = (
      await Promise.all(latest.affectedSlugs.slice(0, 12).map((slug) => this.occupations.getBySlug(slug)))
    ).filter((r): r is OccupationRecord => r !== null);

    let delivered = 0;
    let failed = 0;

    for (const sub of activeSubs) {
      if (sub.lastChangelogId === latest.id) continue;

      const matched = affectedRecords.filter((occ) => {
        if (sub.filter.region !== 'ALL' && occ.region !== sub.filter.region) return false;
        if (sub.filter.sectorId !== 'ALL' && occ.sectorId !== sub.filter.sectorId) return false;
        if (sub.filter.tier !== 'ALL' && occ.tier !== sub.filter.tier) return false;
        if (sub.filter.occupationSlug && occ.slug !== sub.filter.occupationSlug) return false;
        return true;
      });

      const isGlobalBroadcast =
        sub.filter.region === 'ALL' &&
        sub.filter.sectorId === 'ALL' &&
        sub.filter.tier === 'ALL' &&
        !sub.filter.occupationSlug;

      if (!isGlobalBroadcast && matched.length === 0) continue;

      const payload: WebhookEventPayload = {
        event: 'nextwave.changelog.published',
        publishedAt: latest.publishedAt,
        siteUrl,
        entry: latest,
        matchedOccupations: (matched.length > 0 ? matched : affectedRecords.slice(0, 5)).map((o) => ({
          slug: o.slug,
          titleZh: o.titleZh,
          titleEn: o.titleEn,
          tier: o.tier,
          consensusScore: o.metrics.consensusScore
        }))
      };

      const res = await this.dispatcher.send(sub, payload);
      await this.subscriptions.recordDelivery({
        subscriptionId: sub.id,
        changelogId: latest.id,
        ok: res.ok,
        httpStatus: res.httpStatus,
        errorMessage: res.errorMessage,
        deactivateOnThreshold: true
      });

      if (res.ok) delivered += 1;
      else failed += 1;
    }

    return { checked: activeSubs.length, delivered, failed };
  }
}

function generateRandomHex(bytesLength: number): string {
  const bytes = new Uint8Array(bytesLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
