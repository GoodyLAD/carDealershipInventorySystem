import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StatsBanner } from './components/StatsBanner';
import { VehicleSearchFilter } from './components/VehicleSearchFilter';
import { VehicleCard } from './components/VehicleCard';
import { VehicleModal } from './components/VehicleModal';
import { RestockModal } from './components/RestockModal';
import { AuthModal } from './components/AuthModal';
import { PurchasedCarsPage } from './components/PurchasedCarsPage';
import { AdminSalesPage } from './components/AdminSalesPage';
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

const FALLBACK_VEHICLES: Vehicle[] = [
  {
    id: 'v-1',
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
    id: 'v-2',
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
    id: 'v-3',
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
    id: 'v-4',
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
    id: 'v-5',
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
    id: 'v-6',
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
  const { getAuthHeaders, isAuthenticated, isAdmin, user } = useAuth();
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES);
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Set default home view to 'showroom' (Dashboard) for both buyer & admin
  const [currentView, setCurrentView] = useState<'showroom' | 'purchases' | 'documents' | 'service' | 'settings'>('showroom');

  // Real-time Buyer Purchased Orders Store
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
    setLoading(true);
    try {
      const queryString = buildSearchParams(filters);
      const url = queryString ? `/api/vehicles/search?${queryString}` : '/api/vehicles';
      const res = await fetch(url, { headers: getAuthHeaders() });

      if (res.ok) {
        const data = await res.json();
        setVehicles(data);
      } else {
        setVehicles(FALLBACK_VEHICLES);
      }
    } catch (err) {
      console.warn('Backend API disconnected — using fallback inventory (IDs matched to in-memory DB).', err);
      setVehicles(FALLBACK_VEHICLES);
    } finally {
      setLoading(false);
    }
  }, [filters, getAuthHeaders]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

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

      // 1. Synchronize vehicle stock accurately across all views
      setVehicles((prev) =>
        prev.map((v) => (v.id === vehicle.id ? { ...v, quantity: v.quantity - 1 } : v))
      );

      // 2. Add purchased car to buyer's personal garage order history with specs & RTO papers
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
        invoiceNumber: `TR2024IN${Math.floor(10 + Math.random() * 89)}`,
        registrationNumber: `MH02 FY ${Math.floor(1000 + Math.random() * 8999)}`,
        chassisNumber: `MA3K${vehicle.make.substring(0, 2).toUpperCase()}2024${Math.floor(10000 + Math.random() * 89999)}`,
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
              : vehicle.make === 'Mahindra' && vehicle.model.includes('XUV')
              ? '2.2L mHawk Diesel'
              : vehicle.make === 'Mahindra'
              ? '2.0L mStallion TGDi Petrol'
              : vehicle.make === 'BMW'
              ? '4.4L TwinPower Turbo V8'
              : vehicle.make === 'Maruti Suzuki'
              ? '1.2L Z-Series 3-Cylinder'
              : '1.5L Turbo GDi Petrol',
          transmission:
            vehicle.category === 'Sports' || vehicle.category === 'Electric'
              ? 'Automatic DCT / E-Drive'
              : vehicle.make === 'Maruti Suzuki'
              ? 'AMT Automatic'
              : '6-Speed Automatic',
          fuelType:
            vehicle.category === 'Electric'
              ? 'EV Battery Electric'
              : vehicle.make === 'Mahindra' && vehicle.model.includes('XUV')
              ? 'Diesel'
              : 'Petrol',
          seatingCapacity: vehicle.model.includes('XUV700') ? 7 : 5,
          mileage:
            vehicle.category === 'Electric'
              ? '453 km/charge'
              : vehicle.make === 'Maruti Suzuki'
              ? '25.75 kmpl (ARAI)'
              : vehicle.make === 'Mahindra' && vehicle.model.includes('XUV')
              ? '16.5 kmpl (ARAI)'
              : '12.4 kmpl (ARAI)',
        },
      };

      setPurchaseOrders((prev) => [newOrder, ...prev]);
      showNotification(`🎉 Congratulations! Successfully purchased ${vehicle.make} ${vehicle.model} for ${formatRupee(vehicle.price)}. Added to My Garage!`);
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
    <div className="flex min-h-screen bg-[#121417] text-slate-100">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow-2xl shadow-emerald-900/40 border border-emerald-500 flex items-center space-x-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Left Sidebar */}
      <Sidebar
        currentView={currentView}
        onNavigate={setCurrentView}
        onOpenAddVehicle={() => setVehicleModal({ open: true, vehicle: null })}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <Header
          searchQuery={filters.query}
          onSearchChange={(q) => setFilters((prev) => ({ ...prev, query: q }))}
          onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        />

        {/* Dynamic Page Views */}
        <main className="flex-1 overflow-y-auto">
          {currentView === 'purchases' ? (
            isAdmin ? (
              <AdminSalesPage orders={purchaseOrders} />
            ) : (
              <PurchasedCarsPage
                orders={purchaseOrders}
                onBackToShowroom={() => setCurrentView('showroom')}
              />
            )
          ) : (
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Showroom Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase block mb-1">
                    REAL-TIME VEHICLE VAULT
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Showroom & Inventory Dashboard
                  </h1>
                </div>

                {isAdmin && (
                  <button
                    onClick={() => setVehicleModal({ open: true, vehicle: null })}
                    className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Vehicle</span>
                  </button>
                )}
              </div>

              {/* Stats Banner */}
              <StatsBanner vehicles={vehicles} />

              {/* Filter Toolbar */}
              <VehicleSearchFilter
                filters={filters}
                categories={categories}
                onChange={setFilters}
                onReset={() => setFilters(INITIAL_FILTERS)}
              />

              {/* Vehicle Cards Grid */}
              {loading ? (
                <VehicleSkeletonLoader />
              ) : filteredVehicles.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                <div className="vault-card p-12 text-center my-8">
                  <Car className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-200 mb-2">No Vehicles Found</h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">
                    No vehicles match your current search query or filter.
                  </p>
                  <button
                    onClick={() => setFilters(INITIAL_FILTERS)}
                    className="px-5 py-2.5 rounded-xl bg-[#1f2329] text-slate-200 text-sm font-semibold border border-transparent hover:border-emerald-500 transition"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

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
