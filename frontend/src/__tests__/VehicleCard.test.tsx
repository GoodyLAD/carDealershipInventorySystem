import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { VehicleCard } from '../components/VehicleCard';
import { AuthProvider } from '../context/AuthContext';
import { Vehicle } from '../types/vehicle';
import { formatRupee } from '../utils/currency';

const sampleVehicle: Vehicle = {
  id: 'v1',
  make: 'Tesla',
  model: 'Model S',
  category: 'Electric',
  year: 2024,
  price: 90000,
  quantity: 3,
  description: 'Fast electric car',
};

const outOfStockVehicle: Vehicle = {
  ...sampleVehicle,
  id: 'v2',
  quantity: 0,
};

describe('VehicleCard Component (Vitest + RTL)', () => {
  it('renders vehicle details accurately', () => {
    render(
      <AuthProvider>
        <VehicleCard vehicle={sampleVehicle} onPurchase={vi.fn()} />
      </AuthProvider>
    );

    expect(screen.getByText('Tesla')).toBeInTheDocument();
    expect(screen.getByText('Model S')).toBeInTheDocument();
    expect(screen.getByText('Electric')).toBeInTheDocument();
    expect(screen.getByText(formatRupee(90000))).toBeInTheDocument();
  });

  it('Purchase button is disabled when quantity is zero', () => {
    render(
      <AuthProvider>
        <VehicleCard vehicle={outOfStockVehicle} onPurchase={vi.fn()} />
      </AuthProvider>
    );

    const button = screen.getByRole('button', { name: /out of stock/i });
    expect(button).toBeDisabled();
  });

  it('Out of stock badge is displayed when quantity is zero', () => {
    render(
      <AuthProvider>
        <VehicleCard vehicle={outOfStockVehicle} onPurchase={vi.fn()} />
      </AuthProvider>
    );

    const outOfStockElements = screen.getAllByText(/out of stock/i);
    expect(outOfStockElements.length).toBeGreaterThan(0);
  });
});
