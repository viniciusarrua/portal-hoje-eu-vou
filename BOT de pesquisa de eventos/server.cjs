const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const {
  TEMPS_DIR,
  TEMP_IMAGES_DIR,
  CATEGORY_MAP,
  PUBLIC_BOT_IMAGES_DIR,
  PORTAL_DATA_PATH,
  getSources,
  saveSources,
  slugify,
  downloadEventImage,
  promoteTempImageToPublic,
  cleanupTempImage,
  scanAllSources,
  scrapeSingleUrl
} = require('./scraper.cjs');

const PORT = 3333;
const PROJECT_ROOT = path.resolve(__dirname, '..');
const QUEUE_FILE = path.join(TEMPS_DIR, 'queue.json');
const SCAN_LOGS_FILE = path.join(TEMPS_DIR, 'scan-logs.json');
const CONFIG_FILE = path.join(__dirname, '.bot-config.json');
const UI_HTML = path.join(__dirname, 'public', 'index.html');

function readConfig() {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));
    }
  } catch {}
  return {
    githubOwner: 'viniciusarrua',
    githubRepo: 'portal-hoje-eu-vou',
    githubBranch: 'main',
    githubToken: '',
    liveUrl: 'https://viniciusarrua.github.io/portal-hoje-eu-vou/'
  };
}

function saveConfig(cfg) {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg, null, 2), 'utf-8');
}

function readQueue() {
  try {
    if (fs.existsSync(QUEUE_FILE)) {
      return JSON.parse(fs.readFileSync(QUEUE_FILE, 'utf-8'));
    }
  } catch {}
  return { items: [], lastScanAt: null, lastReport: [] };
}

function writeQueue(data) {
  fs.writeFileSync(QUEUE_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function writeScanLogs(report) {
  fs.writeFileSync(SCAN_LOGS_FILE, JSON.stringify({
    updatedAt: new Date().toISOString(),
    report
  }, null, 2), 'utf-8');
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 25 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function ghApiGet(apiPath, token) {
  return new Promise((resolve) => {
    const headers = {
      'User-Agent': 'HojeEuVou-EventBot',
      'Accept': 'application/vnd.github+json'
    };
    if (token) headers['Authorization'] = `token ${token}`;

    const req = https.get({
      hostname: 'api.github.com',
      path: apiPath,
      headers,
      timeout: 7000
    }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch {
          resolve({ status: res.statusCode, data });
        }
      });
    });
    req.on('error', (err) => resolve({ status: 0, error: err.message }));
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, error: 'Timeout' }); });
  });
}

function checkLiveUrl(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { headers: { 'User-Agent': 'HojeEuVou-EventBot' }, timeout: 7000 }, (res) => {
      res.resume();
      resolve({ ok: res.statusCode >= 200 && res.statusCode < 400, status: res.statusCode });
    });
    req.on('error', (err) => resolve({ ok: false, status: 0, error: err.message }));
    req.on('timeout', () => { req.destroy(); resolve({ ok: false, status: 0, error: 'Timeout' }); });
  });
}

function formatEventForPortal(ev) {
  const category = CATEGORY_MAP[ev.category] ? ev.category : 'show';
  const publicCover = promoteTempImageToPublic(ev.coverImage);
  return {
    id: ev.id || `ev-${slugify(ev.title)}-${Date.now().toString().slice(-4)}`,
    title: String(ev.title || '').trim(),
    slug: ev.slug || slugify(ev.title),
    subtitle: String(ev.subtitle || ev.description || '').slice(0, 160),
    category,
    categoryName: CATEGORY_MAP[category] || ev.categoryName || 'Shows & Música',
    badge: String(ev.badge || (ev.isFree ? 'Entrada Franca' : 'Evento')).trim(),
    dateLabel: String(ev.dateLabel || '').trim(),
    dateBadge: ev.dateBadge || 'Agenda Oficial',
    isoDate: ev.isoDate || new Date().toISOString().slice(0, 10),
    time: String(ev.time || '19:00').trim(),
    location: String(ev.location || 'Santa Cruz do Sul').trim(),
    address: String(ev.address || 'Santa Cruz do Sul - RS').trim(),
    city: String(ev.city || 'Santa Cruz do Sul').trim(),
    price: ev.isFree ? 'Entrada Franca' : String(ev.price || 'Consulte valores').trim(),
    accessInfo: String(ev.accessInfo || '').trim(),
    isFree: Boolean(ev.isFree),
    isFeatured: Boolean(ev.isFeatured),
    coverImage: String(publicCover || './hoje-eu-vou-logo.png').trim(),
    ticketUrl: String(ev.ticketUrl || ev.sourceUrl || '').trim(),
    description: String(ev.description || '').trim(),
    organizer: String(ev.organizer || ev.sourceName || 'Curadoria Hoje Eu Vou').trim(),
    sourceUrl: ev.sourceUrl || '',
    sourceName: ev.sourceName || ''
  };
}

function formatMovieForPortal(ev, publicCover) {
  const locationName = String(ev.location || 'Cine Santa Cruz').trim();
  const times = String(ev.time || '19:00').split('•').map(t => t.trim()).filter(Boolean);
  return {
    id: ev.id || `movie-${slugify(ev.title)}-${Date.now().toString().slice(-4)}`,
    slug: ev.slug || slugify(ev.title),
    title: String(ev.title || '').trim(),
    originalTitle: String(ev.title || '').trim(),
    director: String(ev.organizer || 'Cine Santa Cruz').trim(),
    cast: '',
    genre: String(ev.categoryName || 'Cinema em Cartaz').trim(),
    duration: String(ev.time || 'Consulte sessões').trim(),
    time: String(ev.time || '19:00').trim(),
    price: String(ev.price || 'Consulte bilheteria').trim(),
    rating: String(ev.rating || 'L').trim(),
    synopsis: String(ev.description || ev.subtitle || '').trim(),
    poster: String(publicCover || './hoje-eu-vou-logo.png').trim(),
    status: 'Em Cartaz',
    active: true,
    location: locationName,
    ticketUrl: String(ev.ticketUrl || ev.sourceUrl || '').trim(),
    cinemas: [
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: locationName,
        room: 'Sala Digital',
        sessions: times.map(t => ({
          time: t,
          format: '2D / Consulte',
          price: String(ev.price || 'Consulte bilheteria').trim()
        })),
        bookingUrl: String(ev.ticketUrl || ev.sourceUrl || '').trim()
      }
    ]
  };
}

function publishApprovedEvents(idsToPublish = null) {
  const cfg = readConfig();
  const queue = readQueue();

  const targets = queue.items.filter(item => {
    if (idsToPublish && Array.isArray(idsToPublish) && idsToPublish.length > 0) {
      return idsToPublish.includes(item.id);
    }
    return item.status === 'approved';
  });

  if (targets.length === 0) {
    return { ok: false, error: 'Nenhum evento aprovado selecionado para envio.' };
  }

  let portalData = {};
  if (fs.existsSync(PORTAL_DATA_PATH)) {
    portalData = JSON.parse(fs.readFileSync(PORTAL_DATA_PATH, 'utf-8'));
  }
  if (!Array.isArray(portalData.events)) {
    portalData.events = [];
  }
  if (!Array.isArray(portalData.movies)) {
    portalData.movies = [];
  }

  const existingEventSlugs = new Set(portalData.events.map(e => e.slug || slugify(e.title)));
  const existingMovieSlugs = new Set(portalData.movies.map(m => m.slug || slugify(m.title)));
  const added = [];
  const promotedMap = new Map();

  for (const item of targets) {
    const formatted = formatEventForPortal(item);
    promotedMap.set(item.id, formatted.coverImage);

    if (formatted.category === 'cinema') {
      if (!existingMovieSlugs.has(formatted.slug)) {
        portalData.movies.unshift(formatMovieForPortal(item, formatted.coverImage));
        existingMovieSlugs.add(formatted.slug);
        added.push(formatted);
      }
    } else if (!existingEventSlugs.has(formatted.slug)) {
      portalData.events.unshift(formatted);
      existingEventSlugs.add(formatted.slug);
      added.push(formatted);
    }
  }

  fs.writeFileSync(PORTAL_DATA_PATH, JSON.stringify(portalData, null, 2), 'utf-8');

  let gitResult = { pushed: false, message: 'Salvo localmente em data/portal-data.json.' };
  if (cfg.githubToken && cfg.githubOwner && cfg.githubRepo) {
    try {
      execSync('git add data/portal-data.json public/eventos-bot', { cwd: PROJECT_ROOT, stdio: 'pipe' });
      const statusOut = execSync('git status --porcelain data/portal-data.json public/eventos-bot', { cwd: PROJECT_ROOT }).toString().trim();
      if (statusOut) {
        const msg = `feat(bot): cadastrar ${added.length} evento(s) aprovado(s) em Santa Cruz do Sul`;
        execSync(`git commit -m "${msg}"`, { cwd: PROJECT_ROOT, stdio: 'pipe' });
      }
      const remoteUrl = `https://${cfg.githubToken}@github.com/${cfg.githubOwner}/${cfg.githubRepo}.git`;
      execSync(`git push "${remoteUrl}" main:${cfg.githubBranch || 'main'}`, { cwd: PROJECT_ROOT, stdio: 'pipe' });
      gitResult = {
        pushed: true,
        message: `${added.length} evento(s) gravado(s) e enviado(s) para ${cfg.githubOwner}/${cfg.githubRepo}. O GitHub Pages atualizará em ~35 segundos.`
      };
    } catch (err) {
      gitResult = {
        pushed: false,
        error: err.stderr ? err.stderr.toString() : err.message,
        message: 'Eventos gravados localmente, mas falhou ao enviar para o GitHub.'
      };
    }
  }

  const publishedIds = new Set(targets.map(t => t.id));
  queue.items = queue.items.map(item =>
    publishedIds.has(item.id)
      ? {
          ...item,
          coverImage: promotedMap.get(item.id) || item.coverImage,
          status: 'published',
          publishedAt: new Date().toISOString()
        }
      : item
  );
  writeQueue(queue);

  return {
    ok: true,
    addedCount: added.length,
    git: gitResult
  };
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && (urlPath === '/' || urlPath === '/index.html')) {
    const html = fs.readFileSync(UI_HTML, 'utf-8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(html);
  }

  // Serve temporary staged images from temps/images/
  if (req.method === 'GET' && urlPath.startsWith('/temp-images/')) {
    const safeName = path.basename(urlPath);
    const imgPath = path.join(TEMP_IMAGES_DIR, safeName);
    if (fs.existsSync(imgPath)) {
      const ext = path.extname(safeName).toLowerCase();
      const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
      res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
      return fs.createReadStream(imgPath).pipe(res);
    }
    res.writeHead(404);
    return res.end('Temp image not found');
  }

  // Serve promoted/published images from public/eventos-bot/
  if (req.method === 'GET' && urlPath.startsWith('/eventos-bot/')) {
    const safeName = path.basename(urlPath);
    const imgPath = path.join(PUBLIC_BOT_IMAGES_DIR, safeName);
    if (fs.existsSync(imgPath)) {
      const ext = path.extname(safeName).toLowerCase();
      const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
      res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
      return fs.createReadStream(imgPath).pipe(res);
    }
    res.writeHead(404);
    return res.end('Image not found');
  }

  if (req.method === 'GET' && urlPath === '/hoje-eu-vou-logo-white.png') {
    const logoPath = path.join(PROJECT_ROOT, 'public', 'hoje-eu-vou-logo-white.png');
    if (fs.existsSync(logoPath)) {
      res.writeHead(200, { 'Content-Type': 'image/png' });
      return fs.createReadStream(logoPath).pipe(res);
    }
  }

  // GET /api/status
  if (req.method === 'GET' && urlPath === '/api/status') {
    const cfg = readConfig();
    let localBranch = 'main';
    let localCommit = '';
    try {
      localBranch = execSync('git rev-parse --abbrev-ref HEAD', { cwd: PROJECT_ROOT }).toString().trim();
      localCommit = execSync('git rev-parse --short HEAD', { cwd: PROJECT_ROOT }).toString().trim();
    } catch {}

    let portalEventsCount = 0;
    try {
      if (fs.existsSync(PORTAL_DATA_PATH)) {
        const pd = JSON.parse(fs.readFileSync(PORTAL_DATA_PATH, 'utf-8'));
        portalEventsCount = Array.isArray(pd.events) ? pd.events.length : 0;
      }
    } catch {}

    const [repoRes, runsRes, liveRes] = await Promise.all([
      ghApiGet(`/repos/${cfg.githubOwner}/${cfg.githubRepo}`, cfg.githubToken),
      ghApiGet(`/repos/${cfg.githubOwner}/${cfg.githubRepo}/actions/runs?per_page=1`, cfg.githubToken),
      checkLiveUrl(cfg.liveUrl)
    ]);

    const latestRun = runsRes?.data?.workflow_runs?.[0] || null;

    return sendJson(res, 200, {
      connected: repoRes.status === 200,
      hasToken: Boolean(cfg.githubToken),
      githubOwner: cfg.githubOwner,
      githubRepo: cfg.githubRepo,
      githubBranch: cfg.githubBranch || 'main',
      liveUrl: cfg.liveUrl,
      liveOnline: liveRes.ok,
      liveStatus: liveRes.status,
      localBranch,
      localCommit,
      portalEventsCount,
      tempsDir: TEMPS_DIR,
      latestDeploy: latestRun
        ? {
            status: latestRun.status,
            conclusion: latestRun.conclusion,
            updatedAt: latestRun.updated_at,
            url: latestRun.html_url
          }
        : null
    });
  }

  // GET /api/sources — list all monitored sources + last scan status
  if (req.method === 'GET' && urlPath === '/api/sources') {
    const sources = getSources();
    const queue = readQueue();
    const lastReport = queue.lastReport || [];
    const enriched = sources.map(s => {
      const rep = lastReport.find(r => r.id === s.id);
      return {
        ...s,
        lastStatus: rep?.status || null,
        lastError: rep?.error || null,
        lastFound: rep?.found ?? null,
        lastCheckedAt: rep?.lastCheckedAt || null
      };
    });
    return sendJson(res, 200, { sources: enriched, lastScanAt: queue.lastScanAt });
  }

  // POST /api/sources — add new custom trusted source
  if (req.method === 'POST' && urlPath === '/api/sources') {
    try {
      const body = await readBody(req);
      const name = String(body.name || '').trim();
      const url = String(body.url || '').trim();
      if (!name || !/^https?:\/\//i.test(url)) {
        return sendJson(res, 400, { ok: false, error: 'Informe o nome e uma URL válida (http:// ou https://).' });
      }
      const sources = getSources();
      const newSource = {
        id: `custom-${slugify(name)}-${Date.now().toString().slice(-4)}`,
        name,
        urls: [url],
        trustLevel: String(body.trustLevel || 'Fonte Personalizada').trim(),
        segment: String(body.segment || 'Eventos & Agenda').trim(),
        defaultCity: String(body.defaultCity || 'Santa Cruz do Sul').trim(),
        active: true,
        isDefault: false
      };
      sources.push(newSource);
      saveSources(sources);
      return sendJson(res, 200, { ok: true, source: newSource, sources });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // POST /api/sources/:id/toggle
  if (req.method === 'POST' && /^\/api\/sources\/[^/]+\/toggle$/.test(urlPath)) {
    const id = decodeURIComponent(urlPath.split('/')[3]);
    const sources = getSources().map(s => s.id === id ? { ...s, active: s.active === false } : s);
    saveSources(sources);
    return sendJson(res, 200, { ok: true, sources });
  }

  // DELETE /api/sources/:id
  if (req.method === 'DELETE' && urlPath.startsWith('/api/sources/')) {
    const id = decodeURIComponent(urlPath.replace('/api/sources/', ''));
    const sources = getSources().filter(s => s.id !== id || s.isDefault);
    saveSources(sources);
    return sendJson(res, 200, { ok: true, sources });
  }

  // GET /api/queue
  if (req.method === 'GET' && urlPath === '/api/queue') {
    return sendJson(res, 200, readQueue());
  }

  // POST /api/scan
  if (req.method === 'POST' && urlPath === '/api/scan') {
    try {
      const queue = readQueue();
      const { discovered, report } = await scanAllSources(queue.items);
      queue.items = [...discovered, ...queue.items];
      queue.lastScanAt = new Date().toISOString();
      queue.lastReport = report;
      writeQueue(queue);
      writeScanLogs(report);
      return sendJson(res, 200, {
        ok: true,
        newCount: discovered.length,
        report,
        queue
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // POST /api/import-url
  if (req.method === 'POST' && urlPath === '/api/import-url') {
    try {
      const body = await readBody(req);
      if (!body.url || !/^https?:\/\//i.test(body.url)) {
        return sendJson(res, 400, { ok: false, error: 'URL inválida.' });
      }
      const ev = await scrapeSingleUrl(body.url.trim());
      const queue = readQueue();
      queue.items.unshift(ev);
      writeQueue(queue);
      return sendJson(res, 200, { ok: true, item: ev, queue });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: `Falha ao analisar link: ${err.message}` });
    }
  }

  // POST /api/upload-image (staged in temps/images/)
  if (req.method === 'POST' && urlPath === '/api/upload-image') {
    try {
      const body = await readBody(req);
      const { dataUrl, filename, slug } = body;
      const match = String(dataUrl || '').match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
      if (!match) {
        return sendJson(res, 400, { ok: false, error: 'Imagem inválida.' });
      }
      const ext = match[1] === 'jpeg' ? 'jpg' : match[1].replace('+xml', '');
      const cleanSlug = slugify(slug || filename || 'evento');
      const finalName = `${cleanSlug}-${Date.now().toString().slice(-4)}.${ext}`;
      const destPath = path.join(TEMP_IMAGES_DIR, finalName);
      fs.writeFileSync(destPath, Buffer.from(match[2], 'base64'));
      return sendJson(res, 200, {
        ok: true,
        coverImage: `./temps/images/${finalName}`,
        previewUrl: `/temp-images/${finalName}`
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // POST /api/download-image-url (staged in temps/images/)
  if (req.method === 'POST' && urlPath === '/api/download-image-url') {
    try {
      const body = await readBody(req);
      const downloaded = await downloadEventImage(body.imageUrl, slugify(body.slug || 'evento'), false);
      if (!downloaded) {
        return sendJson(res, 400, { ok: false, error: 'Não foi possível baixar a imagem desse link.' });
      }
      return sendJson(res, 200, {
        ok: true,
        coverImage: downloaded.localRelativePath,
        previewUrl: downloaded.previewUrl,
        sizeKb: downloaded.sizeKb
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // PUT /api/queue/:id
  if (req.method === 'PUT' && urlPath.startsWith('/api/queue/')) {
    const id = decodeURIComponent(urlPath.replace('/api/queue/', ''));
    const body = await readBody(req);
    const queue = readQueue();
    const idx = queue.items.findIndex(i => i.id === id);
    if (idx === -1) return sendJson(res, 404, { ok: false, error: 'Evento não encontrado.' });

    const cat = body.category || queue.items[idx].category;
    queue.items[idx] = {
      ...queue.items[idx],
      ...body,
      category: cat,
      categoryName: CATEGORY_MAP[cat] || body.categoryName || queue.items[idx].categoryName,
      slug: body.slug ? slugify(body.slug) : slugify(body.title || queue.items[idx].title)
    };
    writeQueue(queue);
    return sendJson(res, 200, { ok: true, item: queue.items[idx], queue });
  }

  // POST /api/queue/:id/approve or /reject
  if (req.method === 'POST' && /^\/api\/queue\/[^/]+\/(approve|reject|pending)$/.test(urlPath)) {
    const parts = urlPath.split('/');
    const id = decodeURIComponent(parts[3]);
    const action = parts[4];
    const queue = readQueue();

    if (action === 'reject') {
      const target = queue.items.find(i => i.id === id);
      cleanupTempImage(target?.coverImage);
      queue.items = queue.items.filter(i => i.id !== id);
    } else {
      queue.items = queue.items.map(i =>
        i.id === id ? { ...i, status: action === 'approve' ? 'approved' : 'pending' } : i
      );
    }

    writeQueue(queue);
    return sendJson(res, 200, { ok: true, queue });
  }

  // POST /api/publish
  if (req.method === 'POST' && urlPath === '/api/publish') {
    try {
      const body = await readBody(req);
      const result = publishApprovedEvents(body.ids || null);
      return sendJson(res, result.ok ? 200 : 400, { ...result, queue: readQueue() });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // POST /api/config
  if (req.method === 'POST' && urlPath === '/api/config') {
    const body = await readBody(req);
    const current = readConfig();
    const next = { ...current, ...body };
    saveConfig(next);
    return sendJson(res, 200, { ok: true });
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\n================================================================`);
  console.log(`  BOT DE PESQUISA DE EVENTOS - HOJE EU VOU`);
  console.log(`  Painel local ativo em: http://localhost:${PORT}`);
  console.log(`  Pasta temporaria: ${TEMPS_DIR}`);
  console.log(`================================================================\n`);
});
