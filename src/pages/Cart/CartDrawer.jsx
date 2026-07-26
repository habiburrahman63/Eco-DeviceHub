import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, ArrowRight, Truck, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';

import SafeImage from '../../components/Common/SafeImage';

export default function CartDrawer() {
  const navigate = useNavigate();
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, subtotal, freeShippingThreshold, freeShippingRemaining } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Slide Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10"
          >
            {/* Header */}
            <div className="p-4 bg-purple-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <h3 className="font-heading font-extrabold text-base">Shopping Cart ({cartItems.length})</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-full hover:bg-purple-800 transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="bg-purple-50 p-3 border-b border-purple-100 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-purple-900 mb-1">
                <Truck size={14} className="text-purple-600" />
                {freeShippingRemaining > 0 ? (
                  <span>Add <strong>{formatCurrency(freeShippingRemaining)}</strong> more for FREE Shipping!</span>
                ) : (
                  <span className="text-emerald-700 flex items-center gap-1">
                    <Check size={14} /> Congratulations! You unlocked FREE Shipping!
                  </span>
                )}
              </div>
              <div className="w-full bg-purple-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-purple-600 h-full transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 text-gray-500 space-y-3">
                  <ShoppingBag size={48} className="mx-auto text-gray-300" />
                  <p className="text-sm font-bold text-gray-800">Your cart is empty</p>
                  <p className="text-xs text-gray-400">Looks like you haven't added any electronics yet.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-2 bg-purple-600 text-white text-xs font-bold px-6 py-2.5 rounded-xl"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={`${item.id}-${item.selectedColor?.name || ''}`} className="flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 relative group">
                    <SafeImage
                      src={item.selectedColor?.image || item.images[0]}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl bg-white p-1 border border-gray-100"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">{item.name}</h4>
                      {item.selectedColor && (
                        <span className="text-[10px] text-gray-500 block">Color: {item.selectedColor.name}</span>
                      )}
                      <div className="text-xs font-black text-purple-700 mt-1">
                        {formatCurrency(item.price)}
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-white text-xs font-bold">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor)}
                            className="px-2 py-0.5 hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor)}
                            className="px-2 py-0.5 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id, item.selectedColor)}
                          className="text-gray-400 hover:text-red-500 transition ml-auto"
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-white space-y-3">
                <div className="flex justify-between text-sm font-bold text-gray-900">
                  <span>Subtotal</span>
                  <span className="text-purple-700">{formatCurrency(subtotal)}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="text-center bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition"
                  >
                    View Cart
                  </Link>
                  <button
                    onClick={handleCheckout}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition shadow-md flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Checkout <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
