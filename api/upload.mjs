import { put } from '@vercel/blob';
import { isAdmin } from './_auth.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({});
  if (!isAdmin(req)) return res.status(401).json({ error: 'Please log in again' });
  const m = String(req.body?.image || '').match(/^data:image\/(jpeg|png|webp);base64,(.+)$/);
  if (!m) return res.status(400).json({ error: 'Use a JPG, PNG or WebP image' });
  try {
    const blob = await put(`cms/images/photo.${m[1]}`, Buffer.from(m[2], 'base64'), { access: 'public', addRandomSuffix: true, contentType: `image/${m[1]}` });
    res.status(200).json({ url: blob.url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Upload failed. Is a public Blob store connected?' });
  }
}
