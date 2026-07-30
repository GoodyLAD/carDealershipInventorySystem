import React from 'react';
import { Search, Bell, ChevronDown, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onOpenAuth,
}) => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="h-16 vault-header flex items-center justify-between px-6 sticky top-0 z-20">
      
      {/* Search Input Bar */}
      <div className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-slate-500" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search"
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#1f2329] text-sm text-slate-200 placeholder-slate-500 border border-transparent focus:border-emerald-500 focus:outline-none transition"
        />
      </div>

      {/* Right User & Notification Controls */}
      <div className="flex items-center space-x-5">
        
        {/* Notification Bell */}
        <button className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#1f2329] transition">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
        </button>

        {/* User Profile */}
        {isAuthenticated ? (
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2.5 cursor-pointer group">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                alt="Rahul Sharma"
                className="w-8 h-8 rounded-full object-cover border border-emerald-500/40"
              />
              <span className="text-sm font-bold text-slate-200 group-hover:text-emerald-400 transition">
                {user?.name || 'Rahul Sharma'}
              </span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>

            <button
              onClick={logout}
              className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onOpenAuth('login')}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-[#1f2329] text-slate-200 text-xs font-bold hover:bg-[#2a2f38] transition"
            >
              <LogIn className="w-3.5 h-3.5 text-emerald-400" />
              <span>Log In</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
