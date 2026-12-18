/**
 * SourcesChangelogView (SRP: displays verifiable upstream source SHA-256 registry, methodology rules, and dataset changelog).
 * Depends on: @nextwave/shared, lucide-react, i18n/messages.ts.
 * Excludes: submission forms and table queries.
 */

import { ExternalLink, History, ShieldCheck } from 'lucide-react';
import type { ChangelogEntry, DatasetSummary, Locale } from '@nextwave/shared';
import type { UiMessages } from '../i18n/messages.js';

interface SourcesChangelogViewProps {
  summary: DatasetSummary | null;
  changelog: ChangelogEntry[];
  locale: Locale;
  messages: UiMessages;
}

export function SourcesChangelogView({
  summary,
  changelog,
  locale,
  messages
}: SourcesChangelogViewProps) {
  return (
    <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6">
      <div className="border-b border-[#d5dde6] pb-4">
        <h1 className="text-xl font-bold text-[#0f1e36]">{messages.sources.heading}</h1>
        <p className="mt-1 max-w-[74ch] text-xs leading-relaxed text-[#475569]">
          {messages.sources.lead}
        </p>
      </div>

      {/* Zero-fabrication provenance policy */}
      <section className="rounded border border-[#a9d5ce] bg-[#eef8f6] p-4 text-xs">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#186a60]" strokeWidth={1.75} />
          <div>
            <h2 className="font-bold text-[#0f1e36]">{messages.sources.policyHeading}</h2>
            <p className="mt-1 max-w-[80ch] leading-relaxed text-[#244c47]">
              {messages.sources.policyBody}
            </p>
          </div>
        </div>
      </section>

      {/* Upstream Open Datasets Provenance Registry */}
      <section className="overflow-hidden rounded border border-[#c6d1de] bg-white text-xs">
        <div className="divide-y divide-[#d5dde6]">
          {(summary?.sources ?? []).map((src) => (
            <div key={src.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="nw-mono rounded bg-[#0f1e36] px-2 py-0.5 text-[11px] font-semibold text-white">
                      {src.classificationSystem}
                    </span>
                    <h2 className="text-sm font-bold text-[#0f1e36]">{src.name}</h2>
                    <span className="rounded bg-[#eef2f6] px-2 py-0.5 text-[11px] text-[#334155]">
                      <span className="nw-mono font-semibold">{src.recordCount.toLocaleString()}</span>{' '}
                      {messages.sources.recordsUnit}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#475569]">{src.organization}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={src.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-[#c6d1de] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-medium text-[#1d4ed8] hover:border-[#1d4ed8]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
                  </a>
                  <a
                    href={src.rawDataUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-[#c6d1de] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-medium text-[#0f1e36] hover:border-[#0f1e36]"
                  >
                    <span>Raw File</span>
                    <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
                  </a>
                  <a
                    href={src.paperOrDocUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-[#c6d1de] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-medium text-[#0f1e36] hover:border-[#0f1e36]"
                  >
                    <span>Paper / Site</span>
                    <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
                  </a>
                </div>
              </div>

              <p className="mt-3 max-w-[82ch] leading-relaxed text-[#334155]">
                {locale === 'zh-CN' ? src.methodology.zh : src.methodology.en}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-[#475569]">
                <span>
                  <strong className="text-[#0f1e36]">Scale:</strong>{' '}
                  {locale === 'zh-CN' ? src.scaleDescription.zh : src.scaleDescription.en}
                </span>
                <span>
                  <strong className="text-[#0f1e36]">License:</strong> {src.license}
                </span>
                <span className="nw-mono">
                  <strong className="text-[#0f1e36]">{messages.sources.shaLabel}:</strong>{' '}
                  {src.sha256.slice(0, 16)}…
                </span>
                <span className="nw-mono">Synced: {src.fetchedAt.slice(0, 19)}Z</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Changelog Timeline */}
      <section className="rounded border border-[#c6d1de] bg-white p-5 text-xs">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-[#0f1e36]" strokeWidth={1.75} />
          <h2 className="text-sm font-bold text-[#0f1e36]">{messages.sources.changelogHeading}</h2>
        </div>
        <div className="mt-4 divide-y divide-[#e2e8f0]">
          {changelog.map((entry) => (
            <div key={entry.id} className="py-3.5 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="nw-mono rounded bg-[#eef2f6] px-2 py-0.5 text-[11px] font-semibold text-[#0f1e36]">
                    v{entry.version}
                  </span>
                  <span className="font-bold text-[#0f172a]">
                    {locale === 'zh-CN' ? entry.titleZh : entry.titleEn}
                  </span>
                </div>
                <span className="nw-mono text-[11px] text-[#64748b]">
                  {entry.publishedAt.slice(0, 10)}
                </span>
              </div>
              <p className="mt-1.5 max-w-[80ch] leading-relaxed text-[#475569]">
                {locale === 'zh-CN' ? entry.summaryZh : entry.summaryEn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
