/**
 * LiveSyncRibbon (SRP: wayfinding bar locking active filter state to its live REST API / static archive URL and RSS/Webhook subscriptions).
 * Depends on: api/client.ts, api/ClientContext.tsx, lucide-react, i18n/messages.ts.
 * Excludes: actual HTTP execution or filter state mutation.
 */

import { useState } from 'react';
import { BellPlus, Check, Copy, Link2, Rss } from 'lucide-react';
import { DEFAULT_API_URL, type Locale, type OccupationQueryParams } from '@nextwave/shared';
import { buildQueryString, type ApiRuntimeMode } from '../api/client.js';
import { useNextwaveClient } from '../api/ClientContext.js';
import type { UiMessages } from '../i18n/messages.js';

interface LiveSyncRibbonProps {
  query: OccupationQueryParams;
  runtimeMode: ApiRuntimeMode;
  locale: Locale;
  onJumpSubscribe: () => void;
  messages: UiMessages;
}

export function LiveSyncRibbon({
  query,
  runtimeMode,
  locale,
  onJumpSubscribe,
  messages
}: LiveSyncRibbonProps) {
  const client = useNextwaveClient();
  const [copiedKey, setCopiedKey] = useState<'api' | 'rss' | null>(null);

  const qs = buildQueryString({ ...query, page: 1, limit: 50 });
  const isLive = runtimeMode === 'worker_d1';
  const apiOrigin = isLive ? client.getApiOrigin() : DEFAULT_API_URL;
  const staticBase = client.getStaticDataBase();

  const apiCopyUrl = isLive
    ? `${apiOrigin}/api/v1/occupations${qs ? `?${qs}` : ''}`
    : `${staticBase}/occupations.json`;
  const apiDisplayLabel = isLive
    ? `GET /api/v1/occupations${qs ? `?${qs}` : ''}`
    : 'GET /data/occupations.json';

  const rssUrl = isLive
    ? `${apiOrigin}/api/v1/feeds/rss.xml${qs ? `?${qs}` : ''}`
    : `${staticBase}/rss.xml`;
  const apiHeading = isLive
    ? messages.workbench.liveSyncApiLabel
    : locale === 'zh-CN'
      ? '静态快照'
      : 'Static Snapshot';
  const rssHeading = isLive
    ? messages.workbench.liveSyncRssLabel
    : locale === 'zh-CN'
      ? '全量静态 RSS'
      : 'Archive RSS';

  const handleCopy = async (kind: 'api' | 'rss', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(kind);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="flex flex-col gap-2 border-b border-[#d5dde6] bg-[#f8fafc] px-4 py-2 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5">
        <div className="flex min-w-0 max-w-full items-center gap-1.5">
          <Link2 className="h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" strokeWidth={1.75} />
          <span className="font-semibold text-[#0f1e36] whitespace-nowrap">{apiHeading}</span>
          <code className="nw-mono min-w-0 flex-1 truncate rounded border border-[#d5dde6] bg-white px-2 py-0.5 text-[11px] text-[#334155] sm:max-w-[360px] sm:flex-none">
            {apiDisplayLabel}
          </code>
          <button
            type="button"
            onClick={() => handleCopy('api', apiCopyUrl)}
            className="inline-flex shrink-0 items-center gap-1 rounded border border-[#d5dde6] bg-white px-2 py-0.5 text-[11px] font-medium text-[#1e293b] hover:border-[#94a3b8] hover:bg-[#f1f5f9]"
          >
            {copiedKey === 'api' ? (
              <Check className="h-3 w-3 text-[#186a60]" strokeWidth={2} />
            ) : (
              <Copy className="h-3 w-3" strokeWidth={1.75} />
            )}
            <span>{copiedKey === 'api' ? messages.workbench.copied : messages.workbench.copy}</span>
          </button>
        </div>

        <div className="hidden h-3.5 w-px bg-[#d5dde6] xl:block" />

        <div className="flex items-center gap-1.5">
          <Rss className="h-3.5 w-3.5 shrink-0 text-[#b35309]" strokeWidth={1.75} />
          <span className="font-semibold text-[#0f1e36] whitespace-nowrap">{rssHeading}</span>
          <button
            type="button"
            onClick={() => handleCopy('rss', rssUrl)}
            className="inline-flex shrink-0 items-center gap-1 rounded border border-[#d5dde6] bg-white px-2 py-0.5 text-[11px] font-medium text-[#1e293b] hover:border-[#94a3b8] hover:bg-[#f1f5f9]"
          >
            {copiedKey === 'rss' ? (
              <Check className="h-3 w-3 text-[#186a60]" strokeWidth={2} />
            ) : (
              <Copy className="h-3 w-3" strokeWidth={1.75} />
            )}
            <span>{copiedKey === 'rss' ? messages.workbench.copied : 'RSS XML'}</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onJumpSubscribe}
        className="inline-flex w-fit items-center gap-1.5 rounded border border-[#0f1e36] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0f1e36] transition-colors hover:bg-[#0f1e36] hover:text-white"
      >
        <BellPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>{messages.workbench.subscribeSlice}</span>
      </button>
    </div>
  );
}
