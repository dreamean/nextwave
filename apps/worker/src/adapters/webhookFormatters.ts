/**
 * Webhook payload formatter strategies (OCP + SRP: add new channels like Teams/Telegram without editing dispatcher).
 * Depends on: ports/repositories.ts.
 * Excludes: HTTP fetch execution and HMAC signing.
 */

import type { WebhookChannel } from '@nextwave/shared';
import type { IWebhookFormatter, WebhookEventPayload } from '../ports/repositories.js';

function summarizeEvent(payload: WebhookEventPayload): { headline: string; body: string; link: string } {
  const headline = `[nextwave] ${payload.entry.titleZh} / ${payload.entry.titleEn}`;
  const roles = payload.matchedOccupations
    .slice(0, 5)
    .map(
      (o) =>
        `• ${o.titleZh} (${o.titleEn}) — ${o.consensusScore !== null ? `${o.consensusScore.toFixed(1)}/10` : 'Unverified'} [${o.tier}]`
    )
    .join('\n');
  const body = `${payload.entry.summaryZh}\n\n${roles || payload.entry.summaryEn}`.trim();
  const link = payload.entry.sourceUrl ?? payload.siteUrl;
  return { headline, body, link };
}

class GenericHmacFormatter implements IWebhookFormatter {
  readonly channel: WebhookChannel = 'generic_hmac';
  format(payload: WebhookEventPayload): Record<string, unknown> {
    return {
      schema: 'nextwave.webhook.v1',
      event: payload.event,
      publishedAt: payload.publishedAt,
      siteUrl: payload.siteUrl,
      changelog: payload.entry,
      matchedOccupations: payload.matchedOccupations
    };
  }
}

class SlackFormatter implements IWebhookFormatter {
  readonly channel: WebhookChannel = 'slack';
  format(payload: WebhookEventPayload): Record<string, unknown> {
    const { headline, body, link } = summarizeEvent(payload);
    return {
      text: `${headline}\n${body}\n${link}`,
      blocks: [
        { type: 'header', text: { type: 'plain_text', text: headline.slice(0, 150) } },
        { type: 'section', text: { type: 'mrkdwn', text: `${body}\n<${link}|View on nextwave>` } }
      ]
    };
  }
}

class DiscordFormatter implements IWebhookFormatter {
  readonly channel: WebhookChannel = 'discord';
  format(payload: WebhookEventPayload): Record<string, unknown> {
    const { headline, body, link } = summarizeEvent(payload);
    return {
      username: 'nextwave',
      embeds: [
        {
          title: headline.slice(0, 250),
          description: body.slice(0, 2000),
          url: link,
          color: 0x0f1e36,
          timestamp: payload.publishedAt
        }
      ]
    };
  }
}

class FeishuFormatter implements IWebhookFormatter {
  readonly channel: WebhookChannel = 'feishu';
  format(payload: WebhookEventPayload): Record<string, unknown> {
    const { headline, body, link } = summarizeEvent(payload);
    return {
      msg_type: 'interactive',
      card: {
        header: {
          title: { tag: 'plain_text', content: headline },
          template: 'blue'
        },
        elements: [
          { tag: 'markdown', content: `${body}\n\n[查看可验证详情 / View on nextwave](${link})` }
        ]
      }
    };
  }
}

class WeComFormatter implements IWebhookFormatter {
  readonly channel: WebhookChannel = 'wecom';
  format(payload: WebhookEventPayload): Record<string, unknown> {
    const { headline, body, link } = summarizeEvent(payload);
    return {
      msgtype: 'markdown',
      markdown: {
        content: `### ${headline}\n${body}\n\n[查看可验证来源](${link})`
      }
    };
  }
}

/**
 * WebhookFormatterRegistry: resolves channel-specific payload formatter (OCP).
 * Depends on: IWebhookFormatter implementations. Excludes: network I/O.
 */
export class WebhookFormatterRegistry {
  private readonly formatters = new Map<WebhookChannel, IWebhookFormatter>();

  constructor(initial: IWebhookFormatter[] = [
    new GenericHmacFormatter(),
    new SlackFormatter(),
    new DiscordFormatter(),
    new FeishuFormatter(),
    new WeComFormatter()
  ]) {
    for (const formatter of initial) {
      this.formatters.set(formatter.channel, formatter);
    }
  }

  get(channel: WebhookChannel): IWebhookFormatter {
    const formatter = this.formatters.get(channel);
    if (!formatter) {
      throw new Error(`Unsupported webhook channel: ${channel}`);
    }
    return formatter;
  }
}
