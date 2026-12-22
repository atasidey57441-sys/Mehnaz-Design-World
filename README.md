# Mehnaz Design World

![Mehnaz Design World logo](assets/logo.png)

Plain HTML, CSS and JavaScript, with two small Vercel functions and a Supabase database. No build step and no packages.

## Structure
- index.html: the whole site
- assets/: logo images
- api/order.js: saves a fitting request
- api/keepalive.js: daily database ping
- supabase/schema.sql: creates the orders table
- vercel.json: Vercel settings

## 1. Supabase
1. Create a project at supabase.com.
2. Open SQL Editor, paste all of supabase/schema.sql and run it once.
3. Copy the Project URL (Project Settings, Data API) and a secret key (Project Settings, API Keys; it starts with `sb_secret_`).

## 2. Vercel
1. Push this folder to a GitHub repository (keep it private).
2. In Vercel choose Add New, then Project, and import the repository.
3. Framework Preset: Other. Leave Build Command and Output Directory empty.
4. Add two Environment Variables:
   - `SUPABASE_URL` = your Project URL, like `https://abcd.supabase.co`
   - `SUPABASE_SECRET_KEY` = your secret key
5. Click Deploy. If you add or change a variable later, redeploy.

Never put the secret key in index.html or in the repository.

## 3. Check it
Send a test request from the site. It should say the request is saved, and a row should appear in Supabase under Table Editor, orders.

## Seeing requests
Open Table Editor, orders. Nothing notifies you of a new row, so check it daily. Times are shown in UTC.
The estimate columns come from the customer's browser, so confirm the price yourself before quoting it.

## Free plan notes
- Supabase pauses a free project after a week of too little activity. The daily ping helps but does not guarantee it stays awake. Resume it from the dashboard if it pauses.
- Vercel's Hobby plan is for non-commercial use only. A shop's website needs the Pro plan.
