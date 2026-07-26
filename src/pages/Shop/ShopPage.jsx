import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, SlidersHorizontal, X, RefreshCw, Check } from 'lucide-react';
import ProductCard from '../../components/Products/ProductCard';
import SkeletonCard from '../../components/Common/SkeletonCard';
import QuickViewModal from '../../components/Products/QuickViewModal';
import { getProducts } from '../../services/api';
import { categories } from '../../data/categories';
import { brands } from '../../data/brands';
import { products } from '../../data/products';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'all');
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 4000);
  const [inStockOnly, setInStockOnly] = useState(searchParams.get('inStock') === 'true');
  const [minRating, setMinRating] = useState(Number(searchParams.get('rating')) || 0);
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'popularity');

  // Sync state when URL searchParams change externally (e.g. navigation)
  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    const brd = searchParams.get('brand') || 'all';
    setSelectedCategory(cat);
    setSelectedBrand(brd);
  }, [searchParams]);

  // Compute category product counts dynamically
  const categoryCounts = useMemo(() => {
    const counts = {};
    categories.forEach(cat => {
      const slugMatch = cat.slug.toLowerCase();
      const idMatch = cat.id.toLowerCase();
      const nameMatch = cat.name.toLowerCase();

      const catProds = products.filter(p => {
        const pCat = (p.category || '').toLowerCase();
        const pLabel = (p.categoryLabel || '').toLowerCase();
        return (
          pCat === slugMatch || pCat === idMatch || pCat === nameMatch ||
          pLabel === slugMatch || pLabel === idMatch || pLabel === nameMatch ||
          (slugMatch === 'laptops' && (pCat === 'laptops' || pLabel.includes('laptop'))) ||
          (slugMatch === 'pc-components' && (pCat === 'pc-components' || ['graphics cards', 'processors', 'memory', 'storage', 'monitors'].includes(pLabel))) ||
          (slugMatch === 'appliances' && (pCat === 'appliances' || ['ovens', 'blenders', 'fridges', 'vacuums', 'coffee makers', 'kitchen'].includes(pLabel))) ||
          (slugMatch === 'gaming' && (pCat === 'gaming' || ['consoles games', 'gamepads', 'pc games', 'wheels'].includes(pLabel))) ||
          pCat.includes(slugMatch) || slugMatch.includes(pCat)
        );
      });
      counts[cat.id] = catProds.length;
    });
    return counts;
  }, []);

  // Compute products belonging to the selected category
  const categoryProducts = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'all' || selectedCategory === 'All Categories') return products;

    const target = selectedCategory.toLowerCase();
    const matchedCatObj = categories.find(
      c => c.id.toLowerCase() === target || c.slug.toLowerCase() === target || c.name.toLowerCase() === target
    );
    const slugMatch = matchedCatObj ? matchedCatObj.slug.toLowerCase() : target;
    const idMatch = matchedCatObj ? matchedCatObj.id.toLowerCase() : target;
    const nameMatch = matchedCatObj ? matchedCatObj.name.toLowerCase() : target;

    return products.filter(p => {
      const pCat = (p.category || '').toLowerCase();
      const pLabel = (p.categoryLabel || '').toLowerCase();
      return (
        pCat === slugMatch || pCat === idMatch || pCat === nameMatch ||
        pLabel === slugMatch || pLabel === idMatch || pLabel === nameMatch ||
        (slugMatch === 'laptops' && (pCat === 'laptops' || pLabel.includes('laptop'))) ||
        (slugMatch === 'pc-components' && (pCat === 'pc-components' || ['graphics cards', 'processors', 'memory', 'storage', 'monitors'].includes(pLabel))) ||
        (slugMatch === 'appliances' && (pCat === 'appliances' || ['ovens', 'blenders', 'fridges', 'vacuums', 'coffee makers', 'kitchen'].includes(pLabel))) ||
        (slugMatch === 'gaming' && (pCat === 'gaming' || ['consoles games', 'gamepads', 'pc games', 'wheels'].includes(pLabel))) ||
        pCat.includes(slugMatch) || slugMatch.includes(pCat)
      );
    });
  }, [selectedCategory]);

  // Compute available brands for the selected category dynamically
  const availableBrands = useMemo(() => {
    const counts = {};
    categoryProducts.forEach(p => {
      if (p.brand) {
        counts[p.brand] = (counts[p.brand] || 0) + 1;
      }
    });

    return Object.keys(counts).map(brandName => ({
      name: brandName,
      count: counts[brandName]
    })).sort((a, b) => a.name.localeCompare(b.name));
  }, [categoryProducts]);

  // Handle category change & update URL params
  const handleCategoryChange = (newCatSlug) => {
    setSelectedCategory(newCatSlug);

    const newParams = {};
    if (newCatSlug !== 'all') newParams.category = newCatSlug;
    if (selectedBrand !== 'all') newParams.brand = selectedBrand;
    setSearchParams(newParams);

    if (newCatSlug === 'all') return;

    // Check if current selectedBrand exists in the new category
    const target = newCatSlug.toLowerCase();
    const matchedCatObj = categories.find(
      c => c.id.toLowerCase() === target || c.slug.toLowerCase() === target || c.name.toLowerCase() === target
    );
    const slugMatch = matchedCatObj ? matchedCatObj.slug.toLowerCase() : target;
    const idMatch = matchedCatObj ? matchedCatObj.id.toLowerCase() : target;
    const nameMatch = matchedCatObj ? matchedCatObj.name.toLowerCase() : target;

    const catProds = products.filter(p => {
      const pCat = (p.category || '').toLowerCase();
      const pLabel = (p.categoryLabel || '').toLowerCase();
      return (
        pCat === slugMatch || pCat === idMatch || pCat === nameMatch ||
        pLabel === slugMatch || pLabel === idMatch || pLabel === nameMatch ||
        pCat.includes(slugMatch) || slugMatch.includes(pCat)
      );
    });

    const hasBrand = catProds.some(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    if (!hasBrand && selectedBrand !== 'all') {
      setSelectedBrand('all');
    }
  };

  useEffect(() => {
    let active = true;
    setLoading(true);

    getProducts({
      category: selectedCategory,
      brand: selectedBrand,
      maxPrice,
      inStock: inStockOnly,
      rating: minRating,
      sortBy
    }).then(res => {
      if (active) {
        setProductsList(res);
        setLoading(false);
      }
    });

    return () => { active = false; };
  }, [selectedCategory, selectedBrand, maxPrice, inStockOnly, minRating, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setMaxPrice(4000);
    setInStockOnly(false);
    setMinRating(0);
    setSortBy('popularity');
    setSearchParams({});
  };

  const hasActiveFilters = selectedCategory !== 'all' || selectedBrand !== 'all' || maxPrice < 4000 || inStockOnly || minRating > 0;

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-gray-900">
              Electronics Store Catalog
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Showing {productsList.length} products available for instant order
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
            >
              <Filter size={16} /> Filters
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-white border border-gray-200 px-3 py-2 rounded-xl">
              <span>Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer font-semibold"
              >
                <option value="popularity">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>

            {/* Grid / List Switcher */}
            <div className="hidden sm:flex items-center bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white text-purple-600 shadow-xs' : 'text-gray-500'
                }`}
                title="Grid View"
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-purple-600 shadow-xs' : 'text-gray-500'
                }`}
                title="List View"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Pills */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6 bg-purple-50/60 p-3 rounded-2xl border border-purple-100">
            <span className="text-xs font-bold text-purple-900 mr-2">Active Filters:</span>
            
            {selectedCategory !== 'all' && (
              <span className="bg-white text-purple-700 text-xs font-semibold px-3 py-1 rounded-full border border-purple-200 flex items-center gap-1">
                Category: {categories.find(c => c.slug === selectedCategory)?.name || selectedCategory}
                <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedCategory('all')} />
              </span>
            )}

            {selectedBrand !== 'all' && (
              <span className="bg-white text-purple-700 text-xs font-semibold px-3 py-1 rounded-full border border-purple-200 flex items-center gap-1">
                Brand: {selectedBrand}
                <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedBrand('all')} />
              </span>
            )}

            {maxPrice < 4000 && (
              <span className="bg-white text-purple-700 text-xs font-semibold px-3 py-1 rounded-full border border-purple-200 flex items-center gap-1">
                Max Price: ${maxPrice}
                <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setMaxPrice(4000)} />
              </span>
            )}

            {inStockOnly && (
              <span className="bg-white text-purple-700 text-xs font-semibold px-3 py-1 rounded-full border border-purple-200 flex items-center gap-1">
                In Stock Only
                <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setInStockOnly(false)} />
              </span>
            )}

            <button
              onClick={clearAllFilters}
              className="text-xs font-bold text-red-600 hover:underline ml-auto flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={12} /> Clear All
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Desktop Filter Sidebar Left */}
          <div className="hidden lg:block lg:col-span-3 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-6 sticky top-20">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <SlidersHorizontal size={16} /> Filters
              </h3>
              {hasActiveFilters && (
                <button onClick={clearAllFilters} className="text-xs text-purple-600 font-semibold hover:underline cursor-pointer">
                  Reset
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Categories</h4>
              <div className="space-y-1.5 text-xs font-medium text-gray-700 max-h-56 overflow-y-auto no-scrollbar">
                <label className="flex items-center justify-between cursor-pointer hover:text-purple-600">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === 'all'}
                      onChange={() => handleCategoryChange('all')}
                      className="accent-purple-600"
                    />
                    All Categories
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                    {products.length}
                  </span>
                </label>

                {categories.map((cat) => (
                  <label key={cat.id} className="flex items-center justify-between cursor-pointer hover:text-purple-600">
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory.toLowerCase() === cat.slug.toLowerCase()}
                        onChange={() => handleCategoryChange(cat.slug)}
                        className="accent-purple-600"
                      />
                      {cat.name}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                      {categoryCounts[cat.id] || 0}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Brands {selectedCategory !== 'all' ? `(${availableBrands.length})` : ''}
                </h4>
                {selectedBrand !== 'all' && (
                  <button 
                    onClick={() => setSelectedBrand('all')} 
                    className="text-[10px] text-purple-600 font-bold hover:underline"
                  >
                    All Brands
                  </button>
                )}
              </div>

              <div className="space-y-1.5 text-xs font-medium text-gray-700 max-h-56 overflow-y-auto no-scrollbar">
                <label className="flex items-center justify-between cursor-pointer hover:text-purple-600">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="brand"
                      checked={selectedBrand === 'all'}
                      onChange={() => setSelectedBrand('all')}
                      className="accent-purple-600"
                    />
                    All Brands
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                    {categoryProducts.length}
                  </span>
                </label>

                {availableBrands.map((b) => (
                  <label key={b.name} className="flex items-center justify-between cursor-pointer hover:text-purple-600">
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="brand"
                        checked={selectedBrand.toLowerCase() === b.name.toLowerCase()}
                        onChange={() => setSelectedBrand(b.name)}
                        className="accent-purple-600"
                      />
                      {b.name}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                      {b.count}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center mb-2 text-xs font-bold">
                <span className="uppercase text-gray-400">Max Price</span>
                <span className="text-purple-600">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="50"
                max="4000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            {/* In Stock Only */}
            <div className="pt-4 border-t border-gray-100">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 rounded text-purple-600 accent-purple-600"
                />
                In Stock Items Only
              </label>
            </div>
          </div>

          {/* Products Grid Right */}
          <div className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : productsList.length > 0 ? (
              <div className={viewMode === 'grid' 
                ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4" 
                : "flex flex-col gap-4"
              }>
                {productsList.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center my-8 shadow-xs">
                <h3 className="text-lg font-bold text-gray-900">No products match your criteria</h3>
                <p className="text-xs text-gray-500 mt-1">Try resetting your filters or selecting a different brand.</p>
                <button
                  onClick={clearAllFilters}
                  className="mt-4 bg-purple-600 text-white font-bold text-xs uppercase px-6 py-2.5 rounded-xl hover:bg-purple-700 transition cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filter Drawer Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
                <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                  <SlidersHorizontal size={18} /> Filters
                </h3>
                <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-gray-400 hover:text-gray-800">
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Category Filter */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Categories</h4>
                <div className="space-y-2 text-xs font-medium text-gray-700 max-h-48 overflow-y-auto">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="mobileCategory"
                        checked={selectedCategory === 'all'}
                        onChange={() => handleCategoryChange('all')}
                        className="accent-purple-600"
                      />
                      All Categories
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                      {products.length}
                    </span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center justify-between cursor-pointer">
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="mobileCategory"
                          checked={selectedCategory.toLowerCase() === cat.slug.toLowerCase()}
                          onChange={() => handleCategoryChange(cat.slug)}
                          className="accent-purple-600"
                        />
                        {cat.name}
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                        {categoryCounts[cat.id] || 0}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mobile Brand Filter */}
              <div className="mb-6 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Brands</h4>
                <div className="space-y-2 text-xs font-medium text-gray-700 max-h-48 overflow-y-auto">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="mobileBrand"
                        checked={selectedBrand === 'all'}
                        onChange={() => setSelectedBrand('all')}
                        className="accent-purple-600"
                      />
                      All Brands
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                      {categoryProducts.length}
                    </span>
                  </label>
                  {availableBrands.map((b) => (
                    <label key={b.name} className="flex items-center justify-between cursor-pointer">
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="mobileBrand"
                          checked={selectedBrand.toLowerCase() === b.name.toLowerCase()}
                          onChange={() => setSelectedBrand(b.name)}
                          className="accent-purple-600"
                        />
                        {b.name}
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-1.5 py-0.5 rounded">
                        {b.count}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mobile Price Filter */}
              <div className="mb-6 pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center mb-2 text-xs font-bold">
                  <span className="uppercase text-gray-400">Max Price</span>
                  <span className="text-purple-600">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="4000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>

              {/* Mobile In Stock */}
              <div className="pt-2 border-t border-gray-100">
                <label className="flex items-center gap-2 text-xs font-bold text-gray-800">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-purple-600 accent-purple-600"
                  />
                  In Stock Items Only
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex gap-3">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-3 border border-gray-200 text-gray-700 font-bold text-xs rounded-xl"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-3 bg-purple-600 text-white font-bold text-xs rounded-xl"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      <QuickViewModal />
    </div>
  );
}
