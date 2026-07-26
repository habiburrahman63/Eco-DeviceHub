import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../../components/Products/ProductCard';
import QuickViewModal from '../../components/Products/QuickViewModal';
import { getProducts } from '../../services/api';
import { categories } from '../../data/categories';

export default function CategoryPage() {
  const { slug } = useParams();
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);

  const matchedCat = categories.find(
    c => c.slug.toLowerCase() === slug?.toLowerCase() || c.id.toLowerCase() === slug?.toLowerCase()
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProducts({ category: slug }).then(res => {
      if (active) {
        setProductsList(res);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [slug]);

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-8 md:p-12 rounded-3xl shadow-xl mb-8 relative overflow-hidden">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-300">Category Catalog</span>
          <h1 className="text-3xl md:text-4xl font-heading font-black capitalize mt-1">
            {matchedCat ? matchedCat.name : slug}
          </h1>
          <p className="text-xs text-purple-200 mt-2 max-w-xl">
            Explore our curated list of original {matchedCat ? matchedCat.name.toLowerCase() : slug} with official manufacturer warranty and express delivery.
          </p>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="py-12 text-center text-gray-500 font-semibold">Loading products...</div>
        ) : productsList.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {productsList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl text-center border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900">No products found in this category</h3>
            <p className="text-xs text-gray-500 mt-1">Check back soon as new inventory arrives daily.</p>
            <Link to="/shop" className="mt-4 inline-block bg-purple-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl">
              Browse All Products
            </Link>
          </div>
        )}

      </div>

      <QuickViewModal />
    </div>
  );
}
