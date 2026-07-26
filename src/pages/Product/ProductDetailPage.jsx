import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, ArrowRightLeft, Truck, ShieldCheck, RefreshCw, Star, CheckCircle2, ChevronRight, Plus, Minus, Share2 } from 'lucide-react';
import RatingStars from '../../components/Common/RatingStars';
import ProductCard from '../../components/Products/ProductCard';
import QuickViewModal from '../../components/Products/QuickViewModal';
import { getProductById, getProducts } from '../../services/api';
import { formatCurrency, calculateDiscountPercent } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';

import SafeImage from '../../components/Common/SafeImage';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare } = useCompare();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Active selections
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs', 'reviews', 'shipping'

  // Review form state
  const [reviewsList, setReviewsList] = useState([]);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });

  useEffect(() => {
    let active = true;
    setLoading(true);

    getProductById(id).then(found => {
      if (active) {
        if (found) {
          setProduct(found);
          setSelectedImgIndex(0);
          setSelectedColorIndex(0);
          setReviewsList([
            { id: 1, author: 'Alex Rivera', rating: 5, date: '2 days ago', text: 'Incredible speed and battery life! The display is crisp and vivid.' },
            { id: 2, author: 'Sarah Jenkins', rating: 4.5, date: '1 week ago', text: 'Fast delivery by DeviceHub. Product arrived in pristine original packaging.' }
          ]);

          // fetch related
          getProducts({ category: found.category }).then(rel => {
            setRelatedProducts(rel.filter(p => p.id !== found.id).slice(0, 5));
          });
        }
        setLoading(false);
      }
    });

    return () => { active = false; };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500 font-semibold">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-gray-900">Product Not Found</h2>
        <p className="text-xs text-gray-500 mt-1">The product you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="mt-4 inline-block bg-purple-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl">
          Back to Shop
        </Link>
      </div>
    );
  }

  const currentActiveColor = product.colors && product.colors[selectedColorIndex] 
    ? product.colors[selectedColorIndex] 
    : null;

  const activeImage = currentActiveColor && currentActiveColor.image 
    ? currentActiveColor.image 
    : (product.images[selectedImgIndex] || product.images[0]);

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const discountPct = calculateDiscountPercent(product.originalPrice, product.price);

  const handleAddToCart = () => {
    addToCart(product, quantity, currentActiveColor);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, currentActiveColor);
    navigate('/checkout');
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    setReviewsList([
      {
        id: Date.now(),
        author: newReview.name,
        rating: Number(newReview.rating),
        date: 'Just now',
        text: newReview.comment
      },
      ...reviewsList
    ]);
    setNewReview({ name: '', rating: 5, comment: '' });
  };

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6 font-medium">
          <Link to="/" className="hover:text-purple-600">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-purple-600">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-purple-600 font-bold truncate">{product.name}</span>
        </div>

        {/* Product Details Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xs">
          
          {/* Gallery Left (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-center justify-center h-96 overflow-hidden">
              <SafeImage
                src={activeImage}
                alt={product.name}
                className="max-h-80 w-auto object-contain transition duration-300 hover:scale-105"
              />
              {discountPct > 0 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-md uppercase">
                  -{discountPct}% OFF
                </span>
              )}
            </div>

            {/* Gallery Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="flex items-center gap-3 justify-center overflow-x-auto py-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIndex(idx)}
                    className={`w-16 h-16 bg-gray-50 rounded-xl p-1 border-2 transition ${
                      selectedImgIndex === idx ? 'border-purple-600 scale-105' : 'border-gray-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <SafeImage src={img} alt="thumb" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Center/Right (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 text-left">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider bg-purple-50 px-2.5 py-1 rounded-md border border-purple-100">
                  {product.categoryLabel}
                </span>
                <span className="text-xs text-gray-400 font-semibold">SKU: {product.sku}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 mt-2 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mt-3 pb-4 border-b border-gray-100">
                <RatingStars rating={product.rating} reviewsCount={product.reviewsCount} size={15} />
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  In Stock ({product.stock} units left)
                </span>
              </div>

              {/* Price & Savings */}
              <div className="my-4 flex items-baseline gap-3">
                <span className="text-3xl font-black text-purple-700">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-gray-400 line-through font-medium">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-xs font-extrabold text-emerald-600">
                    Save {formatCurrency(product.originalPrice - product.price)}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* Color Swatch Options */}
              {product.colors && product.colors.length > 0 && (
                <div className="mt-4">
                  <span className="text-xs font-bold text-gray-700 block mb-2">
                    Color: <span className="text-purple-600">{currentActiveColor?.name}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    {product.colors.map((col, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedColorIndex(idx)}
                        style={{ backgroundColor: col.hex }}
                        className={`w-7 h-7 rounded-full border-2 border-gray-300 transition ${
                          selectedColorIndex === idx ? 'ring-2 ring-purple-600 scale-110' : 'opacity-80 hover:opacity-100'
                        }`}
                        title={col.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Specs Highlights */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-medium text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                {Object.entries(product.specs || {}).slice(0, 4).map(([k, v], i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-purple-600 shrink-0" />
                    <span><strong className="capitalize">{k}:</strong> {v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity + Buttons */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                
                {/* Quantity */}
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50 w-full sm:w-auto">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-gray-600 hover:bg-gray-200 transition"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-6 text-sm font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-gray-600 hover:bg-gray-200 transition"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full sm:flex-1 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <ShoppingBag size={18} /> Add To Cart
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-gray-900 font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition shadow-md cursor-pointer"
                >
                  Buy Now
                </button>

              </div>

              {/* Wishlist / Compare / Share */}
              <div className="flex items-center justify-between text-xs text-gray-600 font-semibold pt-2">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`flex items-center gap-1.5 transition ${
                      inWishlist ? 'text-red-500' : 'hover:text-purple-600'
                    }`}
                  >
                    <Heart size={16} className={inWishlist ? 'fill-red-500' : ''} />
                    {inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
                  </button>

                  <button
                    onClick={() => addToCompare(product)}
                    className={`flex items-center gap-1.5 transition ${
                      inCompare ? 'text-purple-600' : 'hover:text-purple-600'
                    }`}
                  >
                    <ArrowRightLeft size={16} />
                    {inCompare ? 'In Compare' : 'Add to Compare'}
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-gray-400 hover:text-gray-700 cursor-pointer">
                  <Share2 size={15} /> Share Product
                </div>
              </div>

              {/* Trust Assurances */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs text-gray-600 font-medium">
                <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                  <Truck size={18} className="text-purple-600 shrink-0" />
                  <span>Free Express Delivery over $1200</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                  <ShieldCheck size={18} className="text-purple-600 shrink-0" />
                  <span>2 Year Store Warranty</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                  <RefreshCw size={18} className="text-purple-600 shrink-0" />
                  <span>30 Days Money Back</span>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Tabbed Specifications & Customer Reviews Section */}
        <div className="mt-10 bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-xs">
          <div className="flex border-b border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-600 gap-8">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-3 border-b-2 transition cursor-pointer ${
                activeTab === 'specs' ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`}
            >
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 border-b-2 transition cursor-pointer ${
                activeTab === 'reviews' ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`}
            >
              Customer Reviews ({reviewsList.length})
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-3 border-b-2 transition cursor-pointer ${
                activeTab === 'shipping' ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`}
            >
              Shipping & Policy
            </button>
          </div>

          {/* Tab 1: Specs Table */}
          {activeTab === 'specs' && (
            <div className="py-6 animate-in fade-in">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Detailed Hardware Parameters</h3>
              <div className="border border-gray-100 rounded-xl overflow-hidden divide-y divide-gray-100 text-xs">
                {Object.entries(product.specs || {}).map(([key, val], idx) => (
                  <div key={idx} className="grid grid-cols-1 md:grid-cols-3 p-3 hover:bg-purple-50/40 transition">
                    <span className="font-bold text-gray-900 capitalize">{key}</span>
                    <span className="md:col-span-2 text-gray-600 font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Reviews */}
          {activeTab === 'reviews' && (
            <div className="py-6 space-y-6 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Review List Left */}
                <div className="md:col-span-7 space-y-4">
                  <h3 className="text-sm font-bold text-gray-900">Verified Buyer Feedback</h3>
                  {reviewsList.map((rev) => (
                    <div key={rev.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-gray-900">{rev.author}</span>
                        <span className="text-[10px] text-gray-400">{rev.date}</span>
                      </div>
                      <RatingStars rating={rev.rating} size={12} showScore={false} />
                      <p className="text-xs text-gray-600 font-medium mt-2">{rev.text}</p>
                    </div>
                  ))}
                </div>

                {/* Submit Form Right */}
                <div className="md:col-span-5 bg-purple-50/50 p-5 rounded-2xl border border-purple-100">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Write a Customer Review</h3>
                  <form onSubmit={handleAddReview} className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">Your Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        className="w-full bg-white px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-purple-600"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">Rating</label>
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                        className="w-full bg-white px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-purple-600"
                      >
                        <option value="5">5 Stars - Excellent</option>
                        <option value="4">4 Stars - Very Good</option>
                        <option value="3">3 Stars - Average</option>
                        <option value="2">2 Stars - Poor</option>
                        <option value="1">1 Star - Disappointed</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">Review Details</label>
                      <textarea
                        rows="3"
                        placeholder="Share your experience..."
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        className="w-full bg-white px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-purple-600"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-purple-600 text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl hover:bg-purple-700 transition"
                    >
                      Submit Review
                    </button>
                  </form>
                </div>

              </div>
            </div>
          )}

          {/* Tab 3: Shipping */}
          {activeTab === 'shipping' && (
            <div className="py-6 text-xs text-gray-600 space-y-3 leading-relaxed animate-in fade-in">
              <p>
                <strong>Express Courier Shipping:</strong> Orders placed before 3:00 PM EST ship same-day via FedEx or UPS Air with real-time tracking numbers provided via email.
              </p>
              <p>
                <strong>Hassle-Free Returns:</strong> Enjoy a 30-day money-back guarantee. If you are not completely satisfied with your purchase, contact support for a pre-paid return label.
              </p>
            </div>
          )}

        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-heading font-extrabold text-gray-900 mb-6 pb-2 border-b border-gray-200">
              Related Electronics
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      <QuickViewModal />
    </div>
  );
}
