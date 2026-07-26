import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, ArrowRightLeft, Tag, Menu, ChevronDown, Cpu, Layers, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';
import { useSearch } from '../../context/SearchContext';
import { categories } from '../../data/categories';
import { useAuth } from '../../context/AuthContext';
import LiveSearch from './LiveSearch';

export default function MainHeader({ onOpenMobileDrawer }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems, subtotal, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { compareCount } = useCompare();
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useSearch();
  const { user, openAuthModal } = useAuth();

  const [isLiveSearchOpen, setIsLiveSearchOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categoryMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync selected category with URL if user lands on or navigates to shop/category pages
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const catParam = searchParams.get('category') || searchParams.get('cat');
    if (catParam) {
      const matched = categories.find(
        c => c.slug.toLowerCase() === catParam.toLowerCase() || c.id.toLowerCase() === catParam.toLowerCase() || c.name.toLowerCase() === catParam.toLowerCase()
      );
      if (matched) {
        setSelectedCategory(matched.name);
      } else {
        setSelectedCategory(catParam);
      }
    } else if (location.pathname.startsWith('/category/')) {
      const slug = location.pathname.replace('/category/', '');
      const matched = categories.find(c => c.slug.toLowerCase() === slug.toLowerCase() || c.id.toLowerCase() === slug.toLowerCase());
      if (matched) {
        setSelectedCategory(matched.name);
      }
    }
  }, [location.search, location.pathname, setSelectedCategory]);

  const handleCustomCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    setIsCategoryOpen(false);
    setIsLiveSearchOpen(false);

    if (categoryName === 'All Categories' || categoryName === 'all') {
      if (searchQuery.trim()) {
        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}&cat=All Categories`);
      } else {
        navigate('/shop');
      }
    } else {
      const matchedCat = categories.find(
        c => c.name.toLowerCase() === categoryName.toLowerCase() || c.slug.toLowerCase() === categoryName.toLowerCase() || c.id.toLowerCase() === categoryName.toLowerCase()
      );
      const catSlug = matchedCat ? matchedCat.slug : categoryName;

      if (searchQuery.trim()) {
        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}&cat=${encodeURIComponent(categoryName)}`);
      } else {
        navigate(`/shop?category=${encodeURIComponent(catSlug)}`);
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsLiveSearchOpen(false);
    setIsCategoryOpen(false);
    const q = searchQuery.trim();
    const matchedCat = categories.find(
      c => c.name.toLowerCase() === selectedCategory.toLowerCase() || c.slug.toLowerCase() === selectedCategory.toLowerCase()
    );

    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}&cat=${encodeURIComponent(selectedCategory)}`);
    } else if (selectedCategory && selectedCategory !== 'All Categories' && selectedCategory !== 'all') {
      const catSlug = matchedCat ? matchedCat.slug : selectedCategory;
      navigate(`/shop?category=${encodeURIComponent(catSlug)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <div className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Mobile Menu Button + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileDrawer}
            className="lg:hidden p-2 text-gray-700 hover:text-purple-600 rounded-lg hover:bg-gray-100 transition cursor-pointer"
            aria-label="Open Mobile Menu"
          >
            <Menu size={24} />
          </button>

          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black shadow-md shadow-purple-600/30 group-hover:scale-105 transition-transform shrink-0">
              <Cpu size={20} />
            </div>
            <span className="font-heading text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 group-hover:text-purple-700 transition">
              Device<span className="text-purple-600 font-black">Hub</span>
            </span>
            <span className="hidden sm:inline-block bg-purple-100 text-purple-700 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider border border-purple-200">
              STORE
            </span>
          </Link>
        </div>

        {/* Mega Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-2xl relative">
          <form onSubmit={handleSearchSubmit} className="flex w-full rounded-full border-2 border-purple-600 bg-white shadow-xs focus-within:ring-2 focus-within:ring-purple-200 transition">
            
            {/* Custom Styled Category Dropdown */}
            <div className="relative border-r border-gray-200 bg-gray-50/90 rounded-l-full hover:bg-purple-50/60 transition flex items-center shrink-0" ref={categoryMenuRef}>
              <button
                type="button"
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold text-gray-800 hover:text-purple-700 transition cursor-pointer max-w-[170px]"
                aria-expanded={isCategoryOpen}
              >
                <Layers size={15} className="text-purple-600 shrink-0" />
                <span className="truncate">{selectedCategory || 'All Categories'}</span>
                <ChevronDown size={14} className={`text-gray-500 transition-transform duration-200 shrink-0 ${isCategoryOpen ? 'rotate-180 text-purple-600' : ''}`} />
              </button>

              {/* Custom Dropdown Popup Menu */}
              {isCategoryOpen && (
                <div className="absolute top-[calc(100%+8px)] left-0 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200/80 ring-1 ring-black/5 py-2.5 z-[100] animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-1.5 border-b border-gray-100 mb-1 flex items-center justify-between">
                    <span className="text-[10px] font-black tracking-wider text-gray-400 uppercase">Select Category</span>
                    <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">
                      {categories.length + 1} Options
                    </span>
                  </div>

                  <div className="max-h-72 overflow-y-auto custom-scrollbar px-1.5 space-y-0.5">
                    {/* Option: All Categories */}
                    <button
                      type="button"
                      onClick={() => handleCustomCategorySelect('All Categories')}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition text-left cursor-pointer ${
                        selectedCategory === 'All Categories' || !selectedCategory
                          ? 'bg-purple-600 text-white shadow-xs'
                          : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Cpu size={15} className={selectedCategory === 'All Categories' || !selectedCategory ? 'text-white' : 'text-purple-600'} />
                        <span>All Categories</span>
                      </div>
                      {(selectedCategory === 'All Categories' || !selectedCategory) && (
                        <Check size={14} className="text-white shrink-0" />
                      )}
                    </button>

                    {/* List of Categories */}
                    {categories.map((cat) => {
                      const isSelected = selectedCategory?.toLowerCase() === cat.name.toLowerCase() || selectedCategory?.toLowerCase() === cat.slug.toLowerCase();
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleCustomCategorySelect(cat.name)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition text-left cursor-pointer ${
                            isSelected
                              ? 'bg-purple-600 text-white font-bold shadow-xs'
                              : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                          }`}
                        >
                          <span className="truncate pr-2">{cat.name}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {cat.count && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                                isSelected ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-500'
                              }`}>
                                {cat.count}
                              </span>
                            )}
                            {isSelected && <Check size={14} className="text-white" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <input
              type="text"
              placeholder="Search for products, brands, or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsLiveSearchOpen(true)}
              className="flex-1 px-4 py-2 text-sm text-gray-900 focus:outline-none placeholder:text-gray-400"
            />

            {/* Search Button */}
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 flex items-center justify-center transition font-semibold cursor-pointer rounded-r-full"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </form>

          {/* Live Search Popup Overlay */}
          <LiveSearch isOpen={isLiveSearchOpen} onClose={() => setIsLiveSearchOpen(false)} />
        </div>

        {/* Action Icons Right */}
        <div className="flex items-center gap-3 sm:gap-5">
          
          {/* Deals Link */}
          <Link
            to="/shop?filter=sale"
            className="hidden xl:flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 bg-amber-50 border border-amber-200/80 px-2.5 py-1.5 rounded-full transition"
          >
            <Tag size={14} className="text-amber-500 fill-amber-200" />
            <span>Hot Deals</span>
          </Link>

          {/* Account */}
          {user ? (
            <Link
              to="/account"
              className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
                {user.avatar || 'JD'}
              </div>
              <div className="hidden md:flex flex-col text-left text-xs">
                <span className="text-gray-400 font-medium truncate max-w-[130px]">Hello, {user.name}</span>
                <span className="font-bold text-gray-900 group-hover:text-purple-600">My Account</span>
              </div>
            </Link>
          ) : (
            <button
              onClick={() => openAuthModal('signin')}
              className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition group cursor-pointer text-left"
              type="button"
            >
              <div className="p-2 rounded-full group-hover:bg-purple-50 transition">
                <User size={22} />
              </div>
              <div className="hidden md:flex flex-col text-left text-xs">
                <span className="text-gray-400 font-medium">Hello, Sign In</span>
                <span className="font-bold text-gray-900 group-hover:text-purple-600">My Account</span>
              </div>
            </button>
          )}

          {/* Compare */}
          <Link
            to="/compare"
            className="relative flex items-center text-gray-700 hover:text-purple-600 transition p-2 rounded-full hover:bg-purple-50"
            title="Compare Products"
          >
            <ArrowRightLeft size={22} />
            {compareCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white">
                {compareCount}
              </span>
            )}
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative flex items-center text-gray-700 hover:text-purple-600 transition p-2 rounded-full hover:bg-purple-50"
            title="Wishlist"
          >
            <Heart size={22} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 bg-purple-50 hover:bg-purple-100 text-purple-900 px-3 py-1.5 rounded-full border border-purple-200/80 transition group"
            aria-label="Open Shopping Cart"
          >
            <div className="relative">
              <ShoppingBag size={20} className="text-purple-700 group-hover:scale-110 transition" />
              <span className="absolute -top-1.5 -right-2 bg-purple-700 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            </div>
            <div className="hidden sm:flex flex-col text-left text-xs">
              <span className="text-[10px] text-purple-600 font-semibold uppercase tracking-wider">My Cart</span>
              <span className="font-extrabold text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
          </button>

        </div>

      </div>
    </div>
  );
}

