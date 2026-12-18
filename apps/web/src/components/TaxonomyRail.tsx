/**
 * TaxonomyRail (SRP: collapsible left wayfinding filter column scoping region, 6 exposure tiers, provenance, 12 sectors, and task barriers).
 * Depends on: @nextwave/shared taxonomy definitions, lucide-react, i18n/messages.ts.
 * Excludes: direct network requests and table sorting.
 */

import { RotateCcw, X } from 'lucide-react';
import {
  BARRIER_TAGS,
  EXPOSURE_TIERS,
  SECTORS,
  type DatasetSummary,
  type Locale,
  type OccupationQueryParams,
  type RegionScope
} from '@nextwave/shared';
import type { UiMessages } from '../i18n/messages.js';

interface TaxonomyRailProps {
  query: OccupationQueryParams;
  summary: DatasetSummary | null;
  onPatchQuery: (patch: Partial<OccupationQueryParams>) => void;
  onReset: () => void;
  locale: Locale;
  messages: UiMessages;
  desktopCollapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function TaxonomyRail({
  query,
  summary,
  onPatchQuery,
  onReset,
  locale,
  messages,
  desktopCollapsed,
  mobileOpen,
  onCloseMobile
}: TaxonomyRailProps) {
  const hasFilters = Boolean(
    query.q ||
      (query.region && query.region !== 'ALL') ||
      (query.sector && query.sector !== 'ALL') ||
      (query.tier && query.tier !== 'ALL') ||
      (query.barrier && query.barrier !== 'ALL') ||
      query.onlyMultiSource ||
      query.onlyUnverified
  );

  const regions: Array<{ id: RegionScope | 'ALL'; label: string; count?: number }> = [
    { id: 'ALL', label: messages.rail.allRegions, count: summary?.totalOccupations },
    { id: 'CN', label: messages.rail.regionCn, count: summary?.regionCounts.CN },
    { id: 'US', label: messages.rail.regionUs, count: summary?.regionCounts.US },
    { id: 'GLOBAL', label: messages.rail.regionGlobal, count: summary?.regionCounts.GLOBAL }
  ];

  const railContent = (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-4 text-xs">
      {/* Region Scope */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-semibold text-[#0f1e36]">{messages.rail.regionLabel}</h2>
          {hasFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1d4ed8] hover:underline"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
              {messages.rail.resetAll}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {regions.map((item) => {
            const active = (query.region ?? 'ALL') === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onPatchQuery({ region: item.id })}
                className={`flex items-center justify-between rounded border px-2 py-1.5 text-left transition-colors ${
                  active
                    ? 'border-[#0f1e36] bg-[#0f1e36] font-medium text-white'
                    : 'border-[#c9d4e0] bg-white text-[#1e293b] hover:border-[#9eb0c4] hover:bg-[#f8fafc]'
                }`}
              >
                <span className="truncate">{item.label}</span>
                {item.count !== undefined && (
                  <span
                    className={`nw-mono ml-1 text-[10px] ${
                      active ? 'text-[#d4e1f1]' : 'text-[#475569]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Exposure Tiers */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-semibold text-[#0f1e36]">{messages.rail.tiersHeading}</h2>
          {query.tier && query.tier !== 'ALL' && (
            <button
              type="button"
              onClick={() => onPatchQuery({ tier: 'ALL' })}
              className="text-[11px] text-[#1d4ed8] hover:underline"
            >
              {messages.rail.allTiers}
            </button>
          )}
        </div>
        <div className="space-y-1">
          {EXPOSURE_TIERS.map((tier) => {
            const active = query.tier === tier.id;
            const count = summary?.tierCounts[tier.id] ?? 0;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onPatchQuery({ tier: active ? 'ALL' : tier.id })}
                className={`flex w-full items-center justify-between rounded border px-2 py-1.5 transition-colors ${
                  active
                    ? 'border-[#0f1e36] bg-white font-semibold text-[#0f1e36]'
                    : 'border-transparent bg-transparent text-[#1e293b] hover:border-[#c9d4e0] hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`h-3 w-3 shrink-0 rounded-[2px] nw-pattern-${tier.pattern}`}
                    style={{ backgroundColor: tier.inkHex }}
                  />
                  <span className="nw-mono text-[11px] font-semibold" style={{ color: tier.inkHex }}>
                    {tier.code}
                  </span>
                  <span className="truncate">
                    {locale === 'zh-CN' ? tier.label.zh : tier.label.en}
                  </span>
                </span>
                <span className="nw-mono ml-2 text-[11px] font-medium text-[#334155]">{count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Provenance switches */}
      <section className="space-y-1.5 border-y border-[#cdd7e3] py-3">
        <h2 className="font-semibold text-[#0f1e36]">{messages.rail.provenanceHeading}</h2>
        <label className="flex cursor-pointer items-center justify-between gap-2 rounded py-0.5 text-[#1e293b]">
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={Boolean(query.onlyMultiSource)}
              onChange={(e) => onPatchQuery({ onlyMultiSource: e.target.checked })}
              className="h-3.5 w-3.5 rounded border-[#9eb0c4] accent-[#0f1e36]"
            />
            <span>{messages.rail.onlyMultiSource}</span>
          </span>
          <span className="nw-mono text-[11px] font-medium text-[#475569]">
            {summary?.multiSourceCount ?? 0}
          </span>
        </label>
        <label className="flex cursor-pointer items-center justify-between gap-2 rounded py-0.5 text-[#1e293b]">
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={Boolean(query.onlyUnverified)}
              onChange={(e) => onPatchQuery({ onlyUnverified: e.target.checked })}
              className="h-3.5 w-3.5 rounded border-[#9eb0c4] accent-[#0f1e36]"
            />
            <span>{messages.rail.onlyUnverified}</span>
          </span>
          <span className="nw-mono text-[11px] font-medium text-[#475569]">
            {summary?.unverifiedCount ?? 0}
          </span>
        </label>
      </section>

      {/* 12 Unified Sectors — WCAG AA >= 4.5:1 on #eef2f6 */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-semibold text-[#0f1e36]">{messages.rail.sectorsHeading}</h2>
          {query.sector && query.sector !== 'ALL' && (
            <button
              type="button"
              onClick={() => onPatchQuery({ sector: 'ALL' })}
              className="text-[11px] text-[#1d4ed8] hover:underline"
            >
              {messages.rail.allSectors}
            </button>
          )}
        </div>
        <div className="space-y-0.5">
          {SECTORS.map((sec) => {
            const active = query.sector === sec.id;
            const count = summary?.sectorCounts[sec.id] ?? 0;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onPatchQuery({ sector: active ? 'ALL' : sec.id })}
                className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left transition-colors ${
                  active
                    ? 'bg-[#0f1e36] font-medium text-white'
                    : 'text-[#1e293b] hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`nw-mono text-[10px] font-medium ${active ? 'text-[#c2d4eb]' : 'text-[#475569]'}`}
                  >
                    {sec.code}
                  </span>
                  <span className="truncate">
                    {locale === 'zh-CN' ? sec.label.zh : sec.label.en}
                  </span>
                </span>
                <span
                  className={`nw-mono ml-2 text-[11px] font-medium ${active ? 'text-[#d4e1f1]' : 'text-[#475569]'}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Task Barriers */}
      <section>
        <h2 className="mb-2 font-semibold text-[#0f1e36]">{messages.rail.barriersHeading}</h2>
        <div className="flex flex-wrap gap-1.5">
          {BARRIER_TAGS.map((tag) => {
            const active = query.barrier === tag.id;
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => onPatchQuery({ barrier: active ? 'ALL' : tag.id })}
                className={`rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-[#0f1e36] bg-[#0f1e36] text-white'
                    : 'border-[#c9d4e0] bg-white text-[#1e293b] hover:border-[#94a3b8]'
                }`}
              >
                {locale === 'zh-CN' ? tag.label.zh : tag.label.en}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );

  return (
    <>
      {!desktopCollapsed && (
        <aside
          aria-label="Taxonomy filters"
          className="hidden w-[280px] shrink-0 border-r border-[#d5dde6] bg-[#eef2f6] lg:block"
        >
          <div className="sticky top-[53px] max-h-[calc(100vh-53px)] overflow-y-auto">{railContent}</div>
        </aside>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-[#0f1e36]/40 backdrop-blur-[2px]" onClick={onCloseMobile} />
          <div className="relative z-10 flex w-[300px] max-w-[85vw] flex-col bg-[#eef2f6] shadow-xl">
            <div className="flex items-center justify-between border-b border-[#d5dde6] bg-[#0f1e36] px-4 py-3 text-white">
              <span className="text-xs font-semibold">{messages.nav.filtersToggle}</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded p-1 text-slate-200 hover:bg-[#1b3257]"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{railContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
