import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { ShieldCheck, CreditCard, Lock, CheckCircle2, Truck, ArrowRight, Printer } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';
import Modal from '../../components/Common/Modal';

import SafeImage from '../../components/Common/SafeImage';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, discount, clearCart } = useCart();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [completedOrder, setCompletedOrder] = useState(null);

  const grandTotal = Math.max(0, subtotal - discount);

  if (cartItems.length === 0 && !completedOrder) {
    return (
      <div className="py-16 max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="text-xs text-gray-500 mt-1">Please add products before checking out.</p>
        <button onClick={() => navigate('/shop')} className="mt-4 bg-purple-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl">
          Return to Shop
        </button>
      </div>
    );
  }

  const onSubmit = (data) => {
    // Fire confetti celebration
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    const orderData = {
      orderId: 'WM-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      customer: data,
      items: [...cartItems],
      total: grandTotal,
      paymentMethod
    };

    setCompletedOrder(orderData);
    clearCart();
  };

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 mb-6 pb-4 border-b border-gray-200 flex items-center justify-between">
          <span>Checkout & Shipping</span>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
            <Lock size={12} /> 256-Bit SSL Encrypted
          </span>
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Billing Form Left */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-xs space-y-6">
            <h3 className="font-bold text-base text-gray-900 border-b border-gray-100 pb-3">
              1. Customer Billing & Delivery Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">First Name *</label>
                <input
                  type="text"
                  {...register('firstName', { required: 'First name is required' })}
                  placeholder="John"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
                />
                {errors.firstName && <span className="text-[10px] text-red-500">{errors.firstName.message}</span>}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Last Name *</label>
                <input
                  type="text"
                  {...register('lastName', { required: 'Last name is required' })}
                  placeholder="Doe"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
                />
                {errors.lastName && <span className="text-[10px] text-red-500">{errors.lastName.message}</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  {...register('email', { required: 'Email is required' })}
                  placeholder="john@example.com"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
                />
                {errors.email && <span className="text-[10px] text-red-500">{errors.email.message}</span>}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  {...register('phone', { required: 'Phone is required' })}
                  placeholder="(686) 492-1041"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
                />
                {errors.phone && <span className="text-[10px] text-red-500">{errors.phone.message}</span>}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Street Address *</label>
              <input
                type="text"
                {...register('address', { required: 'Street address is required' })}
                placeholder="1060 Cudahy Pl, Suite 200"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
              />
              {errors.address && <span className="text-[10px] text-red-500">{errors.address.message}</span>}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Town / City *</label>
                <input
                  type="text"
                  {...register('city', { required: 'City is required' })}
                  placeholder="San Diego"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">State / Province</label>
                <input
                  type="text"
                  {...register('state')}
                  placeholder="California"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">ZIP / Postcode *</label>
                <input
                  type="text"
                  {...register('zip', { required: 'ZIP is required' })}
                  placeholder="92110"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-purple-600"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="pt-6 border-t border-gray-100 space-y-3">
              <h3 className="font-bold text-base text-gray-900 pb-2">2. Payment Method</h3>
              
              <div className="space-y-2">
                <label
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition ${
                    paymentMethod === 'card' ? 'border-purple-600 bg-purple-50/50' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => {}} className="accent-purple-600" />
                    <span className="text-xs font-bold text-gray-900">Credit / Debit Card</span>
                  </div>
                  <CreditCard size={18} className="text-purple-600" />
                </label>

                {paymentMethod === 'card' && (
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3 text-xs">
                    <div>
                      <label className="text-gray-600 font-semibold block mb-1">Card Number</label>
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 8892"
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-purple-600 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-gray-600 font-semibold block mb-1">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-purple-600"
                        />
                      </div>
                      <div>
                        <label className="text-gray-600 font-semibold block mb-1">CVV Security</label>
                        <input
                          type="text"
                          placeholder="CVC"
                          className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-purple-600"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <label
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition ${
                    paymentMethod === 'cod' ? 'border-purple-600 bg-purple-50/50' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => {}} className="accent-purple-600" />
                    <span className="text-xs font-bold text-gray-900">Cash on Delivery (COD)</span>
                  </div>
                  <Truck size={18} className="text-gray-500" />
                </label>
              </div>
            </div>

          </div>

          {/* Order Summary Right */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-xs space-y-4">
            <h3 className="font-bold text-base text-gray-900 pb-3 border-b border-gray-100">
              Order Review ({cartItems.length} items)
            </h3>

            <div className="divide-y divide-gray-100 max-h-72 overflow-y-auto no-scrollbar">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.selectedColor?.name || ''}`} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <SafeImage src={item.selectedColor?.image || item.images[0]} alt={item.name} className="w-12 h-12 object-contain bg-gray-50 rounded-lg p-1 border" />
                    <div>
                      <h4 className="font-bold text-gray-900 truncate max-w-[180px]">{item.name}</h4>
                      <span className="text-[10px] text-gray-400">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-black text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs font-medium text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount</span>
                  <span>-{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Courier Shipping</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>
              <div className="pt-2 border-t border-gray-100 flex justify-between items-baseline font-bold text-gray-900 text-sm">
                <span>Total Payment</span>
                <span className="font-black text-2xl text-purple-700">{formatCurrency(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-black text-sm uppercase tracking-wider py-4 rounded-2xl shadow-xl shadow-purple-600/30 transition cursor-pointer flex items-center justify-center gap-2"
            >
              Place Order Now <ArrowRight size={18} />
            </button>
          </div>

        </form>

      </div>

      {/* Confirmation Invoice Modal */}
      {completedOrder && (
        <Modal isOpen={!!completedOrder} onClose={() => navigate('/')} title="Order Successfully Placed!">
          <div className="text-center space-y-4 text-xs">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">Thank You for Your Order!</h2>
              <p className="text-gray-500 mt-1">Order Ref: <strong className="text-purple-600">{completedOrder.orderId}</strong></p>
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl text-left border border-gray-100 space-y-2 text-gray-700">
              <div className="flex justify-between font-bold border-b pb-2">
                <span>Recipient:</span>
                <span>{completedOrder.customer.firstName} {completedOrder.customer.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Address:</span>
                <span>{completedOrder.customer.address}, {completedOrder.customer.city}</span>
              </div>
              <div className="flex justify-between">
                <span>Amount Paid:</span>
                <span className="font-black text-purple-700">{formatCurrency(completedOrder.total)}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1"
              >
                <Printer size={14} /> Print Receipt
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex-1 bg-purple-600 text-white font-bold py-2.5 rounded-xl hover:bg-purple-700 transition"
              >
                Return to Store
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
}
