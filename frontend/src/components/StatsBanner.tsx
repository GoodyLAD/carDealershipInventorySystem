import React from 'react';
import { Vehicle } from '../types/vehicle';
import { formatRupee } from '../utils/currency';
import { Car, AlertTriangle, Layers, IndianRupee } from 'lucide-react';

interface StatsBannerProps {
  vehicles: Vehicle[];
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ vehicles }) => {
  const totalStock = vehicles.reduce((sum, v) => sum + v.quantity, 0);
  const lowStockCount = vehicles.filter((v) => v.quantity <= 2).length;
  const categoriesCount = new Set(vehicles.map((v) => v.category)).size;
  const avgPrice =
    vehicles.length > 0
      ? Math.round(vehicles.reduce((sum, v) => sum + v.price, 0) / vehicles.length)
      : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      
      {/* Total Units */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-brand-500/10 text-brand-accent border border-brand-500/30">
          <Car className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs text-slate-400 font-medium block">Total Fleet Stock</span>
          <span className="text-xl sm:text-2xl font-extrabold text-white">{totalStock} Units</span>
        </div>
      </div>

      {/* Categories */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs text-slate-400 font-medium block">Active Segments</span>
          <span className="text-xl sm:text-2xl font-extrabold text-white">{categoriesCount} Categories</span>
        </div>
      </div>

      {/* Average Price */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
          <IndianRupee className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs text-slate-400 font-medium block">Average Ex-Showroom</span>
          <span className="text-lg sm:text-xl font-extrabold text-white">{formatRupee(avgPrice)}</span>
        </div>
      </div>

      {/* Low Stock Warning */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs text-slate-400 font-medium block">Stock Alerts</span>
          <span className="text-xl sm:text-2xl font-extrabold text-white">{lowStockCount} Models Low</span>
        </div>
      </div>
    </div>
  );
};
