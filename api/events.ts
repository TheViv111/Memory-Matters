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

const REDIS_KEY = 'mm_clinic_custom_events';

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
    return res.status(200).json({ events: [], message: 'Storage active in offline/fallback mode' });
  }

  try {
    if (req.method === 'GET') {
      const items = await redis.get<any[]>(REDIS_KEY);
      return res.status(200).json({ events: items || [] });
    }

    if (req.method === 'POST') {
      const { event } = req.body || {};
      if (!event || !event.id) {
        return res.status(400).json({ error: 'Invalid event object' });
      }

      const existing = (await redis.get<any[]>(REDIS_KEY)) || [];
      const updated = [event, ...existing.filter((i) => i.id !== event.id)];
      await redis.set(REDIS_KEY, updated);

      return res.status(200).json({ success: true, event });
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Missing event ID' });
      }

      const existing = (await redis.get<any[]>(REDIS_KEY)) || [];
      const updated = existing.filter((i) => i.id !== id);
      await redis.set(REDIS_KEY, updated);

      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error: any) {
    console.error('Events API Error:', error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
