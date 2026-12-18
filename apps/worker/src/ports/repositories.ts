/**
 * Narrow domain ports for nextwave Worker (DIP + ISP: segregated interfaces per bounded concern).
 * Depends on: @nextwave/shared domain types.
 * Excludes: Cloudflare D1/R2 SDK types and Hono HTTP context.
 */

import type {
  ChangelogEntry,
  CommunitySubmissionInput,
  CommunitySubmissionRecord,
  DatasetSummary,
  OccupationQueryParams,
  OccupationRecord,
  WebhookChannel,
  WebhookSubscriptionInput,
  WebhookSubscriptionRecord
} from '@nextwave/shared';

export interface IOccupationRepository {
  query(params: OccupationQueryParams): Promise<{
    items: OccupationRecord[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>;
  getBySlug(slug: string): Promise<OccupationRecord | null>;
  listAll(limit?: number): Promise<OccupationRecord[]>;
  upsert(record: OccupationRecord): Promise<OccupationRecord>;
}

export interface IChangelogRepository {
  list(limit?: number): Promise<ChangelogEntry[]>;
  append(entry: ChangelogEntry): Promise<void>;
}

export interface IDatasetSummaryRepository {
  getSummary(): Promise<DatasetSummary | null>;
  saveSummary(summary: DatasetSummary): Promise<void>;
}

export interface ISubmissionRepository {
  list(opts: { status?: string; occupationSlug?: string; limit?: number }): Promise<CommunitySubmissionRecord[]>;
  getById(id: string): Promise<CommunitySubmissionRecord | null>;
  create(input: CommunitySubmissionInput): Promise<CommunitySubmissionRecord>;
  updateStatus(
    id: string,
    status: 'verified' | 'rejected',
    reviewerNote: string | null
  ): Promise<CommunitySubmissionRecord | null>;
}

export interface StoredWebhookSubscription extends WebhookSubscriptionRecord {
  signingSecret: string;
  unsubscribeToken: string;
  lastChangelogId: string | null;
}

export interface ISubscriptionRepository {
  create(
    input: WebhookSubscriptionInput,
    signingSecret: string,
    unsubscribeToken: string
  ): Promise<StoredWebhookSubscription>;
  listActive(): Promise<StoredWebhookSubscription[]>;
  deactivate(id: string, unsubscribeToken: string): Promise<boolean>;
  recordDelivery(opts: {
    subscriptionId: string;
    changelogId: string;
    ok: boolean;
    httpStatus: number | null;
    errorMessage: string | null;
    deactivateOnThreshold?: boolean;
  }): Promise<void>;
}

export interface ISnapshotStore {
  getLatest(format: 'json' | 'csv'): Promise<{ body: string; contentType: string; etag: string } | null>;
  putLatest(format: 'json' | 'csv', body: string): Promise<void>;
  invalidate(): Promise<void>;
}

export interface IRateLimiter {
  consume(bucketKey: string, maxHits: number, windowSeconds: number): Promise<{ allowed: boolean; remaining: number }>;
}

export interface WebhookEventPayload {
  event: 'nextwave.changelog.published' | 'nextwave.subscription.verified';
  publishedAt: string;
  siteUrl: string;
  entry: ChangelogEntry;
  matchedOccupations: Array<{
    slug: string;
    titleZh: string;
    titleEn: string;
    tier: string;
    consensusScore: number | null;
  }>;
}

export interface IWebhookFormatter {
  readonly channel: WebhookChannel;
  format(payload: WebhookEventPayload): Record<string, unknown>;
}

export interface WebhookDispatchResult {
  ok: boolean;
  httpStatus: number | null;
  errorMessage: string | null;
}

export interface IWebhookDispatcher {
  send(
    subscription: StoredWebhookSubscription,
    payload: WebhookEventPayload
  ): Promise<WebhookDispatchResult>;
}
