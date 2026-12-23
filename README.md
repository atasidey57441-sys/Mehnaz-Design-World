# Mehnaz Design World

## Run locally
    npm start        # http://localhost:3000  (orders are saved in ./data)

## Deploy on Vercel
1. Import this folder as a project (framework preset: Other, no build command).
2. In the project's Storage tab, add Upstash Redis and connect it. This sets the
   URL and token variables (KV_REST_API_URL / KV_REST_API_TOKEN).
3. Redeploy.

Orders are stored in the Redis hash `orders`, consultation requests in
`consultations`. View them in the Upstash data browser.

## API
- POST /api/order         {customer_name, customer_email, requestId, items:[{sku, qty, ...}]}
- POST /api/consultation  {customer_name, customer_email, requestId}

Prices come from lib/catalog.js. If you change a price in index.html, change it there too.
