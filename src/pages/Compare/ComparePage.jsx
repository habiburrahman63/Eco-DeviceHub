import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightLeft, X, ShoppingBag, Check, Minus } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';
import RatingStars from '../../components/Common/RatingStars';

import SafeImage from '../../components/Common/SafeImage';

export default function ComparePage() {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();

  if (compareItems.length === 0) {
    return (
      <div className="py-16 max-w-7xl mx-auto px-4 text-center">
        <div className="bg-white rounded-3xl p-12 border border-gray-100 max-w-md mx-auto shadow-xs">
          <ArrowRightLeft size={56} className="mx-auto text-purple-200 mb-4" />
          <h2 className="text-2xl font-heading font-extrabold text-gray-900">No Products To Compare</h2>
          <p className="text-xs text-gray-500 mt-2">Add up to 4 items from the catalog to compare their technical parameters side-by-side.</p>
          <Link to="/shop" className="mt-6 inline-block bg-purple-600 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-2xl hover:bg-purple-700 transition">
            Compare Electronics Now
          </Link>
        </div>
      </div>
    );
  }

  // All spec keys across compared items
  const allSpecKeys = Array.from(
    new Set(compareItems.flatMap(item => Object.keys(item.specs || {})))
  );

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
          <h1 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 flex items-center gap-2">
            <ArrowRightLeft className="text-purple-600" size={28} />
            <span>Product Comparison Matrix</span>
          </h1>

          <button
            onClick={clearCompare}
            className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
          >
            Clear Matrix
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="p-4 w-1/5 font-bold text-gray-400 uppercase tracking-wider">Features</th>
                {compareItems.map((item) => (
                  <th key={item.id} className="p-4 w-1/5 align-top relative">
                    <button
                      onClick={() => removeFromCompare(item.id)}
                      className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1"
                      title="Remove"
                    >
                      <X size={16} />
                    </button>
                    <div className="flex flex-col items-center text-center gap-2">
                      <SafeImage src={item.images[0]} alt={item.name} className="h-28 object-contain" />
                      <span className="font-bold text-gray-900 line-clamp-2">{item.name}</span>
                      <span className="font-black text-purple-700 text-sm">{formatCurrency(item.price)}</span>
                      <button
                        onClick={() => addToCart(item, 1)}
                        className="w-full bg-purple-600 text-white font-bold py-1.5 rounded-lg hover:bg-purple-700 transition flex items-center justify-center gap-1 mt-1"
                      >
                        <ShoppingBag size={12} /> Add to Cart
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="p-4 font-bold text-gray-900 bg-gray-50/50">Rating</td>
                {compareItems.map((item) => (
                  <td key={item.id} className="p-4 text-center">
                    <RatingStars rating={item.rating} size={12} showScore={true} />
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-gray-900 bg-gray-50/50">Category</td>
                {compareItems.map((item) => (
                  <td key={item.id} className="p-4 text-center font-medium text-gray-600">
                    {item.categoryLabel}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-gray-900 bg-gray-50/50">Brand</td>
                {compareItems.map((item) => (
                  <td key={item.id} className="p-4 text-center font-bold text-gray-800">
                    {item.brand}
                  </td>
                ))}
              </tr>

              {allSpecKeys.map((specKey) => (
                <tr key={specKey}>
                  <td className="p-4 font-bold text-gray-900 bg-gray-50/50 capitalize">{specKey}</td>
                  {compareItems.map((item) => (
                    <td key={item.id} className="p-4 text-center text-gray-600 font-medium">
                      {item.specs?.[specKey] || <Minus size={14} className="mx-auto text-gray-300" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
