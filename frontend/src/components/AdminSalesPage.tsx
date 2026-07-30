import React, { useState } from 'react';
import { PurchaseOrder } from '../types/vehicle';
import { formatRupee } from '../utils/currency';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  Calendar,
  ShieldCheck,
  FileText,
  Search,
  Award,
  DollarSign,
  ChevronRight,
  Filter,
} from 'lucide-react';

interface AdminSalesPageProps {
  orders: PurchaseOrder[];
}

// Sample initial sales registry for Dealership Admin audit
const INITIAL_ADMIN_SALES: (PurchaseOrder & { customerName: string; customerEmail: string })[] = [
  {
    id: 'sale-1',
    vehicleId: 'v-2',
    make: 'Mahindra',
    model: 'Thar Roxx LX Petrol AT 4WD',
    category: 'SUV',
    year: 2023,
    pricePaid: 2249000,
    purchaseDate: '18 Oct 2023',
    invoiceNumber: 'TR2023101801',
    registrationNumber: 'MH02 FY 1988',
    chassisNumber: 'MA3KTHAR202399812',
    rcDocUrl: '#rc',
    insuranceUrl: '#ins',
    nocFormUrl: '#noc',
    salesReceiptUrl: '#inv',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    customerName: 'Rajesh Sharma',
    customerEmail: 'buyer@dealership.com',
    specs: {
      engine: '2.0L mStallion TGDi',
      transmission: '6-Speed Automatic',
      fuelType: 'Petrol',
      seatingCapacity: 5,
      mileage: '12.4 kmpl',
    },
  },
  {
    id: 'sale-2',
    vehicleId: 'v-1',
    make: 'Tata',
    model: 'Nexon EV Max',
    category: 'Electric',
    year: 2024,
    pricePaid: 1849000,
    purchaseDate: '04 Nov 2023',
    invoiceNumber: 'NX2023110408',
    registrationNumber: 'MH12 AB 4521',
    chassisNumber: 'MATATANEX20248819',
    rcDocUrl: '#rc',
    insuranceUrl: '#ins',
    nocFormUrl: '#noc',
    salesReceiptUrl: '#inv',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
    customerName: 'Ananya Roy',
    customerEmail: 'ananya.roy@example.com',
    specs: {
      engine: 'Permanent Magnet AC Motor',
      transmission: 'E-Drive Automatic',
      fuelType: 'EV Electric',
      seatingCapacity: 5,
      mileage: '453 km/charge',
    },
  },
  {
    id: 'sale-3',
    vehicleId: 'v-4',
    make: 'Mahindra',
    model: 'XUV700 AX7 Luxury',
    category: 'SUV',
    year: 2024,
    pricePaid: 2699000,
    purchaseDate: '15 Dec 2023',
    invoiceNumber: 'XU2023121590',
    registrationNumber: 'MH04 CK 9901',
    chassisNumber: 'MAMAHXUV20247731',
    rcDocUrl: '#rc',
    insuranceUrl: '#ins',
    nocFormUrl: '#noc',
    salesReceiptUrl: '#inv',
    imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800',
    customerName: 'Vikram Mehta',
    customerEmail: 'vikram.mehta@example.com',
    specs: {
      engine: '2.2L mHawk Diesel',
      transmission: '6-Speed Automatic',
      fuelType: 'Diesel',
      seatingCapacity: 7,
      mileage: '16.5 kmpl',
    },
  },
];

export const AdminSalesPage: React.FC<AdminSalesPageProps> = ({ orders }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Combine demo sales with new real-time purchases
  const combinedSales = [
    ...orders.map((o) => ({
      ...o,
      customerName: 'Rajesh Sharma (Verified Buyer)',
      customerEmail: 'buyer@dealership.com',
    })),
    ...INITIAL_ADMIN_SALES,
  ];

  const filteredSales = combinedSales.filter(
    (s) =>
      s.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalRevenue = combinedSales.reduce((sum, s) => sum + s.pricePaid, 0);
  const totalVehiclesSold = combinedSales.length;
  const avgSaleValue = Math.round(totalRevenue / (totalVehiclesSold || 1));

  // Monthly Sales Summary
  const monthlyStats = [
    { month: 'Oct 2023', salesCount: 1, revenue: 2249000 },
    { month: 'Nov 2023', salesCount: 1, revenue: 1849000 },
    { month: 'Dec 2023', salesCount: 1, revenue: 2699000 },
    { month: 'Jan 2024 (Live)', salesCount: orders.length, revenue: orders.reduce((s, o) => s + o.pricePaid, 0) },
  ];

  return (
    <div className="p-6 sm:p-8 space-y-8">
      
      {/* Top Header Banner */}
      <div>
        <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
          DEALERSHIP EXECUTIVE PORTAL
        </span>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Garage Sales & Customer Transactions Registry
          </h1>
          <span className="text-xs text-slate-400 font-medium">
            Total Sales Logged: <strong className="text-emerald-400">{totalVehiclesSold}</strong> | Audit Status:{' '}
            <strong className="text-emerald-400">RTO Compliant</strong>
          </span>
        </div>
      </div>

      {/* Top Key Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="vault-card p-5 border border-emerald-500/30 flex items-center space-x-4">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">Total Garage Sales Revenue</span>
            <span className="text-2xl font-black text-emerald-400">{formatRupee(totalRevenue)}</span>
          </div>
        </div>

        <div className="vault-card p-5 border border-[#1f2329] flex items-center space-x-4">
          <div className="p-3.5 rounded-xl bg-brand-500/10 text-brand-accent border border-brand-500/30">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">Vehicles Delivered to Buyers</span>
            <span className="text-2xl font-black text-white">{totalVehiclesSold} Units</span>
          </div>
        </div>

        <div className="vault-card p-5 border border-[#1f2329] flex items-center space-x-4">
          <div className="p-3.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">Average Deal Value</span>
            <span className="text-2xl font-black text-white">{formatRupee(avgSaleValue)}</span>
          </div>
        </div>

      </div>

      {/* Monthly Sales Breakdown Graph / Table */}
      <div className="vault-card p-6 space-y-4">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-emerald-400" />
          <span>Monthly Dealership Sales & Revenue Breakdown</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {monthlyStats.map((stat, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#121417] border border-[#1f2329] space-y-1">
              <span className="text-xs font-semibold text-slate-400 block">{stat.month}</span>
              <span className="text-lg font-extrabold text-white block">{formatRupee(stat.revenue)}</span>
              <span className="text-[11px] text-emerald-400 font-medium block">{stat.salesCount} Cars Delivered</span>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Customer Transactions Ledger Table */}
      <div className="vault-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Buyer Sales Registry & Legal Document Audit</span>
          </h3>

          {/* Search Table Bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter buyer or vehicle..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#121417] text-xs text-slate-200 placeholder-slate-500 border border-[#1f2329] focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Ledger Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1f2329] text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Vehicle Details</th>
                <th className="py-3 px-4">Buyer Info</th>
                <th className="py-3 px-4">Purchase Date</th>
                <th className="py-3 px-4">Invoice / Reg No.</th>
                <th className="py-3 px-4">Amount Paid</th>
                <th className="py-3 px-4 text-center">RTO Audit Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2329]">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-[#121417]/80 transition">
                  {/* Vehicle */}
                  <td className="py-3.5 px-4 font-bold text-white flex items-center space-x-3">
                    <img
                      src={sale.imageUrl}
                      alt={sale.model}
                      className="w-10 h-10 rounded-lg object-cover border border-[#1f2329]"
                    />
                    <div>
                      <span className="block text-slate-200">{sale.make} {sale.model}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{sale.category} • {sale.specs.engine}</span>
                    </div>
                  </td>

                  {/* Buyer */}
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-white block">{sale.customerName}</span>
                    <span className="text-[11px] text-slate-400 block">{sale.customerEmail}</span>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 text-slate-300 font-medium">
                    {sale.purchaseDate}
                  </td>

                  {/* Invoice & Reg */}
                  <td className="py-3.5 px-4 font-mono">
                    <span className="text-emerald-400 block font-semibold">{sale.invoiceNumber}</span>
                    <span className="text-amber-300 block text-[11px]">{sale.registrationNumber}</span>
                  </td>

                  {/* Amount Paid */}
                  <td className="py-3.5 px-4 font-extrabold text-emerald-400 text-sm">
                    {formatRupee(sale.pricePaid)}
                  </td>

                  {/* RTO Status */}
                  <td className="py-3.5 px-4 text-center">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                      ✔ RTO VERIFIED
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
