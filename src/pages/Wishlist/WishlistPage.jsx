import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import ProductCard from '../../components/Products/ProductCard';

export default function WishlistPage() {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="py-16 max-w-7xl mx-auto px-4 text-center">
        <div className="bg-white rounded-3xl p-12 border border-gray-100 max-w-md mx-auto shadow-xs">
          <Heart size={56} className="mx-auto text-purple-200 mb-4" />
          <h2 className="text-2xl font-heading font-extrabold text-gray-900">Your Wishlist is Empty</h2>
          <p className="text-xs text-gray-500 mt-2">You don't have any items saved in your wishlist yet.</p>
          <Link to="/shop" className="mt-6 inline-block bg-purple-600 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-2xl hover:bg-purple-700 transition">
            Explore Electronics
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 mb-6 pb-4 border-b border-gray-200 flex items-center gap-2">
          <Heart className="text-red-500 fill-red-500" size={28} />
          <span>My Saved Wishlist ({wishlistItems.length} items)</span>
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </div>
  );
}
