/**
 * Reverse-subscription feed serializers (SRP: pure RSS 2.0, Atom 1.0, and JSON Feed 1.1 builders).
 * Shared identically by static GitHub Pages build and Cloudflare Worker dynamic filtered feed routes (DRY).
 * Depends on: types.ts, taxonomy.ts.
 * Excludes: HTTP transport and caching headers.
 */

import { SECTOR_MAP, TIER_MAP } from './taxonomy.js';
import type { ChangelogEntry, OccupationRecord } from './types.js';

export interface FeedBuildOptions {
  siteUrl: string;
  feedUrl: string;
  title: string;
  description: string;
  updatedAt: string;
}

export interface FeedEntryItem {
  id: string;
  url: string;
  title: string;
  summary: string;
  publishedAt: string;
  tags: string[];
}

export function occupationsAndChangelogToFeedItems(
  siteUrl: string,
  changelog: readonly ChangelogEntry[],
  occupations: readonly OccupationRecord[],
  maxItems = 50
): FeedEntryItem[] {
  const base = siteUrl.replace(/\/$/, '');
  const items: FeedEntryItem[] = [];

  for (const entry of changelog) {
    items.push({
      id: `nextwave:changelog:${entry.id}`,
      url: entry.sourceUrl ?? `${base}/#sources`,
      title: `[${entry.version}] ${entry.titleZh} / ${entry.titleEn}`,
      summary: `${entry.summaryZh}\n\n${entry.summaryEn}`,
      publishedAt: entry.publishedAt,
      tags: ['changelog', entry.kind]
    });
  }

  for (const occ of occupations.slice(0, Math.max(0, maxItems - items.length))) {
    const tier = TIER_MAP[occ.tier];
    const sector = SECTOR_MAP[occ.sectorId];
    const scoreText =
      occ.metrics.consensusScore !== null ? `${occ.metrics.consensusScore.toFixed(1)}/10` : 'Unverified';
    const citeLinks = occ.citations.map((c) => `${c.sourceName}: ${c.rawValue} (${c.sourceUrl})`).join('; ');
    items.push({
      id: `nextwave:occ:${occ.slug}:${occ.updatedAt}`,
      url: `${base}/?occupation=${encodeURIComponent(occ.slug)}`,
      title: `[${tier.code} · ${scoreText}] ${occ.titleZh} (${occ.titleEn})`,
      summary: `${tier.label.zh} / ${tier.label.en} · ${sector.label.zh} (${sector.label.en}) · ${occ.region} ${occ.code}. ${
        citeLinks || 'No verified score yet — open for community evidence submission.'
      }`,
      publishedAt: occ.updatedAt,
      tags: [occ.region, occ.tier, occ.sectorId]
    });
  }

  return items.slice(0, maxItems);
}

export function buildRssXml(opts: FeedBuildOptions, items: readonly FeedEntryItem[]): string {
  const itemXml = items
    .map(
      (item) => `    <item>
      <guid isPermaLink="false">${escapeXml(item.id)}</guid>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <description>${escapeXml(item.summary)}</description>
      <pubDate>${new Date(item.publishedAt).toUTCString()}</pubDate>
${item.tags.map((t) => `      <category>${escapeXml(t)}</category>`).join('\n')}
    </item>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(opts.title)}</title>
    <link>${escapeXml(opts.siteUrl)}</link>
    <atom:link href="${escapeXml(opts.feedUrl)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(opts.description)}</description>
    <lastBuildDate>${new Date(opts.updatedAt).toUTCString()}</lastBuildDate>
    <generator>nextwave open observatory</generator>
${itemXml}
  </channel>
</rss>
`;
}

export function buildAtomXml(opts: FeedBuildOptions, items: readonly FeedEntryItem[]): string {
  const entryXml = items
    .map(
      (item) => `  <entry>
    <id>${escapeXml(item.id)}</id>
    <title>${escapeXml(item.title)}</title>
    <link href="${escapeXml(item.url)}" />
    <updated>${new Date(item.publishedAt).toISOString()}</updated>
    <summary>${escapeXml(item.summary)}</summary>
${item.tags.map((t) => `    <category term="${escapeXml(t)}" />`).join('\n')}
  </entry>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${escapeXml(opts.feedUrl)}</id>
  <title>${escapeXml(opts.title)}</title>
  <subtitle>${escapeXml(opts.description)}</subtitle>
  <updated>${new Date(opts.updatedAt).toISOString()}</updated>
  <link href="${escapeXml(opts.feedUrl)}" rel="self" />
  <link href="${escapeXml(opts.siteUrl)}" rel="alternate" />
${entryXml}
</feed>
`;
}

export function buildJsonFeed(opts: FeedBuildOptions, items: readonly FeedEntryItem[]): Record<string, unknown> {
  return {
    version: 'https://jsonfeed.org/version/1.1',
    title: opts.title,
    home_page_url: opts.siteUrl,
    feed_url: opts.feedUrl,
    description: opts.description,
    items: items.map((item) => ({
      id: item.id,
      url: item.url,
      title: item.title,
      content_text: item.summary,
      date_published: new Date(item.publishedAt).toISOString(),
      tags: item.tags
    }))
  };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
