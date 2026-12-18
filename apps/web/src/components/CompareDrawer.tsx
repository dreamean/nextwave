/**
 * CompareDrawer (SRP: side-by-side comparison matrix for up to 4 selected occupations across all verifiable fields).
 * Depends on: @nextwave/shared, TierBadge, lucide-react.
 * Excludes: table query management.
 */

import { X } from 'lucide-react';
import {
  BARRIER_MAP,
  SECTOR_MAP,
  type Locale,
  type OccupationRecord
} from '@nextwave/shared';
import { ConsensusWhisker, TierBadge } from './TierBadge.js';

interface CompareDrawerProps {
  occupations: OccupationRecord[];
  open: boolean;
  onClose: () => void;
  onRemove: (slug: string) => void;
  locale: Locale;
}

export function CompareDrawer({
  occupations,
  open,
  onClose,
  onRemove,
  locale
}: CompareDrawerProps) {
  if (!open || occupations.length === 0) return null;

  const rows: Array<{ label: string; render: (o: OccupationRecord) => React.ReactNode }> = [
    {
      label: locale === 'zh-CN' ? '编码 / 区域' : 'Code / Region',
      render: (o) => <span className="nw-mono text-[#334155]">{o.region} · {o.code}</span>
    },
    {
      label: locale === 'zh-CN' ? '行业归类' : 'Unified Sector',
      render: (o) =>
        locale === 'zh-CN' ? SECTOR_MAP[o.sectorId].label.zh : SECTOR_MAP[o.sectorId].label.en
    },
    {
      label: locale === 'zh-CN' ? '分级与共识分' : 'Tier & Score',
      render: (o) => (
        <TierBadge tierId={o.tier} score={o.metrics.consensusScore} locale={locale} />
      )
    },
    {
      label: locale === 'zh-CN' ? '跨源分歧区间' : 'Source Spread',
      render: (o) => (
        <ConsensusWhisker
          consensusScore={o.metrics.consensusScore}
          scoreMin={o.metrics.scoreMin}
          scoreMax={o.metrics.scoreMax}
          tierId={o.tier}
          citationCount={o.citations.length}
        />
      )
    },
    {
      label: locale === 'zh-CN' ? '真实 AI 适用度 (MS)' : 'Empirical Usage (MS)',
      render: (o) => (
        <span className="nw-mono">
          {o.metrics.empiricalApplicability !== null
            ? `${(o.metrics.empiricalApplicability * 100).toFixed(1)}%`
            : '—'}
        </span>
      )
    },
    {
      label: locale === 'zh-CN' ? '专家暴露度 (OpenAI)' : 'Expert Exposure (OpenAI)',
      render: (o) => (
        <span className="nw-mono">
          {o.metrics.humanExpertExposure !== null
            ? `${(o.metrics.humanExpertExposure * 100).toFixed(0)}%`
            : '—'}
        </span>
      )
    },
    {
      label: locale === 'zh-CN' ? '就业规模' : 'Employment',
      render: (o) => (
        <span className="nw-mono">
          {o.metrics.employmentCount !== null
            ? o.metrics.employmentCount.toLocaleString()
            : o.metrics.employmentGroupEstimate !== null
              ? `~${o.metrics.employmentGroupEstimate.toLocaleString()} (group)`
              : '—'}
        </span>
      )
    },
    {
      label: locale === 'zh-CN' ? '年薪中位数 (USD)' : 'Median Pay (USD)',
      render: (o) => (
        <span className="nw-mono">
          {o.metrics.medianPayUsd !== null ? `$${o.metrics.medianPayUsd.toLocaleString()}` : '—'}
        </span>
      )
    },
    {
      label: locale === 'zh-CN' ? '壁垒标签' : 'Barriers',
      render: (o) => (
        <div className="flex flex-wrap gap-1">
          {o.barrierTags.map((b) => (
            <span
              key={b}
              className="rounded border border-[#d5dde6] bg-[#f8fafc] px-1.5 py-0.5 text-[10px]"
            >
              {locale === 'zh-CN' ? BARRIER_MAP[b].label.zh : BARRIER_MAP[b].label.en}
            </span>
          ))}
        </div>
      )
    },
    {
      label: locale === 'zh-CN' ? '可验证出处数' : 'Verified Citations',
      render: (o) => <span className="nw-mono font-semibold">{o.citations.length}</span>
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#0f1e36]/40" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-t-lg border border-[#b7c4d3] bg-white shadow-2xl sm:rounded-lg">
        <div className="flex items-center justify-between border-b border-[#d5dde6] bg-[#0f1e36] px-5 py-3.5 text-white">
          <h2 className="text-sm font-bold">
            {locale === 'zh-CN'
              ? `并排对比 (${occupations.length} 个职业)`
              : `Side-by-Side Comparison (${occupations.length} roles)`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#cbd9ec] hover:bg-[#1a3157] hover:text-white"
            aria-label="Close comparison"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="max-h-[calc(88vh-56px)] overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#c6d1de] bg-[#f4f6f8]">
                <th className="w-40 px-4 py-3 font-semibold text-[#475569]">
                  {locale === 'zh-CN' ? '可验证维度' : 'Dimension'}
                </th>
                {occupations.map((occ) => (
                  <th key={occ.slug} className="min-w-[200px] border-l border-[#e2e8f0] px-4 py-3 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-[#0f1e36]">
                          {locale === 'zh-CN' ? occ.titleZh : occ.titleEn}
                        </div>
                        {occ.titleEn !== occ.titleZh && (
                          <div className="mt-0.5 text-[11px] font-normal text-[#64748b]">
                            {locale === 'zh-CN' ? occ.titleEn : occ.titleZh}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(occ.slug)}
                        className="rounded p-0.5 text-[#64748b] hover:bg-[#e2e8f0] hover:text-[#0f172a]"
                        aria-label={`Remove ${occ.titleZh}`}
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {rows.map((row) => (
                <tr key={row.label}>
                  <th className="bg-[#f8fafc] px-4 py-2.5 font-medium text-[#475569]">{row.label}</th>
                  {occupations.map((occ) => (
                    <td key={occ.slug} className="border-l border-[#e2e8f0] px-4 py-2.5 text-[#0f172a]">
                      {row.render(occ)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
