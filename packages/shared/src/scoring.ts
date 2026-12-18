/**
 * Scoring & consensus normalization rules (SRP: pure deterministic calculations from verified source metrics).
 * Depends on: types.ts.
 * Excludes: network I/O, storage, or UI rendering.
 */

import type { ExposureTierId, SourceCitation } from './types.js';

/**
 * Maps a normalized 0..10 consensus score to its actionable ExposureTierId.
 * Returns 'unverified' strictly when score is null or NaN.
 */
export function classifyExposureTier(score: number | null): ExposureTierId {
  if (score === null || Number.isNaN(score)) {
    return 'unverified';
  }
  if (score >= 8.0) return 'core-displaced';
  if (score >= 6.0) return 'high-restructure';
  if (score >= 4.0) return 'hybrid-augmented';
  if (score >= 2.0) return 'low-exposure';
  return 'irreplaceable';
}

/**
 * Normalizes Microsoft empirical Bing Copilot applicability (observed range 0.00..0.4922) to 0..10
 * while keeping rawValue intact on the citation record.
 */
export function normalizeMicrosoftApplicability(rawScore: number): number {
  const clamped = Math.max(0, Math.min(0.5, rawScore));
  return roundTwo((clamped / 0.5) * 10);
}

/**
 * Normalizes OpenAI GPTs-are-GPTs beta exposure (0.0..1.0) to 0..10.
 */
export function normalizeOpenAiExposure(rawBeta: number): number {
  const clamped = Math.max(0, Math.min(1, rawBeta));
  return roundTwo(clamped * 10);
}

/**
 * Computes transparent arithmetic consensus + min/max spread across independent citations.
 * Never fabricates a score when citations are empty.
 */
export function computeConsensusFromCitations(citations: readonly SourceCitation[]): {
  consensusScore: number | null;
  scoreMin: number | null;
  scoreMax: number | null;
} {
  if (citations.length === 0) {
    return { consensusScore: null, scoreMin: null, scoreMax: null };
  }
  const scores = citations.map((c) => c.normalizedScore);
  const sum = scores.reduce((acc, value) => acc + value, 0);
  return {
    consensusScore: roundTwo(sum / scores.length),
    scoreMin: roundTwo(Math.min(...scores)),
    scoreMax: roundTwo(Math.max(...scores))
  };
}

export function roundTwo(value: number): number {
  return Math.round(value * 100) / 100;
}
