import React, { useState } from 'react';
import { PurchaseOrder } from '../types/vehicle';
import { formatRupee } from '../utils/currency';
import {
  FileText,
  ShieldCheck,
  Download,
  Calendar,
  Sparkles,
  CheckCircle,
  Eye,
  ExternalLink,
  Car,
  X,
  Award,
  BookOpen,
} from 'lucide-react';

interface PurchasedCarsPageProps {
  orders: PurchaseOrder[];
  onBackToShowroom: () => void;
}

export const PurchasedCarsPage: React.FC<PurchasedCarsPageProps> = ({
  orders,
  onBackToShowroom,
}) => {
  const [selectedDoc, setSelectedDoc] = useState<{
    title: string;
    type: string;
    order: PurchaseOrder;
  } | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 tracking-widest uppercase mb-1">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Official Buyer Garage & Documentation Vault</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Purchased Vehicles & Legal Papers
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Access your car specifications, verified RTO ownership records, and downloadable tax invoices.
          </p>
        </div>

        <button
          onClick={onBackToShowroom}
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 transition flex items-center space-x-2"
        >
          <Car className="w-4 h-4 text-brand-accent" />
          <span>Back to Showroom</span>
        </button>
      </div>

      {/* Orders List */}
      {orders.length > 0 ? (
        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order.id}
              className="glass-card rounded-3xl overflow-hidden border border-slate-800 shadow-2xl p-6 sm:p-8 relative"
            >
              {/* Top Row: Car Image & Primary Info */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
                
                {/* Vehicle Thumbnail */}
                <div className="lg:col-span-4 relative rounded-2xl overflow-hidden bg-slate-950 h-56 border border-slate-800">
                  <img
                    src={
                      order.imageUrl ||
                      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'
                    }
                    alt={`${order.make} ${order.model}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/40 text-xs font-bold text-emerald-400 flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Verified Delivery</span>
                  </div>
                </div>

                {/* Car Details & Specifications Grid */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div>
                      <span className="text-xs font-bold text-brand-500 uppercase tracking-widest block">
                        {order.make} • {order.year} Edition
                      </span>
                      <h3 className="text-2xl font-extrabold text-white">{order.model}</h3>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-slate-400 block font-medium">Total Paid Amount</span>
                      <span className="text-2xl font-extrabold text-emerald-400">
                        {formatRupee(order.pricePaid)}
                      </span>
                    </div>
                  </div>

                  {/* Purchase Metadata */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 rounded-2xl p-4 border border-slate-800/60 text-xs">
                    <div>
                      <span className="text-slate-400 block mb-0.5">Purchase Date</span>
                      <span className="font-bold text-slate-200">{order.purchaseDate}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">Invoice No.</span>
                      <span className="font-mono font-bold text-brand-accent">{order.invoiceNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">RTO Registration No.</span>
                      <span className="font-mono font-bold text-amber-300">{order.registrationNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">Chassis / VIN</span>
                      <span className="font-mono font-bold text-slate-300 truncate block">{order.chassisNumber}</span>
                    </div>
                  </div>

                  {/* Specifications Grid */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Technical Specifications</span>
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400 block">Powertrain</span>
                        <span className="font-bold text-slate-200">{order.specs.engine}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400 block">Transmission</span>
                        <span className="font-bold text-slate-200">{order.specs.transmission}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400 block">Fuel Type</span>
                        <span className="font-bold text-slate-200">{order.specs.fuelType}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400 block">Seating</span>
                        <span className="font-bold text-slate-200">{order.specs.seatingCapacity} Seater</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-slate-400 block">Mileage / Range</span>
                        <span className="font-bold text-slate-200">{order.specs.mileage}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section: Legal Paperwork & Official Documents */}
              <div className="pt-6 border-t border-slate-800">
                <h4 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Legal Ownership & RTO Documents Vault</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  
                  {/* RC Smartcard */}
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition group">
                    <div className="flex items-center justify-between mb-2">
                      <FileText className="w-5 h-5 text-emerald-400" />
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300">
                        RTO Verified
                      </span>
                    </div>
                    <span className="text-xs font-bold text-white block">Registration Certificate (RC)</span>
                    <span className="text-[11px] text-slate-400 block mb-3">Form 23 • Govt. of India RTO</span>
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'RTO Registration Certificate (RC)',
                          type: 'RC',
                          order,
                        })
                      }
                      className="w-full py-1.5 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-center space-x-1 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View & Download RC</span>
                    </button>
                  </div>

                  {/* Insurance Policy */}
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition group">
                    <div className="flex items-center justify-between mb-2">
                      <ShieldCheck className="w-5 h-5 text-cyan-400" />
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300">
                        Active 3-Yr B2B
                      </span>
                    </div>
                    <span className="text-xs font-bold text-white block">Motor Insurance Policy</span>
                    <span className="text-[11px] text-slate-400 block mb-3">Zero-Dep Zero-Deductible Cover</span>
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'Comprehensive Insurance Policy Document',
                          type: 'INSURANCE',
                          order,
                        })
                      }
                      className="w-full py-1.5 px-3 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold flex items-center justify-center space-x-1 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Policy PDF</span>
                    </button>
                  </div>

                  {/* Tax Invoice & Receipt */}
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition group">
                    <div className="flex items-center justify-between mb-2">
                      <FileText className="w-5 h-5 text-amber-400" />
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300">
                        GST Paid (28%)
                      </span>
                    </div>
                    <span className="text-xs font-bold text-white block">Tax Invoice & Receipt</span>
                    <span className="text-[11px] text-slate-400 block mb-3">Official Sales Certificate</span>
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'Official GST Tax Invoice & Payment Receipt',
                          type: 'INVOICE',
                          order,
                        })
                      }
                      className="w-full py-1.5 px-3 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center justify-center space-x-1 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Invoice</span>
                    </button>
                  </div>

                  {/* NOC & Transfer Papers */}
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 transition group">
                    <div className="flex items-center justify-between mb-2">
                      <Download className="w-5 h-5 text-brand-accent" />
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-accent">
                        Form 29 & 30
                      </span>
                    </div>
                    <span className="text-xs font-bold text-white block">RTO NOC & Transfer</span>
                    <span className="text-[11px] text-slate-400 block mb-3">Ownership Transfer Forms</span>
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'RTO Transfer of Ownership & NOC Forms',
                          type: 'NOC',
                          order,
                        })
                      }
                      className="w-full py-1.5 px-3 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-accent text-xs font-semibold flex items-center justify-center space-x-1 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View NOC Forms</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 my-8">
          <Car className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-200 mb-2">No Purchased Vehicles Yet</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">
            You haven't placed any vehicle orders yet. Browse our live catalog to buy your dream vehicle.
          </p>
          <button
            onClick={onBackToShowroom}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent hover:from-brand-500 hover:to-cyan-400 text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition"
          >
            Explore Showroom Catalog
          </button>
        </div>
      )}

      {/* Document Viewer Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="glass-modal w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-700/60 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-6 border-b border-slate-800 pb-4">
              <div className="p-3 rounded-2xl bg-brand-500/10 border border-brand-500/30 text-brand-accent">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-brand-500 uppercase tracking-widest block">
                  Official Legal Document Preview
                </span>
                <h3 className="text-lg font-bold text-white">{selectedDoc.title}</h3>
              </div>
            </div>

            {/* Document Content Box */}
            <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 font-mono text-xs space-y-4 text-slate-300">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <span className="font-bold text-brand-accent text-sm">GOVERNMENT OF INDIA • MINISTRY OF ROAD TRANSPORT</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">STAMP VERIFIED</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-500 block text-[10px]">OWNER NAME</span>
                  <span className="font-bold text-white">Rajesh Sharma</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">REGISTRATION NO.</span>
                  <span className="font-bold text-amber-300">{selectedDoc.order.registrationNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">VEHICLE MAKE & MODEL</span>
                  <span className="font-bold text-white">{selectedDoc.order.make} {selectedDoc.order.model}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">TRANSACTION AMOUNT</span>
                  <span className="font-bold text-emerald-400">{formatRupee(selectedDoc.order.pricePaid)}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">CHASSIS / VIN NO.</span>
                  <span className="font-bold text-slate-300">{selectedDoc.order.chassisNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">ENGINE / POWERTRAIN</span>
                  <span className="font-bold text-slate-300">{selectedDoc.order.specs.engine}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-[11px] leading-relaxed text-slate-400">
                This document serves as conclusive legal evidence of full ownership transfer for vehicle{' '}
                <strong className="text-white">{selectedDoc.order.make} {selectedDoc.order.model}</strong>. All applicable RTO road taxes, GST (28%), and 3-Year Comprehensive Insurance premiums have been settled in full.
              </div>

              <div className="flex justify-between items-end pt-4 border-t border-slate-800 text-[10px]">
                <div>
                  <span className="text-slate-500 block">DIGITAL SIGNATURE ID</span>
                  <span className="text-cyan-400 font-mono">DS-IN-2024-99827-XQ8</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 block">AUTHORIZED REGISTRAR</span>
                  <span className="text-slate-200 font-bold">State Transport Authority</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading ${selectedDoc.title} PDF...`);
                  setSelectedDoc(null);
                }}
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-brand-500/25"
              >
                <Download className="w-4 h-4" />
                <span>Download Official PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
