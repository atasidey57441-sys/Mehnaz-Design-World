// POST /api/order : saves one fitting request from the website into Supabase.
const { supabase } = require("./_supabase");

const MAX_PER_PHONE_PER_HOUR = 5;

const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const id = (v) => (typeof v === "string" && /^[a-z]{1,20}$/.test(v) ? v : null);
const count = (v, max) => (Number.isInteger(v) && v >= 0 && v <= max ? v : null);

function realDate(v) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(v + "T00:00:00Z");
  return !isNaN(d) && d.toISOString().slice(0, 10) === v && v >= "2000" && v < "2100";
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object") return res.status(400).json({ error: "Invalid request." });

  const name = text(body.name, 100);
  const phone = text(body.phone, 30);
  const digits = phone.replace(/\D/g, "");
  const neededBy = text(body.date, 10);
  if (!name) return res.status(400).json({ error: "Enter your name so we know who to ask for." });
  if (digits.length < 10 || digits.length > 15) {
    return res.status(400).json({ error: "Enter a phone number with 10 to 15 digits." });
  }
  if (neededBy && !realDate(neededBy)) return res.status(400).json({ error: "Check the date you entered." });

  const d = body.design && typeof body.design === "object" ? body.design : {};
  const design = {
    garment: id(d.garment),
    fabric: id(d.fabric),
    color: id(d.color),
    neck: id(d.neck),
    sleeve: id(d.sleeve),
    border: id(d.border),
    extras: Array.isArray(d.extras) ? d.extras.slice(0, 10).map(id).filter(Boolean) : [],
  };

  // Ten-digit and +91 forms of the same number count as one customer.
  const phoneKey = digits.slice(-10);

  try {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const recent = await supabase(
      `orders?select=id&phone_key=eq.${phoneKey}&created_at=gte.${since}&limit=${MAX_PER_PHONE_PER_HOUR}`
    );
    if ((await recent.json()).length >= MAX_PER_PHONE_PER_HOUR) {
      return res.status(429).json({ error: "We already have several requests from this number. Please call us instead." });
    }

    await supabase("orders", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        name,
        phone,
        phone_key: phoneKey,
        needed_by: neededBy || null,
        note: text(body.note, 2000) || null,
        design,
        summary: text(body.summary, 500) || null,
        estimate_price: count(body.price, 10000000),
        estimate_days: count(body.days, 365),
      }),
    });
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err.message);
    return res.status(500).json({ error: "We could not save your request." });
  }
};
