/**
 * RFC-4180 CSV serializer for OccupationRecord snapshots (SRP + DRY: shared by ingestion script and Cloudflare Worker R2 fallback).
 * Depends on: types.ts.
 * Excludes: file I/O and HTTP headers.
 */

import type { OccupationRecord } from './types.js';

const CSV_HEADERS = [
  'slug',
  'code',
  'region',
  'classificationSystem',
  'titleZh',
  'titleEn',
  'sectorId',
  'subCategoryZh',
  'tier',
  'verificationStatus',
  'consensusScore',
  'scoreMin',
  'scoreMax',
  'empiricalApplicability',
  'humanExpertExposure',
  'employmentCount',
  'employmentGroupEstimate',
  'medianPayUsd',
  'outlookPct',
  'citationCount',
  'sourceUrls'
] as const;

export function serializeOccupationsToCsv(records: readonly OccupationRecord[]): string {
  const lines: string[] = [CSV_HEADERS.join(',')];
  for (const occ of records) {
    lines.push(
      [
        occ.slug,
        occ.code,
        occ.region,
        occ.classificationSystem,
        occ.titleZh,
        occ.titleEn,
        occ.sectorId,
        occ.subCategoryZh,
        occ.tier,
        occ.verificationStatus,
        occ.metrics.consensusScore,
        occ.metrics.scoreMin,
        occ.metrics.scoreMax,
        occ.metrics.empiricalApplicability,
        occ.metrics.humanExpertExposure,
        occ.metrics.employmentCount,
        occ.metrics.employmentGroupEstimate,
        occ.metrics.medianPayUsd,
        occ.metrics.outlookPct,
        occ.citations.length,
        occ.citations.map((c) => c.sourceUrl).join(' | ')
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  }
  return `${lines.join('\n')}\n`;
}

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
