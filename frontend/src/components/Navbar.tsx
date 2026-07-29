import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Car, ShieldCheck, User as UserIcon, LogOut, LogIn, UserPlus, PlusCircle } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenAddVehicle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onOpenAddVehicle }) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-accent to-purple-600 p-0.5 shadow-lg shadow-brand-500/20">
            <div className="w-full h-full bg-dark-900 rounded-[10px] flex items-center justify-center">
              <Car className="w-7 h-7 text-brand-accent" />
            </div>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              <span className="text-gradient">APEX</span> <span className="text-white">MOTORS</span>
            </h1>
            <p className="text-xs text-slate-400 font-medium tracking-wide">
              INVENTORY MANAGEMENT SYSTEM
            </p>
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <button
                  onClick={onOpenAddVehicle}
                  className="hidden sm:flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-brand-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add Vehicle</span>
                </button>
              )}

              {/* User Pill */}
              <div className="flex items-center space-x-3 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60">
                <div className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-accent flex items-center justify-center font-bold text-xs">
                  {user?.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block text-left pr-1">
                  <div className="text-xs font-semibold text-slate-200">{user?.name}</div>
                  <div className="flex items-center space-x-1">
                    {isAdmin ? (
                      <span className="text-[10px] font-bold tracking-wider uppercase text-amber-400 flex items-center">
                        <ShieldCheck className="w-3 h-3 mr-0.5 inline" /> Admin
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-slate-400">Customer</span>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={logout}
                title="Log out"
                className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 border border-slate-700/50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-2 sm:space-x-3">
              <button
                onClick={() => onOpenAuth('login')}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/60 text-sm font-medium transition-all"
              >
                <LogIn className="w-4 h-4 text-brand-accent" />
                <span>Log In</span>
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white text-sm font-semibold shadow-lg shadow-brand-500/20 transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
