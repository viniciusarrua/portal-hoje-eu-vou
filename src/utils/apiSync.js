// Centralized API Sync for Disk Persistence
// Bridges frontend state with backend data/portal-data.json on disk

const API_BASE = '/api/portal-data';

export async function fetchPortalData() {
  try {
    const res = await fetch(API_BASE, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store'
    });
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') return data;
    }
  } catch (err) {
    // Fallback to static bundled portal-data.json (e.g. GitHub Pages)
  }

  try {
    const staticRes = await fetch('./portal-data.json', {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store'
    });
    if (!staticRes.ok) return null;
    const staticData = await staticRes.json();
    return staticData && typeof staticData === 'object' ? staticData : null;
  } catch (err) {
    return null;
  }
}

export async function savePortalData(key, value) {
  try {
    const url = key ? `${API_BASE}/${key}` : API_BASE;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(value)
    });
    return res.ok;
  } catch (err) {
    console.warn(`[Portal Sync] Failed to persist ${key} to disk:`, err);
    return false;
  }
}
