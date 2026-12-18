/**
 * Cloudflare Worker runtime entry point (SRP: single module-level Hono router wired to per-env D1/R2 adapters & Cron trigger).
 * Depends on: adapters/*, services/useCases.ts, app.ts.
 * Excludes: route definitions and domain rules.
 */

import { DEFAULT_SITE_URL } from '@nextwave/shared';
import {
  D1ChangelogRepository,
  D1DatasetSummaryRepository,
  D1OccupationRepository,
  D1RateLimiter,
  D1SubmissionRepository,
  D1SubscriptionRepository
} from './adapters/d1Repositories.js';
import { R2SnapshotStore } from './adapters/r2SnapshotStore.js';
import { WebhookDispatcher } from './adapters/webhookDispatcher.js';
import { createNextwaveApp, type AppDependencies } from './app.js';
import {
  OccupationQueryService,
  SubmissionService,
  SubscriptionService
} from './services/useCases.js';

export interface WorkerEnv {
  DB: D1Database;
  SNAPSHOTS?: R2Bucket;
  ASSETS?: Fetcher;
  SITE_URL?: string;
  ADMIN_TOKEN?: string;
}

const SHARED_DISPATCHER = new WebhookDispatcher();

function buildDeps(env: WorkerEnv, fallbackOrigin: string): AppDependencies {
  const occRepo = new D1OccupationRepository(env.DB);
  const changelogRepo = new D1ChangelogRepository(env.DB);
  const summaryRepo = new D1DatasetSummaryRepository(env.DB);
  const subRepo = new D1SubmissionRepository(env.DB);
  const hookRepo = new D1SubscriptionRepository(env.DB);
  const limiter = new D1RateLimiter(env.DB);
  const snapshotStore = new R2SnapshotStore(env.SNAPSHOTS);

  return {
    queryService: new OccupationQueryService(occRepo, changelogRepo, summaryRepo, subRepo, snapshotStore),
    submissionService: new SubmissionService(subRepo, occRepo, changelogRepo, summaryRepo, snapshotStore, limiter),
    subscriptionService: new SubscriptionService(hookRepo, occRepo, changelogRepo, limiter, SHARED_DISPATCHER),
    siteUrl: env.SITE_URL || fallbackOrigin,
    adminToken: env.ADMIN_TOKEN
  };
}

// Compiled once at Worker isolate boot (zero per-request route table allocation)
const apiApp = createNextwaveApp<WorkerEnv>((c) => buildDeps(c.env, new URL(c.req.url).origin));

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      return apiApp.fetch(request, env, ctx);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('nextwave worker API is running. Access /api/v1/health or /api/v1/openapi.json.', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  },

  async scheduled(_event: ScheduledEvent, env: WorkerEnv, ctx: ExecutionContext): Promise<void> {
    const siteUrl = env.SITE_URL || DEFAULT_SITE_URL;
    const deps = buildDeps(env, siteUrl);
    ctx.waitUntil(
      deps.subscriptionService.dispatchPending(siteUrl).then((report) => {
        console.log('[nextwave cron] webhook dispatch report:', JSON.stringify(report));
      })
    );
  }
};
