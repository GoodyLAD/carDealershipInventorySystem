import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Car, LogIn, UserPlus, LogOut, Shield, PlusCircle, Sparkles, Award, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenAddVehicle: () => void;
  onViewPurchases?: () => void;
  onViewShowroom?: () => void;
  currentView?: 'showroom' | 'purchases';
  purchasedCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuth,
  onOpenAddVehicle,
  onViewPurchases,
  onViewShowroom,
  currentView = 'showroom',
  purchasedCount = 0,
}) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div
          onClick={onViewShowroom}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform duration-300">
            <Car className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xl font-black text-white tracking-tight">APEX</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-accent border border-brand-500/30">
                MOTORS INDIA
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-400 tracking-wider uppercase block">
              Inventory & Delivery Vault
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          
          {/* Showroom View Toggle */}
          <button
            onClick={onViewShowroom}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              currentView === 'showroom'
                ? 'bg-brand-500/20 border border-brand-500/40 text-brand-accent'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Car className="w-4 h-4" />
            <span className="hidden sm:inline">Showroom</span>
          </button>

          {/* Purchased Garage Toggle for Buyer */}
          {isAuthenticated && (
            <button
              onClick={onViewPurchases}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 relative ${
                currentView === 'purchases'
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Award className="w-4 h-4 text-emerald-400" />
              <span>My Garage & Papers</span>
              {purchasedCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-extrabold">
                  {purchasedCount}
                </span>
              )}
            </button>
          )}

          {/* Admin Add Vehicle Action */}
          {isAdmin && currentView === 'showroom' && (
            <button
              onClick={onOpenAddVehicle}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-brand-500/25 transition transform hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Add Vehicle</span>
            </button>
          )}

          {/* Auth Actions */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-3 border-l border-slate-800 pl-3 sm:pl-4">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-xs font-bold text-slate-200">{user?.name}</span>
                <span className="text-[10px] font-semibold text-brand-accent flex items-center justify-end">
                  {isAdmin ? (
                    <>
                      <Shield className="w-3 h-3 text-amber-400 mr-0.5" />
                      <span className="text-amber-400">Dealership Admin</span>
                    </>
                  ) : (
                    'Verified Buyer'
                  )}
                </span>
              </div>

              <button
                onClick={logout}
                className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-800 transition"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition"
              >
                <LogIn className="w-4 h-4 text-brand-accent" />
                <span>Log In</span>
              </button>

              <button
                onClick={() => onOpenAuth('register')}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-brand-500/25 transition"
              >
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Register</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
