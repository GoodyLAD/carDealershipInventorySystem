import React, { useState } from 'react';
import { PurchaseOrder } from '../types/vehicle';
import { formatRupee } from '../utils/currency';
import {
  FileText,
  ShieldCheck,
  Download,
  Eye,
  CheckCircle2,
  X,
  Car,
  Sparkles,
} from 'lucide-react';

interface PurchasedCarsPageProps {
  orders: PurchaseOrder[];
  onBackToShowroom?: () => void;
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

  if (!orders || orders.length === 0) {
    return (
      <div className="p-6 sm:p-8">
        <div className="vault-card p-12 text-center my-8 max-w-xl mx-auto border border-[#1f2329] space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
            <Car className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">Your Garage is Empty</h3>
            <p className="text-slate-400 text-sm mt-1">
              You haven't purchased any vehicles yet. Explore our live showroom catalog to buy your dream vehicle and access its verified RTO legal papers here!
            </p>
          </div>

          {onBackToShowroom && (
            <button
              onClick={onBackToShowroom}
              className="mt-4 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-lg shadow-emerald-900/30"
            >
              Explore Showroom Catalog
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 space-y-8">
      
      {/* Top Header */}
      <div>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
          YOUR DIGITAL GARAGE
        </span>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {orders[0].make} {orders[0].model.split(' ')[0]} {orders[0].model.split(' ')[1] || ''}{' '}
            <span className="text-slate-400 font-normal">| Buyer Garage</span>
          </h1>
          <span className="text-xs text-slate-400 font-medium">
            Vehicles: <strong className="text-white">{orders.length}</strong> | Documents Verified:{' '}
            <strong className="text-emerald-400">4</strong>
          </span>
        </div>
      </div>

      {/* Main 2-Column Section per Purchased Order */}
      {orders.map((order) => (
        <div key={order.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Vehicle Details, Hero Image & Specifications */}
          <div className="lg:col-span-6 vault-card vault-card-accent p-6 space-y-6">
            
            {/* Title & Status */}
            <div>
              <h2 className="text-xl font-bold text-white">{order.make} {order.model}</h2>
              <div className="flex items-center space-x-4 text-xs mt-1">
                <span className="text-slate-400">Purchased: {order.purchaseDate}</span>
                <span className="text-slate-400">
                  Status: <strong className="text-emerald-400 font-bold uppercase">DELIVERED</strong>
                </span>
              </div>
            </div>

            {/* Hero Image & Thumbnail */}
            <div className="relative rounded-xl overflow-hidden h-64 bg-slate-950 border border-[#1f2329]">
              <img
                src={
                  order.imageUrl ||
                  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'
                }
                alt={`${order.make} ${order.model}`}
                className="w-full h-full object-cover"
              />

              {/* Small Thumbnail Preview Box at Bottom Left */}
              <div className="absolute bottom-3 left-3 w-16 h-16 rounded-xl border border-white/40 overflow-hidden shadow-2xl bg-black">
                <img
                  src={
                    order.imageUrl ||
                    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'
                  }
                  alt="Thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Price Tag Right */}
              <div className="absolute bottom-3 right-4 text-right">
                <span className="text-[10px] text-slate-300 font-semibold block uppercase tracking-wider">
                  TOTAL PAID AMOUNT:
                </span>
                <span className="text-3xl font-black text-white tracking-tight">
                  {formatRupee(order.pricePaid)}
                </span>
              </div>
            </div>

            {/* Technical Specifications Grid (6-cell thin border grid) */}
            <div>
              <h3 className="text-xs font-bold text-slate-300 mb-2">Technical Specifications</h3>
              
              <div className="grid grid-cols-3 gap-0 border border-[#1f2329] rounded-xl overflow-hidden text-xs">
                
                <div className="p-3 border-r border-b border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Engine</span>
                  <span className="font-semibold text-slate-200">{order.specs.engine}</span>
                </div>

                <div className="p-3 border-r border-b border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Power</span>
                  <span className="font-semibold text-slate-200">150 bhp @ 5000 rpm</span>
                </div>

                <div className="p-3 border-b border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Torque</span>
                  <span className="font-semibold text-slate-200">320 Nm @ 1500-3000 rpm</span>
                </div>

                <div className="p-3 border-r border-b border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Transmission</span>
                  <span className="font-semibold text-slate-200">{order.specs.transmission}</span>
                </div>

                <div className="p-3 border-r border-b border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Drivetrain</span>
                  <span className="font-semibold text-slate-200">4WD with MLD & BLD</span>
                </div>

                <div className="p-3 border-b border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Mileage</span>
                  <span className="font-semibold text-slate-200">{order.specs.mileage}</span>
                </div>

                <div className="p-3 border-r border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Color</span>
                  <span className="font-semibold text-slate-200">Rocky Beige</span>
                </div>

                <div className="p-3 border-r border-[#1f2329] bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Fuel</span>
                  <span className="font-semibold text-slate-200">{order.specs.fuelType}</span>
                </div>

                <div className="p-3 bg-[#16181c]">
                  <span className="text-slate-400 block text-[11px]">Seating</span>
                  <span className="font-semibold text-slate-200">{order.specs.seatingCapacity} Seater</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Legal Documentation Vault (2x2 Grid) */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
              LEGAL DOCUMENTATION VAULT
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: RC Smartcard */}
              <div className="vault-card p-4 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                    <FileText className="w-5 h-5" />
                    <h4 className="text-xs font-bold text-white">RTO Registration Certificate (RC)</h4>
                  </div>
                  <p className="text-xs font-semibold text-slate-300">{order.registrationNumber}</p>
                  <p className="text-[11px] text-slate-400">Issued: {order.purchaseDate}</p>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'RTO Registration Certificate (RC)',
                          type: 'RC',
                          order,
                        })
                      }
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>VIEW RC</span>
                    </button>
                    <button
                      onClick={() => alert('Downloading Registration Certificate PDF...')}
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>DOWNLOAD PDF</span>
                    </button>
                  </div>

                  <div className="vault-badge-verified py-1.5 px-3 rounded-lg text-xs font-bold text-center flex items-center justify-center space-x-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>RTO VERIFIED</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Motor Insurance */}
              <div className="vault-card p-4 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                    <FileText className="w-5 h-5" />
                    <h4 className="text-xs font-bold text-white">Motor Insurance Policy (PDF)</h4>
                  </div>
                  <p className="text-xs font-semibold text-slate-300">HDFC ERGO</p>
                  <p className="text-[11px] text-slate-400">Valid till: Oct 2025</p>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'Motor Insurance Policy Document',
                          type: 'INSURANCE',
                          order,
                        })
                      }
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>VIEW POLICY</span>
                    </button>
                    <button
                      onClick={() => alert('Downloading Insurance Policy...')}
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>DOWNLOAD</span>
                    </button>
                  </div>

                  <div className="vault-badge-verified py-1.5 px-3 rounded-lg text-xs font-bold text-center flex items-center justify-center space-x-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>RTO VERIFIED</span>
                  </div>
                </div>
              </div>

              {/* Card 3: GST Tax Invoice */}
              <div className="vault-card p-4 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                    <FileText className="w-5 h-5" />
                    <h4 className="text-xs font-bold text-white">GST Tax Invoice</h4>
                  </div>
                  <p className="text-xs font-semibold text-slate-300">Inv #{order.invoiceNumber}</p>
                  <p className="text-[11px] text-slate-400">Date: {order.purchaseDate}</p>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'GST Tax Invoice',
                          type: 'INVOICE',
                          order,
                        })
                      }
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>VIEW INVOICE</span>
                    </button>
                    <button
                      onClick={() => alert('Downloading Tax Invoice...')}
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>DOWNLOAD</span>
                    </button>
                  </div>

                  <div className="vault-badge-verified py-1.5 px-3 rounded-lg text-xs font-bold text-center flex items-center justify-center space-x-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>RTO VERIFIED</span>
                  </div>
                </div>
              </div>

              {/* Card 4: Form 29/30 NOC */}
              <div className="vault-card p-4 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                    <FileText className="w-5 h-5" />
                    <h4 className="text-xs font-bold text-white">Form 29/30 NOC Transfer Papers</h4>
                  </div>
                  <p className="text-xs font-semibold text-slate-300">Transfer of Ownership</p>
                  <p className="text-[11px] text-slate-400">Status: Processed</p>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() =>
                        setSelectedDoc({
                          title: 'Form 29/30 NOC Transfer Papers',
                          type: 'NOC',
                          order,
                        })
                      }
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>VIEW FORMS</span>
                    </button>
                    <button
                      onClick={() => alert('Downloading NOC Transfer Papers...')}
                      className="vault-btn-outline py-1.5 px-2 text-[11px] font-bold rounded-lg uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <span>DOWNLOAD</span>
                    </button>
                  </div>

                  <div className="vault-badge-verified py-1.5 px-3 rounded-lg text-xs font-bold text-center flex items-center justify-center space-x-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>RTO VERIFIED</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      ))}

      {/* Interactive Modal Viewer */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="vault-card w-full max-w-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1f2329] text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-6 border-b border-[#1f2329] pb-4">
              <FileText className="w-6 h-6 text-emerald-400" />
              <div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">
                  GOVERNMENT RTO DOCUMENT VAULT
                </span>
                <h3 className="text-lg font-bold text-white">{selectedDoc.title}</h3>
              </div>
            </div>

            <div className="bg-[#121417] rounded-xl p-6 border border-[#1f2329] font-mono text-xs space-y-4 text-slate-300">
              <div className="flex justify-between items-center border-b border-[#1f2329] pb-3">
                <span className="font-bold text-emerald-400 text-sm">MINISTRY OF ROAD TRANSPORT & HIGHWAYS</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">RTO STAMP VERIFIED</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-500 block text-[10px]">REGISTERED OWNER</span>
                  <span className="font-bold text-white">Rajesh Sharma</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">REGISTRATION NO.</span>
                  <span className="font-bold text-emerald-400">{selectedDoc.order.registrationNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">VEHICLE MODEL</span>
                  <span className="font-bold text-white">{selectedDoc.order.make} {selectedDoc.order.model}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">TOTAL PAID AMOUNT</span>
                  <span className="font-bold text-emerald-400">{formatRupee(selectedDoc.order.pricePaid)}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#16181c] border border-[#1f2329] text-[11px] leading-relaxed text-slate-400">
                Official RTO electronic record confirming full title transfer and clearance of road tax and insurance.
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 rounded-xl bg-[#1f2329] text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading ${selectedDoc.title} PDF...`);
                  setSelectedDoc(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-emerald-900/30"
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
