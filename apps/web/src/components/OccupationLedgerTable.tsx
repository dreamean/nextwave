/**
 * OccupationLedgerTable (SRP: sortable, keyboard-accessible tabular ledger with active-column focus, consensus whiskers, and compare selection).
 * Depends on: @nextwave/shared taxonomy, TierBadge, lucide-react, i18n/messages.ts.
 * Excludes: network requests and URL persistence.
 */

import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Scale
} from 'lucide-react';
import {
  BARRIER_MAP,
  SECTOR_MAP,
  type Locale,
  type OccupationQueryParams,
  type OccupationRecord
} from '@nextwave/shared';
import type { UiMessages } from '../i18n/messages.js';
import { ConsensusWhisker, TierBadge } from './TierBadge.js';

interface OccupationLedgerTableProps {
  items: OccupationRecord[];
  loading: boolean;
  page: number;
  totalPages: number;
  sortBy: NonNullable<OccupationQueryParams['sortBy']>;
  selectedSlug: string | null;
  compareSlugs: string[];
  onSelectOccupation: (slug: string) => void;
  onToggleCompare: (occ: OccupationRecord) => void;
  onChangeSort: (sortBy: NonNullable<OccupationQueryParams['sortBy']>) => void;
  onChangePage: (page: number) => void;
  onResetFilters: () => void;
  onJumpSubmitForRole: (occ?: OccupationRecord) => void;
  locale: Locale;
  messages: UiMessages;
}

function formatWorkforce(occ: OccupationRecord, locale: Locale): { primary: string; sub: string | null } {
  if (occ.metrics.employmentCount !== null) {
    const val = occ.metrics.employmentCount;
    return {
      primary:
        locale === 'zh-CN' && val >= 10000
          ? `${(val / 10000).toFixed(1)}万`
          : val.toLocaleString(),
      sub: 'BLS 2024'
    };
  }
  if (occ.metrics.employmentGroupEstimate !== null) {
    const val = occ.metrics.employmentGroupEstimate;
    return {
      primary:
        locale === 'zh-CN'
          ? `~${(val / 10000).toFixed(1)}万`
          : `~${(val / 1_000_000).toFixed(2)}M`,
      sub: locale === 'zh-CN' ? '七普中类' : 'CN Group'
    };
  }
  return { primary: '—', sub: null };
}

export function OccupationLedgerTable({
  items,
  loading,
  page,
  totalPages,
  sortBy,
  selectedSlug,
  compareSlugs,
  onSelectOccupation,
  onToggleCompare,
  onChangeSort,
  onChangePage,
  onResetFilters,
  onJumpSubmitForRole,
  locale,
  messages
}: OccupationLedgerTableProps) {
  const scoreColActive = sortBy === 'score_desc' || sortBy === 'score_asc';
  const titleColActive = sortBy === 'title_asc';
  const citeColActive = sortBy === 'citations_desc';
  const empColActive = sortBy === 'employment_desc';

  if (loading) {
    return (
      <div className="divide-y divide-[#e2e8f0] bg-white">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3 animate-pulse">
            <div className="h-4 w-16 rounded bg-[#e6edf4]" />
            <div className="h-4 flex-1 rounded bg-[#edf2f7]" />
            <div className="h-5 w-28 rounded bg-[#e6edf4]" />
            <div className="hidden h-4 w-28 rounded bg-[#edf2f7] md:block" />
            <div className="hidden h-4 w-16 rounded bg-[#e6edf4] sm:block" />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center bg-white px-6 py-16 text-center">
        <p className="text-base font-semibold text-[#0f1e36]">{messages.workbench.emptyTitle}</p>
        <p className="mt-1.5 max-w-md text-xs text-[#475569]">{messages.workbench.emptyBody}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={onResetFilters}
            className="rounded border border-[#0f1e36] bg-[#0f1e36] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#182e50]"
          >
            {messages.workbench.emptyReset}
          </button>
          <button
            type="button"
            onClick={() => onJumpSubmitForRole()}
            className="inline-flex items-center gap-1.5 rounded border border-[#c6d1de] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0f1e36] hover:bg-[#f4f6f8]"
          >
            <PlusCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{messages.nav.submit}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Mobile ergonomic stacked ledger strips (< 640px) — zero horizontal overflow */}
      <div className="divide-y divide-[#e4eaf1] sm:hidden">
        {items.map((occ) => {
          const isSelected = selectedSlug === occ.slug;
          const isCompared = compareSlugs.includes(occ.slug);
          const sector = SECTOR_MAP[occ.sectorId];
          const isUnverified = occ.verificationStatus === 'unverified';

          return (
            <div
              key={occ.slug}
              onClick={() => onSelectOccupation(occ.slug)}
              className={`cursor-pointer px-4 py-3 transition-colors ${
                isSelected ? 'bg-[#e8effc]' : 'active:bg-[#f4f7fb]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={isCompared}
                    disabled={!isCompared && compareSlugs.length >= 4}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => onToggleCompare(occ)}
                    aria-label={`Compare ${occ.titleZh}`}
                    className="h-3.5 w-3.5 rounded border-[#9eb0c4] accent-[#0f1e36]"
                  />
                  <span className="nw-mono rounded bg-[#eaf0f5] px-1.5 py-0.5 text-[10px] font-semibold text-[#0f1e36]">
                    {occ.region}
                  </span>
                  <span className="nw-mono truncate text-[11px] text-[#475569]">{occ.code}</span>
                </div>
                <TierBadge
                  tierId={occ.tier}
                  score={occ.metrics.consensusScore}
                  locale={locale}
                />
              </div>

              <div className="mt-1.5 font-semibold text-sm text-[#0f172a]">
                {locale === 'zh-CN' ? occ.titleZh : occ.titleEn}
              </div>

              <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[#64748b]">
                <span className="truncate">
                  <span className="nw-mono font-medium text-[#475569]">{sector.code}</span>{' '}
                  {locale === 'zh-CN' ? occ.subCategoryZh : occ.subCategoryEn}
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="nw-mono text-[#334155]">
                    {occ.citations.length} {messages.workbench.colSources}
                  </span>
                  {isUnverified && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpSubmitForRole(occ);
                      }}
                      className="rounded border border-[#1d4ed8] px-1.5 py-0.5 text-[10px] font-semibold text-[#1d4ed8]"
                    >
                      {messages.workbench.submitGapCta}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop & tablet dense tabular ledger (>= 640px) */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#c6d1de] bg-[#f4f6f8] text-[11px] font-semibold text-[#334155]">
              <th className="w-10 px-3 py-2.5 text-center" title={messages.workbench.compareLimitHint}>
                <Scale className="mx-auto h-3.5 w-3.5 text-[#475569]" strokeWidth={1.75} />
              </th>
              <th className="w-28 px-3 py-2.5 whitespace-nowrap">{messages.workbench.colCode}</th>
              <th
                className={`min-w-[240px] px-3 py-2.5 ${titleColActive ? 'border-x border-[#cfdbe7] bg-[#e3edf7] text-[#0f1e36] shadow-[inset_0_2px_0_0_#0f1e36]' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onChangeSort('title_asc')}
                  className="inline-flex items-center gap-1 hover:text-[#0f1e36]"
                >
                  <span>{messages.workbench.colOccupation}</span>
                  {titleColActive && <ArrowUp className="h-3 w-3" strokeWidth={2} />}
                </button>
              </th>
              <th
                className={`w-44 px-3 py-2.5 whitespace-nowrap ${scoreColActive ? 'border-x border-[#cfdbe7] bg-[#e3edf7] text-[#0f1e36] shadow-[inset_0_2px_0_0_#0f1e36]' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onChangeSort(sortBy === 'score_desc' ? 'score_asc' : 'score_desc')}
                  className="inline-flex items-center gap-1 hover:text-[#0f1e36]"
                >
                  <span>{messages.workbench.colTierScore}</span>
                  {sortBy === 'score_desc' && <ArrowDown className="h-3 w-3" strokeWidth={2} />}
                  {sortBy === 'score_asc' && <ArrowUp className="h-3 w-3" strokeWidth={2} />}
                </button>
              </th>
              <th className="hidden w-44 px-3 py-2.5 whitespace-nowrap md:table-cell">
                {messages.workbench.colConsensus}
              </th>
              <th className="hidden px-3 py-2.5 xl:table-cell">{messages.workbench.colBarriers}</th>
              <th
                className={`hidden w-20 px-3 py-2.5 text-right whitespace-nowrap sm:table-cell ${citeColActive ? 'border-x border-[#cfdbe7] bg-[#e3edf7] text-[#0f1e36] shadow-[inset_0_2px_0_0_#0f1e36]' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onChangeSort('citations_desc')}
                  className="inline-flex items-center gap-1 hover:text-[#0f1e36]"
                >
                  <span>{messages.workbench.colSources}</span>
                  {citeColActive && <ArrowDown className="h-3 w-3" strokeWidth={2} />}
                </button>
              </th>
              <th
                className={`hidden w-28 px-3 py-2.5 text-right whitespace-nowrap lg:table-cell ${empColActive ? 'border-x border-[#cfdbe7] bg-[#e3edf7] text-[#0f1e36] shadow-[inset_0_2px_0_0_#0f1e36]' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onChangeSort('employment_desc')}
                  className="inline-flex items-center gap-1 hover:text-[#0f1e36]"
                >
                  <span>{messages.workbench.colEmployment}</span>
                  {empColActive && <ArrowDown className="h-3 w-3" strokeWidth={2} />}
                </button>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#e4eaf1]">
            {items.map((occ) => {
              const isSelected = selectedSlug === occ.slug;
              const isCompared = compareSlugs.includes(occ.slug);
              const sector = SECTOR_MAP[occ.sectorId];
              const wf = formatWorkforce(occ, locale);
              const isUnverified = occ.verificationStatus === 'unverified';

              return (
                <tr
                  key={occ.slug}
                  onClick={() => onSelectOccupation(occ.slug)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectOccupation(occ.slug);
                    }
                  }}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#e8effc]'
                      : 'hover:bg-[#f6f9fc]'
                  }`}
                >
                  {/* Compare checkbox */}
                  <td
                    className="px-3 py-2.5 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={isCompared}
                      disabled={!isCompared && compareSlugs.length >= 4}
                      onChange={() => onToggleCompare(occ)}
                      aria-label={`Compare ${occ.titleZh}`}
                      className="h-3.5 w-3.5 cursor-pointer rounded border-[#9eb0c4] accent-[#0f1e36] disabled:cursor-not-allowed disabled:opacity-40"
                    />
                  </td>

                  {/* Region + Standard Code */}
                  <td className="px-3 py-2.5 align-middle whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="nw-mono rounded bg-[#eaf0f5] px-1.5 py-0.5 text-[10px] font-semibold text-[#0f1e36]">
                        {occ.region}
                      </span>
                      <span className="nw-mono text-[11px] text-[#475569]">{occ.code}</span>
                    </div>
                  </td>

                  {/* Occupation Title & Fine Subcategory */}
                  <td
                    className={`px-3 py-2.5 align-middle ${titleColActive && !isSelected ? 'border-x border-[#dce6f0] bg-[var(--nw-col-focus)]' : ''}`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-semibold text-[#0f172a]">
                        {locale === 'zh-CN' ? occ.titleZh : occ.titleEn}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#475569]">
                        <span className="nw-mono text-[10px] font-medium text-[#334155]">
                          {sector.code}
                        </span>
                        <span className="truncate max-w-[260px]">
                          {locale === 'zh-CN' ? occ.subCategoryZh : occ.subCategoryEn}
                        </span>
                        {locale === 'zh-CN' && occ.titleEn !== occ.titleZh && occ.region !== 'CN' && (
                          <span className="hidden truncate max-w-[200px] text-[#526071] sm:inline">
                            · {occ.titleEn}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Tier + Score */}
                  <td
                    className={`px-3 py-2.5 align-middle whitespace-nowrap ${scoreColActive && !isSelected ? 'border-x border-[#dce6f0] bg-[var(--nw-col-focus)]' : ''}`}
                  >
                    <div className="flex items-center gap-1.5">
                      <TierBadge
                        tierId={occ.tier}
                        score={occ.metrics.consensusScore}
                        locale={locale}
                      />
                      {isUnverified && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onJumpSubmitForRole(occ);
                          }}
                          className="rounded border border-[#1d4ed8] px-1.5 py-0.5 text-[10px] font-semibold text-[#1d4ed8] hover:bg-[#1d4ed8] hover:text-white"
                        >
                          {messages.workbench.submitGapCta}
                        </button>
                      )}
                    </div>
                  </td>

                  {/* Multi-source Consensus Whisker */}
                  <td className="hidden px-3 py-2.5 align-middle md:table-cell">
                    <ConsensusWhisker
                      consensusScore={occ.metrics.consensusScore}
                      scoreMin={occ.metrics.scoreMin}
                      scoreMax={occ.metrics.scoreMax}
                      tierId={occ.tier}
                      citationCount={occ.citations.length}
                    />
                  </td>

                  {/* Task Barrier Tags */}
                  <td className="hidden px-3 py-2.5 align-middle xl:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {occ.barrierTags.slice(0, 2).map((tagId) => {
                        const tag = BARRIER_MAP[tagId];
                        return (
                          <span
                            key={tagId}
                            className="rounded border border-[#d5dde6] bg-[#f8fafc] px-1.5 py-0.5 text-[10px] font-medium text-[#334155] whitespace-nowrap"
                          >
                            {locale === 'zh-CN' ? tag.label.zh : tag.label.en}
                          </span>
                        );
                      })}
                    </div>
                  </td>

                  {/* Source Count */}
                  <td
                    className={`hidden px-3 py-2.5 text-right align-middle whitespace-nowrap sm:table-cell ${citeColActive && !isSelected ? 'border-x border-[#dce6f0] bg-[var(--nw-col-focus)]' : ''}`}
                  >
                    <span
                      className={`nw-mono inline-flex items-center justify-end rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                        occ.citations.length >= 2
                          ? 'bg-[#e8effc] text-[#1d4ed8]'
                          : occ.citations.length === 1
                            ? 'text-[#334155]'
                            : 'text-[#526071]'
                      }`}
                    >
                      {occ.citations.length}
                    </span>
                  </td>

                  {/* Workforce */}
                  <td
                    className={`hidden px-3 py-2.5 text-right align-middle whitespace-nowrap lg:table-cell ${empColActive && !isSelected ? 'border-x border-[#dce6f0] bg-[var(--nw-col-focus)]' : ''}`}
                  >
                    <div className="nw-mono text-[11px] font-medium text-[#0f172a]">{wf.primary}</div>
                    {wf.sub && <div className="text-[10px] text-[#64748b]">{wf.sub}</div>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between border-t border-[#d5dde6] bg-[#f8fafc] px-4 py-2.5 text-xs">
        <span className="nw-mono text-[#475569]">
          Page <strong className="text-[#0f1e36]">{page}</strong> / {totalPages}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onChangePage(page - 1)}
            className="inline-flex items-center gap-1 rounded border border-[#c6d1de] bg-white px-2.5 py-1 font-medium text-[#0f1e36] hover:bg-[#eef2f6] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{messages.workbench.prevPage}</span>
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onChangePage(page + 1)}
            className="inline-flex items-center gap-1 rounded border border-[#c6d1de] bg-white px-2.5 py-1 font-medium text-[#0f1e36] hover:bg-[#eef2f6] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>{messages.workbench.nextPage}</span>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
}
