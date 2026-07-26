import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../../data/heroSlides';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import SafeImage from '../Common/SafeImage';

export default function HeroSlider() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [[currentIndex, direction], setPage] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef(null);

  // Preload all slide images on mount for instantaneous, lag-free transitions
  useEffect(() => {
    heroSlides.forEach((s) => {
      if (s.image) {
        const img = new Image();
        img.src = s.image;
      }
    });
  }, []);

  const paginate = useCallback((newDirection) => {
    setPage(([prevIndex]) => [
      (prevIndex + newDirection + heroSlides.length) % heroSlides.length,
      newDirection
    ]);
  }, []);

  // Stable autoplay interval
  useEffect(() => {
    if (isPaused) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      return;
    }

    autoPlayRef.current = setInterval(() => {
      paginate(1);
    }, 5500);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, paginate]);

  const slide = heroSlides[currentIndex];

  const handleBuyNow = () => {
    let matched;
    if (slide.id === 1) matched = products.find(p => p.id === 'macbook-pro-m3-max' || p.category === 'laptops');
    else if (slide.id === 2) matched = products.find(p => p.id === 'samsung-s24-ultra' || p.category === 'smartphones');
    else matched = products.find(p => p.id === 'ps5-slim' || p.category === 'gaming');

    if (!matched) {
      matched = {
        id: `slide-${slide.id}`,
        name: slide.title,
        price: slide.price,
        images: [slide.image],
        categoryLabel: slide.category
      };
    }
    addToCart(matched, 1);
  };

  // Hardware-accelerated fluid variants (simultaneous slide + crossfade, zero blank gap)
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.98,
      position: 'absolute'
    }),
    center: {
      x: '0%',
      opacity: 1,
      scale: 1,
      position: 'relative',
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.35, ease: 'easeOut' },
        scale: { duration: 0.35, ease: 'easeOut' }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.98,
      position: 'absolute',
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25, ease: 'easeIn' },
        scale: { duration: 0.25, ease: 'easeIn' }
      }
    })
  };

  // Touch drag swipe handler
  const handleDragEnd = (e, { offset, velocity }) => {
    const swipeConfidenceThreshold = 10000;
    const swipePower = Math.abs(offset.x) * velocity.x;

    if (swipePower < -swipeConfidenceThreshold || offset.x < -100) {
      paginate(1);
    } else if (swipePower > swipeConfidenceThreshold || offset.x > 100) {
      paginate(-1);
    }
  };

  return (
    <div 
      className="relative bg-gradient-to-br from-gray-100 via-gray-50 to-purple-50/50 rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden h-full min-h-[420px] lg:min-h-[450px] flex flex-col justify-between p-5 sm:p-8 lg:p-10 group select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      
      {/* Directional Arrows Left & Right */}
      <button
        type="button"
        onClick={() => paginate(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 hover:bg-purple-600 hover:text-white text-gray-800 shadow-xl border border-gray-100 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={() => paginate(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 hover:bg-purple-600 hover:text-white text-gray-800 shadow-xl border border-gray-100 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Main Slide Content Area */}
      <div className="relative flex-1 flex items-center overflow-hidden min-h-[300px]">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={slide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center touch-pan-y"
          >
            {/* Text Content Left */}
            <div className="md:col-span-7 flex flex-col items-start gap-2.5 z-10">
              
              <div className="flex items-center gap-2">
                <span className="bg-purple-600 text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider shadow-xs flex items-center gap-1.5">
                  <Sparkles size={12} /> {slide.tag}
                </span>
                {slide.discount && (
                  <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-amber-200">
                    {slide.discount}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-black text-gray-900 leading-tight tracking-tight">
                {slide.title}
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-md line-clamp-2">
                {slide.subtitle}
              </p>

              {/* Feature Tags */}
              <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 my-1.5 text-xs text-gray-600 font-medium">
                {slide.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <CheckCircle size={14} className="text-purple-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Price & CTA Button */}
              <div className="flex flex-wrap items-center gap-4 pt-2 w-full">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-black text-gray-900">${slide.price.toFixed(2)}</span>
                  <span className="text-sm text-gray-400 line-through">${slide.originalPrice.toFixed(2)}</span>
                </div>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 hover:scale-102 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <span>{slide.linkText}</span>
                  <ArrowRight size={16} />
                </button>
              </div>

            </div>

            {/* Product Image Right */}
            <div className="md:col-span-5 flex justify-center items-center">
              <div className="relative p-2 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/90 transform hover:scale-102 transition duration-300">
                <SafeImage
                  src={slide.image}
                  alt={slide.title}
                  className="max-h-52 sm:max-h-60 lg:max-h-64 w-auto object-cover rounded-2xl pointer-events-none"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Pagination & Tab Switcher */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-200/60 mt-4 z-20">
        
        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          {heroSlides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setPage([idx, idx > currentIndex ? 1 : -1])}
              className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                idx === currentIndex
                  ? 'bg-purple-600 text-white shadow-md scale-102'
                  : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600 border border-gray-200'
              }`}
            >
              {s.tabLabel}
            </button>
          ))}
        </div>

        {/* Dots Indicator */}
        <div className="flex items-center gap-1.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPage([idx, idx > currentIndex ? 1 : -1])}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-6 bg-purple-600 shadow-xs' : 'w-2 bg-gray-300 hover:bg-purple-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

