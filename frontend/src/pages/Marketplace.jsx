import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Filter, Search, Star, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { mockAuctions as mockProducts } from '../data/mockAuctions';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const LiveTimer = ({ endDateStr }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const end = new Date(endDateStr);
      const now = new Date();
      const diffMs = end - now;
      if (diffMs <= 0) return "Ended";
      const h = Math.floor(diffMs / 3600000);
      const m = Math.floor((diffMs % 3600000) / 60000);
      const s = Math.floor((diffMs / 1000) % 60);
      const pad = (n) => n.toString().padStart(2, '0');
      return `${pad(h)}h ${pad(m)}m ${pad(s)}s`;
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [endDateStr]);

  return <span>{timeLeft}</span>;
};

const Marketplace = () => {
  const query = useQuery();
  const searchParam = query.get('search') || '';
  const categoryParam = query.get('category') || '';

  const [searchTerm, setSearchTerm] = useState(searchParam);
  const [selectedCategories, setSelectedCategories] = useState(categoryParam ? [categoryParam] : []);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('newest');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync URL search to local state
  useEffect(() => {
    if (searchParam) setSearchTerm(searchParam);
    if (categoryParam && !selectedCategories.includes(categoryParam)) {
      setSelectedCategories([categoryParam]);
    }
  }, [searchParam, categoryParam]);

  const categories = [
    'Vintage Cars', 'Vintage Bikes', 'Laptops', 'Vintage Watches', 'Rare Coins', 'Antique Furniture'
  ];

  const handleCategoryChange = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];

    // Search filter
    if (searchTerm) {
      const lowerQuery = searchTerm.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(lowerQuery) || 
        p.description.toLowerCase().includes(lowerQuery)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    // Price filter
    if (priceRange.min !== '') {
      result = result.filter(p => p.price >= Number(priceRange.min));
    }
    if (priceRange.max !== '') {
      result = result.filter(p => p.price <= Number(priceRange.max));
    }

    // Sorting
    switch (sortBy) {
      case 'price_low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default: // newest - we'll just leave original order for mock data
        break;
    }

    return result;
  }, [searchTerm, selectedCategories, priceRange, sortBy]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Mobile Filter Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center sticky top-16 z-30 shadow-sm">
        <button 
          onClick={() => setIsMobileFiltersOpen(true)}
          className="flex items-center space-x-2 text-gray-700 font-medium"
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span>Filters</span>
        </button>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Sort:</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm font-medium border-none bg-transparent focus:ring-0 text-gray-900"
          >
            <option value="newest">Newest</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb & Results Count */}
        <div className="hidden lg:flex justify-between items-end mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Marketplace</h1>
            <p className="text-gray-500 text-sm mt-1">Showing {filteredProducts.length} products</p>
          </div>
          <div className="flex items-center space-x-3">
            <label className="text-sm font-medium text-gray-600">Sort by:</label>
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-4 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm text-sm"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className={`
            fixed inset-0 z-40 bg-white lg:static lg:bg-transparent lg:block lg:w-64 flex-shrink-0 transition-transform duration-300
            ${isMobileFiltersOpen ? 'translate-x-0 overflow-y-auto' : '-translate-x-full lg:translate-x-0'}
          `}>
            <div className="p-4 lg:p-0">
              <div className="flex justify-between items-center lg:hidden mb-6">
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 text-gray-500 bg-gray-100 rounded-full">
                  X
                </button>
              </div>

              {/* Search Filter */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Search</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <Search className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
                </div>
              </div>

              {/* Categories Filter */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center cursor-pointer group">
                      <div className="relative flex items-center justify-center w-5 h-5 mr-3">
                        <input
                          type="checkbox"
                          className="peer appearance-none w-5 h-5 border border-gray-300 rounded-sm checked:bg-primary-600 checked:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 transition-colors cursor-pointer"
                          checked={selectedCategories.includes(cat)}
                          onChange={() => handleCategoryChange(cat)}
                        />
                        <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Price Range</h3>
                <div className="flex items-center space-x-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-2 text-gray-500 text-sm">$</span>
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      className="w-full pl-6 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <span className="text-gray-400">-</span>
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-2 text-gray-500 text-sm">$</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      className="w-full pl-6 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategories([]);
                  setPriceRange({ min: '', max: '' });
                }}
                className="w-full py-2 bg-gray-100 text-gray-700 font-medium rounded-md hover:bg-gray-200 transition-colors text-sm"
              >
                Clear All Filters
              </button>

            </div>
          </div>

          {/* Main Content (Product Grid) */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters or search query to find what you're looking for.</p>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategories([]);
                    setPriceRange({ min: '', max: '' });
                  }}
                  className="mt-6 px-6 py-2 bg-primary-50 text-primary-600 font-medium rounded-md hover:bg-primary-100 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  return (
                    <Link 
                      key={product.id} 
                      to={`/product/${product.id}`} 
                      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
                    >
                      <div className="relative pt-[100%] bg-gray-50 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.title}
                          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-2 py-1 rounded shadow-sm border border-gray-100 flex items-center">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse"></span>
                          Ends in: <span className="ml-1"><LiveTimer endDateStr={product.endDate} /></span>
                        </div>
                        <div className="absolute top-3 left-3 bg-primary-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wide">
                          {product.category}
                        </div>
                      </div>
                      
                      <div className="p-5 flex flex-col flex-grow">
                        <h3 className="font-bold text-gray-900 text-base line-clamp-1 mb-1 group-hover:text-primary-600 transition-colors">
                          {product.title}
                        </h3>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                          <span className="bg-gray-100 px-2 py-0.5 rounded font-medium text-gray-700">Condition: {product.condition}</span>
                          <span>{product.bids} Bids</span>
                        </div>
                        
                        <div className="space-y-1 mt-auto">
                          <div className="flex justify-between items-end">
                            <span className="text-xs text-gray-500">Current Bid:</span>
                            <span className="text-xl font-extrabold text-gray-900">${product.currentBid.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-end">
                            <span className="text-xs text-gray-500">Starting Bid:</span>
                            <span className="text-sm font-medium text-gray-500">${product.startingBid.toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                          <div className="flex items-center text-xs text-gray-600">
                            <Star className="w-3.5 h-3.5 text-yellow-400 fill-current mr-1" />
                            Seller Rating: <span className="font-bold text-gray-900 ml-1">{product.seller.rating}</span>
                          </div>
                          <span className="text-primary-600 text-xs font-bold hover:text-primary-700">
                            Bid Now →
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Mobile filter overlay background */}
      {isMobileFiltersOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileFiltersOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Marketplace;
