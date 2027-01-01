import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      text: () =>
        Promise.resolve(
          JSON.stringify({
            totals: { regions: 36, states: 28, unionTerritories: 8, places: 50, spots: 62, avgDailyCostInr: 3200 },
            categories: [{ category: 'Heritage', count: 10 }],
            zones: [{ zone: 'North', count: 12 }],
            regions: [],
            items: [],
            pagination: { page: 1, totalPages: 1, total: 0 },
          })
        ),
    })
  );
});

afterEach(() => {
  jest.resetAllMocks();
});

test('renders TourHub navigation and hero headline', async () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /TourHub/i })).toBeInTheDocument();
  expect(await screen.findByText(/Discover India\. Plan Smart/i)).toBeInTheDocument();
  expect(await screen.findByRole('button', { name: 'Heritage' })).toBeInTheDocument();
});
