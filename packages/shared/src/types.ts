/**
 * Domain types for nextwave (SRP: single authoritative schema shared across ingestion, Worker API, and React UI).
 * Depends on: nothing (pure domain primitives).
 * Excludes: HTTP framework types, SQL row bindings, and UI view state.
 */

export type Locale = 'zh-CN' | 'en';

export type ExposureTierId =
  | 'core-displaced'
  | 'high-restructure'
  | 'hybrid-augmented'
  | 'low-exposure'
  | 'irreplaceable'
  | 'unverified';

export type ClassificationSystem = 'CN-2022' | 'US-BLS' | 'US-ONET' | 'GLOBAL-EMERGING';

export type RegionScope = 'CN' | 'US' | 'GLOBAL';

export type SectorId =
  | 'software-data-ai'
  | 'finance-business-admin'
  | 'media-design-creative'
  | 'science-engineering'
  | 'legal-governance-public'
  | 'education-training'
  | 'healthcare-wellness'
  | 'sales-hospitality-service'
  | 'transport-logistics'
  | 'construction-maintenance'
  | 'manufacturing-production'
  | 'agriculture-environment';

export type BarrierTagId =
  | 'digital-symbolic'
  | 'physical-field'
  | 'human-care'
  | 'regulated-liability'
  | 'emerging-2026';

export type VerificationStatus = 'verified' | 'community_pending' | 'unverified';

export type EvidenceKind =
  | 'open_dataset'
  | 'academic_paper'
  | 'government_report'
  | 'corporate_filing'
  | 'verified_news'
  | 'field_report';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface UpstreamSourceMeta {
  id: string;
  name: string;
  organization: string;
  region: RegionScope;
  classificationSystem: ClassificationSystem;
  repoUrl: string;
  rawDataUrl: string;
  paperOrDocUrl: string;
  license: string;
  methodology: BilingualText;
  scaleDescription: BilingualText;
  recordCount: number;
  sha256: string;
  fetchedAt: string;
}

export interface SourceCitation {
  sourceId: string;
  sourceName: string;
  metricName: string;
  rawValue: number;
  rawScale: string;
  normalizedScore: number; // 0..10 unified comparison scale
  normalizationNote: string;
  sourceUrl: string;
  excerpt: string | null;
  publishedAt: string;
}

export interface OccupationMetrics {
  /** Weighted consensus score (0..10), strictly null when no verified source exists. */
  consensusScore: number | null;
  /** Min/max across independent verified sources on the 0..10 normalized scale. */
  scoreMin: number | null;
  scoreMax: number | null;
  /** Empirical real-world AI usage applicability (0..1, e.g. Microsoft Bing Copilot dataset), null if absent. */
  empiricalApplicability: number | null;
  /** Human-expert theoretical LLM exposure beta (0..1, e.g. OpenAI GPTs-are-GPTs), null if absent. */
  humanExpertExposure: number | null;
  /** Verified headcount if available directly for this occupation (BLS 2024), null if only group-level or absent. */
  employmentCount: number | null;
  /** Verified group-level census employment note (e.g. China 2020 7th Census middle category estimate). */
  employmentGroupEstimate: number | null;
  employmentGroupLabel: string | null;
  /** Annual median pay in USD (BLS OOH), strictly null when unavailable. */
  medianPayUsd: number | null;
  /** BLS 2024-2034 projected outlook percentage, strictly null when unavailable. */
  outlookPct: number | null;
  /** Entry education requirement from official source, null when unavailable. */
  entryEducation: string | null;
  /** Verified AI-attributed layoff count from cited filings/community submissions; strictly null unless sourced. */
  verifiedLayoffCount: number | null;
}

export interface OccupationRecord {
  slug: string;
  code: string;
  classificationSystem: ClassificationSystem;
  region: RegionScope;
  titleZh: string;
  titleEn: string;
  sectorId: SectorId;
  subCategoryZh: string;
  subCategoryEn: string;
  tier: ExposureTierId;
  verificationStatus: VerificationStatus;
  barrierTags: BarrierTagId[];
  summaryZh: string | null;
  summaryEn: string | null;
  officialUrl: string | null;
  metrics: OccupationMetrics;
  citations: SourceCitation[];
  missingFields: string[];
  updatedAt: string;
}

export interface DatasetSummary {
  version: string;
  generatedAt: string;
  totalOccupations: number;
  verifiedCount: number;
  unverifiedCount: number;
  multiSourceCount: number;
  tierCounts: Record<ExposureTierId, number>;
  regionCounts: Record<RegionScope, number>;
  sectorCounts: Record<SectorId, number>;
  sources: UpstreamSourceMeta[];
}

export interface ChangelogEntry {
  id: string;
  version: string;
  publishedAt: string;
  kind: 'dataset_sync' | 'community_verified' | 'methodology_update' | 'schema_release';
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  affectedSlugs: string[];
  sourceUrl: string | null;
}

export interface CommunitySubmissionInput {
  submissionType: 'new_occupation' | 'evidence_update' | 'score_dispute' | 'layoff_filing';
  occupationSlug: string | null;
  proposedTitleZh: string;
  proposedTitleEn: string;
  region: RegionScope;
  sectorId: SectorId;
  proposedScore: number | null;
  evidenceKind: EvidenceKind;
  sourceTitle: string;
  sourceUrl: string;
  rationale: string;
  submitterHandle: string | null;
}

export interface CommunitySubmissionRecord extends CommunitySubmissionInput {
  id: string;
  status: 'pending_review' | 'verified' | 'rejected';
  reviewerNote: string | null;
  createdAt: string;
  reviewedAt: string | null;
}

export type WebhookChannel = 'generic_hmac' | 'slack' | 'discord' | 'feishu' | 'wecom';

export interface SubscriptionFilter {
  region: RegionScope | 'ALL';
  sectorId: SectorId | 'ALL';
  tier: ExposureTierId | 'ALL';
  occupationSlug: string | null;
}

export interface WebhookSubscriptionInput {
  channel: WebhookChannel;
  endpointUrl: string;
  filter: SubscriptionFilter;
  label: string | null;
}

export interface WebhookSubscriptionRecord extends WebhookSubscriptionInput {
  id: string;
  signingSecretPreview: string;
  active: boolean;
  createdAt: string;
  lastDeliveredAt: string | null;
  failureCount: number;
}

export interface OccupationQueryParams {
  q?: string;
  region?: RegionScope | 'ALL';
  sector?: SectorId | 'ALL';
  tier?: ExposureTierId | 'ALL';
  barrier?: BarrierTagId | 'ALL';
  sourceId?: string;
  onlyMultiSource?: boolean;
  onlyUnverified?: boolean;
  sortBy?: 'score_desc' | 'score_asc' | 'citations_desc' | 'employment_desc' | 'title_asc';
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    datasetVersion: string;
    apiMode: 'worker_d1' | 'static_snapshot';
  };
}
