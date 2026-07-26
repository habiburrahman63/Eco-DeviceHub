import React from 'react';
import { ShieldCheck, Truck, Headphones, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-8 md:p-16 rounded-3xl text-center shadow-xl">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-300">About DeviceHub Electronics</span>
          <h1 className="text-3xl md:text-5xl font-heading font-black mt-2">
            The Premier Destination for High-Performance Tech
          </h1>
          <p className="text-xs sm:text-sm text-purple-200 mt-4 max-w-2xl mx-auto leading-relaxed">
            Founded with a vision to streamline consumer technology procurement, DeviceHub brings original flagships, laptops, smart home displays, and professional audio directly from certified manufacturer hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs text-center space-y-2">
            <Truck size={32} className="mx-auto text-purple-600" />
            <h3 className="font-bold text-gray-900 text-sm">Express Global Delivery</h3>
            <p className="text-xs text-gray-500">Same-day dispatch for orders before 3:00 PM with real-time tracking.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs text-center space-y-2">
            <ShieldCheck size={32} className="mx-auto text-purple-600" />
            <h3 className="font-bold text-gray-900 text-sm">Certified Genuine</h3>
            <p className="text-xs text-gray-500">100% authentic devices with original factory seals and serial numbers.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs text-center space-y-2">
            <Award size={32} className="mx-auto text-purple-600" />
            <h3 className="font-bold text-gray-900 text-sm">2 Year Warranty</h3>
            <p className="text-xs text-gray-500">Comprehensive hardware coverage and hassle-free replacements.</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs text-center space-y-2">
            <Headphones size={32} className="mx-auto text-purple-600" />
            <h3 className="font-bold text-gray-900 text-sm">24/7 Tech Support</h3>
            <p className="text-xs text-gray-500">Dedicated hardware engineers available to guide setup and troubleshooting.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
