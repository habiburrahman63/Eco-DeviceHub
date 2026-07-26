import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, ArrowRightLeft, Eye, Check } from 'lucide-react';
import RatingStars from '../Common/RatingStars';
import Badge from '../Common/Badge';
import { formatCurrency, calculateDiscountPercent } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';
import { useQuickView } from '../../context/QuickViewContext';

import SafeImage from '../Common/SafeImage';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare } = useCompare();
  const { openQuickView } = useQuickView();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  if (!product) return null;

  const currentActiveColor = product.colors && product.colors[selectedColorIndex] 
    ? product.colors[selectedColorIndex] 
    : null;

  const activeImage = currentActiveColor && currentActiveColor.image 
    ? currentActiveColor.image 
    : product.images[0];

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const discountPct = calculateDiscountPercent(product.originalPrice, product.price);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, currentActiveColor);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCompare(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-xl hover:border-purple-200/80 transition-all duration-300 flex flex-col p-3 sm:p-4 relative overflow-hidden h-full">
      
      {/* Image & Badges/Actions Area */}
      <div className="relative w-full aspect-square bg-gray-50/80 rounded-xl overflow-hidden mb-2.5 flex items-center justify-center group-hover:bg-purple-50/20 transition-colors">
        
        {/* Top Badges Overlay */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1 items-start pointer-events-none">
          {product.isNew && <Badge type="new" text="NEW" />}
          {product.isHot && <Badge type="hot" text="HOT" />}
          {discountPct > 0 && <Badge type="discount" text={`-${discountPct}%`} />}
        </div>

        {/* Quick Actions Overlay (Wishlist, Compare, Quick View) */}
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-x-2 group-hover:translate-x-0">
          <button
            onClick={handleWishlist}
            className={`p-2 rounded-full shadow-md backdrop-blur-xs transition cursor-pointer ${
              inWishlist ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-purple-600 hover:text-white'
            }`}
            title="Add to Wishlist"
          >
            <Heart size={14} className={inWishlist ? 'fill-white' : ''} />
          </button>

          <button
            onClick={handleCompare}
            className={`p-2 rounded-full shadow-md backdrop-blur-xs transition cursor-pointer ${
              inCompare ? 'bg-purple-600 text-white' : 'bg-white/90 text-gray-700 hover:bg-purple-600 hover:text-white'
            }`}
            title="Compare Product"
          >
            <ArrowRightLeft size={14} />
          </button>

          <button
            onClick={handleQuickView}
            className="p-2 rounded-full shadow-md bg-white/90 text-gray-700 hover:bg-purple-600 hover:text-white transition cursor-pointer"
            title="Quick View"
          >
            <Eye size={14} />
          </button>
        </div>

        {/* Product Image Link */}
        <Link to={`/product/${product.id}`} className="w-full h-full block">
          <SafeImage
            src={activeImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
          />
        </Link>
      </div>

      {/* Color Swatches */}
      {product.colors && product.colors.length > 0 ? (
        <div className="flex items-center gap-1.5 justify-center mb-2 min-h-[18px]">
          {product.colors.map((col, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedColorIndex(idx);
              }}
              style={{ backgroundColor: col.hex }}
              className={`w-3.5 h-3.5 rounded-full border border-gray-300 transition-transform cursor-pointer ${
                selectedColorIndex === idx ? 'ring-2 ring-purple-600 scale-125' : 'hover:scale-110 opacity-80'
              }`}
              title={col.name}
            />
          ))}
        </div>
      ) : (
        <div className="min-h-[18px] mb-2" />
      )}

      {/* Product Details Section */}
      <div className="flex flex-col flex-1 justify-between gap-1 text-left">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wider truncate max-w-[60%]">
              {product.categoryLabel || product.category}
            </span>
            <RatingStars rating={product.rating} showScore={true} size={11} />
          </div>

          <Link
            to={`/product/${product.id}`}
            className="text-xs sm:text-sm font-bold text-gray-900 hover:text-purple-600 transition line-clamp-2 leading-snug min-h-[2.25rem]"
            title={product.name}
          >
            {product.name}
          </Link>
        </div>

        {/* Price & Add to Cart Row */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5">
            <span className="text-sm sm:text-base font-black text-purple-700">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] sm:text-xs text-gray-400 line-through font-medium">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="p-2 sm:p-2.5 rounded-full bg-gray-100 text-gray-700 hover:bg-purple-600 hover:text-white transition shadow-xs cursor-pointer active:scale-95 shrink-0"
            aria-label="Add to Cart"
            title="Add to Cart"
          >
            <ShoppingBag size={15} />
          </button>
        </div>

      </div>

    </div>
  );
}
