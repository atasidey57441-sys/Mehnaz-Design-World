// Small helper for the Supabase REST API. Files starting with "_" are not public routes.
// The secret key stays on the server and is never sent to the browser.
async function supabase(path, options = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Set SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel.");

  const headers = { apikey: key, "Content-Type": "application/json", ...options.headers };
  // Older "service_role" keys are JWTs and also go in Authorization. New sb_secret_ keys must not.
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;

  const response = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/${path}`, {
    ...options,
    headers,
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Supabase ${response.status}: ${await response.text()}`);
  return response;
}

module.exports = { supabase };
