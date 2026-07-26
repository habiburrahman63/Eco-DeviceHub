import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../Common/Modal';
import RatingStars from '../Common/RatingStars';
import Badge from '../Common/Badge';
import { formatCurrency } from '../../utils/formatters';
import { useQuickView } from '../../context/QuickViewContext';
import { useCart } from '../../context/CartContext';
import { ShoppingBag, Heart, ArrowRightLeft, Check, Plus, Minus, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';

import SafeImage from '../Common/SafeImage';

export default function QuickViewModal() {
  const navigate = useNavigate();
  const { quickViewProduct, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare } = useCompare();

  const [quantity, setQuantity] = useState(1);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const currentActiveColor = product.colors && product.colors[selectedColorIndex] 
    ? product.colors[selectedColorIndex] 
    : null;

  const activeImage = currentActiveColor && currentActiveColor.image 
    ? currentActiveColor.image 
    : product.images[0];

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, currentActiveColor);
    closeQuickView();
  };

  const handleFullDetail = () => {
    closeQuickView();
    navigate(`/product/${product.id}`);
  };

  return (
    <Modal isOpen={!!quickViewProduct} onClose={closeQuickView} maxWidth="max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Gallery Preview Left */}
        <div className="flex flex-col gap-4">
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-center justify-center h-80">
            <SafeImage
              src={activeImage}
              alt={product.name}
              className="max-h-72 object-contain"
            />
          </div>

          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 justify-center">
              {product.images.map((img, i) => (
                <div key={i} className="w-16 h-16 bg-gray-50 rounded-lg p-1 border border-gray-200">
                  <SafeImage src={img} alt="thumb" className="w-full h-full object-contain" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details Right */}
        <div className="flex flex-col gap-4 text-left">
          <div>
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
              {product.categoryLabel}
            </span>
            <h2 className="text-xl font-heading font-extrabold text-gray-900 mt-1">
              {product.name}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              <RatingStars rating={product.rating} reviewsCount={product.reviewsCount} />
              <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                In Stock ({product.stock} left)
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-black text-purple-700">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Color Picker */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <span className="text-xs font-bold text-gray-700 block mb-2">
                Color: <span className="text-purple-600">{currentActiveColor?.name}</span>
              </span>
              <div className="flex items-center gap-2">
                {product.colors.map((col, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColorIndex(idx)}
                    style={{ backgroundColor: col.hex }}
                    className={`w-6 h-6 rounded-full border border-gray-300 transition ${
                      selectedColorIndex === idx ? 'ring-2 ring-purple-600 scale-110' : 'opacity-80 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-gray-50">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2.5 text-gray-600 hover:bg-gray-200 transition"
              >
                <Minus size={14} />
              </button>
              <span className="px-4 text-xs font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2.5 text-gray-600 hover:bg-gray-200 transition"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={16} /> Add To Cart
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs">
            <div className="flex items-center gap-4">
              <button
                onClick={() => toggleWishlist(product)}
                className={`flex items-center gap-1 font-semibold transition ${
                  inWishlist ? 'text-red-500' : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <Heart size={14} className={inWishlist ? 'fill-red-500' : ''} />
                {inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>

              <button
                onClick={() => addToCompare(product)}
                className={`flex items-center gap-1 font-semibold transition ${
                  inCompare ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <ArrowRightLeft size={14} />
                {inCompare ? 'In Compare' : 'Compare'}
              </button>
            </div>

            <button
              onClick={handleFullDetail}
              className="text-purple-600 font-bold hover:underline flex items-center gap-1"
            >
              Full Details <ArrowRight size={14} />
            </button>
          </div>

        </div>

      </div>
    </Modal>
  );
}
