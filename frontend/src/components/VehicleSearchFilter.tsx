import React from 'react';
import { SearchFilters } from '../types/vehicle';
import { Search, Filter, RotateCcw } from 'lucide-react';

interface VehicleSearchFilterProps {
  filters: SearchFilters;
  categories: string[];
  onChange: (filters: SearchFilters) => void;
  onReset: () => void;
}

export const VehicleSearchFilter: React.FC<VehicleSearchFilterProps> = ({
  filters,
  categories,
  onChange,
  onReset,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="glass-card rounded-2xl p-4 sm:p-6 mb-8 border border-slate-800">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        
        {/* Search Bar Input */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            name="query"
            value={filters.query}
            onChange={handleInputChange}
            placeholder="Search by make, model, or specs..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-slate-100 placeholder-slate-400 focus:outline-none transition"
          />
        </div>

        {/* Filters Group */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:flex items-center gap-3">
          {/* Category Dropdown */}
          <div className="relative">
            <select
              name="category"
              value={filters.category}
              onChange={handleInputChange}
              aria-label="Filter by Category"
              className="w-full md:w-40 py-2.5 px-3 rounded-xl glass-input text-xs sm:text-sm text-slate-200 focus:outline-none transition cursor-pointer"
            >
              <option value="All" className="bg-dark-800 text-slate-200">
                All Categories
              </option>
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-dark-800 text-slate-200">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Min Price */}
          <input
            type="number"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleInputChange}
            placeholder="Min Price ($)"
            className="w-full md:w-32 py-2.5 px-3 rounded-xl glass-input text-xs sm:text-sm text-slate-200 placeholder-slate-400 focus:outline-none transition"
          />

          {/* Max Price */}
          <input
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleInputChange}
            placeholder="Max Price ($)"
            className="w-full md:w-32 py-2.5 px-3 rounded-xl glass-input text-xs sm:text-sm text-slate-200 placeholder-slate-400 focus:outline-none transition"
          />

          {/* Reset Button */}
          <button
            onClick={onReset}
            className="col-span-2 sm:col-span-1 flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-medium transition-colors border border-slate-700/60"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
