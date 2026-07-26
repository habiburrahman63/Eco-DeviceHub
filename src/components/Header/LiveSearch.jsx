import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Tag, X, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { useSearch } from '../../context/SearchContext';
import { getProducts } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';

import SafeImage from '../Common/SafeImage';

export default function LiveSearch({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, recentSearches, addRecentSearch } = useSearch();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    getProducts({ search: searchQuery }).then(res => {
      if (active) {
        setResults(res.slice(0, 6));
        setLoading(false);
      }
    });

    return () => { active = false; };
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    addRecentSearch(searchQuery);
    onClose();
    navigate(`/search?q=${encodeURIComponent(searchQuery)}&cat=${encodeURIComponent(selectedCategory)}`);
  };

  const handleItemClick = (productId) => {
    addRecentSearch(searchQuery);
    onClose();
    navigate(`/product/${productId}`);
  };

  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="p-4 max-h-[75vh] overflow-y-auto no-scrollbar">
        
        {/* If query is empty -> show Recent & Popular */}
        {!searchQuery.trim() && (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                <span className="flex items-center gap-1"><TrendingUp size={14} /> Recent Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term, i) => (
                  <button
                    key={i}
                    onClick={() => setSearchQuery(term)}
                    className="text-xs font-medium bg-gray-100 hover:bg-purple-50 hover:text-purple-600 text-gray-700 px-3 py-1.5 rounded-full transition"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                <Sparkles size={14} className="text-purple-600" /> Popular Keywords
              </div>
              <div className="flex flex-wrap gap-2">
                {['iPhone 15 Pro Max', 'PlayStation 5', 'Surface Laptop', 'AirPods Pro 3', 'Bose Speakers', 'Blender'].map((pop, i) => (
                  <button
                    key={i}
                    onClick={() => setSearchQuery(pop)}
                    className="text-xs font-semibold border border-purple-100 text-purple-700 bg-purple-50/50 hover:bg-purple-600 hover:text-white px-3 py-1.5 rounded-full transition"
                  >
                    {pop}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Query Results */}
        {searchQuery.trim() && (
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
              <span className="text-xs font-bold uppercase text-gray-400">
                Products found ({results.length})
              </span>
              {loading && <span className="text-xs text-purple-600 animate-pulse">Searching...</span>}
            </div>

            {results.length > 0 ? (
              <div className="divide-y divide-gray-50">
                {results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleItemClick(product.id)}
                    className="flex items-center gap-4 py-2.5 px-2 hover:bg-purple-50/60 rounded-xl cursor-pointer transition group"
                  >
                    <SafeImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-lg border border-gray-100 group-hover:scale-105 transition"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider">
                        {product.categoryLabel}
                      </span>
                      <h4 className="text-sm font-semibold text-gray-900 truncate group-hover:text-purple-600 transition">
                        {product.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-sm font-bold text-purple-700">
                          {formatCurrency(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-400 line-through">
                            {formatCurrency(product.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-gray-300 group-hover:text-purple-600 group-hover:translate-x-1 transition" />
                  </div>
                ))}
              </div>
            ) : !loading ? (
              <div className="text-center py-8">
                <p className="text-sm text-gray-500 font-medium">No electronics found matching "{searchQuery}"</p>
                <p className="text-xs text-gray-400 mt-1">Try checking for typos or searching another term like "iPhone", "Sony", or "Gaming"</p>
              </div>
            ) : null}

            <div className="pt-3 mt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={handleSearchSubmit}
                className="text-xs font-bold text-purple-600 hover:text-purple-800 flex items-center gap-1"
              >
                View all results for "{searchQuery}" <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
