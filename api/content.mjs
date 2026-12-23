import { put, get } from '@vercel/blob';
import { isAdmin } from './_auth.mjs';

const FILE = 'cms/content.json';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const blob = await get(FILE, { access: 'public', useCache: false });
      const data = blob ? await new Response(blob.stream).json() : {};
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
    res.status(500).json({ error: 'Storage error. Is a public Blob store connected to this project?' });
  }
}
