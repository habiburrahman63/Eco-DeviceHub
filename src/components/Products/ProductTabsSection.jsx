import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductTabsSection({ title, tabs = [], products = [], defaultTab = 'All' }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const filterByTab = (product, tabName) => {
    if (!tabName || tabName === 'All') return true;
    const normTab = tabName.toLowerCase().trim();
    const cat = (product.category || '').toLowerCase();
    const catLabel = (product.categoryLabel || '').toLowerCase();
    const brand = (product.brand || '').toLowerCase();

    if (normTab === 'smartphones') {
      return cat === 'smartphones' || catLabel === 'smartphones';
    }

    if (normTab.includes('pc') || normTab.includes('component') || normTab === 'laptops') {
      return (
        cat === 'pc-components' ||
        cat === 'laptops' ||
        catLabel === 'laptops' ||
        catLabel === 'graphics cards' ||
        catLabel === 'processors' ||
        catLabel === 'memory' ||
        catLabel === 'storage' ||
        catLabel === 'monitors'
      );
    }

    if (normTab === 'appliances') {
      return (
        cat === 'appliances' ||
        catLabel === 'appliances' ||
        catLabel === 'ovens' ||
        catLabel === 'blenders' ||
        catLabel === 'fridges' ||
        catLabel === 'vacuums' ||
        catLabel === 'coffee makers' ||
        catLabel === 'kitchen'
      );
    }

    if (normTab === 'gaming') {
      return (
        cat === 'gaming' ||
        catLabel === 'gaming' ||
        catLabel === 'consoles games' ||
        catLabel === 'gamepads' ||
        catLabel === 'pc games' ||
        catLabel === 'wheels'
      );
    }

    return (
      cat === normTab ||
      catLabel === normTab ||
      brand === normTab ||
      cat.includes(normTab) ||
      catLabel.includes(normTab)
    );
  };

  const filteredProducts = products.filter(p => filterByTab(p, activeTab)).slice(0, 12);

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-3 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-gray-900 tracking-tight">
            {title}
          </h2>

          {tabs.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {tabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs font-bold px-4 py-2 rounded-full transition whitespace-nowrap cursor-pointer ${
                    activeTab === tab
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          <Link
            to="/shop"
            className="hidden md:flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-purple-600 transition group"
          >
            <span>All Products</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}
