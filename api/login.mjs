import { configured, login, logout, isAdmin } from './_auth.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.status(isAdmin(req) ? 200 : 401).json({});
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', logout()); return res.status(200).json({}); }
  if (req.method !== 'POST') return res.status(405).json({});
  if (!configured()) return res.status(500).json({ error: 'Set ADMIN_USER, ADMIN_PASSWORD and SESSION_SECRET in Vercel, then redeploy.' });
  const session = login(req.body?.user ?? '', req.body?.password ?? '');
  if (!session) {
    await new Promise(r => setTimeout(r, 1500)); // slows down guessing
    return res.status(401).json({ error: 'Wrong user ID or password' });
  }
  res.setHeader('Set-Cookie', session);
  res.status(200).json({});
}
