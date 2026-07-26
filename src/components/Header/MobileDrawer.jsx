import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, ChevronRight, Home, ShoppingBag, Heart, ArrowRightLeft, User, Phone, HelpCircle, Cpu } from 'lucide-react';
import { categories } from '../../data/categories';
import { useSearch } from '../../context/SearchContext';
import { useAuth } from '../../context/AuthContext';

export default function MobileDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useSearch();
  const { user, openAuthModal, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' or 'categories'

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  const handleNavClick = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col z-10"
          >
            {/* Header */}
            <div className="p-4 bg-purple-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-white text-purple-700 flex items-center justify-center font-bold shadow-xs shrink-0">
                  <Cpu size={18} />
                </div>
                <span className="font-heading text-xl font-extrabold tracking-tight text-white">
                  Device<span className="text-amber-400">Hub</span>
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-purple-800 transition cursor-pointer"
                aria-label="Close Mobile Menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Mobile Search Input */}
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-3 pr-9 py-2 rounded-xl text-xs border border-gray-200 bg-white focus:outline-none focus:border-purple-600"
                />
                <button type="submit" className="absolute right-2 text-purple-600 cursor-pointer">
                  <Search size={16} />
                </button>
              </form>
            </div>

            {/* Account Quick Action */}
            <div className="px-4 py-3 bg-purple-50/60 border-b border-purple-100">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-black flex items-center justify-center">
                      {user.avatar || 'JD'}
                    </div>
                    <div>
                      <span className="font-bold text-gray-900 block">{user.name}</span>
                      <span className="text-[10px] text-gray-500">{user.email}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => { onClose(); signOut(); }}
                    className="text-[11px] font-bold text-red-600 hover:underline cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { onClose(); openAuthModal('signin'); }}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs py-2 rounded-xl transition cursor-pointer text-center"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => { onClose(); openAuthModal('signup'); }}
                    className="flex-1 bg-white hover:bg-gray-100 text-purple-700 font-bold text-xs py-2 rounded-xl border border-purple-200 transition cursor-pointer text-center"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>

            {/* Tabs Switcher */}
            <div className="flex border-b border-gray-200 text-xs font-bold text-gray-600 uppercase">
              <button
                onClick={() => setActiveTab('menu')}
                className={`flex-1 py-3 border-b-2 text-center transition cursor-pointer ${
                  activeTab === 'menu' ? 'border-purple-600 text-purple-600 bg-purple-50/50' : 'border-transparent'
                }`}
              >
                Menu
              </button>
              <button
                onClick={() => setActiveTab('categories')}
                className={`flex-1 py-3 border-b-2 text-center transition cursor-pointer ${
                  activeTab === 'categories' ? 'border-purple-600 text-purple-600 bg-purple-50/50' : 'border-transparent'
                }`}
              >
                Categories
              </button>
            </div>

            {/* Content List */}
            <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
              {activeTab === 'menu' ? (
                <div className="flex flex-col gap-2 font-medium text-sm text-gray-800">
                  <button onClick={() => handleNavClick('/')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 hover:text-purple-600 text-left cursor-pointer">
                    <Home size={18} /> Home
                  </button>
                  <button onClick={() => handleNavClick('/shop')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 hover:text-purple-600 text-left cursor-pointer">
                    <ShoppingBag size={18} /> Shop Products
                  </button>
                  <button onClick={() => handleNavClick('/wishlist')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 hover:text-purple-600 text-left cursor-pointer">
                    <Heart size={18} /> Wishlist
                  </button>
                  <button onClick={() => handleNavClick('/compare')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 hover:text-purple-600 text-left cursor-pointer">
                    <ArrowRightLeft size={18} /> Compare Items
                  </button>
                  <button onClick={() => handleNavClick('/account')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 hover:text-purple-600 text-left cursor-pointer">
                    <User size={18} /> My Account
                  </button>
                  <button onClick={() => handleNavClick('/blog')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 hover:text-purple-600 text-left cursor-pointer">
                    <HelpCircle size={18} /> Articles & Guides
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleNavClick(`/category/${cat.slug}`)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 hover:text-purple-600 text-xs font-semibold text-gray-700 transition cursor-pointer"
                    >
                      <span>{cat.name}</span>
                      <ChevronRight size={14} className="text-gray-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Contact */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex flex-col gap-1">
              <span className="font-bold text-gray-900">Need Help?</span>
              <span className="flex items-center gap-1"><Phone size={12} /> Call: (686) 492-1041</span>
              <span>Email: support@devicehub.com</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
