/**
 * TourHub v5.0 — Unified India Travel Atlas Loader (36 Regions, 360+ Destinations, 2,800+ Attractions)
 */

const CATEGORY_PHOTOS = {
  Heritage: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=900',
  'Hill Station': 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=900',
  Spiritual: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=900',
  Nature: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=900',
  Adventure: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=900',
  Wildlife: 'https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg?auto=compress&cs=tinysrgb&w=900',
  City: 'https://images.pexels.com/photos/789750/pexels-photo-789750.jpeg?auto=compress&cs=tinysrgb&w=900',
  Beach: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=900',
};

const north = require('./north');
const south = require('./south');
const westCentral = require('./westCentral');
const eastNortheast = require('./eastNortheast');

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

function photoForCategory(category) {
  return CATEGORY_PHOTOS[category] || CATEGORY_PHOTOS.Heritage;
}

module.exports = {
  CATEGORY_PHOTOS,
  loadAllAtlasRegions,
  getAtlasIndex,
  lookupAtlasCity,
  photoForCategory,
};
