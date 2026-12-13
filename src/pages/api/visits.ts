import type { APIRoute } from 'astro';

/**
 * Visitor counter, stored in Upstash Redis through its REST API (no SDK needed).
 * POST adds one visit and returns the new total; GET returns the total.
 * The browser POSTs once per session (see VisitorCounter.astro).
 * Env vars: KV_REST_API_URL + KV_REST_API_TOKEN (what the Vercel Marketplace's Upstash
 * integration sets), or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN.
 */
export const prerender = false;

const KEY = 'visits';

function env(key: string): string | undefined {
  return process.env[key] ?? (import.meta.env[key] as string | undefined);
}

async function redis(command: string): Promise<number | null> {
  const url = env('KV_REST_API_URL') ?? env('UPSTASH_REDIS_REST_URL');
  const token = env('KV_REST_API_TOKEN') ?? env('UPSTASH_REDIS_REST_TOKEN');
  if (!url || !token) return null;
  const res = await fetch(`${url.replace(/\/$/, '')}/${command}/${KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Redis ${command} failed: ${res.status}`);
  const { result } = (await res.json()) as { result: string | number | null };
  return Number(result ?? 0);
}

async function respond(command: 'incr' | 'get') {
  try {
    const count = await redis(command);
    if (count === null) return Response.json({ error: 'Counter not set up yet' }, { status: 503 });
    return Response.json({ count }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Counter unavailable' }, { status: 502 });
  }
}

export const GET: APIRoute = () => respond('get');
export const POST: APIRoute = () => respond('incr');
