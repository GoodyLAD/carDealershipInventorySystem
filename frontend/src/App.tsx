import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { StatsBanner } from './components/StatsBanner';
import { VehicleSearchFilter } from './components/VehicleSearchFilter';
import { VehicleCard } from './components/VehicleCard';
import { VehicleModal } from './components/VehicleModal';
import { RestockModal } from './components/RestockModal';
import { AuthModal } from './components/AuthModal';
import { Vehicle, SearchFilters } from './types/vehicle';
import { Sparkles, Car, Plus, ShieldCheck } from 'lucide-react';

const INITIAL_FILTERS: SearchFilters = {
  query: '',
  make: '',
  model: '',
  category: 'All',
  minPrice: '',
  maxPrice: '',
};

// Fallback seed vehicles for instant interactive demo when DB connection is pending
const DEMO_SEED_VEHICLES: Vehicle[] = [
  {
    id: 'demo-1',
    make: 'Tesla',
    model: 'Model S Plaid',
    category: 'Electric',
    year: 2024,
    price: 89990,
    quantity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
    description: 'Tri-Motor All-Wheel Drive, 1,020 hp, 0-60 mph in 1.99s, futuristic luxury electric sedan.',
  },
  {
    id: 'demo-2',
    make: 'Porsche',
    model: '911 GT3 RS',
    category: 'Sports',
    year: 2023,
    price: 241300,
    quantity: 2,
    imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
    description: 'Naturally aspirated 4.0L flat-6 engine, active aerodynamics, track-focused supercar.',
  },
  {
    id: 'demo-3',
    make: 'BMW',
    model: 'M5 Competition',
    category: 'Sedan',
    year: 2024,
    price: 109900,
    quantity: 4,
    imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
    description: 'TwinPower Turbo V8 delivering 617 horsepower with M xDrive precision.',
  },
  {
    id: 'demo-4',
    make: 'Rivian',
    model: 'R1T Adventure',
    category: 'Truck',
    year: 2024,
    price: 79000,
    quantity: 3,
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    description: 'Quad-Motor AWD electric adventure truck built for extreme off-road capability.',
  },
  {
    id: 'demo-5',
    make: 'Mercedes-Benz',
    model: 'G 63 AMG',
    category: 'SUV',
    year: 2024,
    price: 179000,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&q=80&w=800',
    description: 'Handcrafted AMG 4.0L V8 biturbo engine with unmistakable off-road presence.',
  },
  {
    id: 'demo-6',
    make: 'Audi',
    model: 'RS e-tron GT',
    category: 'Electric',
    year: 2024,
    price: 147100,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800',
    description: 'Pure electric grand tourer with boost mode generating 637 hp.',
  },
];

const MainContent: React.FC = () => {
  const { getAuthHeaders, isAuthenticated, isAdmin } = useAuth();
  const [vehicles, setVehicles] = useState<Vehicle[]>(DEMO_SEED_VEHICLES);
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'register' }>({
    open: false,
    mode: 'login',
  });
  const [vehicleModal, setVehicleModal] = useState<{ open: boolean; vehicle: Vehicle | null }>({
    open: false,
    vehicle: null,
  });
  const [restockModal, setRestockModal] = useState<{ open: boolean; vehicle: Vehicle | null }>({
    open: false,
    vehicle: null,
  });

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const fetchVehicles = useCallback(async () => {
    if (!isAuthenticated) {
      setVehicles(DEMO_SEED_VEHICLES);
      return;
    }

    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.query) queryParams.append('query', filters.query);
      if (filters.category && filters.category !== 'All') queryParams.append('category', filters.category);
      if (filters.minPrice) queryParams.append('minPrice', filters.minPrice);
      if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);

      const url = queryParams.toString() ? `/api/vehicles/search?${queryParams}` : '/api/vehicles';
      const res = await fetch(url, { headers: getAuthHeaders() });

      if (res.ok) {
        const data = await res.json();
        setVehicles(data);
      } else {
        setVehicles(DEMO_SEED_VEHICLES);
      }
    } catch (err) {
      console.warn('Backend API disconnected, showing cached inventory data.', err);
      setVehicles(DEMO_SEED_VEHICLES);
    } finally {
      setLoading(false);
    }
  }, [filters, isAuthenticated, getAuthHeaders]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  // Client-side filtering fallback for demo mode
  const filteredVehicles = vehicles.filter((v) => {
    const q = filters.query.toLowerCase().trim();
    const matchesQuery =
      !q ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      (v.description && v.description.toLowerCase().includes(q));

    const matchesCategory = filters.category === 'All' || v.category.toLowerCase() === filters.category.toLowerCase();
    const matchesMin = !filters.minPrice || v.price >= parseFloat(filters.minPrice);
    const matchesMax = !filters.maxPrice || v.price <= parseFloat(filters.maxPrice);

    return matchesQuery && matchesCategory && matchesMin && matchesMax;
  });

  const categories = Array.from(new Set(vehicles.map((v) => v.category)));

  // Handlers
  const handlePurchase = async (vehicle: Vehicle) => {
    if (vehicle.quantity <= 0) return;

    try {
      if (isAuthenticated) {
        const res = await fetch(`/api/vehicles/${vehicle.id}/purchase`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
        });
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Purchase failed');
        }
      }

      // Update local state
      setVehicles((prev) =>
        prev.map((v) => (v.id === vehicle.id ? { ...v, quantity: v.quantity - 1 } : v))
      );
      showNotification(`Successfully purchased 1x ${vehicle.make} ${vehicle.model}!`);
    } catch (err: any) {
      showNotification(err.message || 'Error processing purchase');
    }
  };

  const handleSaveVehicle = async (data: Partial<Vehicle>) => {
    const isEdit = !!vehicleModal.vehicle;
    const url = isEdit ? `/api/vehicles/${vehicleModal.vehicle?.id}` : '/api/vehicles';
    const method = isEdit ? 'PUT' : 'POST';

    if (isAuthenticated) {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to save vehicle');
      }
    }

    if (isEdit && vehicleModal.vehicle) {
      setVehicles((prev) =>
        prev.map((v) => (v.id === vehicleModal.vehicle?.id ? ({ ...v, ...data } as Vehicle) : v))
      );
      showNotification(`Updated ${data.make} ${data.model} details.`);
    } else {
      const newVeh: Vehicle = {
        id: `local-${Date.now()}`,
        make: data.make || '',
        model: data.model || '',
        category: data.category || 'Sedan',
        year: data.year || 2024,
        price: data.price || 0,
        quantity: data.quantity || 1,
        imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
        description: data.description || '',
      };
      setVehicles((prev) => [newVeh, ...prev]);
      showNotification(`Added new vehicle: ${newVeh.make} ${newVeh.model}`);
    }
  };

  const handleDeleteVehicle = async (vehicle: Vehicle) => {
    if (!window.confirm(`Are you sure you want to delete ${vehicle.make} ${vehicle.model}?`)) return;

    if (isAuthenticated) {
      try {
        await fetch(`/api/vehicles/${vehicle.id}`, {
          method: 'DELETE',
          headers: getAuthHeaders(),
        });
      } catch (e) {
        console.error(e);
      }
    }

    setVehicles((prev) => prev.filter((v) => v.id !== vehicle.id));
    showNotification(`Deleted ${vehicle.make} ${vehicle.model}`);
  };

  const handleRestock = async (vehicleId: string, amount: number) => {
    if (isAuthenticated) {
      const res = await fetch(`/api/vehicles/${vehicleId}/restock`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ amount }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Restock failed');
      }
    }

    setVehicles((prev) =>
      prev.map((v) => (v.id === vehicleId ? { ...v, quantity: v.quantity + amount } : v))
    );
    showNotification(`Restocked ${amount} units.`);
  };

  return (
    <div className="min-h-screen bg-dark-900 pb-16">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-brand-600 text-white font-semibold text-sm shadow-2xl shadow-brand-500/40 border border-brand-400 flex items-center space-x-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-cyan-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onOpenAddVehicle={() => setVehicleModal({ open: true, vehicle: null })}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Dashboard Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-brand-accent tracking-widest uppercase mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Real-Time Inventory Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Vehicle Showroom & Fleet
            </h2>
          </div>

          {isAdmin && (
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1" /> Admin Dashboard Mode Active
              </span>
              <button
                onClick={() => setVehicleModal({ open: true, vehicle: null })}
                className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add Vehicle</span>
              </button>
            </div>
          )}
        </div>

        {/* Inventory Stats */}
        <StatsBanner vehicles={vehicles} />

        {/* Search & Filter Toolbar */}
        <VehicleSearchFilter
          filters={filters}
          categories={categories}
          onChange={setFilters}
          onReset={() => setFilters(INITIAL_FILTERS)}
        />

        {/* Vehicle Catalog Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredVehicles.map((v) => (
              <VehicleCard
                key={v.id}
                vehicle={v}
                onPurchase={handlePurchase}
                onEdit={(veh) => setVehicleModal({ open: true, vehicle: veh })}
                onDelete={handleDeleteVehicle}
                onRestock={(veh) => setRestockModal({ open: true, vehicle: veh })}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 my-8">
            <Car className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-200 mb-2">No Vehicles Found</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">
              No inventory matches your current search criteria or category filter. Try clearing filters or refining your query.
            </p>
            <button
              onClick={() => setFilters(INITIAL_FILTERS)}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 transition"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ ...authModal, open: false })}
      />

      <VehicleModal
        isOpen={vehicleModal.open}
        vehicle={vehicleModal.vehicle}
        onClose={() => setVehicleModal({ open: false, vehicle: null })}
        onSave={handleSaveVehicle}
      />

      <RestockModal
        isOpen={restockModal.open}
        vehicle={restockModal.vehicle}
        onClose={() => setRestockModal({ open: false, vehicle: null })}
        onRestock={handleRestock}
      />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  );
}

export default App;
