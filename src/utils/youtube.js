export function getYouTubeId(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];

  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];

  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];

  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch) return shortsMatch[1];

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

export function getYouTubeThumbnail(videoId, quality = 'hqdefault') {
  if (!videoId) return '';
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}

export function getYouTubeStartTime(url) {
  if (!url || typeof url !== 'string') return 0;
  const trimmed = url.trim();

  // match t=... or start=... in URL query string or hash
  const match = trimmed.match(/[?&#](?:t|start)=([0-9hms]+)/i);
  if (!match) return 0;

  const raw = match[1].toLowerCase();
  if (/^\d+$/.test(raw)) {
    return parseInt(raw, 10);
  }

  let totalSeconds = 0;
  const hours = raw.match(/(\d+)h/);
  const minutes = raw.match(/(\d+)m/);
  const seconds = raw.match(/(\d+)s/);

  if (hours) totalSeconds += parseInt(hours[1], 10) * 3600;
  if (minutes) totalSeconds += parseInt(minutes[1], 10) * 60;
  if (seconds) totalSeconds += parseInt(seconds[1], 10);

  return totalSeconds;
}

export function getYouTubeEmbedUrl(videoId, options = {}) {
  if (!videoId) return '';
  const {
    autoplay = 1,
    mute = 1,
    loop = 1,
    controls = 0,
    showinfo = 0,
    rel = 0,
    modestbranding = 1,
    enablejsapi = 1,
    start = 0
  } = options;

  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    mute: mute ? '1' : '0',
    controls: controls ? '1' : '0',
    loop: loop ? '1' : '0',
    playlist: videoId,
    showinfo: showinfo ? '1' : '0',
    rel: rel ? '1' : '0',
    modestbranding: modestbranding ? '1' : '0',
    playsinline: '1',
    enablejsapi: enablejsapi ? '1' : '0'
  });

  const parsedStart = Math.floor(Number(start));
  if (parsedStart > 0) {
    params.set('start', String(parsedStart));
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    params.set('origin', window.location.origin);
  }

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}
