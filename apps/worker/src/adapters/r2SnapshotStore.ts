/**
 * Cloudflare R2 snapshot storage adapter (SRP: read, write, and invalidate versioned JSON & CSV exports on R2 free tier).
 * Depends on: R2Bucket binding, ports/repositories.ts.
 * Excludes: D1 queries and HTTP routing.
 */

import type { ISnapshotStore } from '../ports/repositories.js';

const OBJECT_KEYS = {
  json: 'snapshots/latest/occupations.json',
  csv: 'snapshots/latest/occupations.csv'
} as const;

const CONTENT_TYPES = {
  json: 'application/json; charset=utf-8',
  csv: 'text/csv; charset=utf-8'
} as const;

export class R2SnapshotStore implements ISnapshotStore {
  constructor(private readonly bucket: R2Bucket | undefined) {}

  async getLatest(format: 'json' | 'csv') {
    if (!this.bucket) return null;
    const obj = await this.bucket.get(OBJECT_KEYS[format]);
    if (!obj) return null;
    const body = await obj.text();
    return {
      body,
      contentType: CONTENT_TYPES[format],
      etag: obj.httpEtag
    };
  }

  async putLatest(format: 'json' | 'csv', body: string): Promise<void> {
    if (!this.bucket) return;
    await this.bucket.put(OBJECT_KEYS[format], body, {
      httpMetadata: { contentType: CONTENT_TYPES[format] }
    });
  }

  async invalidate(): Promise<void> {
    if (!this.bucket) return;
    await this.bucket.delete([OBJECT_KEYS.json, OBJECT_KEYS.csv]);
  }
}
