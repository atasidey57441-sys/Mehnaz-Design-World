const catalog = require('../lib/catalog');
const { endpoint, customer, clean, BadRequest } = require('../lib/http');

module.exports = endpoint('orders', 'MDW', (body) => {
  const who = customer(body);
  const { items } = body;
  if (!Array.isArray(items) || !items.length) throw new BadRequest('Your bag is empty.');
  if (items.length > 50) throw new BadRequest('Too many items in one order.');

  const lines = items.map((i) => {
    const product = i && Object.hasOwn(catalog, i.sku) ? catalog[i.sku] : null;
    if (!product) throw new BadRequest('An item in your bag is no longer available.');
    const qty = i.qty;
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) throw new BadRequest('Invalid quantity.');
    const m = i.measurements || {};
    return {
      sku: i.sku,
      title: product.title || clean(i.title),
      type: product.type,
      style: clean(i.style),
      fibre: clean(i.fibre),
      color: clean(i.color),
      details: clean(i.details, 500),
      ...(i.sku === 'bespoke' && {
        measurements: { bust: clean(m.bust, 10), waist: clean(m.waist, 10), hips: clean(m.hips, 10), length: clean(m.length, 10) }
      }),
      usd: product.usd,
      inr: product.inr,
      qty
    };
  });
  const total = (key) => lines.reduce((sum, l) => sum + l[key] * l.qty, 0);

  return { customer: who, items: lines, totalUsd: total('usd'), totalInr: total('inr'), status: 'received' };
});
