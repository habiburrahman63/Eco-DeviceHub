import { products } from '../data/products';
import { categories } from '../data/categories';
import { brands } from '../data/brands';
import { blogs } from '../data/blogs';

export const getProducts = async (filters = {}) => {
  // Simulating async network delay for skeleton loading state verification
  await new Promise(resolve => setTimeout(resolve, 150));
  
  let result = [...products];

  if (filters.category && filters.category !== 'all' && filters.category !== 'All Categories') {
    const target = filters.category.toLowerCase().trim();
    const matchedCatObj = categories.find(
      c => c.id.toLowerCase() === target || c.slug.toLowerCase() === target || c.name.toLowerCase() === target
    );
    const slugMatch = matchedCatObj ? matchedCatObj.slug.toLowerCase() : target;
    const idMatch = matchedCatObj ? matchedCatObj.id.toLowerCase() : target;
    const nameMatch = matchedCatObj ? matchedCatObj.name.toLowerCase() : target;

    result = result.filter(p => {
      const pCat = (p.category || '').toLowerCase();
      const pLabel = (p.categoryLabel || '').toLowerCase();

      return (
        pCat === slugMatch ||
        pCat === idMatch ||
        pCat === nameMatch ||
        pLabel === slugMatch ||
        pLabel === idMatch ||
        pLabel === nameMatch ||
        (slugMatch === 'laptops' && (pCat === 'laptops' || pLabel.includes('laptop'))) ||
        (slugMatch === 'pc-components' && (pCat === 'pc-components' || ['graphics cards', 'processors', 'memory', 'storage', 'monitors'].includes(pLabel))) ||
        (slugMatch === 'appliances' && (pCat === 'appliances' || ['ovens', 'blenders', 'fridges', 'vacuums', 'coffee makers', 'kitchen'].includes(pLabel))) ||
        (slugMatch === 'gaming' && (pCat === 'gaming' || ['consoles games', 'gamepads', 'pc games', 'wheels'].includes(pLabel))) ||
        pCat.includes(slugMatch) ||
        slugMatch.includes(pCat)
      );
    });
  }

  if (filters.brand && filters.brand !== 'all') {
    result = result.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase());
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) || 
      p.categoryLabel.toLowerCase().includes(q)
    );
  }

  if (filters.minPrice) {
    result = result.filter(p => p.price >= parseFloat(filters.minPrice));
  }

  if (filters.maxPrice) {
    result = result.filter(p => p.price <= parseFloat(filters.maxPrice));
  }

  if (filters.inStock) {
    result = result.filter(p => p.stock > 0);
  }

  if (filters.rating) {
    result = result.filter(p => p.rating >= parseFloat(filters.rating));
  }

  // Sorting
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // popularity
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
    }
  }

  return result;
};

export const getProductById = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return products.find(p => p.id === id) || null;
};

export const getCategories = async () => {
  return categories;
};

export const getBrands = async () => {
  return brands;
};

export const getBlogs = async () => {
  return blogs;
};
