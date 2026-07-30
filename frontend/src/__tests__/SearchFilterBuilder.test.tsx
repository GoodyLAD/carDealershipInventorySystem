import { describe, it, expect } from 'vitest';
import { buildSearchParams, filterVehiclesLocally } from '../utils/filterBuilder';
import { Vehicle, SearchFilters } from '../types/vehicle';

const sampleVehicles: Vehicle[] = [
  {
    id: '1',
    make: 'Tesla',
    model: 'Model Y',
    category: 'Electric',
    year: 2024,
    price: 55000,
    quantity: 4,
  },
  {
    id: '2',
    make: 'Porsche',
    model: '911',
    category: 'Sports',
    year: 2023,
    price: 130000,
    quantity: 2,
  },
  {
    id: '3',
    make: 'Ford',
    model: 'F-150',
    category: 'Truck',
    year: 2024,
    price: 45000,
    quantity: 6,
  },
];

describe('Search Filter Builder & Local Filter Engine (Frontend TDD)', () => {
  it('RED TEST: buildSearchParams generates URL query string from filters', () => {
    const filters: SearchFilters = {
      query: 'Tesla',
      make: '',
      model: '',
      category: 'Electric',
      minPrice: '30000',
      maxPrice: '80000',
    };

    const queryString = buildSearchParams(filters);
    expect(queryString).toContain('query=Tesla');
    expect(queryString).toContain('category=Electric');
    expect(queryString).toContain('minPrice=30000');
    expect(queryString).toContain('maxPrice=80000');
  });

  it('RED TEST: buildSearchParams omits "All" category from query parameters', () => {
    const filters: SearchFilters = {
      query: '',
      make: 'Porsche',
      model: '',
      category: 'All',
      minPrice: '',
      maxPrice: '',
    };

    const queryString = buildSearchParams(filters);
    expect(queryString).toBe('make=Porsche');
  });

  it('RED TEST: filterVehiclesLocally filters vehicle list by category and price range', () => {
    const filters: SearchFilters = {
      query: '',
      make: '',
      model: '',
      category: 'Sports',
      minPrice: '100000',
      maxPrice: '150000',
    };

    const filtered = filterVehiclesLocally(sampleVehicles, filters);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].make).toBe('Porsche');
  });
});
