import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import TopBar from './components/Header/TopBar';
import MainHeader from './components/Header/MainHeader';
import Navigation from './components/Header/Navigation';
import MobileDrawer from './components/Header/MobileDrawer';
import CartDrawer from './pages/Cart/CartDrawer';
import ToastNotification from './components/Common/ToastNotification';
import Footer from './components/Footer/Footer';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { CompareProvider } from './context/CompareContext';
import { QuickViewProvider } from './context/QuickViewContext';
import { SearchProvider } from './context/SearchContext';

import AuthModal from './components/Auth/AuthModal';

// Pages
import HomePage from './pages/Home/HomePage';
import ShopPage from './pages/Shop/ShopPage';
import ProductDetailPage from './pages/Product/ProductDetailPage';
import CategoryPage from './pages/Category/CategoryPage';
import CartPage from './pages/Cart/CartPage';
import CheckoutPage from './pages/Checkout/CheckoutPage';
import WishlistPage from './pages/Wishlist/WishlistPage';
import ComparePage from './pages/Compare/ComparePage';
import SearchPage from './pages/Search/SearchPage';
import BlogPage from './pages/Blog/BlogPage';
import BlogDetailPage from './pages/Blog/BlogDetailPage';
import AccountPage from './pages/Account/AccountPage';
import AboutPage from './pages/About/AboutPage';
import ContactPage from './pages/Contact/ContactPage';
import FaqPage from './pages/FAQ/FaqPage';
import NotFoundPage from './pages/NotFound/NotFoundPage';

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <CompareProvider>
            <QuickViewProvider>
              <SearchProvider>
                <div className="min-h-screen flex flex-col bg-gray-50/50 text-gray-900 font-sans selection:bg-purple-600 selection:text-white">
                  <ScrollToTop />
                  
                  {/* Header Components */}
                  <TopBar />
                  <MainHeader onOpenMobileDrawer={() => setMobileDrawerOpen(true)} />
                  <Navigation />
                  <MobileDrawer isOpen={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />

                  {/* Main Content View */}
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/shop" element={<ShopPage />} />
                      <Route path="/product/:id" element={<ProductDetailPage />} />
                      <Route path="/category/:slug" element={<CategoryPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/wishlist" element={<WishlistPage />} />
                      <Route path="/compare" element={<ComparePage />} />
                      <Route path="/search" element={<SearchPage />} />
                      <Route path="/blog" element={<BlogPage />} />
                      <Route path="/blog/:id" element={<BlogDetailPage />} />
                      <Route path="/account" element={<AccountPage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/faq" element={<FaqPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </main>

                  {/* Shopping Cart Drawer, Auth Modal & Global Toast */}
                  <CartDrawer />
                  <AuthModal />
                  <ToastNotification />

                  {/* Footer */}
                  <Footer />
                </div>
              </SearchProvider>
            </QuickViewProvider>
          </CompareProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
