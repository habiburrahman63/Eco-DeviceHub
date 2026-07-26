import React, { useState, useEffect } from 'react';
import CategorySidebar from '../../components/Hero/CategorySidebar';
import HeroSlider from '../../components/Hero/HeroSlider';
import HotDealsCard from '../../components/Hero/HotDealsCard';
import BrandMarquee from '../../components/Brands/BrandMarquee';
import ProductTabsSection from '../../components/Products/ProductTabsSection';
import LimitedOfferBanner from '../../components/Deals/LimitedOfferBanner';
import FlashDeals from '../../components/Deals/FlashDeals';
import CategoryGrid from '../../components/Categories/CategoryGrid';
import LatestArticles from '../../components/Blog/LatestArticles';
import NewsletterSection from '../../components/Newsletter/NewsletterSection';
import QuickViewModal from '../../components/Products/QuickViewModal';
import { getProducts } from '../../services/api';
import { ChevronDown, ChevronUp, ShoppingBag } from 'lucide-react';

export default function HomePage() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seoExpanded, setSeoExpanded] = useState(false);

  useEffect(() => {
    getProducts().then(res => {
      setAllProducts(res);
      setLoading(false);
    });
  }, []);

  // Filter products for specific sections
  const bestsellers = allProducts.filter(p => p.isBestseller || p.rating >= 4.8);
  const appliances = allProducts.filter(p => p.category === 'appliances');
  const gaming = allProducts.filter(p => p.category === 'gaming');

  return (
    <div className="min-h-screen">
      
      {/* 1. Hero Section (Three-Column Layout matching WoodMart Electronics 3) */}
      <section className="pt-6 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Column: Category Sidebar */}
            <div className="hidden lg:block lg:col-span-3">
              <CategorySidebar />
            </div>

            {/* Center Column: Large Hero Slider */}
            <div className="lg:col-span-6">
              <HeroSlider />
            </div>

            {/* Right Column: Hot Deals Card */}
            <div className="lg:col-span-3">
              <HotDealsCard />
            </div>

          </div>
        </div>
      </section>

      {/* 2. Brand Logos Infinite Marquee */}
      <BrandMarquee />

      {/* 3. Bestsellers in Category Section */}
      <ProductTabsSection
        title="Bestsellers in Category"
        tabs={['Smartphones', 'PC & Components', 'Appliances', 'Gaming']}
        products={allProducts}
        defaultTab="Smartphones"
      />

      {/* 4. Popular in Appliances */}
      <ProductTabsSection
        title="Popular in Appliances"
        products={appliances}
        tabs={[]}
      />

      {/* 5. Limited Offers Section (AirPods Banner + Side items) */}
      <LimitedOfferBanner />

      {/* 6. Popular in Gaming */}
      <ProductTabsSection
        title="Popular in Gaming"
        products={gaming}
        tabs={[]}
      />

      {/* 7. Flash Deals with Sold Progress Bars */}
      <FlashDeals />

      {/* 8. Categories Grid */}
      <CategoryGrid />

      {/* 9. Useful Articles (Blog Cards) */}
      <LatestArticles />

      {/* 10. Store SEO Description Text Block (Matching reference bottom text) */}
      <section className="py-8 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl text-left">
            <h3 className="text-base font-bold text-gray-900 mb-2">
              Online store of household appliances and electronics
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Then the question arises: where’s the content? Not there yet? That’s not so bad, there’s some dummy copy to the rescue. But worse, what if the fish doesn’t fit in the can, the foot’s too big for the boot? Or too small? To short sentences, to many headings, images too large for the proposed design, or too small, or they fit in but it looks iffy for reasons.
            </p>

            {seoExpanded && (
              <div className="mt-3 text-xs text-gray-600 leading-relaxed space-y-2 animate-in fade-in">
                <p>
                  <strong>Online shopping that really is convenient</strong>
                </p>
                <p>
                  A client that’s unhappy for a reason is a problem, a client that’s unhappy though he or she can’t quite put a finger on it is worse. Chances are there wasn’t collaboration, communication, and checkpoints, there wasn’t a process agreed upon or specified with the granularity required. It’s content strategy gone awry right from the start. If that’s what you think how bout the other way around? How can you evaluate content without design? No typography, no colors, no layout, no styles, all those things that convey the important signals that go beyond the mere textual, hierarchies of information, weight.
                </p>
              </div>
            )}

            <button
              onClick={() => setSeoExpanded(!seoExpanded)}
              className="mt-3 text-xs font-bold text-purple-600 hover:text-purple-800 flex items-center gap-1 cursor-pointer"
            >
              <span>{seoExpanded ? 'Read Less' : 'Read More'}</span>
              {seoExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>
      </section>

      {/* 11. Newsletter Subscription */}
      <NewsletterSection />

      {/* Quick View Lightbox Modal */}
      <QuickViewModal />

    </div>
  );
}
