const DEFAULT_API_BASE =
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === 'localhost' && window.location.port === '3000'
    ? 'http://localhost:5000'
    : '');

export const API_BASE = DEFAULT_API_BASE;

export const FALLBACK_IMG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f2942"/>
          <stop offset="100%" stop-color="#0e5a8a"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="36" font-weight="700">TourHub India</text>
      <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#cde3f3" font-family="sans-serif" font-size="18">Explore 28 States &amp; 8 Union Territories</text>
    </svg>`
  );

export function formatINR(amount) {
  return `₹${Math.round(Number(amount) || 0).toLocaleString('en-IN')}`;
}

export function captureUtmParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const source = params.get('utm_source');
    const medium = params.get('utm_medium');
    const campaign = params.get('utm_campaign');
    if (source || medium || campaign) {
      const utm = {
        utmSource: source || 'direct',
        utmMedium: medium || 'none',
        utmCampaign: campaign || 'organic',
      };
      sessionStorage.setItem('tourhub_utm', JSON.stringify(utm));
      return utm;
    }
    const stored = sessionStorage.getItem('tourhub_utm');
    return stored ? JSON.parse(stored) : { utmSource: 'direct', utmMedium: 'none', utmCampaign: 'organic' };
  } catch {
    return { utmSource: 'direct', utmMedium: 'none', utmCampaign: 'organic' };
  }
}

export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const activeToken = token !== undefined ? token : localStorage.getItem('tourhub_token');
  if (activeToken) {
    headers.Authorization = `Bearer ${activeToken}`;
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function downloadAuthorizedCsv(path, filename) {
  const token = localStorage.getItem('tourhub_token');
  const res = await fetch(`${API_BASE}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error('Unable to export CSV report.');
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
