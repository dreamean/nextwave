/**
 * Domain reconciliation for verified community submissions (SRP: pure occupation merge & consensus recomputation).
 * Shared identically by Cloudflare Worker services and unit tests (DRY).
 * Depends on: types.ts, scoring.ts.
 * Excludes: D1 SQL queries and HTTP transport.
 */

import { classifyExposureTier, computeConsensusFromCitations } from './scoring.js';
import type {
  CommunitySubmissionRecord,
  OccupationRecord,
  SourceCitation
} from './types.js';

export function reconcileVerifiedSubmission(
  existing: OccupationRecord | null,
  submission: CommunitySubmissionRecord,
  nowIso: string
): OccupationRecord {
  const citationId = `community-${submission.id}`;
  const newCitation: SourceCitation | null =
    submission.proposedScore !== null
      ? {
          sourceId: citationId,
          sourceName: `Community Verified · ${submission.sourceTitle}`,
          metricName: submission.evidenceKind,
          rawValue: submission.proposedScore,
          rawScale: '0–10',
          normalizedScore: submission.proposedScore,
          normalizationNote: 'Community evidence verified by moderator',
          sourceUrl: submission.sourceUrl,
          excerpt: submission.rationale.slice(0, 280),
          publishedAt: nowIso
        }
      : null;

  if (existing) {
    const deduped = existing.citations.filter((c) => c.sourceId !== citationId);
    const nextCitations = newCitation ? [...deduped, newCitation] : deduped;
    const consensus = computeConsensusFromCitations(nextCitations);
    const nextTier = classifyExposureTier(consensus.consensusScore);
    const nextStatus = consensus.consensusScore !== null ? 'verified' : existing.verificationStatus;

    return {
      ...existing,
      tier: nextTier,
      verificationStatus: nextStatus,
      metrics: {
        ...existing.metrics,
        consensusScore: consensus.consensusScore,
        scoreMin: consensus.scoreMin,
        scoreMax: consensus.scoreMax
      },
      citations: nextCitations,
      missingFields:
        consensus.consensusScore !== null
          ? existing.missingFields.filter((f) => f !== 'consensusScore')
          : existing.missingFields,
      updatedAt: nowIso
    };
  }

  const slug =
    submission.occupationSlug ??
    `community-${submission.region.toLowerCase()}-${submission.id.slice(0, 8)}`;
  const citations = newCitation ? [newCitation] : [];
  const consensus = computeConsensusFromCitations(citations);
  const tier = classifyExposureTier(consensus.consensusScore);
  const verificationStatus = consensus.consensusScore !== null ? 'verified' : 'unverified';

  return {
    slug,
    code: `COM-${submission.id.slice(0, 6).toUpperCase()}`,
    classificationSystem: 'GLOBAL-EMERGING',
    region: submission.region,
    titleZh: submission.proposedTitleZh,
    titleEn: submission.proposedTitleEn,
    sectorId: submission.sectorId,
    subCategoryZh: '社区核验收录',
    subCategoryEn: 'Community Verified Entry',
    tier,
    verificationStatus,
    barrierTags: ['emerging-2026'],
    summaryZh: submission.rationale.slice(0, 300),
    summaryEn: submission.rationale.slice(0, 300),
    officialUrl: submission.sourceUrl,
    metrics: {
      consensusScore: consensus.consensusScore,
      scoreMin: consensus.scoreMin,
      scoreMax: consensus.scoreMax,
      empiricalApplicability: null,
      humanExpertExposure: null,
      employmentCount: null,
      employmentGroupEstimate: null,
      employmentGroupLabel: null,
      medianPayUsd: null,
      outlookPct: null,
      entryEducation: null,
      verifiedLayoffCount: null
    },
    citations,
    missingFields: [
      ...(consensus.consensusScore === null ? ['consensusScore'] : []),
      'empiricalApplicability',
      'humanExpertExposure',
      'employmentCount',
      'medianPayUsd',
      'verifiedLayoffCount'
    ],
    updatedAt: nowIso
  };
}
