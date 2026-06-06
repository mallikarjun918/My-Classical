import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockAuctions as mockProducts } from '../data/mockAuctions';
import { Star, ShieldCheck, Truck, RotateCcw, ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';

const Home = () => {
  // Since the new massive dataset doesn't have boolean flags, we dynamically sort/slice
  const bestSellers = [...mockProducts].sort((a, b) => b.bids - a.bids).slice(0, 4);
  const trendingProducts = mockProducts.slice(20, 24);
  const newArrivals = mockProducts.slice(-4);
  const recommended = mockProducts.slice(10, 18);

  const categories = [
    { name: 'Vintage Cars', icon: '🚗', image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?q=80&w=800&auto=format&fit=crop' },
    { name: 'Vintage Bikes', icon: '🏍️', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop' },
    { name: 'Laptops', icon: '💻', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop' },
    { name: 'Vintage Watches', icon: '⌚', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop' },
    { name: 'Rare Coins', icon: '🪙', image: 'https://images.unsplash.com/photo-1621847468516-1ed15259fea6?q=80&w=800&auto=format&fit=crop' },
    { name: 'Antique Furniture', icon: '🪑', image: 'https://images.unsplash.com/photo-1584286595398-a59f21d313f5?q=80&w=800&auto=format&fit=crop' },
  ];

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

  const ProductCard = ({ product }) => {
    return (
      <Link to={`/product/${product.id}`} className="group card flex flex-col h-full overflow-hidden bg-white hover:-translate-y-1 transition-all duration-300">
        <div className="relative pt-[100%] overflow-hidden bg-gray-50">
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
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-bold text-gray-900 text-base line-clamp-1 mb-1 group-hover:text-primary-600 transition-colors">
            {product.title}
          </h3>
          
          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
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
            <span className="text-primary-600 text-xs font-bold flex items-center hover:text-primary-700">
              Bid Now <ChevronRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-16 lg:pt-20">
      
      {/* Categories Nav Bar (Like Amazon/Flipkart sub-nav) */}
      <div className="bg-white border-b border-gray-200 hidden md:block shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            {categories.map((cat, idx) => (
              <Link key={idx} to={`/marketplace?category=${cat.name}`} className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
                <span>{cat.name}</span>
              </Link>
            ))}
            <Link to="/marketplace" className="text-sm font-bold text-primary-600 hover:text-primary-700">View All Deals</Link>
          </div>
        </div>
      </div>

      {/* Hero Promotional Banner Slider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="relative rounded-2xl overflow-hidden shadow-card group bg-gray-900">
          <div className="absolute inset-0">
            {/* High quality fashion/shopping model image */}
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
              alt="Summer Sale Banner" 
              className="w-full h-full object-cover opacity-60"
            />
            {/* Modern Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-transparent"></div>
          </div>
          
          <div className="relative z-10 px-8 py-16 md:py-24 md:px-16 md:w-2/3 lg:w-1/2">
            <span className="inline-block px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              Limited Time Deals
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
              Summer Mega <span className="text-yellow-400">Sale</span>
            </h1>
            <p className="text-lg text-primary-50 mb-8 font-medium">
              Up to 70% OFF on premium fashion, top-tier electronics, and luxury accessories. Plus, enjoy Free Shipping on all orders over $50!
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <Link to="/marketplace" className="btn-primary text-center flex justify-center items-center font-bold text-base shadow-lg">
                Shop Now <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Carousel Arrows (Visual only for now) */}
          <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors opacity-0 group-hover:opacity-100">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors opacity-0 group-hover:opacity-100">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="flex items-center justify-center space-x-4 pt-4 md:pt-0">
            <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Free Delivery</h4>
              <p className="text-xs text-gray-500">On orders above $50</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4 pt-4 md:pt-0">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">100% Secure</h4>
              <p className="text-xs text-gray-500">Verified Authentic Items</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4 pt-4 md:pt-0">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">30-Day Returns</h4>
              <p className="text-xs text-gray-500">Money back guarantee</p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid (Real Images) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => (
            <Link 
              key={index} 
              to={`/marketplace?category=${cat.name}`}
              className="group relative rounded-xl overflow-hidden aspect-square flex flex-col justify-end p-4 hover:shadow-lg transition-all duration-300"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <span className="relative z-10 text-white font-bold text-center text-sm md:text-base">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Best Sellers */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Best Sellers</h2>
          <Link to="/marketplace" className="text-sm font-semibold text-primary-600 hover:text-primary-700">See All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Promo Middle Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-blue-900 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-lg">
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-blue-900 to-blue-800">
            <span className="text-blue-300 font-bold tracking-wider text-sm mb-2 uppercase">Bank Offer</span>
            <h3 className="text-3xl font-extrabold text-white mb-4">Extra 10% Off on Credit Cards</h3>
            <p className="text-blue-100 mb-6 leading-relaxed">
              Use code <span className="font-mono bg-blue-800 px-2 py-1 rounded border border-blue-700">SAVE10</span> at checkout with any major credit card. Maximum discount $100.
            </p>
            <Link to="/marketplace" className="self-start px-6 py-2 bg-white text-primary-900 font-bold rounded-lg hover:bg-gray-100 transition-colors">
              Claim Offer
            </Link>
          </div>
          <div className="md:w-1/2 h-64 md:h-auto relative">
            <img 
              src="https://images.unsplash.com/photo-1607083206869-4c7672072395?q=80&w=2084&auto=format&fit=crop" 
              alt="Credit Card Promo"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Trending Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
          <Link to="/marketplace" className="text-sm font-semibold text-primary-600 hover:text-primary-700">See All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-gray-900">New Arrivals</h2>
          <Link to="/marketplace" className="text-sm font-semibold text-primary-600 hover:text-primary-700">See All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;
