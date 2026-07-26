import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Truck, Tag, RefreshCw } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';

import SafeImage from '../../components/Common/SafeImage';

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal, discount, couponCode, applyCoupon, removeCoupon } = useCart();
  const [couponInput, setCouponInput] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  const grandTotal = Math.max(0, subtotal - discount);

  if (cartItems.length === 0) {
    return (
      <div className="py-16 max-w-7xl mx-auto px-4 text-center">
        <div className="bg-white rounded-3xl p-12 border border-gray-100 max-w-md mx-auto shadow-xs">
          <ShoppingBag size={56} className="mx-auto text-purple-200 mb-4" />
          <h2 className="text-2xl font-heading font-extrabold text-gray-900">Your Cart is Empty</h2>
          <p className="text-xs text-gray-500 mt-2">Before check out you must add some products to your shopping cart.</p>
          <Link to="/shop" className="mt-6 inline-block bg-purple-600 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-2xl hover:bg-purple-700 transition">
            Return to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 mb-6 pb-4 border-b border-gray-200">
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cart Table Left */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 p-6 shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 uppercase tracking-wider font-bold">
                    <th className="pb-3">Product</th>
                    <th className="pb-3">Price</th>
                    <th className="pb-3">Quantity</th>
                    <th className="pb-3 text-right">Subtotal</th>
                    <th className="pb-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {cartItems.map((item) => (
                    <tr key={`${item.id}-${item.selectedColor?.name || ''}`} className="group">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <SafeImage
                            src={item.selectedColor?.image || item.images[0]}
                            alt={item.name}
                            className="w-16 h-16 object-contain rounded-xl bg-gray-50 p-1 border border-gray-100"
                          />
                          <div>
                            <Link to={`/product/${item.id}`} className="font-bold text-gray-900 hover:text-purple-600 transition">
                              {item.name}
                            </Link>
                            {item.selectedColor && (
                              <span className="text-[10px] text-gray-400 block">Color: {item.selectedColor.name}</span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="py-4 font-bold text-gray-900">
                        {formatCurrency(item.price)}
                      </td>

                      <td className="py-4">
                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50 w-24 text-xs font-bold">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor)}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-200"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor)}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-200"
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td className="py-4 text-right font-black text-purple-700">
                        {formatCurrency(item.price * item.quantity)}
                      </td>

                      <td className="py-4 text-right">
                        <button
                          onClick={() => removeFromCart(item.id, item.selectedColor)}
                          className="text-gray-400 hover:text-red-500 transition p-1"
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between pt-6 mt-4 border-t border-gray-100">
              <button
                onClick={clearCart}
                className="text-xs font-bold text-gray-500 hover:text-red-600 flex items-center gap-1"
              >
                <Trash2 size={14} /> Clear Shopping Cart
              </button>

              <Link
                to="/shop"
                className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1"
              >
                Continue Shopping <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Cart Summary Right */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Coupon Box */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
              <h3 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2">
                <Tag size={16} className="text-purple-600" /> Have a Promo Code?
              </h3>
              
              {couponCode ? (
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between text-xs text-emerald-800 font-bold">
                  <span>Coupon "{couponCode}" Applied (-10%)</span>
                  <button onClick={removeCoupon} className="text-red-600 hover:underline">Remove</button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. DEVICEHUB10"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 bg-gray-50 border border-gray-200 px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-purple-600"
                  />
                  <button
                    type="submit"
                    className="bg-purple-600 text-white font-bold text-xs uppercase px-4 py-2 rounded-xl hover:bg-purple-700 transition"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Total Summary */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <h3 className="font-bold text-sm text-gray-900 pb-3 border-b border-gray-100">Cart Totals</h3>
              
              <div className="flex justify-between text-xs text-gray-600 font-medium">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">{formatCurrency(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-xs text-emerald-600 font-bold">
                  <span>Discount</span>
                  <span>-{formatCurrency(discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-xs text-gray-600 font-medium">
                <span>Shipping</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline">
                <span className="font-bold text-gray-900 text-sm">Grand Total</span>
                <span className="font-black text-2xl text-purple-700">{formatCurrency(grandTotal)}</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-2xl shadow-lg shadow-purple-600/30 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Proceed To Checkout <ArrowRight size={16} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
