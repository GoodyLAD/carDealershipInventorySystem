import React from 'react';
import { Vehicle } from '../types/vehicle';
import { Car, AlertTriangle, Layers, DollarSign } from 'lucide-react';

interface StatsBannerProps {
  vehicles: Vehicle[];
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ vehicles }) => {
  const totalCount = vehicles.length;
  const totalStock = vehicles.reduce((sum, v) => sum + v.quantity, 0);
  const lowStockCount = vehicles.filter((v) => v.quantity <= 2).length;
  const categories = Array.from(new Set(vehicles.map((v) => v.category))).length;
  const averagePrice = totalCount > 0 ? vehicles.reduce((sum, v) => sum + v.price, 0) / totalCount : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {/* Stat 1 */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-brand-500/10 text-brand-500 border border-brand-500/20">
          <Car className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-100">{totalStock}</div>
          <div className="text-xs font-medium text-slate-400">Total Units in Inventory</div>
        </div>
      </div>

      {/* Stat 2 */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-100">{categories}</div>
          <div className="text-xs font-medium text-slate-400">Active Categories</div>
        </div>
      </div>

      {/* Stat 3 */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-bold text-amber-400">{lowStockCount}</div>
          <div className="text-xs font-medium text-slate-400">Low/Out of Stock Alert</div>
        </div>
      </div>

      {/* Stat 4 */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <DollarSign className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-bold text-emerald-400">
            ${averagePrice > 0 ? (averagePrice / 1000).toFixed(1) + 'k' : '0'}
          </div>
          <div className="text-xs font-medium text-slate-400">Avg Vehicle Price</div>
        </div>
      </div>
    </div>
  );
};
