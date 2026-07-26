import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, CreditCard, ShieldCheck, Cpu } from 'lucide-react';
import { categories } from '../../data/categories';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-gray-400 text-xs border-t border-gray-800">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        
        {/* Col 1: Brand & Contact Info */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black shadow-md shadow-purple-600/30 group-hover:scale-105 transition-transform shrink-0">
              <Cpu size={20} />
            </div>
            <span className="font-heading text-2xl font-black text-white tracking-tight">
              Device<span className="text-purple-500">Hub</span>
            </span>
          </Link>

          <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
            DeviceHub — Your premier destination for authentic, high-grade electronics, smart appliances, flagship mobile devices, and gaming hardware with nationwide warranty.
          </p>

          <div className="flex flex-col gap-2.5 mt-2 text-gray-300">
            <div className="flex items-start gap-2">
              <MapPin size={15} className="text-purple-500 shrink-0 mt-0.5" />
              <span>1060 Cudahy Pl, San Diego, CA 92110</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={15} className="text-purple-500 shrink-0" />
              <span>(686) 492-1041</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={15} className="text-purple-500 shrink-0" />
              <span>support@devicehub.com</span>
            </div>
          </div>
        </div>

        {/* Col 2: Useful Links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
            Useful Links
          </h4>
          <ul className="flex flex-col gap-2.5">
            <li><Link to="/about" className="hover:text-purple-400 transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-purple-400 transition">Contact Us</Link></li>
            <li><Link to="/blog" className="hover:text-purple-400 transition">Blog & Tech News</Link></li>
            <li><Link to="/faq" className="hover:text-purple-400 transition">FAQs</Link></li>
            <li><Link to="/account" className="hover:text-purple-400 transition">My Account</Link></li>
            <li><Link to="/wishlist" className="hover:text-purple-400 transition">Saved Wishlist</Link></li>
          </ul>
        </div>

        {/* Col 3: Popular Categories */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
            Popular Categories
          </h4>
          <ul className="flex flex-col gap-2.5">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link to={`/category/${cat.slug}`} className="hover:text-purple-400 transition">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Customer Care & App Features */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
            Customer Care
          </h4>
          <ul className="flex flex-col gap-2.5">
            <li><Link to="/cart" className="hover:text-purple-400 transition">View Cart</Link></li>
            <li><Link to="/checkout" className="hover:text-purple-400 transition">Checkout</Link></li>
            <li><Link to="/compare" className="hover:text-purple-400 transition">Compare Products</Link></li>
            <li><span className="hover:text-purple-400 cursor-pointer">Shipping & Delivery</span></li>
            <li><span className="hover:text-purple-400 cursor-pointer">Terms & Conditions</span></li>
            <li><span className="hover:text-purple-400 cursor-pointer">Privacy Policy</span></li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright & Payment Badges */}
      <div className="border-t border-gray-800/80 py-6 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-500 text-xs">
            DeviceHub Store © 2026. All rights reserved.
          </div>

          <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
            <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded">VISA</span>
            <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded">Mastercard</span>
            <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded">Stripe</span>
            <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded">Apple Pay</span>
            <span className="bg-gray-900 border border-gray-800 px-2 py-1 rounded">G Pay</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
