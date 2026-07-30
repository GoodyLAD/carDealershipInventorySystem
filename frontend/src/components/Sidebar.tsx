import React from 'react';
import {
  LayoutDashboard,
  Car,
  FileText,
  Wrench,
  Settings,
  TrendingUp,
  PlusCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  currentView: 'showroom' | 'purchases' | 'documents' | 'service' | 'settings';
  onNavigate: (view: 'showroom' | 'purchases' | 'documents' | 'service' | 'settings') => void;
  onOpenAddVehicle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  onOpenAddVehicle,
}) => {
  const { isAdmin } = useAuth();

  const navItems = [
    { id: 'showroom', label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'purchases',
      label: isAdmin ? 'Garage Sales' : 'My Garage',
      icon: isAdmin ? TrendingUp : Car,
    },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'service', label: 'Service', icon: Wrench },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 vault-sidebar flex flex-col justify-between h-screen sticky top-0 z-30 hidden md:flex">
      <div>
        {/* Top Logo */}
        <div className="h-16 flex items-center space-x-3 px-6 border-b border-[#1f2329]">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Car className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="font-extrabold text-white tracking-wider text-lg">CAR VAULT</span>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as any)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? 'bg-[#1f2329] text-white border-l-4 border-emerald-500 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-[#191c21]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Admin Quick Action */}
      {isAdmin && onOpenAddVehicle && (
        <div className="p-4 border-t border-[#1f2329]">
          <button
            onClick={onOpenAddVehicle}
            className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-lg shadow-emerald-900/30"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Vehicle (Admin)</span>
          </button>
        </div>
      )}
    </aside>
  );
};
