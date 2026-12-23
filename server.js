// Local development server: `npm start`. Vercel does not use this file.
const http = require('http');
const fs = require('fs');
const path = require('path');

const routes = {
  '/api/order': require('./api/order'),
  '/api/consultation': require('./api/consultation')
};
const images = path.join(__dirname, 'assets', 'images');

const server = http.createServer((req, res) => {
  const route = req.url.split('?')[0];
  if (Object.hasOwn(routes, route)) {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 100000) req.destroy();
    });
    req.on('end', () => {
      req.body = raw;
      routes[route](req, res);
    });
    return;
  }
  // Serve only the page and its images.
  const file = route === '/' || route === '/index.html'
    ? path.join(__dirname, 'index.html')
    : route.startsWith('/assets/images/') ? path.join(images, path.basename(route)) : null;
  if (!file || !fs.existsSync(file)) {
    res.statusCode = 404;
    return res.end('Not found');
  }
  res.setHeader('Content-Type', file.endsWith('.html') ? 'text/html; charset=utf-8' : 'image/jpeg');
  fs.createReadStream(file).pipe(res);
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`http://localhost:${port}`));
