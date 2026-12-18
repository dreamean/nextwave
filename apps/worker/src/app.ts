/**
 * Hono HTTP router & composition root for nextwave API (SRP: map HTTP requests/responses to domain use-cases).
 * Supports single module-level initialization via request-scoped dependency factory (zero per-request route recompilation).
 * Depends on: Hono, @nextwave/shared, services/useCases.ts.
 * Excludes: SQL queries, R2 calls, and direct webhook payload formatting.
 */

import { Hono, type Context } from 'hono';
import { cors } from 'hono/cors';
import {
  buildLlmsTxt,
  buildOpenApiSpec,
  EXPOSURE_TIERS,
  parseOccupationQueryParams,
  parsePositiveInt,
  SECTORS
} from '@nextwave/shared';
import type {
  OccupationQueryService,
  SubmissionService,
  SubscriptionService
} from './services/useCases.js';

export interface AppDependencies {
  queryService: OccupationQueryService;
  submissionService: SubmissionService;
  subscriptionService: SubscriptionService;
  siteUrl: string;
  adminToken?: string;
}

/**
 * Constant-time secret verification over fixed-length SHA-256 digests (prevents token length side-channel).
 */
async function timingSafeEqualSecret(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [da, db] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b))
  ]);
  const ba = new Uint8Array(da);
  const bb = new Uint8Array(db);
  let diff = 0;
  for (let i = 0; i < ba.length; i += 1) {
    diff |= ba[i]! ^ bb[i]!;
  }
  return diff === 0;
}

async function isAuthorizedAdmin(authHeader: string | undefined, expectedToken: string | undefined): Promise<boolean> {
  if (!expectedToken || !authHeader) return false;
  const prefix = 'Bearer ';
  if (!authHeader.startsWith(prefix)) return false;
  return timingSafeEqualSecret(authHeader.slice(prefix.length), expectedToken);
}

export function createNextwaveApp<E extends object = Record<string, unknown>>(
  resolveDeps: AppDependencies | ((c: Context<{ Bindings: E }>) => AppDependencies)
) {
  const app = new Hono<{ Bindings: E }>();
  const getDeps = (c: Context<{ Bindings: E }>): AppDependencies =>
    typeof resolveDeps === 'function' ? resolveDeps(c) : resolveDeps;

  app.use(
    '/api/*',
    cors({
      origin: '*',
      allowMethods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization', 'X-Unsubscribe-Token']
    })
  );

  app.get('/api/v1/health', async (c) => {
    const summary = await getDeps(c).queryService.getSummary();
    return c.json({
      service: 'nextwave',
      status: 'ok',
      datasetVersion: summary?.version ?? 'uninitialized',
      totalOccupations: summary?.totalOccupations ?? 0,
      timestamp: new Date().toISOString()
    });
  });

  app.get('/api/v1/occupations', async (c) => {
    const params = parseOccupationQueryParams(c.req.query());
    const result = await getDeps(c).queryService.listOccupations(params);
    c.header('Cache-Control', 'public, max-age=120, stale-while-revalidate=600');
    return c.json(result);
  });

  app.get('/api/v1/occupations/:slug', async (c) => {
    const detail = await getDeps(c).queryService.getOccupationDetail(c.req.param('slug'));
    if (!detail) {
      return c.json({ error: 'Occupation not found' }, 404);
    }
    c.header('Cache-Control', 'public, max-age=120, stale-while-revalidate=600');
    return c.json(detail);
  });

  app.get('/api/v1/taxonomy', (c) => {
    c.header('Cache-Control', 'public, max-age=3600');
    return c.json({ tiers: EXPOSURE_TIERS, sectors: SECTORS });
  });

  app.get('/api/v1/stats', async (c) => {
    const summary = await getDeps(c).queryService.getSummary();
    if (!summary) {
      return c.json({ error: 'Dataset summary not seeded yet' }, 503);
    }
    c.header('Cache-Control', 'public, max-age=300');
    return c.json(summary);
  });

  app.get('/api/v1/sources', async (c) => {
    const summary = await getDeps(c).queryService.getSummary();
    c.header('Cache-Control', 'public, max-age=300');
    return c.json({ version: summary?.version ?? 'uninitialized', sources: summary?.sources ?? [] });
  });

  app.get('/api/v1/changelog', async (c) => {
    const limit = parsePositiveInt(c.req.query('limit'), 30, 1, 100);
    const items = await getDeps(c).queryService.listChangelog(limit);
    c.header('Cache-Control', 'public, max-age=120');
    return c.json({ data: items });
  });

  app.get('/api/v1/snapshots/latest', async (c) => {
    const format = c.req.query('format') === 'csv' ? 'csv' : 'json';
    const snap = await getDeps(c).queryService.getSnapshot(format);
    c.header('Content-Type', snap.contentType);
    c.header('ETag', snap.etag);
    c.header('Cache-Control', 'public, max-age=600');
    c.header('Content-Disposition', `inline; filename="nextwave-occupations.${format}"`);
    return c.body(snap.body);
  });

  app.get('/api/v1/feeds/rss.xml', async (c) => {
    const deps = getDeps(c);
    const params = parseOccupationQueryParams(c.req.query());
    const feed = await deps.queryService.buildFilteredFeed('rss', deps.siteUrl, c.req.url, params);
    c.header('Content-Type', feed.contentType);
    c.header('Cache-Control', 'public, max-age=300');
    return c.body(feed.body);
  });

  app.get('/api/v1/feeds/atom.xml', async (c) => {
    const deps = getDeps(c);
    const params = parseOccupationQueryParams(c.req.query());
    const feed = await deps.queryService.buildFilteredFeed('atom', deps.siteUrl, c.req.url, params);
    c.header('Content-Type', feed.contentType);
    c.header('Cache-Control', 'public, max-age=300');
    return c.body(feed.body);
  });

  app.get('/api/v1/feeds/feed.json', async (c) => {
    const deps = getDeps(c);
    const params = parseOccupationQueryParams(c.req.query());
    const feed = await deps.queryService.buildFilteredFeed('json', deps.siteUrl, c.req.url, params);
    c.header('Content-Type', feed.contentType);
    c.header('Cache-Control', 'public, max-age=300');
    return c.body(feed.body);
  });

  app.get('/api/v1/openapi.json', async (c) => {
    const summary = await getDeps(c).queryService.getSummary();
    const origin = new URL(c.req.url).origin;
    c.header('Cache-Control', 'public, max-age=600');
    return c.json(buildOpenApiSpec(origin, summary?.version ?? '1.0.0'));
  });

  app.get('/api/v1/llms.txt', async (c) => {
    const deps = getDeps(c);
    const summary = await deps.queryService.getSummary();
    const origin = new URL(c.req.url).origin;
    const text = buildLlmsTxt({ siteUrl: deps.siteUrl, apiUrl: origin, summary });
    c.header('Content-Type', 'text/plain; charset=utf-8');
    return c.body(`${text}\n`);
  });

  app.get('/api/v1/submissions', async (c) => {
    const items = await getDeps(c).submissionService.listRecent({
      status: c.req.query('status'),
      occupationSlug: c.req.query('occupationSlug'),
      limit: parsePositiveInt(c.req.query('limit'), 30, 1, 100)
    });
    return c.json({ data: items });
  });

  app.post('/api/v1/submissions', async (c) => {
    const body = await c.req.json().catch(() => null);
    const clientIp = c.req.header('CF-Connecting-IP') || c.req.header('X-Forwarded-For') || 'anonymous';
    const result = await getDeps(c).submissionService.submit(body, clientIp);
    if (!result.ok) {
      return c.json({ errors: result.errors }, result.status);
    }
    return c.json({ data: result.data }, 201);
  });

  app.post('/api/v1/subscriptions', async (c) => {
    const deps = getDeps(c);
    const body = await c.req.json().catch(() => null);
    const clientIp = c.req.header('CF-Connecting-IP') || c.req.header('X-Forwarded-For') || 'anonymous';
    const result = await deps.subscriptionService.subscribe(body, clientIp, deps.siteUrl);
    if (!result.ok) {
      return c.json({ errors: result.errors }, result.status);
    }
    return c.json({ data: result.data }, 201);
  });

  app.delete('/api/v1/subscriptions/:id', async (c) => {
    const token = c.req.header('X-Unsubscribe-Token') || c.req.query('token') || '';
    const ok = await getDeps(c).subscriptionService.unsubscribe(c.req.param('id'), token);
    if (!ok) {
      return c.json({ error: 'Invalid subscription ID or unsubscribe token' }, 404);
    }
    return c.json({ ok: true, id: c.req.param('id') });
  });

  app.patch('/api/v1/admin/submissions/:id', async (c) => {
    const deps = getDeps(c);
    if (!(await isAuthorizedAdmin(c.req.header('Authorization'), deps.adminToken))) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    const body = (await c.req.json().catch(() => ({}))) as { status?: string; reviewerNote?: string };
    if (body.status !== 'verified' && body.status !== 'rejected') {
      return c.json({ error: 'status must be verified or rejected' }, 400);
    }
    const reviewed = await deps.submissionService.review(
      c.req.param('id'),
      body.status,
      body.reviewerNote ?? null
    );
    if (!reviewed) {
      return c.json({ error: 'Submission not found' }, 404);
    }
    return c.json({ data: reviewed });
  });

  app.post('/api/v1/admin/dispatch-webhooks', async (c) => {
    const deps = getDeps(c);
    if (!(await isAuthorizedAdmin(c.req.header('Authorization'), deps.adminToken))) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    const report = await deps.subscriptionService.dispatchPending(deps.siteUrl);
    return c.json({ data: report });
  });

  return app;
}
