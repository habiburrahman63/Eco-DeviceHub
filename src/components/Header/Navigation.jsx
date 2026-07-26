import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  ChevronDown, ChevronRight, Zap, Sparkles, ShieldCheck, Truck, Layers, Flame,
  Smartphone, Laptop, Cpu, Gamepad2, Microwave, Tv, Home, Camera, ArrowRight
} from 'lucide-react';
import { categories } from '../../data/categories';

const iconMap = {
  Smartphone,
  Laptop,
  Cpu,
  Gamepad2,
  Microwave,
  Tv,
  Home,
  Camera
};

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSubcategoryClick = (catSlug, filterBrand, e) => {
    e.stopPropagation();
    setIsOpen(false);
    navigate(`/shop?category=${catSlug}&brand=${filterBrand || 'all'}`);
  };

  return (
    <div className="bg-white border-b border-gray-100 hidden lg:block text-sm relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left Category Mega Trigger */}
        <div 
          ref={dropdownRef}
          className="relative"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
        >
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}
            className="flex items-center gap-3 bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-3.5 rounded-t-xl transition cursor-pointer select-none"
            aria-expanded={isOpen}
            aria-label="Browse Categories"
          >
            <Layers size={18} />
            <span>BROWSE CATEGORIES</span>
            <ChevronDown size={16} className={`transition duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Mega Dropdown Menu + Flyout Panel */}
          {isOpen && (
            <div 
              className="absolute top-full left-0 flex bg-white border border-gray-100 rounded-b-2xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150 overflow-hidden min-w-[640px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Category Sidebar List */}
              <div className="w-72 bg-white border-r border-gray-100 py-2 shrink-0">
                {categories.map((cat) => {
                  const IconComponent = iconMap[cat.icon] || Smartphone;
                  const isHovered = activeCategory.id === cat.id;

                  return (
                    <div
                      key={cat.id}
                      onMouseEnter={() => setActiveCategory(cat)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCategory(cat);
                      }}
                      className={`flex items-center justify-between px-5 py-2.5 transition text-xs font-semibold cursor-pointer ${
                        isHovered 
                          ? 'bg-purple-600 text-white font-bold' 
                          : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent size={16} className={isHovered ? 'text-white' : 'text-gray-400'} />
                        <span>{cat.name}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded font-extrabold ${
                          isHovered 
                            ? 'bg-white/20 text-white' 
                            : 'text-gray-400 bg-gray-100'
                        }`}>
                          {cat.count}
                        </span>
                        <ChevronRight size={14} className={isHovered ? 'text-white' : 'text-gray-300'} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Flyout Submenu Panel */}
              <div className="flex-1 bg-gradient-to-br from-purple-50/30 to-white p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-purple-100 mb-3">
                    <h3 className="text-sm font-heading font-extrabold text-gray-900">
                      {activeCategory.name} Subcategories
                    </h3>
                    <Link
                      to={`/category/${activeCategory.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1"
                    >
                      <span>View All {activeCategory.name}</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>

                  <p className="text-xs text-gray-500 mb-4 line-clamp-2 font-medium">
                    {activeCategory.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {activeCategory.subcategories ? (
                      activeCategory.subcategories.map((sub, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => handleSubcategoryClick(activeCategory.slug, sub.filter, e)}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-gray-100 hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700 transition text-xs font-semibold text-gray-700 text-left cursor-pointer group shadow-2xs"
                        >
                          <span>{sub.name}</span>
                          <ChevronRight size={12} className="text-gray-300 group-hover:text-purple-600 transition" />
                        </button>
                      ))
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          navigate(`/category/${activeCategory.slug}`);
                        }}
                        className="col-span-2 py-3 bg-purple-600 text-white font-bold text-xs rounded-xl hover:bg-purple-700 transition text-center cursor-pointer"
                      >
                        Explore {activeCategory.name} Catalog
                      </button>
                    )}
                  </div>
                </div>

                {/* Bottom Featured Banner in Flyout */}
                <div 
                  onClick={() => {
                    setIsOpen(false);
                    navigate(`/category/${activeCategory.slug}`);
                  }}
                  className="mt-4 p-3 bg-gradient-to-r from-purple-700 to-indigo-800 text-white rounded-xl shadow-md flex items-center justify-between cursor-pointer group hover:shadow-lg transition"
                >
                  <div className="text-xs">
                    <span className="text-[10px] font-extrabold uppercase text-purple-200 block">Featured Collection</span>
                    <span className="font-bold text-white">Top Rated {activeCategory.name}</span>
                  </div>
                  <span className="bg-white/20 group-hover:bg-white text-white group-hover:text-purple-700 px-3 py-1 rounded-full text-[10px] font-extrabold transition">
                    Shop Now →
                  </span>
                </div>

              </div>

            </div>
          )}
        </div>

        {/* Center Main Nav Links */}
        <nav className="flex items-center gap-8 font-semibold text-gray-800">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `py-3.5 border-b-2 transition ${
                isActive ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `py-3.5 border-b-2 transition flex items-center gap-1 ${
                isActive ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`
            }
          >
            Shop <Flame size={14} className="text-amber-500 fill-amber-400" />
          </NavLink>

          <NavLink
            to="/category/smartphones"
            className={({ isActive }) =>
              `py-3.5 border-b-2 transition ${
                isActive ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`
            }
          >
            Smartphones
          </NavLink>

          <NavLink
            to="/category/laptops"
            className={({ isActive }) =>
              `py-3.5 border-b-2 transition ${
                isActive ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`
            }
          >
            Laptops & PCs
          </NavLink>

          <NavLink
            to="/category/gaming"
            className={({ isActive }) =>
              `py-3.5 border-b-2 transition ${
                isActive ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`
            }
          >
            Gaming
          </NavLink>

          <NavLink
            to="/category/cameras"
            className={({ isActive }) =>
              `py-3.5 border-b-2 transition ${
                isActive ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`
            }
          >
            Cameras
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `py-3.5 border-b-2 transition ${
                isActive ? 'border-purple-600 text-purple-600' : 'border-transparent hover:text-purple-600'
              }`
            }
          >
            Blog Articles
          </NavLink>
        </nav>

        {/* Right Info Badges */}
        <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
          <div className="flex items-center gap-1.5">
            <Truck size={15} className="text-purple-600" />
            <span>Free Express Delivery</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-purple-600" />
            <span>2 Year Warranty</span>
          </div>
        </div>

      </div>
    </div>
  );
}
