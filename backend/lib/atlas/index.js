/**
 * TourHub v5.1 — Unified India Travel Atlas Loader (36 Regions, 360 Destinations, 2,880 Attractions)
 * Uses static require() calls so Vercel's @vercel/nft bundles every data file cleanly.
 */

const north = require('./north');
const south = require('./south');
const westCentral = require('./westCentral');
const eastNortheast = require('./eastNortheast');
const cityPhotos = require('./cityPhotos.json');

const GENERIC_REUSED_URLS = new Set([
  'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/789750/pexels-photo-789750.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=900',
]);

function makeHonestCityBanner(city, regionName, category) {
  const esc = (s) => String(s || '').replace(/[<>&'"]/g, (ch) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' }[ch]));
  const palettes = {
    Beach: ['#0e5a8a', '#0f766e'],
    'Hill Station': ['#1d4e68', '#2c7a7b'],
    Heritage: ['#7c2d12', '#b45309'],
    Spiritual: ['#6b21a8', '#9a3412'],
    Nature: ['#14532d', '#0f766e'],
    Wildlife: ['#365314', '#166534'],
    Adventure: ['#1e3a8a', '#0f766e'],
    City: ['#0f2942', '#0e5a8a'],
  };
  const [c1, c2] = palettes[category] || palettes.City;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#g)"/>
    <text x="50%" y="44%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="38" font-weight="800">${esc(city)}</text>
    <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="#e2eef7" font-family="system-ui,sans-serif" font-size="20" font-weight="600">${esc(regionName)} · ${esc(category || 'Destination')}</text>
    <text x="50%" y="65%" dominant-baseline="middle" text-anchor="middle" fill="#b7d5ea" font-family="system-ui,sans-serif" font-size="14">TourHub India Travel Atlas</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function loadAllAtlasRegions() {
  const packs = [];
  for (const mod of [north, south, westCentral, eastNortheast]) {
    const raw = mod && mod.REGIONS;
    if (Array.isArray(raw)) {
      packs.push(...raw);
    } else if (raw && typeof raw === 'object') {
      for (const [name, cities] of Object.entries(raw)) {
        if (Array.isArray(cities)) {
          packs.push({ name, cities });
        }
      }
    }
  }
  return packs;
}

function getAtlasIndex() {
  const regions = loadAllAtlasRegions();
  const byCity = new Map();
  const byRegionCity = new Map();
  for (const reg of regions) {
    for (const c of reg.cities || []) {
      const ck = c.city.toLowerCase().trim();
      const rk = `${reg.name.toLowerCase().trim()}::${ck}`;
      byRegionCity.set(rk, { ...c, regionName: reg.name });
      if (!byCity.has(ck)) byCity.set(ck, { ...c, regionName: reg.name });
    }
  }
  return { regions, byCity, byRegionCity };
}

function lookupAtlasCity(regionName, city) {
  const { byCity, byRegionCity } = getAtlasIndex();
  const ck = String(city || '').toLowerCase().trim();
  const rk = `${String(regionName || '').toLowerCase().trim()}::${ck}`;
  return byRegionCity.get(rk) || byCity.get(ck) || null;
}

function lookupCityPhoto(regionName, city, category) {
  const key = `${regionName}::${city}`;
  return cityPhotos[key] || makeHonestCityBanner(city, regionName, category);
}

function isGenericReusedUrl(url) {
  return !url || GENERIC_REUSED_URLS.has(url);
}

module.exports = {
  loadAllAtlasRegions,
  getAtlasIndex,
  lookupAtlasCity,
  lookupCityPhoto,
  isGenericReusedUrl,
  photoForCategory: (cat) => makeHonestCityBanner('India', 'TourHub Atlas', cat),
};
