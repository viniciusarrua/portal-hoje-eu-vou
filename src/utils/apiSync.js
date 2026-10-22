// Centralized API Sync for Disk Persistence
// Bridges frontend state with backend data/portal-data.json on disk

const API_BASE = '/api/portal-data';

export async function fetchPortalData() {
  try {
    const res = await fetch(API_BASE, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store'
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data === 'object' ? data : null;
  } catch (err) {
    // If running in an environment without server endpoint, fail silently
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
