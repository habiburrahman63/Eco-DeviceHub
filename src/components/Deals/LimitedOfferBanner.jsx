import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ArrowRight, ShoppingBag } from 'lucide-react';
import { limitedOfferBanner } from '../../data/deals';
import CountdownTimer from '../Common/CountdownTimer';
import RatingStars from '../Common/RatingStars';
import SafeImage from '../Common/SafeImage';
import { formatCurrency } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';

export default function LimitedOfferBanner() {
  const { addToCart } = useCart();

  const handleBuyBanner = () => {
    const matched = products.find(p => p.id === 'airpods-pro-3');
    if (matched) addToCart(matched, 1);
  };

  const handleBuySideItem = (sideItem) => {
    const matched = products.find(p => p.id === sideItem.id) || {
      id: sideItem.id,
      name: sideItem.name,
      price: sideItem.price,
      images: [sideItem.image],
      categoryLabel: "Accessories"
    };
    addToCart(matched, 1);
  };

  return (
    <section className="py-8 bg-gray-50/80 my-6 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Big Countdown */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-gray-900">
              Limited Offers!
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              {limitedOfferBanner.badgeText}
            </p>
          </div>

          <CountdownTimer targetTime={limitedOfferBanner.endTime} variant="purple" />
        </div>

        {/* Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Large Promotional Card Left */}
          <div className="lg:col-span-5 bg-gradient-to-b from-gray-900 to-black text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                {limitedOfferBanner.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-black mt-1 leading-tight text-white">
                {limitedOfferBanner.title}
              </h3>
              <p className="text-xs text-purple-300 font-medium mt-1">
                {limitedOfferBanner.highlightText}
              </p>
            </div>

            <div className="relative z-10 my-6 flex justify-center">
              <SafeImage
                src={limitedOfferBanner.image}
                alt={limitedOfferBanner.title}
                className="max-h-56 object-contain filter drop-shadow-2xl hover:scale-105 transition duration-500"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between pt-4 border-t border-gray-800">
              <div>
                <span className="text-xs text-gray-400 block">Offer Price</span>
                <span className="text-2xl font-black text-white">
                  {formatCurrency(limitedOfferBanner.price)}
                </span>
              </div>

              <button
                onClick={handleBuyBanner}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg shadow-purple-600/40 hover:scale-105 transition cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>

          {/* Side Product Grid Right */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {limitedOfferBanner.sideProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 hover:border-purple-200 hover:shadow-md transition group"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-contain rounded-lg group-hover:scale-105 transition"
                />
                <div className="flex-1 min-w-0">
                  <RatingStars rating={item.rating} size={11} showScore={false} />
                  <h4 className="text-xs font-bold text-gray-900 group-hover:text-purple-600 transition truncate mt-0.5">
                    {item.name}
                  </h4>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-black text-purple-700">
                      {formatCurrency(item.price)}
                    </span>
                    {item.originalPrice && (
                      <span className="text-[11px] text-gray-400 line-through">
                        {formatCurrency(item.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleBuySideItem(item)}
                  className="p-2 rounded-full bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white transition cursor-pointer"
                  aria-label="Add to cart"
                >
                  <ShoppingBag size={14} />
                </button>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
