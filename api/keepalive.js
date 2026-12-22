// Run once a day by the cron job in vercel.json, so the free Supabase project sees some activity.
const { supabase } = require("./_supabase");

module.exports = async (req, res) => {
  try {
    await supabase("orders?select=id&limit=1");
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err.message);
    return res.status(500).json({ ok: false });
  }
};
