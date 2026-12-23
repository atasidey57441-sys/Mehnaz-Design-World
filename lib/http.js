const crypto = require('crypto');
const { saveOnce } = require('./store');

class BadRequest extends Error {}

const clean = (value, max = 120) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

function customer(body) {
  const name = clean(body.customer_name, 80);
  const email = clean(body.customer_email, 254);
  if (!name) throw new BadRequest('Please enter your full name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new BadRequest('Please enter a valid email address.');
  return { name, email };
}

// Shared POST handling: parse, validate, save once, reply.
function endpoint(collection, prefix, build) {
  return async (req, res) => {
    const send = (status, data) => {
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    };
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return send(405, { error: 'Method not allowed' });
    }
    try {
      let body;
      try {
        body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      } catch {
        throw new BadRequest('Invalid request.');
      }
      if (!body || typeof body !== 'object') throw new BadRequest('Invalid request.');

      const record = build(body);
      // The same requestId gives the same reference, so a retry is not saved twice.
      const requestId = clean(body.requestId, 100) || crypto.randomUUID();
      const id = `${prefix}-${crypto.createHash('sha256').update(requestId).digest('hex').slice(0, 10).toUpperCase()}`;
      const created = await saveOnce(collection, id, { id, createdAt: new Date().toISOString(), ...record });
      send(created ? 201 : 200, { ok: true, id });
    } catch (e) {
      if (e instanceof BadRequest) return send(400, { error: e.message });
      console.error(e);
      send(500, { error: 'We could not save your request. Please try again.' });
    }
  };
}

module.exports = { endpoint, customer, clean, BadRequest };
