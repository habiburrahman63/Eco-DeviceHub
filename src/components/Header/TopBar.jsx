import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, HelpCircle, ChevronDown, Globe } from 'lucide-react';

export default function TopBar() {
  const [currency, setCurrency] = useState('USD');
  const [language, setLanguage] = useState('EN');

  return (
    <div className="bg-[#111111] text-gray-300 text-xs py-2 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
        
        {/* Left Notice */}
        <div className="flex items-center gap-2 text-gray-300 font-medium">
          <span className="bg-purple-600/30 text-purple-300 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border border-purple-500/30">
            PROMO
          </span>
          <span>FREE SHIPPING FOR ALL ORDERS OF $1200</span>
        </div>

        {/* Right Links & Selectors */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-4 text-gray-400">
            <Link to="/blog" className="hover:text-white transition">Blog</Link>
            <Link to="/about" className="hover:text-white transition">About Us</Link>
            <Link to="/contact" className="hover:text-white transition">Contact Us</Link>
            <Link to="/faq" className="hover:text-white transition flex items-center gap-1">
              <HelpCircle size={13} /> FAQs
            </Link>
          </nav>

          <div className="flex items-center gap-4 border-l border-gray-800 pl-4">
            {/* Language Selector */}
            <div className="relative group cursor-pointer flex items-center gap-1 text-gray-300 hover:text-white">
              <Globe size={13} />
              <span>{language}</span>
              <ChevronDown size={12} />
              <div className="absolute top-full right-0 mt-1 hidden group-hover:block bg-white text-gray-800 shadow-lg rounded-md py-1 border border-gray-100 min-w-[80px] z-50">
                <button onClick={() => setLanguage('EN')} className="w-full text-left px-3 py-1 text-xs hover:bg-purple-50 hover:text-purple-600 font-medium cursor-pointer">English</button>
                <button onClick={() => setLanguage('ES')} className="w-full text-left px-3 py-1 text-xs hover:bg-purple-50 hover:text-purple-600 font-medium cursor-pointer">Español</button>
                <button onClick={() => setLanguage('FR')} className="w-full text-left px-3 py-1 text-xs hover:bg-purple-50 hover:text-purple-600 font-medium cursor-pointer">Français</button>
              </div>
            </div>

            {/* Currency Selector */}
            <div className="relative group cursor-pointer flex items-center gap-1 text-gray-300 hover:text-white font-semibold">
              <span>{currency === 'USD' ? '$ USD' : '€ EUR'}</span>
              <ChevronDown size={12} />
              <div className="absolute top-full right-0 mt-1 hidden group-hover:block bg-white text-gray-800 shadow-lg rounded-md py-1 border border-gray-100 min-w-[80px] z-50">
                <button onClick={() => setCurrency('USD')} className="w-full text-left px-3 py-1 text-xs hover:bg-purple-50 hover:text-purple-600 font-medium cursor-pointer">$ USD</button>
                <button onClick={() => setCurrency('EUR')} className="w-full text-left px-3 py-1 text-xs hover:bg-purple-50 hover:text-purple-600 font-medium cursor-pointer">€ EUR</button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
