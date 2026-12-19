import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (req.path === '/service-worker.js') {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }
  next();
});

const PUBLIC_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/manifest.json', 'manifest.json'],
  ['/service-worker.js', 'service-worker.js'],
  ['/icon.svg', 'icon.svg'],
  ['/robots.txt', 'robots.txt'],
]);

app.get('*', (req, res) => {
  const mappedFile = PUBLIC_FILES.get(req.path);
  if (mappedFile) {
    return res.sendFile(path.join(__dirname, mappedFile));
  }
  if (!path.extname(req.path)) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`AOD Network Tracker running at http://${HOST}:${PORT}`);
});
