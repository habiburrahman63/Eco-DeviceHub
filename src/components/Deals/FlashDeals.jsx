import React from 'react';
import { Flame, ShoppingBag } from 'lucide-react';
import { flashDeals } from '../../data/deals';
import RatingStars from '../Common/RatingStars';
import SafeImage from '../Common/SafeImage';
import { formatCurrency } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';

export default function FlashDeals() {
  const { addToCart } = useCart();

  const handleBuyDeal = (deal) => {
    const matched = products.find(p => p.id === deal.id) || {
      id: deal.id,
      name: deal.title,
      price: deal.price,
      images: [deal.image]
    };
    addToCart(matched, 1);
  };

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Flame className="text-red-500 fill-red-500 animate-bounce" size={20} />
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-gray-900">
              Flash Sale Items
            </h2>
          </div>
          <span className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-200">
            Limited Time Stocks
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {flashDeals.map((deal) => {
            const progressPct = Math.round((deal.soldCount / deal.totalStock) * 100);

            return (
              <div
                key={deal.id}
                className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs hover:shadow-lg transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
                      {deal.discountPercent}% OFF
                    </span>
                    <RatingStars rating={deal.rating} size={11} showScore={false} />
                  </div>

                  <div className="my-3 w-full aspect-square bg-gray-50 rounded-xl overflow-hidden">
                    <SafeImage
                      src={deal.image}
                      alt={deal.title}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />
                  </div>

                  <h3 className="text-xs font-bold text-gray-900 line-clamp-1">
                    {deal.title}
                  </h3>

                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-base font-black text-purple-700">
                      {formatCurrency(deal.price)}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      {formatCurrency(deal.originalPrice)}
                    </span>
                  </div>
                </div>

                {/* Stock Progress Bar */}
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <div className="flex justify-between text-[11px] font-bold text-gray-500 mb-1">
                    <span>Sold: {deal.soldCount}/{deal.totalStock}</span>
                    <span className="text-purple-600">{progressPct}%</span>
                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-purple-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <button
                    onClick={() => handleBuyDeal(deal)}
                    className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold py-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingBag size={14} /> Add To Cart
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
