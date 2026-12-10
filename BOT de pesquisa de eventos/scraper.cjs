const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const TEMPS_DIR = path.join(__dirname, 'temps');
const TEMP_IMAGES_DIR = path.join(TEMPS_DIR, 'images');
const SOURCES_FILE = path.join(TEMPS_DIR, 'sources.json');
const PUBLIC_BOT_IMAGES_DIR = path.join(PROJECT_ROOT, 'public', 'eventos-bot');
const PORTAL_DATA_PATH = path.join(PROJECT_ROOT, 'data', 'portal-data.json');

for (const dir of [TEMPS_DIR, TEMP_IMAGES_DIR, PUBLIC_BOT_IMAGES_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
};

const DEFAULT_SOURCES = [
  {
    id: 'prefeitura',
    name: 'Prefeitura de Santa Cruz do Sul',
    urls: [
      'https://www.santacruz.rs.gov.br/'
    ],
    trustLevel: 'Oficial',
    segment: 'Órgão Público',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'sebrae',
    name: 'Sebrae RS (Eventos e Capacitações)',
    urls: [
      'https://sebraers.com.br/eventos/',
      'https://sebraers.com.br/'
    ],
    trustLevel: 'Sebrae / Negócios',
    segment: 'Palestras & Workshops',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'aci',
    name: 'ACI Santa Cruz do Sul',
    urls: [
      'https://www.acisantacruz.com.br/eventos',
      'https://www.acisantacruz.com.br/noticias'
    ],
    trustLevel: 'Entidade Empresarial',
    segment: 'Palestras & Negócios',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'sesc',
    name: 'Sesc Santa Cruz do Sul (Teatro e Cultura)',
    urls: [
      'https://www.sesc-rs.com.br/santa-cruz-do-sul/',
      'https://www.sesc-rs.com.br/espetaculos/'
    ],
    trustLevel: 'Teatro & Cultura',
    segment: 'Teatro & Cultura',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'cinema-ingresso',
    name: 'Cinema Santa Cruz (Cine Santa Cruz e Cine Max)',
    urls: [
      'https://www.filmesnocinema.com.br/cinemas/cine-santa-cruz',
      'https://www.filmesnocinema.com.br/cinemas/cine-max',
      'https://www.filmesnocinema.com.br/santa-cruz-do-sul-rs'
    ],
    trustLevel: 'Cinema em Cartaz',
    segment: 'Cinema',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'sympla',
    name: 'Sympla Santa Cruz do Sul (Shows e Teatro)',
    urls: [
      'https://www.sympla.com.br/eventos/santa-cruz-do-sul-rs'
    ],
    trustLevel: 'Bilheteria Oficial',
    segment: 'Shows & Teatro',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'unisc',
    name: 'UNISC Eventos e Cultura',
    urls: [
      'https://www.unisc.br/pt/eventos',
      'https://www.unisc.br/pt/noticias'
    ],
    trustLevel: 'Institucional',
    segment: 'Acadêmico & Cultura',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'arauto',
    name: 'Portal Arauto',
    urls: [
      'https://www.portalarauto.com.br/noticias/'
    ],
    trustLevel: 'Imprensa Regional',
    segment: 'Notícias & Agenda',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  },
  {
    id: 'gaz',
    name: 'Portal Gaz (Gazeta do Sul)',
    urls: [
      'https://www.gaz.com.br/feed/',
      'https://www.gaz.com.br/editorias/cultura-lazer/feed/'
    ],
    trustLevel: 'Imprensa Local',
    segment: 'Notícias & Cultura',
    defaultCity: 'Santa Cruz do Sul',
    active: true,
    isDefault: true
  }
];

function getSources() {
  try {
    if (fs.existsSync(SOURCES_FILE)) {
      const saved = JSON.parse(fs.readFileSync(SOURCES_FILE, 'utf-8'));
      if (Array.isArray(saved) && saved.length > 0) {
        // Ensure any new default sources are merged in
        const existingIds = new Set(saved.map(s => s.id));
        const merged = [...saved];
        for (const def of DEFAULT_SOURCES) {
          if (!existingIds.has(def.id)) {
            merged.push(def);
          }
        }
        return merged;
      }
    }
  } catch {}
  saveSources(DEFAULT_SOURCES);
  return DEFAULT_SOURCES;
}

function saveSources(list) {
  fs.writeFileSync(SOURCES_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

const CATEGORY_MAP = {
  show: 'Shows & Música',
  palestras: 'Palestras & Workshops',
  cultura: 'Teatro & Cultura',
  cinema: 'Cinema em Cartaz',
  esportes: 'Esportes & Corridas',
  gastronomia: 'Gastronomia & Feiras',
  oktoberfest: 'Oktoberfest & Tradição',
  'acoes-sociais': 'Ações Sociais & Doações'
};

function slugify(text) {
  return String(text || 'evento')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 70);
}

function decodeHtmlEntities(str) {
  if (!str) return '';
  const named = {
    '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ',
    '&aacute;': 'á', '&Aacute;': 'Á', '&agrave;': 'à', '&Agrave;': 'À',
    '&acirc;': 'â', '&Acirc;': 'Â', '&atilde;': 'ã', '&Atilde;': 'Ã',
    '&eacute;': 'é', '&Eacute;': 'É', '&ecirc;': 'ê', '&Ecirc;': 'Ê',
    '&iacute;': 'í', '&Iacute;': 'Í', '&oacute;': 'ó', '&Oacute;': 'Ó',
    '&ocirc;': 'ô', '&Ocirc;': 'Ô', '&otilde;': 'õ', '&Otilde;': 'Õ',
    '&uacute;': 'ú', '&Uacute;': 'Ú', '&ccedil;': 'ç', '&Ccedil;': 'Ç',
    '&ordf;': 'ª', '&ordm;': 'º', '&ndash;': '–', '&mdash;': '—',
    '&ldquo;': '“', '&rdquo;': '”', '&lsquo;': '‘', '&rsquo;': '’'
  };
  let out = String(str);
  for (const [entity, char] of Object.entries(named)) {
    out = out.split(entity).join(char);
  }
  return out
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeHtmlEntities(String(html || '').replace(/<[^>]+>/g, ' '));
}

async function fetchText(url, timeoutMs = 12000) {
  const res = await fetch(url, {
    headers: HEADERS,
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return await res.text();
}

function extractMeta(html, names) {
  for (const name of names) {
    const patterns = [
      new RegExp(`<meta[^>]+(?:property|name)=["']${name}["'][^>]+content=["']([^"']+)["']`, 'i'),
      new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${name}["']`, 'i')
    ];
    for (const re of patterns) {
      const m = html.match(re);
      if (m && m[1]) return decodeHtmlEntities(m[1]);
    }
  }
  return '';
}

function extractJsonLd(html) {
  const results = [];
  const regex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1].trim());
      if (Array.isArray(parsed)) {
        results.push(...parsed);
      } else if (parsed && Array.isArray(parsed['@graph'])) {
        results.push(...parsed['@graph']);
      } else if (parsed) {
        results.push(parsed);
      }
    } catch {
      // Ignore malformed JSON-LD
    }
  }
  return results;
}

function resolveUrl(baseUrl, maybeRelative) {
  if (!maybeRelative) return '';
  try {
    return new URL(maybeRelative, baseUrl).href;
  } catch {
    return '';
  }
}

function extractCandidateLinks(html, baseUrl) {
  const base = new URL(baseUrl);
  const links = new Map();

  // Support RSS <item><link>...</link><title>...</title></item> if XML feed
  if (/<rss|<feed|<item>/i.test(html.slice(0, 1200))) {
    const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
    let itemMatch;
    while ((itemMatch = itemRegex.exec(html)) !== null) {
      const block = itemMatch[1];
      const titleM = block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i);
      const linkM = block.match(/<link>([\s\S]*?)<\/link>/i);
      if (linkM && linkM[1]) {
        const href = linkM[1].trim();
        const title = titleM ? decodeHtmlEntities(titleM[1]) : '';
        if (!links.has(href)) links.set(href, title);
      }
    }
    if (links.size > 0) {
      return Array.from(links.entries()).map(([url, anchorText]) => ({ url, anchorText }));
    }
  }

  const aRegex = /<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = aRegex.exec(html)) !== null) {
    const href = resolveUrl(baseUrl, match[1]);
    if (!href) continue;

    let parsed;
    try {
      parsed = new URL(href);
    } catch {
      continue;
    }

    if (parsed.hostname.replace(/^www\./, '') !== base.hostname.replace(/^www\./, '')) {
      continue;
    }

    const pathLower = parsed.pathname.toLowerCase();
    if (
      pathLower === '/' ||
      /\.(pdf|jpg|jpeg|png|webp|svg|css|js|xml|zip)$/i.test(pathLower) ||
      /(login|cadastro|contato|sobre|politica|privacidade|termos|tag|autor|categoria\/?$)/i.test(pathLower)
    ) {
      continue;
    }

    const text = stripTags(match[2]);
    if (text.length < 15 && !/evento|show|agenda|feira|palestra|teatro|filme|cinema|oktober|espetaculo|curso|capacitacao/i.test(pathLower)) {
      continue;
    }

    if (!links.has(href)) {
      links.set(href, text);
    }
  }

  return Array.from(links.entries()).map(([url, anchorText]) => ({ url, anchorText }));
}

function isEventRelevant(title, description, url) {
  const haystack = `${title} ${description} ${url}`.toLowerCase();
  const positiveKeywords = [
    'evento', 'eventos', 'show', 'shows', 'festival', 'feira', 'palestra',
    'workshop', 'seminário', 'seminario', 'capacitação', 'capacitacao', 'sebrae',
    'teatro', 'espetáculo', 'espetaculo', 'peça', 'peca', 'sesc',
    'stand-up', 'comédia', 'comedia', 'corrida', 'maratona', 'campeonato',
    'torneio', 'oktoberfest', 'programação', 'programacao', 'agenda',
    'exposição', 'exposicao', 'concerto', 'orquestra', 'música', 'musica',
    'entrada franca', 'gratuito', 'ingressos', 'teatro mauá', 'teatro maua',
    'lago dourado', 'parque da oktoberfest', 'túnel verde', 'tunel verde',
    'cinema', 'filme', 'em cartaz', 'estreia', 'sessão', 'sessao', 'cinemark', 'cine santa cruz',
    'lançamento', 'lancamento', 'rodeio', 'festa', 'baile', 'oficina'
  ];

  const negativeKeywords = [
    'acidente', 'polícia', 'policia', 'homicídio', 'homicidio', 'feminicídio', 'feminicidio',
    'assalto', 'prisão', 'prisao', 'óbito', 'obito', 'falecimento', 'luto', 'despedida',
    'morta', 'morto', 'vítima', 'vitima', 'incêndio', 'incendio', 'previsão do tempo',
    'defesa civil', 'temporal', 'loteria', 'mega-sena', 'concurso público',
    'licitaç', 'licitac', 'acessibilidade no site', 'certificados', 'arauto repórter',
    'decreto', 'prefeito', 'vereador', 'câmara de vereadores', 'camara de vereadores',
    'projeto caminhos', 'balanço', 'balanco', 'relembre', 'saiba como foi', 'encerrou-se'
  ];

  if (negativeKeywords.some(k => haystack.includes(k))) {
    return false;
  }

  return positiveKeywords.some(k => haystack.includes(k));
}

function isStrictlyAnEvent(title, fullText, url, eventLd, sourceInfo) {
  const lower = `${title} ${fullText}`.toLowerCase();

  // Reject news recaps, crime, politics, institutional notices
  const strictNewsOrNonEvent = [
    /\b(homic[ií]dio|feminic[ií]dio|acidente|colis[aã]o|assalto|preso|pris[aã]o|delegacia|brigada militar)\b/i,
    /\b(licita[çc][aã]o|preg[aã]o|edital de contrata[çc][aã]o|di[aá]rio oficial|decreto municipal)\b/i,
    /\b(falecimento|vel[oó]rio|sepultamento|despedida de)\b/i,
    /\b(alerta para temporal|defesa civil|previs[aã]o do tempo|estiagem)\b/i,
    /\b(como foi|relembre|balan[çc]o da edi[çc][aã]o|encerrou ontem|aconteceu no [uú]ltimo)\b/i,
    /^(eventos\s*\/\s*certificados|acessibilidade no site|cultura)$/i
  ];
  if (strictNewsOrNonEvent.some(re => re.test(lower))) {
    return false;
  }

  // Structured Event / Movie JSON-LD or dedicated ticketing/cinema pages are trusted
  if (eventLd || ['sympla', 'cinema-ingresso'].includes(sourceInfo?.id)) {
    return true;
  }

  // Must match an explicit event/activity type relevant to the portal
  const hasEventActivity = /\b(show|espet[aá]culo|pe[çc]a teatral|teatro|stand-up|palestra|workshop|oficina|capacita[çc][aã]o|semin[aá]rio|festival|feira|exposi[çc][aã]o|corrida|maratona|campeonato|torneio|filme|cinema|em cartaz|sess[aã]o|estreia|oktoberfest|concerto|baile|rodeio|a[çc][aã]o social|mutir[aã]o de ado[çc][aã]o)\b/i.test(lower);
  if (!hasEventActivity) {
    return false;
  }

  // Must provide at least 2 practical details so the public can attend
  const hasExplicitDate = /(\d{1,2}\s+de\s+(?:janeiro|fevereiro|mar[çc]o|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)|\b\d{2}\/\d{2}\/\d{4}\b)/i.test(fullText);
  const hasExplicitTime = /\b([01]?\d|2[0-3])[h:](\d{2})\b|\b([01]?\d|2[0-3])h\b/i.test(fullText);
  const hasAccessOrVenue = /(teatro mau[aá]|sesc|cine santa cruz|cinemark|sebrae|parque da oktoberfest|lago dourado|unisc|pra[çc]a|audit[oó]rio|entrada franca|gratuito|gratuita|ingressos|inscri[çc][õo]es|R\$\s*\d+)/i.test(fullText);

  const score = (hasExplicitDate ? 1 : 0) + (hasExplicitTime ? 1 : 0) + (hasAccessOrVenue ? 1 : 0);
  return score >= 2;
}

function detectCategory(text) {
  const lower = text.toLowerCase();
  if (/cinema|filme|em cartaz|estreia|cinemark|cine santa cruz/i.test(lower)) return 'cinema';
  if (/oktoberfest|chopp|germânic|germanic|soberana/i.test(lower)) return 'oktoberfest';
  if (/teatro|espetáculo|espetaculo|stand-up|comédia|comedia|peça|peca|exposição|exposicao|museu|sesc/i.test(lower)) return 'cultura';
  if (/palestra|workshop|seminário|seminario|conferência|conferencia|fórum|forum|curso|sebrae|capacitação|capacitacao|empreendedor/i.test(lower)) return 'palestras';
  if (/corrida|caminhada|ciclismo|maratona|campeonato|torneio|futebol|basquete|vôlei|volei|esporte/i.test(lower)) return 'esportes';
  if (/gastronomi|feira|cuca|cervej|café colonial|cafe colonial|almoço|almoco|jantar|food/i.test(lower)) return 'gastronomia';
  if (/doação|doacao|solidári|solidari|campanha|sangue|agasalho|social|beneficente/i.test(lower)) return 'acoes-sociais';
  return 'show';
}

function detectLocation(text) {
  const knownLocations = [
    { match: /teatro mau[aá]/i, location: 'Teatro Mauá', address: 'Rua Cristóvão Colombo, 367 - Centro, Santa Cruz do Sul - RS' },
    { match: /sesc santa cruz|sesc/i, location: 'Sesc Santa Cruz do Sul', address: 'Rua Ernesto Alves, 1042 - Centro, Santa Cruz do Sul - RS' },
    { match: /cine santa cruz|cinemark|shopping santa cruz/i, location: 'Cinema Santa Cruz', address: 'Rua Ernesto Alves, 730 - Centro, Santa Cruz do Sul - RS' },
    { match: /sebrae/i, location: 'Sebrae Santa Cruz do Sul', address: 'Rua Ernesto Alves, 745 - Centro, Santa Cruz do Sul - RS' },
    { match: /\baci\b/i, location: 'Auditório ACI Santa Cruz', address: 'Rua Venâncio Aires, 633 - Centro, Santa Cruz do Sul - RS' },
    { match: /parque da oktoberfest/i, location: 'Parque da Oktoberfest', address: 'Rua Galvão Costa, 755 - Centro, Santa Cruz do Sul - RS' },
    { match: /lago dourado/i, location: 'Lago Dourado', address: 'Parque Municipal Lago Dourado, Santa Cruz do Sul - RS' },
    { match: /unisc/i, location: 'Campus UNISC', address: 'Av. Independência, 2293 - Universitário, Santa Cruz do Sul - RS' },
    { match: /t[uú]nel verde|marechal floriano/i, location: 'Túnel Verde (Rua Marechal Floriano)', address: 'Rua Marechal Floriano - Centro, Santa Cruz do Sul - RS' },
    { match: /pra[çc]a get[uú]lio vargas/i, location: 'Praça Getúlio Vargas', address: 'Centro, Santa Cruz do Sul - RS' },
    { match: /parque da gruta/i, location: 'Parque da Gruta', address: 'Rua Santa Cecília - Faxinal Menino Deus, Santa Cruz do Sul - RS' },
    { match: /catedral s[aã]o jo[aã]o/i, location: 'Praça da Catedral', address: 'Centro, Santa Cruz do Sul - RS' },
    { match: /vera cruz/i, location: 'Centro de Vera Cruz', address: 'Vera Cruz - RS' }
  ];

  for (const item of knownLocations) {
    if (item.match.test(text)) {
      return {
        location: item.location,
        address: item.address,
        city: /vera cruz/i.test(item.location) ? 'Vera Cruz' : 'Santa Cruz do Sul'
      };
    }
  }

  return {
    location: 'Santa Cruz do Sul',
    address: 'Santa Cruz do Sul - RS',
    city: 'Santa Cruz do Sul'
  };
}

function extractDateAndTime(text, jsonLdDate) {
  const monthsPt = {
    janeiro: '01', fevereiro: '02', marco: '03', 'março': '03', abril: '04',
    maio: '05', junho: '06', julho: '07', agosto: '08', setembro: '09',
    outubro: '10', novembro: '11', dezembro: '12'
  };
  const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

  let isoDate = '';
  let dateLabel = '';
  let time = '19:00';

  if (jsonLdDate && /^\d{4}-\d{2}-\d{2}/.test(jsonLdDate)) {
    isoDate = jsonLdDate.slice(0, 10);
    const timeMatch = jsonLdDate.match(/T(\d{2}:\d{2})/);
    if (timeMatch) time = timeMatch[1];
  } else {
    const ptMatch = text.match(/(\d{1,2})\s+de\s+(janeiro|fevereiro|mar[çc]o|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?:\s+de\s+(\d{4}))?/i);
    if (ptMatch) {
      const day = ptMatch[1].padStart(2, '0');
      const month = monthsPt[ptMatch[2].toLowerCase()];
      const year = ptMatch[3] || String(new Date().getFullYear());
      isoDate = `${year}-${month}-${day}`;
    } else {
      const slashMatch = text.match(/\b(\d{2})\/(\d{2})\/(\d{4})\b/);
      if (slashMatch) {
        isoDate = `${slashMatch[3]}-${slashMatch[2]}-${slashMatch[1]}`;
      }
    }
  }

  if (!isoDate) {
    const fallback = new Date(Date.now() + 7 * 86400000);
    isoDate = fallback.toISOString().slice(0, 10);
  }

  const [y, m, d] = isoDate.split('-');
  const mIdx = Math.max(0, Math.min(11, parseInt(m, 10) - 1));
  dateLabel = `${parseInt(d, 10)} de ${monthNames[mIdx]} de ${y}`;

  const hourMatches = [...text.matchAll(/\b([01]?\d|2[0-3])[h:](\d{2})\b/gi)];
  if (hourMatches.length > 0) {
    const uniqueTimes = Array.from(new Set(hourMatches.map(m => `${m[1].padStart(2, '0')}:${m[2]}`)));
    time = uniqueTimes.slice(0, 4).join(' • ');
  }

  return { isoDate, dateLabel, time };
}

async function downloadEventImage(imageUrl, slug, toPublicDirectly = false) {
  if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) {
    return null;
  }

  try {
    const res = await fetch(imageUrl, {
      headers: {
        ...HEADERS,
        'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8'
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(10000)
    });

    if (!res.ok) return null;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.startsWith('image/')) return null;

    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.length < 2048) return null;

    let ext = 'jpg';
    if (contentType.includes('png')) ext = 'png';
    else if (contentType.includes('webp')) ext = 'webp';
    else if (contentType.includes('gif')) ext = 'gif';

    const filename = `${slug}-${Date.now().toString().slice(-4)}.${ext}`;
    const targetDir = toPublicDirectly ? PUBLIC_BOT_IMAGES_DIR : TEMP_IMAGES_DIR;
    const destPath = path.join(targetDir, filename);
    fs.writeFileSync(destPath, buffer);

    return {
      localRelativePath: toPublicDirectly ? `./eventos-bot/${filename}` : `./temps/images/${filename}`,
      previewUrl: toPublicDirectly ? `/eventos-bot/${filename}` : `/temp-images/${filename}`,
      filename,
      sizeKb: Math.round(buffer.length / 1024),
      originalImageUrl: imageUrl
    };
  } catch {
    return null;
  }
}

function promoteTempImageToPublic(coverImage) {
  if (!coverImage) return './hoje-eu-vou-logo.png';
  if (coverImage.startsWith('./temps/images/')) {
    const filename = path.basename(coverImage);
    const srcPath = path.join(TEMP_IMAGES_DIR, filename);
    const destPath = path.join(PUBLIC_BOT_IMAGES_DIR, filename);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      return `./eventos-bot/${filename}`;
    }
  }
  return coverImage;
}

function cleanupTempImage(coverImage) {
  if (coverImage && coverImage.startsWith('./temps/images/')) {
    const srcPath = path.join(TEMP_IMAGES_DIR, path.basename(coverImage));
    if (fs.existsSync(srcPath)) {
      try { fs.unlinkSync(srcPath); } catch {}
    }
  }
}

function findFirstBodyImage(html, pageUrl) {
  const ogImg = extractMeta(html, ['og:image', 'twitter:image', 'twitter:image:src']);
  if (ogImg) return resolveUrl(pageUrl, ogImg);

  const imgRegex = /<img\b[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    const src = resolveUrl(pageUrl, match[1]);
    if (!src) continue;
    if (/logo|icon|avatar|sprite|1x1|pixel|ads|banner-top/i.test(src)) continue;
    if (/\.(jpg|jpeg|png|webp)(\?|$)/i.test(src)) {
      return src;
    }
  }
  return '';
}

async function extractEventFromUrl(url, sourceInfo) {
  const html = await fetchText(url, 20000);
  const jsonLdItems = extractJsonLd(html);
  const eventLd = jsonLdItems.find(item => {
    const t = String(item?.['@type'] || '').toLowerCase();
    return t.includes('event') || t.includes('movie');
  });

  const rawTitle =
    eventLd?.name ||
    extractMeta(html, ['og:title', 'twitter:title']) ||
    (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ? stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)[1]) : '') ||
    (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ? stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)[1]) : '');

  const cleanTitle = decodeHtmlEntities(rawTitle).replace(/\s*[-|•]\s*(Portal Gaz|Gazeta do Sul|Prefeitura.*|Sympla|UNISC|Portal Arauto|Sebrae.*|Sesc.*|Ingresso\.com).*$/i, '').trim();
  if (!cleanTitle || cleanTitle.length < 6) return null;

  const metaDesc =
    eventLd?.description ||
    extractMeta(html, ['og:description', 'description', 'twitter:description']) ||
    '';

  const bodyParagraphs = [];
  const pRegex = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let pMatch;
  while ((pMatch = pRegex.exec(html)) !== null && bodyParagraphs.length < 4) {
    const txt = stripTags(pMatch[1]);
    if (txt.length > 45 && !/cookie|privacidade|assine|cadastre-se/i.test(txt)) {
      bodyParagraphs.push(txt);
    }
  }

  const description = decodeHtmlEntities(metaDesc || bodyParagraphs.slice(0, 2).join(' ')).slice(0, 420);
  const fullContext = `${cleanTitle} ${description} ${bodyParagraphs.join(' ')}`;

  if (!isStrictlyAnEvent(cleanTitle, fullContext, url, eventLd, sourceInfo)) {
    return null;
  }

  const slug = slugify(cleanTitle);
  const category = sourceInfo?.id === 'cinema-ingresso' ? 'cinema' : detectCategory(fullContext);
  const categoryName = CATEGORY_MAP[category] || 'Shows & Música';

  const ldLocationName = typeof eventLd?.location === 'object' ? eventLd.location?.name : '';
  const ldAddress = typeof eventLd?.location?.address === 'object'
    ? [eventLd.location.address.streetAddress, eventLd.location.address.addressLocality].filter(Boolean).join(' - ')
    : (typeof eventLd?.location?.address === 'string' ? eventLd.location.address : '');

  const detectedLoc = detectLocation(fullContext);
  const location = category === 'cinema' && !ldLocationName ? 'Cinema Santa Cruz' : (ldLocationName || detectedLoc.location);
  const address = ldAddress || detectedLoc.address;
  const city = sourceInfo.defaultCity || detectedLoc.city;

  const { isoDate, dateLabel, time } = extractDateAndTime(fullContext, eventLd?.startDate);

  // Skip clearly old/previous-year archive articles (e.g., 2018-05-16)
  const minAllowedDate = `${new Date().getFullYear()}-01-01`;
  if (isoDate && isoDate < minAllowedDate) {
    return null;
  }

  const isFree = /entrada franca|gratuito|gratuita|gr[aá]tis|sem custo|aberto ao p[uú]blico/i.test(fullContext);
  let price = isFree ? 'Entrada Franca' : 'Consulte valores / bilheteria';
  if (eventLd?.offers?.price) {
    price = `R$ ${eventLd.offers.price}`;
  } else {
    const priceMatches = [...fullContext.matchAll(/R\$\s*\d+(?:[.,]\d{2})?/gi)].map(m => m[0]);
    const uniquePrices = Array.from(new Set(priceMatches)).slice(0, 2);
    if (uniquePrices.length > 0 && !isFree) {
      price = uniquePrices.length === 2 ? `${uniquePrices[0]} a ${uniquePrices[1]}` : `A partir de ${uniquePrices[0]}`;
    }
  }

  let accessInfo = isFree ? 'Entrada gratuita no local' : 'Ingressos pelo site ou bilheteria';
  if (/inscri[çc][õo]es|inscreva-se|sympla/i.test(fullContext)) {
    accessInfo = isFree ? 'Gratuito mediante inscrição prévia' : 'Ingressos/inscrição pelo link oficial';
  } else if (category === 'cinema') {
    accessInfo = 'Ingressos na bilheteria do cinema ou Ingresso.com';
  }

  let rawImageUrl = '';
  if (eventLd?.image) {
    rawImageUrl = Array.isArray(eventLd.image) ? eventLd.image[0] : (typeof eventLd.image === 'object' ? eventLd.image.url : eventLd.image);
    rawImageUrl = resolveUrl(url, rawImageUrl);
  }
  if (!rawImageUrl) {
    rawImageUrl = findFirstBodyImage(html, url);
  }

  const downloadedImg = await downloadEventImage(rawImageUrl, slug, false);

  return {
    id: `bot-${slug}-${Date.now().toString().slice(-4)}`,
    title: cleanTitle,
    slug,
    subtitle: description.slice(0, 140) || `Evento em ${city} coletado de ${sourceInfo.name}`,
    category,
    categoryName,
    badge: isFree ? 'Entrada Franca' : sourceInfo.trustLevel,
    dateLabel,
    dateBadge: 'Novo Evento',
    isoDate,
    time,
    location,
    address,
    city,
    price,
    accessInfo,
    isFree,
    isFeatured: false,
    coverImage: downloadedImg ? downloadedImg.localRelativePath : '',
    originalImageUrl: rawImageUrl || '',
    imageDownloaded: Boolean(downloadedImg),
    imageSizeKb: downloadedImg ? downloadedImg.sizeKb : 0,
    ticketUrl: url,
    description: description || `${cleanTitle}. Mais informações na fonte oficial.`,
    organizer: sourceInfo.name,
    sourceUrl: url,
    sourceName: sourceInfo.name,
    status: 'pending',
    collectedAt: new Date().toISOString()
  };
}

function getExistingEventSignatures() {
  const signatures = new Set();
  try {
    if (fs.existsSync(PORTAL_DATA_PATH)) {
      const data = JSON.parse(fs.readFileSync(PORTAL_DATA_PATH, 'utf-8'));
      for (const ev of [...(data.events || []), ...(data.movies || [])]) {
        if (ev.title) signatures.add(slugify(ev.title));
        if (ev.slug) signatures.add(ev.slug);
        if (ev.sourceUrl) signatures.add(ev.sourceUrl);
        if (ev.ticketUrl) signatures.add(ev.ticketUrl);
      }
    }
  } catch {}
  return signatures;
}

async function scanAllSources(existingQueue = [], onProgress = () => {}) {
  const existingSignatures = getExistingEventSignatures();
  for (const q of existingQueue) {
    if (q.title) existingSignatures.add(slugify(q.title));
    if (q.sourceUrl) existingSignatures.add(q.sourceUrl);
  }

  const activeSources = getSources().filter(s => s.active !== false);
  const discovered = [];
  const report = [];

  for (const source of activeSources) {
    const sourceLog = {
      id: source.id,
      name: source.name,
      urls: source.urls,
      trustLevel: source.trustLevel,
      segment: source.segment || 'Geral',
      found: 0,
      status: 'ok',
      error: null,
      lastCheckedAt: new Date().toISOString()
    };
    onProgress({ stage: 'scanning', source: source.name });

    const candidateUrls = new Set();
    for (const entryUrl of source.urls || []) {
      try {
        const html = await fetchText(entryUrl, 20000);
        const links = extractCandidateLinks(html, entryUrl);
        for (const item of links) {
          if (source.id === 'sympla' && !/\/evento\//i.test(item.url)) {
            continue;
          }
          if (source.id === 'cinema-ingresso' && !/\/filmes\//i.test(item.url)) {
            continue;
          }
          if (source.id === 'cinema-ingresso' || isEventRelevant(item.anchorText, '', item.url)) {
            candidateUrls.add(item.url);
          }
        }
      } catch (err) {
        sourceLog.status = 'partial';
        sourceLog.error = err.message;
      }
    }

    const urlsToInspect = Array.from(candidateUrls).slice(0, 8);
    for (const url of urlsToInspect) {
      if (existingSignatures.has(url)) continue;
      try {
        const ev = await extractEventFromUrl(url, source);
        if (!ev) continue;
        if (existingSignatures.has(ev.slug)) continue;

        existingSignatures.add(ev.slug);
        existingSignatures.add(url);
        discovered.push(ev);
        sourceLog.found++;
      } catch {
        // Skip broken individual article
      }
    }

    if (sourceLog.found === 0 && sourceLog.status === 'partial') {
      sourceLog.status = 'error';
    }
    report.push(sourceLog);
  }

  return { discovered, report };
}

async function scrapeSingleUrl(url) {
  const parsed = new URL(url);
  const sourceInfo = {
    id: 'manual-url',
    name: parsed.hostname.replace(/^www\./, ''),
    trustLevel: 'Fonte Verificada',
    defaultCity: 'Santa Cruz do Sul'
  };
  const ev = await extractEventFromUrl(url, sourceInfo);
  if (!ev) {
    const html = await fetchText(url, 12000);
    const title = extractMeta(html, ['og:title', 'twitter:title']) || stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || 'Evento Importado');
    const desc = extractMeta(html, ['og:description', 'description']) || '';
    const slug = slugify(title);
    const imgUrl = findFirstBodyImage(html, url);
    const downloadedImg = await downloadEventImage(imgUrl, slug, false);
    const { isoDate, dateLabel, time } = extractDateAndTime(`${title} ${desc}`, '');
    const loc = detectLocation(`${title} ${desc}`);

    return {
      id: `bot-${slug}-${Date.now().toString().slice(-4)}`,
      title,
      slug,
      subtitle: desc.slice(0, 140),
      category: detectCategory(`${title} ${desc}`),
      categoryName: CATEGORY_MAP[detectCategory(`${title} ${desc}`)] || 'Shows & Música',
      badge: 'Importado por Link',
      dateLabel,
      dateBadge: 'Novo Evento',
      isoDate,
      time,
      location: loc.location,
      address: loc.address,
      city: loc.city,
      price: /gratuito|entrada franca/i.test(desc) ? 'Entrada Franca' : 'Consulte valores',
      isFree: /gratuito|entrada franca/i.test(desc),
      isFeatured: false,
      coverImage: downloadedImg ? downloadedImg.localRelativePath : '',
      originalImageUrl: imgUrl || '',
      imageDownloaded: Boolean(downloadedImg),
      imageSizeKb: downloadedImg ? downloadedImg.sizeKb : 0,
      ticketUrl: url,
      description: desc || title,
      organizer: sourceInfo.name,
      sourceUrl: url,
      sourceName: sourceInfo.name,
      status: 'pending',
      collectedAt: new Date().toISOString()
    };
  }
  return ev;
}

module.exports = {
  TEMPS_DIR,
  TEMP_IMAGES_DIR,
  SOURCES_FILE,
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
};
