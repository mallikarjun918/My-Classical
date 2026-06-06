import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, Users, ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockAuctions } from '../data/mockAuctions';

const Auctions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter auctions based on search
  const filteredAuctions = mockAuctions.filter(auction => 
    auction.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    auction.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-16">
      {/* Page Header */}
      <div className="bg-dark-800 border-b border-gold-500/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Live Auctions</h1>
          <p className="text-gold-100/60 max-w-2xl">
            Browse our curated collection of extraordinary items currently up for auction. Place your bids on history.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-8">
          {/* Search */}
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search auctions..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-dark-800 border border-gold-500/20 text-gold-50 py-3 px-4 pl-10 focus:outline-none focus:border-gold-500"
            />
            <Search className="absolute left-3 top-3.5 text-gold-500/50 w-4 h-4" />
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-gold-200 font-serif text-lg font-semibold mb-4 flex items-center">
              <Filter className="w-4 h-4 mr-2" /> Categories
            </h3>
            <ul className="space-y-3">
              {['All Items', 'Antique Furniture', 'Vintage Watches', 'Rare Coins', 'Paintings', 'Rare Books', 'Vintage Jewelry', 'Classic Cameras', 'Collectibles', 'Historical Artifacts'].map(cat => (
                <li key={cat} className="flex items-center space-x-3 text-gold-100/70 hover:text-gold-500 cursor-pointer transition-colors text-sm">
                  <input type="checkbox" className="accent-gold-500" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Auction Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gold-100/60 text-sm">Showing {filteredAuctions.length} results</span>
            <select className="bg-dark-800 border border-gold-500/20 text-gold-100 text-sm py-2 px-4 focus:outline-none focus:border-gold-500">
              <option>Ending Soonest</option>
              <option>Newly Listed</option>
              <option>Price: High to Low</option>
              <option>Price: Low to High</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
            {filteredAuctions.map((auction, index) => (
              <motion.div 
                key={auction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                className="bg-dark-800 border border-gold-500/10 hover:border-gold-500/40 transition-all group rounded-sm overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-dark-900">
                  <img 
                    src={auction.image} 
                    alt={auction.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button className="w-8 h-8 rounded-full bg-dark-900/50 backdrop-blur flex items-center justify-center text-gold-100 hover:text-gold-500 transition-colors border border-gold-500/20">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-dark-900/80 backdrop-blur px-3 py-1.5 border border-gold-500/20 flex items-center space-x-2 text-xs text-gold-100">
                    <Clock className="w-3 h-3 text-gold-500" />
                    <span>Ending Soon</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider mb-2">{auction.category}</span>
                  <Link to={`/auction/${auction.id}`} className="text-xl font-serif text-gold-50 hover:text-gold-400 transition-colors mb-2 line-clamp-1">
                    {auction.title}
                  </Link>
                  <p className="text-gold-100/50 text-xs mb-6">By {auction.seller.name}</p>

                  <div className="mt-auto">
                    <div className="flex justify-between items-end mb-4 pb-4 border-b border-gold-500/10">
                      <div>
                        <span className="block text-gold-100/60 text-xs mb-1">Current Bid</span>
                        <span className="text-2xl font-serif text-white">${auction.currentBid.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center text-gold-100/60 text-xs space-x-1">
                        <Users className="w-3 h-3" />
                        <span>{auction.bids} Bids</span>
                      </div>
                    </div>
                    
                    <Link to={`/auction/${auction.id}`} className="w-full py-3 bg-dark-900 border border-gold-600 text-gold-500 hover:bg-gold-600 hover:text-dark-900 transition-all font-semibold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 group">
                      <span>Place Bid</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auctions;
