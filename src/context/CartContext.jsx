import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('devicehub_cart') || localStorage.getItem('electromart_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('devicehub_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (product, quantity = 1, selectedColor = null) => {
    const colorToUse = selectedColor || (product.colors && product.colors[0] ? product.colors[0] : null);
    
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => 
        item.product.id === product.id && 
        (item.selectedColor?.name === colorToUse?.name || (!item.selectedColor && !colorToUse))
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedColor: colorToUse }];
      }
    });

    showToast(`Added "${product.name}" to your cart!`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId, colorName = null) => {
    setCartItems(prev => prev.filter(item => !(item.product.id === productId && item.selectedColor?.name === colorName)));
    showToast("Item removed from cart");
  };

  const updateQuantity = (productId, colorName, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId, colorName);
      return;
    }
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedColor?.name === colorName) {
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  const freeShippingThreshold = 1200;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  let discountAmount = 0;
  if (appliedCoupon === 'ELECTRO10') {
    discountAmount = subtotal * 0.10;
  } else if (appliedCoupon === 'SAVE50') {
    discountAmount = 50;
  }

  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'ELECTRO10' || cleanCode === 'SAVE50') {
      setAppliedCoupon(cleanCode);
      showToast(`Coupon "${cleanCode}" applied successfully!`);
      return { success: true, message: "Coupon applied!" };
    } else {
      showToast("Invalid coupon code. Try ELECTRO10");
      return { success: false, message: "Invalid coupon code" };
    }
  };

  const grandTotal = Math.max(0, subtotal - discountAmount);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      subtotal,
      grandTotal,
      totalItems,
      freeShippingThreshold,
      freeShippingProgress,
      amountNeededForFreeShipping,
      appliedCoupon,
      applyCoupon,
      discountAmount,
      toastMessage
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
