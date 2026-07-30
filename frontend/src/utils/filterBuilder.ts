import { Vehicle, SearchFilters } from '../types/vehicle';

export const buildSearchParams = (filters: SearchFilters): string => {
  const queryParams = new URLSearchParams();

  if (filters.query && filters.query.trim()) {
    queryParams.append('query', filters.query.trim());
  }

  if (filters.make && filters.make.trim()) {
    queryParams.append('make', filters.make.trim());
  }

  if (filters.model && filters.model.trim()) {
    queryParams.append('model', filters.model.trim());
  }

  if (filters.category && filters.category !== 'All') {
    queryParams.append('category', filters.category.trim());
  }

  if (filters.minPrice && filters.minPrice.trim()) {
    queryParams.append('minPrice', filters.minPrice.trim());
  }

  if (filters.maxPrice && filters.maxPrice.trim()) {
    queryParams.append('maxPrice', filters.maxPrice.trim());
  }

  return queryParams.toString();
};

export const filterVehiclesLocally = (
  vehicles: Vehicle[],
  filters: SearchFilters
): Vehicle[] => {
  return vehicles.filter((v) => {
    const q = filters.query.toLowerCase().trim();
    const matchesQuery =
      !q ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      (v.description && v.description.toLowerCase().includes(q));

    const matchesCategory =
      filters.category === 'All' ||
      v.category.toLowerCase() === filters.category.toLowerCase();

    const matchesMake =
      !filters.make || v.make.toLowerCase().includes(filters.make.toLowerCase());

    const matchesModel =
      !filters.model || v.model.toLowerCase().includes(filters.model.toLowerCase());

    const matchesMin = !filters.minPrice || v.price >= parseFloat(filters.minPrice);
    const matchesMax = !filters.maxPrice || v.price <= parseFloat(filters.maxPrice);

    return (
      matchesQuery &&
      matchesCategory &&
      matchesMake &&
      matchesModel &&
      matchesMin &&
      matchesMax
    );
  });
};
