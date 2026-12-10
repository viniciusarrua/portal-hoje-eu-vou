import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Built-in API plugin to persist all portal data (banners, clients, events, stays) directly to disk
function portalDataPlugin() {
  const dataDir = path.resolve(__dirname, 'data');
  const dataFile = path.join(dataDir, 'portal-data.json');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  return {
    name: 'portal-data-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || '';

        // GET /api/portal-data
        if (req.method === 'GET' && url.startsWith('/api/portal-data')) {
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          if (fs.existsSync(dataFile)) {
            try {
              const content = fs.readFileSync(dataFile, 'utf-8');
              return res.end(content || '{}');
            } catch (err) {
              return res.end(JSON.stringify({ error: err.message }));
            }
          }
          return res.end(JSON.stringify({}));
        }

        // POST /api/portal-data or /api/portal-data/:key
        if (req.method === 'POST' && url.startsWith('/api/portal-data')) {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', () => {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            try {
              const parsed = JSON.parse(body || '{}');
              let existing = {};
              if (fs.existsSync(dataFile)) {
                try {
                  existing = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
                } catch (e) {}
              }

              // Extract sub-key if present: /api/portal-data/heroSlides
              const parts = url.split('?')[0].split('/');
              if (parts.length > 3 && parts[3]) {
                const key = parts[3];
                existing[key] = parsed;
              } else if (typeof parsed === 'object') {
                existing = { ...existing, ...parsed };
              }

              fs.writeFileSync(dataFile, JSON.stringify(existing, null, 2), 'utf-8');
              return res.end(JSON.stringify({ success: true, timestamp: Date.now() }));
            } catch (err) {
              res.statusCode = 400;
              return res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        next();
      });
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (fs.existsSync(dataFile) && fs.existsSync(distDir)) {
        fs.copyFileSync(dataFile, path.join(distDir, 'portal-data.json'));
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), portalDataPlugin()],
  server: {
    port: 5173,
    host: true,
    // Permite conexões externas via Cloudflare Tunnel, localtunnel, etc. sem bloquear o Host
    allowedHosts: true,
    cors: true,
    watch: {
      ignored: [
        '**/*.crdownload',
        '**/Logo/**',
        '**/Logos apoiadores/**',
        '**/Nova pasta/**',
        '**/public/produtos/**',
        '**/public/logos-apoiadores/**',
        '**/data/**'
      ]
    }
  }
})
