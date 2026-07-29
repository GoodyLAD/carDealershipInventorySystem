import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { VehicleSearchFilter } from '../components/VehicleSearchFilter';
import { SearchFilters } from '../types/vehicle';

const initialFilters: SearchFilters = {
  query: '',
  make: '',
  model: '',
  category: 'All',
  minPrice: '',
  maxPrice: '',
};

describe('VehicleSearchFilter Component (Vitest + RTL)', () => {
  it('renders search input and category selection options', () => {
    render(
      <VehicleSearchFilter
        filters={initialFilters}
        categories={['Electric', 'SUV', 'Sports']}
        onChange={vi.fn()}
        onReset={vi.fn()}
      />
    );

    expect(screen.getByPlaceholderText(/search by make, model/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('triggers onChange handler when search input changes', () => {
    const handleChange = vi.fn();
    render(
      <VehicleSearchFilter
        filters={initialFilters}
        categories={['Electric', 'SUV']}
        onChange={handleChange}
        onReset={vi.fn()}
      />
    );

    const input = screen.getByPlaceholderText(/search by make, model/i);
    fireEvent.change(input, { target: { name: 'query', value: 'Porsche' } });

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({ query: 'Porsche' })
    );
  });
});
