import React, { useState } from 'react';
import { Vehicle } from '../types/vehicle';
import { useAuth } from '../context/AuthContext';
import { isAvailableInStock } from '../utils/stock';
import { formatRupee } from '../utils/currency';
import { ShoppingBag, Edit3, Trash2, RefreshCw, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onPurchase: (vehicle: Vehicle) => Promise<void>;
  onEdit?: (vehicle: Vehicle) => void;
  onDelete?: (vehicle: Vehicle) => void;
  onRestock?: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onPurchase,
  onEdit,
  onDelete,
  onRestock,
}) => {
  const { isAuthenticated, isAdmin } = useAuth();
  const [isBuying, setIsBuying] = useState(false);
  const [justPurchased, setJustPurchased] = useState(false);

  const isStockAvailable = isAvailableInStock(vehicle.quantity);
  const isOutOfStock = !isStockAvailable;

  const handlePurchaseClick = async () => {
    if (isOutOfStock || isBuying) return;
    setIsBuying(true);
    try {
      await onPurchase(vehicle);
      setJustPurchased(true);
      setTimeout(() => setJustPurchased(false), 2500);
    } catch (err) {
      console.error(err);
    } finally {
      setIsBuying(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between group hover:border-brand-500/40 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10">
      
      {/* Top Image Banner */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950">
        <img
          src={
            vehicle.imageUrl ||
            'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'
          }
          alt={`${vehicle.make} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-80" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-xs font-semibold text-brand-accent flex items-center space-x-1">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span>{vehicle.category}</span>
        </div>

        {/* Stock Level Badge */}
        <div className="absolute top-3 right-3">
          {isOutOfStock ? (
            <span className="px-3 py-1 rounded-full bg-rose-500/20 backdrop-blur-md border border-rose-500/40 text-xs font-bold text-rose-400 flex items-center space-x-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Out of Stock</span>
            </span>
          ) : vehicle.quantity <= 2 ? (
            <span className="px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-500/40 text-xs font-bold text-amber-300">
              Only {vehicle.quantity} Left
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/40 text-xs font-bold text-emerald-400">
              {vehicle.quantity} in Stock
            </span>
          )}
        </div>

        {/* Price Tag in Indian Rupees */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs text-slate-300 block font-medium">Ex-Showroom Price</span>
          <span className="text-2xl font-extrabold text-white tracking-tight">
            {formatRupee(vehicle.price)}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider text-brand-500">{vehicle.make}</span>
            <span>{vehicle.year} Model</span>
          </div>

          <h3 className="text-lg font-bold text-slate-100 group-hover:text-brand-accent transition-colors mb-2">
            {vehicle.model}
          </h3>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
            {vehicle.description || 'No description provided.'}
          </p>
        </div>

        {/* Action Controls */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col space-y-2">
          
          {/* Purchase Button */}
          <button
            onClick={handlePurchaseClick}
            disabled={isOutOfStock || isBuying || !isAuthenticated}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition-all duration-200 ${
              isOutOfStock
                ? 'bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-700/40'
                : !isAuthenticated
                ? 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                : justPurchased
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                : 'bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white shadow-lg shadow-brand-500/20 transform hover:-translate-y-0.5 active:translate-y-0'
            }`}
          >
            {justPurchased ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Purchased!</span>
              </>
            ) : isBuying ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing Order...</span>
              </>
            ) : isOutOfStock ? (
              <span>Out of Stock</span>
            ) : !isAuthenticated ? (
              <span>Log in to Purchase</span>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Buy Now ({formatRupee(vehicle.price)})</span>
              </>
            )}
          </button>

          {/* Admin Management Controls */}
          {isAdmin && (
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/60">
              <button
                onClick={() => onEdit && onEdit(vehicle)}
                className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center justify-center space-x-1 border border-slate-700/60 transition-colors"
                title="Edit Vehicle"
              >
                <Edit3 className="w-3.5 h-3.5 text-blue-400" />
                <span>Edit</span>
              </button>

              <button
                onClick={() => onRestock && onRestock(vehicle)}
                className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center justify-center space-x-1 border border-slate-700/60 transition-colors"
                title="Restock Inventory"
              >
                <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                <span>Restock</span>
              </button>

              <button
                onClick={() => onDelete && onDelete(vehicle)}
                className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 hover:text-rose-300 text-slate-300 text-xs font-medium flex items-center justify-center space-x-1 border border-slate-700/60 transition-colors"
                title="Delete Vehicle"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
