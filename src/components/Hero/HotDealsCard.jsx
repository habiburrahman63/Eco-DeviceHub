import React, { useState } from 'react';
import { Flame, ShoppingBag, ArrowRight } from 'lucide-react';
import { hotDealCard } from '../../data/heroSlides';
import CountdownTimer from '../Common/CountdownTimer';
import RatingStars from '../Common/RatingStars';
import SafeImage from '../Common/SafeImage';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';

export default function HotDealsCard() {
  const { addToCart } = useCart();
  const [selectedThumb, setSelectedThumb] = useState(0);

  const handleBuyNow = () => {
    const matched = products.find(p => p.id === 'airpods-pro-3') || {
      id: hotDealCard.id,
      name: hotDealCard.title,
      price: hotDealCard.price,
      images: [hotDealCard.image],
      categoryLabel: hotDealCard.category
    };
    addToCart(matched, 1);
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-purple-100 shadow-sm p-5 flex flex-col justify-between h-full relative overflow-hidden">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center gap-1.5 font-bold text-gray-900 text-sm">
          <Flame size={18} className="text-red-500 fill-red-500 animate-bounce" />
          <span>Hot Deals</span>
        </div>
        <CountdownTimer targetTime={hotDealCard.endTime} size="compact" />
      </div>

      {/* Offer Banner */}
      <div className="my-3 bg-purple-50 text-purple-800 text-xs font-bold px-3 py-1.5 rounded-lg text-center border border-purple-100">
        {hotDealCard.discountBadge}
      </div>

      {/* Main Product Image */}
      <div className="relative my-2 flex items-center justify-center group cursor-pointer">
        <SafeImage
          src={hotDealCard.thumbs[selectedThumb]}
          alt={hotDealCard.title}
          className="h-40 object-cover rounded-xl group-hover:scale-105 transition duration-300"
        />
        <span className="absolute top-0 left-0 bg-red-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
          -25%
        </span>
      </div>

      {/* Thumbnails Picker */}
      <div className="flex justify-center gap-2 mb-3">
        {hotDealCard.thumbs.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedThumb(idx)}
            className={`w-10 h-10 rounded-lg overflow-hidden border-2 transition cursor-pointer ${
              selectedThumb === idx ? 'border-purple-600 scale-105' : 'border-gray-200 opacity-60 hover:opacity-100'
            }`}
          >
            <SafeImage src={img} alt="thumb" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Info & Buy */}
      <div className="text-center flex flex-col items-center gap-1">
        <h3 className="text-sm font-bold text-gray-900 hover:text-purple-600 transition line-clamp-1">
          {hotDealCard.title}
        </h3>

        <RatingStars rating={hotDealCard.rating} reviewsCount={hotDealCard.reviewsCount} />

        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-xl font-black text-purple-700">${hotDealCard.price.toFixed(2)}</span>
          <span className="text-xs text-gray-400 line-through">${hotDealCard.originalPrice.toFixed(2)}</span>
        </div>

        <button
          onClick={handleBuyNow}
          className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShoppingBag size={15} /> Buy Now
        </button>
      </div>

    </div>
  );
}
