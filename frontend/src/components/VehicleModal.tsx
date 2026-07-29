import React, { useState, useEffect } from 'react';
import { Vehicle } from '../types/vehicle';
import { X, Car, DollarSign, Package, Calendar, Image, FileText } from 'lucide-react';

interface VehicleModalProps {
  isOpen: boolean;
  vehicle: Vehicle | null; // null for add mode, vehicle object for edit mode
  onClose: () => void;
  onSave: (data: Partial<Vehicle>) => Promise<void>;
}

export const VehicleModal: React.FC<VehicleModalProps> = ({
  isOpen,
  vehicle,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    make: '',
    model: '',
    category: 'Sedan',
    year: new Date().getFullYear(),
    price: 0,
    quantity: 1,
    imageUrl: '',
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (vehicle) {
      setFormData({
        make: vehicle.make,
        model: vehicle.model,
        category: vehicle.category,
        year: vehicle.year,
        price: vehicle.price,
        quantity: vehicle.quantity,
        imageUrl: vehicle.imageUrl || '',
        description: vehicle.description || '',
      });
    } else {
      setFormData({
        make: '',
        model: '',
        category: 'Sedan',
        year: new Date().getFullYear(),
        price: 35000,
        quantity: 5,
        imageUrl: '',
        description: '',
      });
    }
    setError(null);
  }, [vehicle, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.make || !formData.model || !formData.category) {
      setError('Make, model, and category are required.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await onSave(formData);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save vehicle details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="glass-modal w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-700/60 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 rounded-2xl bg-brand-500/20 text-brand-accent">
            <Car className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              {vehicle ? 'Edit Vehicle Inventory' : 'Add New Vehicle to Inventory'}
            </h2>
            <p className="text-xs text-slate-400">Fill in vehicle specs, pricing, and stock details</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Make */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Make / Manufacturer</label>
              <input
                type="text"
                required
                value={formData.make}
                onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                placeholder="e.g. Porsche, Tesla, BMW"
                className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-100 placeholder-slate-500"
              />
            </div>

            {/* Model */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Vehicle Model</label>
              <input
                type="text"
                required
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                placeholder="e.g. Taycan Cross Turismo"
                className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-100 placeholder-slate-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-200 cursor-pointer"
              >
                <option value="Sedan" className="bg-dark-900">Sedan</option>
                <option value="Electric" className="bg-dark-900">Electric</option>
                <option value="SUV" className="bg-dark-900">SUV</option>
                <option value="Sports" className="bg-dark-900">Sports</option>
                <option value="Truck" className="bg-dark-900">Truck</option>
                <option value="Luxury" className="bg-dark-900">Luxury</option>
              </select>
            </div>

            {/* Year */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Model Year</label>
              <input
                type="number"
                required
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value, 10) })}
                className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-100"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Price ($)</label>
              <input
                type="number"
                required
                min="0"
                step="100"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-100"
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Stock Quantity</label>
              <input
                type="number"
                required
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value, 10) })}
                className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-100"
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Image URL</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-100 placeholder-slate-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Specs</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe performance, trim features, trim level..."
              className="w-full py-2.5 px-3 rounded-xl glass-input text-sm text-slate-100 placeholder-slate-500"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white text-sm font-bold shadow-lg shadow-brand-500/20 transition"
            >
              {loading ? 'Saving...' : vehicle ? 'Update Vehicle' : 'Add Vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
