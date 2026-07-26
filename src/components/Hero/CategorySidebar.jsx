import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Smartphone, Laptop, Cpu, Gamepad2, Microwave, Tv, Home, Camera, ChevronRight, ArrowRight } from 'lucide-react';
import { categories } from '../../data/categories';

const iconMap = {
  Smartphone: Smartphone,
  Laptop: Laptop,
  Cpu: Cpu,
  Gamepad2: Gamepad2,
  Microwave: Microwave,
  Tv: Tv,
  Home: Home,
  Camera: Camera
};

export default function CategorySidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [hoveredCat, setHoveredCat] = useState(null);

  const handleSubcategoryClick = (e, catSlug, filterBrand) => {
    e.stopPropagation();
    setHoveredCat(null);
    navigate(`/shop?category=${catSlug}&brand=${filterBrand || 'all'}`);
  };

  return (
    <div 
      className="bg-white rounded-2xl border border-gray-100 shadow-xs h-full flex flex-col justify-between relative z-30"
      onMouseLeave={() => setHoveredCat(null)}
    >
      <div className="p-3">
        {categories.map((cat) => {
          const IconComponent = iconMap[cat.icon] || Smartphone;
          const isActive = location.pathname === `/category/${cat.slug}`;
          const isHovered = hoveredCat?.id === cat.id;

          return (
            <div
              key={cat.id}
              className="relative"
              onMouseEnter={() => setHoveredCat(cat)}
            >
              <Link
                to={`/category/${cat.slug}`}
                onClick={() => setHoveredCat(null)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition group mb-0.5 cursor-pointer ${
                  isActive || isHovered
                    ? 'bg-purple-600 text-white shadow-xs font-bold'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent
                    size={16}
                    className={isActive || isHovered ? 'text-white' : 'text-gray-400 group-hover:text-purple-600 transition'}
                  />
                  <span className="truncate">{cat.name}</span>
                </div>
                <ChevronRight
                  size={14}
                  className={isActive || isHovered ? 'text-white' : 'text-gray-300 group-hover:text-purple-600 group-hover:translate-x-0.5 transition'}
                />
              </Link>

              {/* Side Flyout Submenu Panel */}
              {isHovered && (
                <div 
                  className="absolute left-full top-0 ml-2 w-72 bg-white rounded-2xl border border-gray-100 shadow-2xl z-50 p-4 animate-in fade-in slide-in-from-left-2 duration-150"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-purple-100 mb-3">
                    <h4 className="font-heading font-extrabold text-xs text-gray-900">
                      {cat.name} Quick Links
                    </h4>
                    <span className="text-[10px] bg-purple-100 text-purple-700 font-extrabold px-2 py-0.5 rounded-full">
                      {cat.count} Items
                    </span>
                  </div>

                  <p className="text-[11px] text-gray-500 mb-3 leading-snug font-medium">
                    {cat.description}
                  </p>

                  <div className="space-y-1.5 mb-3">
                    {cat.subcategories?.map((sub, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => handleSubcategoryClick(e, cat.slug, sub.filter)}
                        className="w-full flex items-center justify-between p-2 rounded-xl bg-gray-50 hover:bg-purple-50 hover:text-purple-700 text-xs font-semibold text-gray-700 transition cursor-pointer text-left group"
                      >
                        <span>{sub.name}</span>
                        <ChevronRight size={12} className="text-gray-300 group-hover:text-purple-600 transition" />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setHoveredCat(null);
                      navigate(`/category/${cat.slug}`);
                    }}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Browse All {cat.name}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}
