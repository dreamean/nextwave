/**
 * Input validators for submissions, webhook subscriptions, and query parameters (SRP: strict zero-dependency boundary validation).
 * Depends on: types.ts, taxonomy.ts.
 * Excludes: database lookups, rate-limiting storage, and HTTP response formatting.
 */

import { EXPOSURE_TIERS, SECTORS } from './taxonomy.js';
import type {
  CommunitySubmissionInput,
  EvidenceKind,
  ExposureTierId,
  RegionScope,
  SectorId,
  WebhookChannel,
  WebhookSubscriptionInput
} from './types.js';

export interface ValidationResult<T> {
  ok: true;
  data: T;
}

export interface ValidationFailure {
  ok: false;
  errors: string[];
}

const VALID_SECTORS = new Set<string>(SECTORS.map((s) => s.id));
const VALID_TIERS = new Set<string>(EXPOSURE_TIERS.map((t) => t.id));
const VALID_REGIONS = new Set<string>(['CN', 'US', 'GLOBAL']);
const VALID_SUBMISSION_TYPES = new Set<string>([
  'new_occupation',
  'evidence_update',
  'score_dispute',
  'layoff_filing'
]);
const VALID_EVIDENCE_KINDS = new Set<string>([
  'open_dataset',
  'academic_paper',
  'government_report',
  'corporate_filing',
  'verified_news',
  'field_report'
]);
const VALID_WEBHOOK_CHANNELS = new Set<string>([
  'generic_hmac',
  'slack',
  'discord',
  'feishu',
  'wecom'
]);

/**
 * Validates that a URL is strictly public http(s) and rejects loopback, private, CGNAT,
 * link-local, multicast, IPv6 literals, credentials, and trailing-dot local hostnames (SSRF hardening).
 */
export function isSafePublicHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    if (parsed.username || parsed.password) {
      return false;
    }
    const host = parsed.hostname.toLowerCase().replace(/\.+$/, '');
    if (!host || host.startsWith('[') || host.includes(':')) {
      return false;
    }
    if (
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }
    const ipv4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
    if (ipv4) {
      const octets = [Number(ipv4[1]), Number(ipv4[2]), Number(ipv4[3]), Number(ipv4[4])];
      if (octets.some((n) => n < 0 || n > 255)) return false;
      const [a, b] = [octets[0]!, octets[1]!];
      if (
        a === 0 ||
        a === 10 ||
        a === 127 ||
        (a === 100 && b >= 64 && b <= 127) ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168) ||
        a >= 224
      ) {
        return false;
      }
    }
    return host.includes('.');
  } catch {
    return false;
  }
}

export function validateCommunitySubmission(
  raw: unknown
): ValidationResult<CommunitySubmissionInput> | ValidationFailure {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['Payload must be a JSON object.'] };
  }
  const input = raw as Record<string, unknown>;
  const errors: string[] = [];

  const submissionType = String(input.submissionType ?? '');
  if (!VALID_SUBMISSION_TYPES.has(submissionType)) {
    errors.push('Invalid submissionType.');
  }

  const proposedTitleZh = cleanText(input.proposedTitleZh, 120);
  const proposedTitleEn = cleanText(input.proposedTitleEn, 140);
  if (!proposedTitleZh && !proposedTitleEn) {
    errors.push('At least one occupation title (Chinese or English) is required.');
  }

  const region = String(input.region ?? 'GLOBAL');
  if (!VALID_REGIONS.has(region)) {
    errors.push('Invalid region scope.');
  }

  const sectorId = String(input.sectorId ?? '');
  if (!VALID_SECTORS.has(sectorId)) {
    errors.push('Invalid sectorId.');
  }

  let proposedScore: number | null = null;
  if (input.proposedScore !== null && input.proposedScore !== undefined && input.proposedScore !== '') {
    const num = Number(input.proposedScore);
    if (Number.isNaN(num) || num < 0 || num > 10) {
      errors.push('proposedScore must be null or a number between 0 and 10.');
    } else {
      proposedScore = Math.round(num * 10) / 10;
    }
  }

  const evidenceKind = String(input.evidenceKind ?? '');
  if (!VALID_EVIDENCE_KINDS.has(evidenceKind)) {
    errors.push('Invalid evidenceKind.');
  }

  const sourceTitle = cleanText(input.sourceTitle, 180);
  if (sourceTitle.length < 4) {
    errors.push('sourceTitle must be at least 4 characters so reviewers can verify provenance.');
  }

  const sourceUrl = String(input.sourceUrl ?? '').trim();
  if (!isSafePublicHttpUrl(sourceUrl)) {
    errors.push('sourceUrl must be a valid public http(s) URL.');
  }

  const rationale = cleanText(input.rationale, 2000);
  if (rationale.length < 15) {
    errors.push('rationale must explain the verifiable evidence in at least 15 characters.');
  }

  const occupationSlug =
    typeof input.occupationSlug === 'string' && input.occupationSlug.trim().length > 0
      ? input.occupationSlug.trim().slice(0, 120)
      : null;

  const submitterHandle =
    typeof input.submitterHandle === 'string' && input.submitterHandle.trim().length > 0
      ? cleanText(input.submitterHandle, 60)
      : null;

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      submissionType: submissionType as CommunitySubmissionInput['submissionType'],
      occupationSlug,
      proposedTitleZh: proposedTitleZh || proposedTitleEn,
      proposedTitleEn: proposedTitleEn || proposedTitleZh,
      region: region as RegionScope,
      sectorId: sectorId as SectorId,
      proposedScore,
      evidenceKind: evidenceKind as EvidenceKind,
      sourceTitle,
      sourceUrl,
      rationale,
      submitterHandle
    }
  };
}

export function validateWebhookSubscription(
  raw: unknown
): ValidationResult<WebhookSubscriptionInput> | ValidationFailure {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['Payload must be a JSON object.'] };
  }
  const input = raw as Record<string, unknown>;
  const errors: string[] = [];

  const channel = String(input.channel ?? '');
  if (!VALID_WEBHOOK_CHANNELS.has(channel)) {
    errors.push('Unsupported webhook channel.');
  }

  const endpointUrl = String(input.endpointUrl ?? '').trim();
  if (!endpointUrl.startsWith('https://') || !isSafePublicHttpUrl(endpointUrl)) {
    errors.push('endpointUrl must be a valid public https:// URL.');
  }

  const rawFilter = (input.filter && typeof input.filter === 'object'
    ? input.filter
    : {}) as Record<string, unknown>;

  const region = String(rawFilter.region ?? 'ALL');
  if (region !== 'ALL' && !VALID_REGIONS.has(region)) {
    errors.push('Invalid filter.region.');
  }

  const sectorId = String(rawFilter.sectorId ?? 'ALL');
  if (sectorId !== 'ALL' && !VALID_SECTORS.has(sectorId)) {
    errors.push('Invalid filter.sectorId.');
  }

  const tier = String(rawFilter.tier ?? 'ALL');
  if (tier !== 'ALL' && !VALID_TIERS.has(tier)) {
    errors.push('Invalid filter.tier.');
  }

  const occupationSlug =
    typeof rawFilter.occupationSlug === 'string' && rawFilter.occupationSlug.trim().length > 0
      ? rawFilter.occupationSlug.trim().slice(0, 120)
      : null;

  const label =
    typeof input.label === 'string' && input.label.trim().length > 0
      ? cleanText(input.label, 80)
      : null;

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      channel: channel as WebhookChannel,
      endpointUrl,
      label,
      filter: {
        region: region as RegionScope | 'ALL',
        sectorId: sectorId as SectorId | 'ALL',
        tier: tier as ExposureTierId | 'ALL',
        occupationSlug
      }
    }
  };
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}
