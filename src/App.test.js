import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, '', '/');
  global.fetch = jest.fn((url) => {
    const path = String(url);
    let payload = {};
    if (path.includes('/api/facets')) {
      payload = {
        totals: { regions: 36, states: 28, unionTerritories: 8, places: 53, spots: 62, avgDailyCostInr: 3200 },
        categories: [{ category: 'Heritage', count: 10 }, { category: 'Beach', count: 8 }],
        zones: [{ zone: 'North', count: 12 }],
      };
    } else if (path.includes('/api/regions')) {
      payload = {
        regions: [
          { id: 1, name: 'Rajasthan', slug: 'rajasthan', type: 'State', zone: 'West', placeCount: 3 },
          { id: 2, name: 'Delhi', slug: 'delhi', type: 'Union Territory', zone: 'North', placeCount: 1 },
        ],
      };
    } else if (path.includes('/api/map/places')) {
      payload = {
        places: [
          {
            id: 101,
            city: 'Jaipur',
            slug: 'jaipur',
            regionName: 'Rajasthan',
            regionZone: 'West',
            category: 'Heritage',
            avgDailyCostInr: 3300,
            recommendedDays: 3,
            rating: 4.8,
            lat: 26.9124,
            lng: 75.7873,
          },
        ],
      };
    } else if (path.includes('/api/places')) {
      payload = {
        items: [
          {
            id: 101,
            city: 'Jaipur',
            slug: 'jaipur',
            regionName: 'Rajasthan',
            regionSlug: 'rajasthan',
            regionType: 'State',
            regionZone: 'West',
            category: 'Heritage',
            img: '',
            summary: 'Pink City forts, palaces and vibrant bazaars.',
            avgDailyCostInr: 3300,
            recommendedDays: 3,
            bestSeason: 'Oct–Mar',
            rating: 4.8,
            reviewCount: 2,
            viewsCount: 500,
            spotCount: 3,
            isBookmarked: false,
          },
        ],
        pagination: { page: 1, limit: 12, total: 1, totalPages: 1 },
      };
    } else {
      payload = { recorded: true };
    }
    return Promise.resolve({ ok: true, text: () => Promise.resolve(JSON.stringify(payload)) });
  });
});

afterEach(() => {
  jest.resetAllMocks();
});

test('renders TourHub navigation, hero headline, regions & destination card', async () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /TourHub/i })).toBeInTheDocument();
  expect(await screen.findByText(/Living Encyclopedia of India/i)).toBeInTheDocument();
  expect(await screen.findByRole('button', { name: 'Heritage' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: 'Jaipur' })).toBeInTheDocument();
});

test('toggles from Cards grid to Interactive India Map view', async () => {
  render(<App />);
  const mapBtn = await screen.findByRole('button', { name: 'India Map' });
  fireEvent.click(mapBtn);
  expect(await screen.findByText(/Interactive India Destination Map/i)).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /Interactive map of Indian travel destinations/i })).toBeInTheDocument();
});

test('navigates to Auth page and offers one-click Demo Traveler and Demo Admin buttons', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /Sign in/i }));
  expect(await screen.findByRole('button', { name: 'Demo Traveler' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Demo Admin' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Demo Admin' }));
  expect(screen.getByLabelText(/Email/i)).toHaveValue('admin@tourhub.in');
});
