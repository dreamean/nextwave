#!/usr/bin/env node
/**
 * seed-d1.mjs (SRP: compile verified data/generated JSON snapshots into idempotent Cloudflare D1 SQL batches).
 * Depends on: data/generated/{occupations,summary,changelog}.json.
 * Excludes: direct network requests or Wrangler CLI execution.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const GENERATED_DIR = resolve(ROOT, 'data/generated');
const SEED_DIR = resolve(ROOT, 'apps/worker/seed');

function sqlStr(val) {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlNum(val) {
  if (val === null || val === undefined || !Number.isFinite(Number(val))) return 'NULL';
  return String(Number(val));
}

async function main() {
  const occupations = JSON.parse(await readFile(resolve(GENERATED_DIR, 'occupations.json'), 'utf8'));
  const summary = JSON.parse(await readFile(resolve(GENERATED_DIR, 'summary.json'), 'utf8'));
  const changelog = JSON.parse(await readFile(resolve(GENERATED_DIR, 'changelog.json'), 'utf8'));

  await mkdir(SEED_DIR, { recursive: true });

  // Chunk into small SQL files (< 400KB each) so `wrangler d1 execute --remote` runs reliably inside CF D1 free-tier statement limits
  const metaStmts = [];
  metaStmts.push(
    `INSERT OR REPLACE INTO dataset_meta (key, value_json, updated_at) VALUES ('summary', ${sqlStr(JSON.stringify(summary))}, ${sqlStr(summary.generatedAt)});`
  );
  for (const ch of changelog) {
    metaStmts.push(
      `INSERT OR REPLACE INTO changelog_entries (id, version, published_at, kind, title_zh, title_en, summary_zh, summary_en, affected_slugs_json, source_url) VALUES (${sqlStr(ch.id)}, ${sqlStr(ch.version)}, ${sqlStr(ch.publishedAt)}, ${sqlStr(ch.kind)}, ${sqlStr(ch.titleZh)}, ${sqlStr(ch.titleEn)}, ${sqlStr(ch.summaryZh)}, ${sqlStr(ch.summaryEn)}, ${sqlStr(JSON.stringify(ch.affectedSlugs))}, ${sqlStr(ch.sourceUrl)});`
    );
  }
  await writeFile(resolve(SEED_DIR, '00_meta.sql'), `${metaStmts.join('\n')}\n`, 'utf8');

  const BATCH_SIZE = 250;
  let chunkIndex = 1;
  for (let i = 0; i < occupations.length; i += BATCH_SIZE) {
    const slice = occupations.slice(i, i + BATCH_SIZE);
    const stmts = [];
    for (const occ of slice) {
      const m = occ.metrics;
      stmts.push(
        `INSERT OR REPLACE INTO occupations (slug, code, classification_system, region, title_zh, title_en, sector_id, sub_category_zh, sub_category_en, tier, verification_status, barrier_tags_json, summary_zh, summary_en, official_url, consensus_score, score_min, score_max, empirical_applicability, human_expert_exposure, employment_count, employment_group_estimate, employment_group_label, median_pay_usd, outlook_pct, entry_education, verified_layoff_count, citation_count, citations_json, missing_fields_json, updated_at) VALUES (${sqlStr(occ.slug)}, ${sqlStr(occ.code)}, ${sqlStr(occ.classificationSystem)}, ${sqlStr(occ.region)}, ${sqlStr(occ.titleZh)}, ${sqlStr(occ.titleEn)}, ${sqlStr(occ.sectorId)}, ${sqlStr(occ.subCategoryZh)}, ${sqlStr(occ.subCategoryEn)}, ${sqlStr(occ.tier)}, ${sqlStr(occ.verificationStatus)}, ${sqlStr(JSON.stringify(occ.barrierTags))}, ${sqlStr(occ.summaryZh)}, ${sqlStr(occ.summaryEn)}, ${sqlStr(occ.officialUrl)}, ${sqlNum(m.consensusScore)}, ${sqlNum(m.scoreMin)}, ${sqlNum(m.scoreMax)}, ${sqlNum(m.empiricalApplicability)}, ${sqlNum(m.humanExpertExposure)}, ${sqlNum(m.employmentCount)}, ${sqlNum(m.employmentGroupEstimate)}, ${sqlStr(m.employmentGroupLabel)}, ${sqlNum(m.medianPayUsd)}, ${sqlNum(m.outlookPct)}, ${sqlStr(m.entryEducation)}, ${sqlNum(m.verifiedLayoffCount)}, ${sqlNum(occ.citations.length)}, ${sqlStr(JSON.stringify(occ.citations))}, ${sqlStr(JSON.stringify(occ.missingFields))}, ${sqlStr(occ.updatedAt)});`
      );
    }
    const fileName = `${String(chunkIndex).padStart(2, '0')}_occupations.sql`;
    await writeFile(resolve(SEED_DIR, fileName), `${stmts.join('\n')}\n`, 'utf8');
    chunkIndex += 1;
  }

  console.log(`[nextwave] Generated D1 seed files in apps/worker/seed/ (${chunkIndex} files for ${occupations.length} occupations).`);
}

main().catch((err) => {
  console.error('[nextwave] Seed generation failed:', err);
  process.exit(1);
});
