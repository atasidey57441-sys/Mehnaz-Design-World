import crypto from 'node:crypto';

const env = () => {
  const { ADMIN_USER, ADMIN_PASSWORD, SESSION_SECRET } = process.env;
  return ADMIN_USER && ADMIN_PASSWORD && SESSION_SECRET ? { ADMIN_USER, ADMIN_PASSWORD, SESSION_SECRET } : null;
};
const hash = s => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(hash(a), hash(b));
// Changing the password also signs everyone out
const sign = (exp, e) => crypto.createHmac('sha256', e.SESSION_SECRET).update(`${exp}|${e.ADMIN_USER}|${e.ADMIN_PASSWORD}`).digest('hex');
const cookie = (v, age) => `admin=${v}; HttpOnly; Secure; SameSite=Strict; Path=/api; Max-Age=${age}`;

export const configured = () => !!env();
export function login(user, password) {
  const e = env();
  const okUser = same(user, e.ADMIN_USER), okPass = same(password, e.ADMIN_PASSWORD);
  if (!okUser || !okPass) return null;
  const exp = Date.now() + 8 * 3600e3;
  return cookie(`${exp}.${sign(exp, e)}`, 8 * 3600);
}
export const logout = () => cookie('', 0);
export function isAdmin(req) {
  const e = env();
  const m = (req.headers.cookie || '').match(/(?:^|; )admin=(\d+)\.([a-f0-9]{64})/);
  return !!(e && m && Number(m[1]) > Date.now() && same(m[2], sign(m[1], e)));
}
