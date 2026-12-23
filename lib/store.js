// Saves records to Upstash Redis (on Vercel) or to ./data (local development).
const fs = require('fs/promises');
const path = require('path');

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

// Returns true if saved, false if this id was already saved.
async function saveOnce(collection, id, record) {
  if (url && token) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['HSETNX', collection, id, JSON.stringify(record)])
    });
    const body = await res.json();
    if (!res.ok || body.error) throw new Error(`Database error: ${body.error || res.status}`);
    return body.result === 1;
  }

  // Vercel's disk is temporary, so refuse rather than silently lose an order.
  if (process.env.VERCEL) throw new Error('No database configured (set KV_REST_API_URL and KV_REST_API_TOKEN)');

  const dir = process.env.DATA_DIR || path.join(process.cwd(), 'data');
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.writeFile(path.join(dir, `${collection}-${id}.json`), JSON.stringify(record, null, 2), { flag: 'wx' });
    return true;
  } catch (e) {
    if (e.code === 'EEXIST') return false;
    throw e;
  }
}

module.exports = { saveOnce };
