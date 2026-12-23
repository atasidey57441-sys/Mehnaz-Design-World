import { put, head, BlobNotFoundError } from '@vercel/blob';
import { isAdmin } from './_auth.mjs';

const FILE = 'cms/content.json';

async function read() {
  let info;
  try { info = await head(FILE); }
  catch (e) {
    if (e instanceof BlobNotFoundError) return {}; // nothing saved yet
    throw e;
  }
  const r = await fetch(`${info.url}?v=${new Date(info.uploadedAt).getTime()}`);
  if (!r.ok) throw new Error(`Reading saved content failed with status ${r.status}`);
  return r.json();
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const data = await read();
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=10');
      return res.status(200).json(data);
    }
    if (req.method !== 'PUT') return res.status(405).json({});
    if (!isAdmin(req)) return res.status(401).json({ error: 'Please log in again' });
    const { text, data } = req.body || {};
    if (!text || !data) return res.status(400).json({ error: 'Invalid content' });
    await put(FILE, JSON.stringify({ text, data }), { access: 'public', allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
    res.status(200).json({});
  } catch (e) {
    console.error(e);
    res.setHeader('Cache-Control', 'no-store');
    // only a logged-in admin sees the technical reason
    res.status(500).json({ error: isAdmin(req) ? `Storage error: ${e.message}` : 'Storage error' });
  }
}
