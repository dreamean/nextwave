/**
 * SpectrumDistributionBar (SRP: desktop rail toggle, clear h1 heading, proportional 6-tier strata strip, Ledger/Matrix toggle, and Sort control).
 * Depends on: @nextwave/shared taxonomy, lucide-react, i18n/messages.ts.
 * Excludes: table row rendering and HTTP calls.
 */

import { LayoutGrid, PanelLeftClose, PanelLeftOpen, Table2 } from 'lucide-react';
import {
  EXPOSURE_TIERS,
  type DatasetSummary,
  type ExposureTierId,
  type Locale,
  type OccupationQueryParams
} from '@nextwave/shared';
import type { ExplorerDisplayMode } from '../hooks/useWorkbenchUrlState.js';
import type { UiMessages } from '../i18n/messages.js';

interface SpectrumDistributionBarProps {
  summary: DatasetSummary | null;
  totalMatched: number;
  activeTier: ExposureTierId | 'ALL' | undefined;
  onToggleTier: (tier: ExposureTierId | 'ALL') => void;
  displayMode: ExplorerDisplayMode;
  onChangeDisplayMode: (mode: ExplorerDisplayMode) => void;
  sortBy: OccupationQueryParams['sortBy'];
  onChangeSort: (sortBy: NonNullable<OccupationQueryParams['sortBy']>) => void;
  railCollapsed: boolean;
  onToggleRailCollapsed: () => void;
  locale: Locale;
  messages: UiMessages;
}

export function SpectrumDistributionBar({
  summary,
  totalMatched,
  activeTier,
  onToggleTier,
  displayMode,
  onChangeDisplayMode,
  sortBy,
  onChangeSort,
  railCollapsed,
  onToggleRailCollapsed,
  locale,
  messages
}: SpectrumDistributionBarProps) {
  const totalAll = summary?.totalOccupations ?? 1;

  return (
    <div className="border-b border-[#d5dde6] bg-white px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Desktop rail collapse toggle + clear h1 hierarchy + strictly numeric mono counts */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleRailCollapsed}
            title={
              railCollapsed
                ? locale === 'zh-CN'
                  ? '展开左侧分类栏'
                  : 'Expand taxonomy rail'
                : locale === 'zh-CN'
                  ? '收起左侧分类栏'
                  : 'Collapse taxonomy rail'
            }
            aria-label={railCollapsed ? 'Expand taxonomy rail' : 'Collapse taxonomy rail'}
            className="hidden h-7 w-7 items-center justify-center rounded border border-[#c6d1de] bg-[#f8fafc] text-[#334155] transition-colors hover:border-[#0f1e36] hover:text-[#0f1e36] lg:inline-flex"
          >
            {railCollapsed ? (
              <PanelLeftOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <PanelLeftClose className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </button>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-lg font-bold tracking-tight text-[#0f1e36]">
              {locale === 'zh-CN' ? '职业 AI 替代光谱账本' : 'Occupational AI Displacement Ledger'}
            </h1>
            <span className="text-xs text-[#475569]">
              {messages.workbench.showingPrefix}{' '}
              <strong className="nw-mono font-semibold text-[#0f1e36]">
                {totalMatched.toLocaleString()}
              </strong>{' '}
              {messages.workbench.ofWord}{' '}
              <span className="nw-mono">{totalAll.toLocaleString()}</span>{' '}
              {messages.workbench.occupationsUnit}
            </span>
          </div>
        </div>

        {/* View switcher + Sort dropdown */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="View mode"
            className="inline-flex rounded border border-[#c6d1de] bg-[#f4f6f8] p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onChangeDisplayMode('ledger')}
              className={`inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 font-medium transition-colors ${
                displayMode === 'ledger'
                  ? 'bg-[#0f1e36] text-white'
                  : 'text-[#334155] hover:text-[#0f1e36]'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{messages.workbench.ledgerView}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeDisplayMode('matrix')}
              className={`inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 font-medium transition-colors ${
                displayMode === 'matrix'
                  ? 'bg-[#0f1e36] text-white'
                  : 'text-[#334155] hover:text-[#0f1e36]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{messages.workbench.matrixView}</span>
            </button>
          </div>

          {displayMode === 'ledger' && (
            <label className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
              <span className="hidden sm:inline">{messages.workbench.sortLabel}</span>
              <select
                value={sortBy ?? 'score_desc'}
                onChange={(e) =>
                  onChangeSort(e.target.value as NonNullable<OccupationQueryParams['sortBy']>)
                }
                className="h-8 rounded border border-[#c6d1de] bg-white px-2 text-xs font-medium text-[#0f172a] focus:border-[#1d4ed8] focus:outline-none"
              >
                <option value="score_desc">{messages.workbench.sortScoreDesc}</option>
                <option value="score_asc">{messages.workbench.sortScoreAsc}</option>
                <option value="citations_desc">{messages.workbench.sortCitationsDesc}</option>
                <option value="employment_desc">{messages.workbench.sortEmploymentDesc}</option>
                <option value="title_asc">{messages.workbench.sortTitleAsc}</option>
              </select>
            </label>
          )}
        </div>
      </div>

      {/* Interactive proportional strata strip across all 6 tiers */}
      {summary && (
        <div className="mt-3">
          <div
            className="flex h-3 w-full overflow-hidden rounded-[3px] border border-[#c6d1de] bg-[#eef2f6]"
            role="group"
            aria-label={messages.rail.tiersHeading}
          >
            {EXPOSURE_TIERS.map((tier) => {
              const count = summary.tierCounts[tier.id] ?? 0;
              const pct = Math.max(count > 0 ? 1.4 : 0, (count / totalAll) * 100);
              const isSelected = activeTier === tier.id;
              const isDimmed = activeTier && activeTier !== 'ALL' && !isSelected;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onToggleTier(isSelected ? 'ALL' : tier.id)}
                  style={{
                    width: `${pct}%`,
                    backgroundColor: tier.inkHex,
                    opacity: isDimmed ? 0.28 : 1
                  }}
                  className={`h-full border-r border-white/60 transition-opacity last:border-r-0 hover:opacity-100 nw-pattern-${tier.pattern}`}
                  title={`${tier.code} ${locale === 'zh-CN' ? tier.label.zh : tier.label.en}: ${count} (${((count / totalAll) * 100).toFixed(1)}%)`}
                />
              );
            })}
          </div>

          {/* Show inline text legend only when the left rail is collapsed or on < lg viewports (avoids duplicating rail list) */}
          <div
            className={`mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#475569] ${
              railCollapsed ? '' : 'lg:hidden'
            }`}
          >
            {EXPOSURE_TIERS.map((tier) => {
              const count = summary.tierCounts[tier.id] ?? 0;
              const isSelected = activeTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onToggleTier(isSelected ? 'ALL' : tier.id)}
                  className={`inline-flex items-center gap-1.5 rounded px-1 py-0.5 transition-colors hover:bg-[#eef2f6] ${
                    isSelected ? 'bg-[#eaf0f5] font-semibold text-[#0f1e36]' : ''
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-[1px] nw-pattern-${tier.pattern}`}
                    style={{ backgroundColor: tier.inkHex }}
                  />
                  <span className="nw-mono font-semibold" style={{ color: tier.inkHex }}>
                    {tier.code}
                  </span>
                  <span>{locale === 'zh-CN' ? tier.label.zh : tier.label.en}</span>
                  <span className="nw-mono text-[#475569]">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
