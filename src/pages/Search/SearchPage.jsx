import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../../components/Products/ProductCard';
import QuickViewModal from '../../components/Products/QuickViewModal';
import { getProducts } from '../../services/api';
import { categories } from '../../data/categories';
import { Search, Filter, Layers, ArrowLeft, RefreshCw } from 'lucide-react';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryParam = searchParams.get('cat') || searchParams.get('category') || '';

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProducts({ search: query, category: categoryParam !== 'All Categories' ? categoryParam : '' }).then(res => {
      if (active) {
        setResults(res);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [query, categoryParam]);

  const handleCategoryFilter = (catName) => {
    const newParams = new URLSearchParams(searchParams);
    if (catName === 'All Categories' || !catName) {
      newParams.delete('cat');
      newParams.delete('category');
    } else {
      newParams.set('cat', catName);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="py-8 min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Section */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-purple-600 mb-1">
                <Search size={16} />
                <span>Product Search Catalog</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-heading font-black text-gray-900">
                {query ? (
                  <>Results for <span className="text-purple-600">"{query}"</span></>
                ) : categoryParam ? (
                  <>Category: <span className="text-purple-600">{categoryParam}</span></>
                ) : (
                  <>All Search Results</>
                )}
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Found <span className="font-bold text-gray-900">{results.length}</span> matching products
                {categoryParam && categoryParam !== 'All Categories' && (
                  <span> in <strong className="text-purple-700">{categoryParam}</strong></span>
                )}
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2.5 rounded-xl transition self-start md:self-auto cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Explore Full Shop</span>
            </Link>
          </div>

          {/* Quick Category Filter Chips */}
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs font-extrabold text-gray-500 shrink-0 flex items-center gap-1 mr-1">
              <Filter size={13} /> Filter Category:
            </span>
            <button
              onClick={() => handleCategoryFilter('All Categories')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition shrink-0 cursor-pointer ${
                !categoryParam || categoryParam === 'All Categories'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => {
              const isSelected = categoryParam.toLowerCase() === cat.name.toLowerCase() || categoryParam.toLowerCase() === cat.slug.toLowerCase();
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryFilter(cat.name)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading State Skeletons */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 animate-pulse flex flex-col gap-3">
                <div className="w-full h-40 bg-gray-200 rounded-xl" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-150 rounded w-1/2" />
                <div className="h-5 bg-gray-200 rounded w-1/3 mt-2" />
              </div>
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl text-center border border-gray-100 max-w-lg mx-auto my-8 shadow-xs">
            <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-4">
              <Search size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No matching products found</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              {query ? `We couldn't find any products matching "${query}"` : 'No products found for this category filter.'}
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => handleCategoryFilter('All Categories')}
                className="inline-flex items-center gap-1.5 bg-purple-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-purple-700 transition cursor-pointer"
              >
                <RefreshCw size={14} /> Reset Category Filter
              </button>
              <Link
                to="/shop"
                className="bg-gray-100 text-gray-800 font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-gray-200 transition"
              >
                View All Products
              </Link>
            </div>
          </div>
        )}

      </div>

      <QuickViewModal />
    </div>
  );
}
