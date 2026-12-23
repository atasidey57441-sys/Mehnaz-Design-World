// Server-side price list. Prices sent by the browser are never trusted.
// Keep in step with the prices shown in index.html.
const item = (title, type, usd, inr) => ({ title, type, usd, inr });

module.exports = {
  'look':          item(null, 'Ready-to-Wear', 345, 28500),
  'arr-anarkali':  item('Gul-e-Noor Anarkali Set', 'Ready-to-Wear', 345, 28500),
  'arr-lehenga':   item('Zoya Embroidered Lehenga', 'Ready-to-Wear', 420, 34800),
  'arr-saree':     item('Meher Floral Organza Saree', 'Ready-to-Wear', 295, 24200),
  'arr-sharara':   item('Noor-ul-Ain Sharara Suit', 'Ready-to-Wear', 310, 25600),
  'bespoke':       item(null, 'Custom Couture Studio', 425, 34500),
  'acc-bangles':   item('Polki Bangles Set', 'Accessory', 35, 2800),
  'acc-potli':     item('Zardozi Silk Potli', 'Accessory', 45, 3600),
  'acc-tikka':     item('Maang Tikka', 'Accessory', 22, 1800)
};
