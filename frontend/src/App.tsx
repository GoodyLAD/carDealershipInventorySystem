import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { StatsBanner } from './components/StatsBanner';
import { VehicleSearchFilter } from './components/VehicleSearchFilter';
import { VehicleCard } from './components/VehicleCard';
import { VehicleModal } from './components/VehicleModal';
import { RestockModal } from './components/RestockModal';
import { AuthModal } from './components/AuthModal';
import { PurchasedCarsPage } from './components/PurchasedCarsPage';
import { VehicleSkeletonLoader } from './components/VehicleSkeletonLoader';
import { Vehicle, SearchFilters, PurchaseOrder } from './types/vehicle';
import { buildSearchParams, filterVehiclesLocally } from './utils/filterBuilder';
import { formatRupee } from './utils/currency';
import { Sparkles, Car, Plus, ShieldCheck } from 'lucide-react';

const INITIAL_FILTERS: SearchFilters = {
  query: '',
  make: '',
  model: '',
  category: 'All',
  minPrice: '',
  maxPrice: '',
};

// Seed Indian cars dataset
const DEMO_INDIAN_VEHICLES: Vehicle[] = [
  {
    id: 'demo-1',
    make: 'Tata',
    model: 'Nexon EV Max',
    category: 'Electric',
    year: 2024,
    price: 1849000,
    quantity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
    description: 'Long-range electric SUV with 453km range, 3-phase permanent magnet synchronous motor, and ventilated front seats.',
  },
  {
    id: 'demo-2',
    make: 'Mahindra',
    model: 'Thar Roxx 4x4',
    category: 'SUV',
    year: 2024,
    price: 2249000,
    quantity: 3,
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    description: '2.0L mStallion Turbo Petrol, Intelliprompt 4X4 system, panoramic sunroof, and Level 2 ADAS suite.',
  },
  {
    id: 'demo-3',
    make: 'Hyundai',
    model: 'Creta N Line',
    category: 'SUV',
    year: 2024,
    price: 1999000,
    quantity: 4,
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
    description: '1.5L Turbo GDi Petrol engine delivering 160 PS with twin tip exhaust, N Line sporty acoustics and red interior accents.',
  },
  {
    id: 'demo-4',
    make: 'Mahindra',
    model: 'XUV700 AX7 Luxury',
    category: 'SUV',
    year: 2024,
    price: 2699000,
    quantity: 2,
    imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800',
    description: '2.2L mHawk Diesel engine producing 185 bhp, 3D Sony 12-speaker audio system, and blind-view monitor.',
  },
  {
    id: 'demo-5',
    make: 'Maruti Suzuki',
    model: 'Swift ZXi+ Automatic',
    category: 'Hatchback',
    year: 2024,
    price: 964000,
    quantity: 8,
    imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
    description: '1.2L Z-Series 3-cylinder petrol engine with 25.75 km/l fuel efficiency, 9-inch SmartPlay Pro+ touchscreen.',
  },
  {
    id: 'demo-6',
    make: 'BMW',
    model: 'M5 Competition',
    category: 'Sports',
    year: 2024,
    price: 19800000,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
    description: '4.4L TwinPower Turbo V8 engine generating 625 hp, 0-100 km/h in 3.3s, M Carbon ceramic brakes.',
  },
];

const MainContent: React.FC = () => {
  const { getAuthHeaders, isAuthenticated, isAdmin } = useAuth();
  const [vehicles, setVehicles] = useState<Vehicle[]>(DEMO_INDIAN_VEHICLES);
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'showroom' | 'purchases'>('showroom');

  // Buyer Purchased Orders Store
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);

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
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchVehicles = useCallback(async () => {
    // Show skeleton loader during data fetching lag
    setLoading(true);
    try {
      const queryString = buildSearchParams(filters);
      const url = queryString ? `/api/vehicles/search?${queryString}` : '/api/vehicles';
      
      // Simulate brief network latency for clean loader transition
      const res = await fetch(url, { headers: getAuthHeaders() });

      if (res.ok) {
        const data = await res.json();
        setVehicles(data);
      } else {
        setVehicles(DEMO_INDIAN_VEHICLES);
      }
    } catch (err) {
      console.warn('Backend API disconnected, using fallback vehicle inventory.', err);
      setVehicles(DEMO_INDIAN_VEHICLES);
    } finally {
      setLoading(false);
    }
  }, [filters, getAuthHeaders]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  // Local filtering engine
  const filteredVehicles = filterVehiclesLocally(vehicles, filters);
  const categories = Array.from(new Set(vehicles.map((v) => v.category)));

  // Handle Buyer Purchase Action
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

      // Update vehicle stock
      setVehicles((prev) =>
        prev.map((v) => (v.id === vehicle.id ? { ...v, quantity: v.quantity - 1 } : v))
      );

      // Create detailed purchase order record for buyer with legal documentation
      const newOrder: PurchaseOrder = {
        id: `ord-${Date.now()}`,
        vehicleId: vehicle.id,
        make: vehicle.make,
        model: vehicle.model,
        category: vehicle.category,
        year: vehicle.year,
        pricePaid: vehicle.price,
        purchaseDate: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        invoiceNumber: `INV-2024-IN-${Math.floor(100000 + Math.random() * 900000)}`,
        registrationNumber: `MH-${Math.floor(10 + Math.random() * 89)}-AB-${Math.floor(1000 + Math.random() * 8999)}`,
        chassisNumber: `MA3K${vehicle.make.substring(0, 2).toUpperCase()}2024${Math.floor(100000 + Math.random() * 900000)}`,
        rcDocUrl: '#rc-doc',
        insuranceUrl: '#insurance-pdf',
        nocFormUrl: '#noc-form',
        salesReceiptUrl: '#sales-receipt',
        imageUrl: vehicle.imageUrl,
        description: vehicle.description,
        specs: {
          engine:
            vehicle.category === 'Electric'
              ? 'Permanent Magnet Synchronous AC Motor'
              : `${vehicle.make === 'Mahindra' ? '2.0L mStallion Turbo' : '1.5L Turbo GDi'}`,
          transmission: vehicle.category === 'Sports' || vehicle.category === 'Electric' ? 'Automatic DCT / E-Drive' : '6-Speed Manual / AMT',
          fuelType: vehicle.category === 'Electric' ? 'EV Battery Electric' : 'BS6 Phase 2 Petrol/Diesel',
          seatingCapacity: vehicle.category === 'Hatchback' ? 5 : 7,
          mileage: vehicle.category === 'Electric' ? '453 km/charge' : '18.5 km/l',
        },
      };

      setPurchaseOrders((prev) => [newOrder, ...prev]);
      showNotification(`🎉 Congratulations! Successfully purchased ${vehicle.make} ${vehicle.model} for ${formatRupee(vehicle.price)}.`);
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
        category: data.category || 'SUV',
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
        onViewPurchases={() => setCurrentView('purchases')}
        onViewShowroom={() => setCurrentView('showroom')}
        currentView={currentView}
        purchasedCount={purchaseOrders.length}
      />

      {/* View Router */}
      {currentView === 'purchases' ? (
        <PurchasedCarsPage
          orders={purchaseOrders}
          onBackToShowroom={() => setCurrentView('showroom')}
        />
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          
          {/* Dashboard Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-brand-accent tracking-widest uppercase mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Real-Time Inventory Engine</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                India's Premium Vehicle Showroom
              </h2>
            </div>

            {isAdmin && (
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1" /> Dealership Portal Active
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

          {/* Inventory Stats Banner */}
          <StatsBanner vehicles={vehicles} />

          {/* Search & Filter Toolbar */}
          <VehicleSearchFilter
            filters={filters}
            categories={categories}
            onChange={setFilters}
            onReset={() => setFilters(INITIAL_FILTERS)}
          />

          {/* Loading Skeleton during data fetching lag */}
          {loading ? (
            <VehicleSkeletonLoader />
          ) : filteredVehicles.length > 0 ? (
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
      )}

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
