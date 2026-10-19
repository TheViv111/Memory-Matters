import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Redis } from '@upstash/redis';

let redis: Redis | null = null;
try {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    redis = new Redis({ url, token });
  }
} catch (e) {
  console.warn('Could not initialize Redis client:', e);
}

const REDIS_KEY = 'mm_clinic_custom_resources';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST,DELETE');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (!redis) {
    // If Redis is not yet configured, return empty array gracefully
    return res.status(200).json({ resources: [], message: 'Storage active in offline/fallback mode' });
  }

  try {
    if (req.method === 'GET') {
      const items = await redis.get<any[]>(REDIS_KEY);
      return res.status(200).json({ resources: items || [] });
    }

    if (req.method === 'POST') {
      const { resource } = req.body || {};
      if (!resource || !resource.id) {
        return res.status(400).json({ error: 'Invalid resource object' });
      }

      const existing = (await redis.get<any[]>(REDIS_KEY)) || [];
      const updated = [resource, ...existing.filter((i) => i.id !== resource.id)];
      await redis.set(REDIS_KEY, updated);

      return res.status(200).json({ success: true, resource });
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Missing resource ID' });
      }

      const existing = (await redis.get<any[]>(REDIS_KEY)) || [];
      const updated = existing.filter((i) => i.id !== id);
      await redis.set(REDIS_KEY, updated);

      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error: any) {
    console.error('Resources API Error:', error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
