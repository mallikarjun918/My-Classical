import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Menu, X, Search, Bell, Heart, Package } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { user, logout } = useAuthStore();
  const { cartItems } = useCartStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${searchQuery}`);
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-white border-b border-gray-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Package className="w-8 h-8 text-primary-600" />
              <span className="font-bold text-2xl tracking-tight text-gray-900">
                Vintage<span className="text-primary-600">Vault</span>
              </span>
            </Link>
          </div>

          {/* Search Bar (Flipkart Style) */}
          <div className="hidden md:flex flex-1 max-w-3xl mx-8 relative">
            <form onSubmit={handleSearch} className="w-full relative">
              <div className="flex items-center w-full bg-[#f0f5ff] rounded-md overflow-hidden">
                <Search className="w-5 h-5 text-gray-500 ml-4" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  placeholder="Search for Products, Brands and More" 
                  className="w-full bg-transparent border-none py-2.5 px-4 text-sm text-gray-900 focus:outline-none focus:ring-0"
                />
              </div>
            </form>
            
            {/* Trending Search Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 shadow-lg rounded-md py-3 z-50">
                <div className="px-4 pb-2 flex items-center text-gray-500 text-sm">
                  <span className="mr-2">🕒</span> samsung charger 25w original
                </div>
                <div className="text-xs text-gray-500 px-4 py-2 uppercase tracking-wide">Trending</div>
                <ul className="text-sm">
                  {['mobiles', 'shoes', 't shirts', 'laptops', 'watches', 'tv', 'sarees'].map((item) => (
                    <li key={item} className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center text-gray-700">
                      <Search className="w-4 h-4 mr-3 text-gray-400" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/marketplace" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
              Marketplace
            </Link>
            <Link to="/sell" className="text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors bg-primary-50 px-4 py-2 rounded-full border border-primary-100">
              + Sell Item
            </Link>
            
            <div className="h-6 w-px bg-gray-300"></div>

            {user ? (
              <div className="flex items-center space-x-6">
                <Link to="/notifications" className="text-gray-600 hover:text-primary-600 transition-colors relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
                </Link>
                
                <Link to="/cart" className="text-gray-600 hover:text-primary-600 transition-colors relative">
                  <ShoppingBag className="w-5 h-5" />
                  {cartItems?.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                      {cartItems.length}
                    </span>
                  )}
                </Link>

                <div className="relative group cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <img 
                      src={user.avatar || `https://ui-avatars.com/api/?name=${user.fullName}&background=2563EB&color=fff`} 
                      alt="Profile" 
                      className="w-8 h-8 rounded-full border border-gray-200"
                    />
                    <span className="text-sm font-medium text-gray-700">{user?.fullName?.split(' ')[0] || 'User'}</span>
                  </div>
                  
                  {/* Dropdown */}
                  <div className="absolute right-0 top-10 w-48 bg-white border border-gray-100 rounded-md shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link to="/profile" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <User className="w-4 h-4 mr-2" /> My Profile
                    </Link>
                    <Link to="/wishlist" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Heart className="w-4 h-4 mr-2" /> Wishlist
                    </Link>
                    <hr className="my-2 border-gray-100" />
                    <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      <LogOut className="w-4 h-4 mr-2" /> Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-6">
                
                {/* Flipkart Style Login Dropdown */}
                <div className="relative group cursor-pointer h-full flex items-center">
                  <div className="flex items-center hover:bg-primary-600 hover:text-white text-gray-800 px-4 py-2 rounded-md transition-colors">
                    <User className="w-5 h-5 mr-2" />
                    <span className="font-medium text-sm">Login</span>
                  </div>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 w-64 bg-white border border-gray-100 shadow-xl rounded-b-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {/* Arrow */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-100"></div>
                    
                    <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-700 font-medium">New customer?</span>
                      <Link to="/register" className="text-sm font-bold text-primary-600 hover:underline">Sign Up</Link>
                    </div>
                    
                    <ul className="py-2 text-sm text-gray-700">
                      <li><Link to="/profile" className="flex items-center px-4 py-2.5 hover:bg-gray-50"><User className="w-4 h-4 mr-3 text-gray-400" /> My Profile</Link></li>
                      <li><Link to="#" className="flex items-center px-4 py-2.5 hover:bg-gray-50"><span className="w-4 h-4 mr-3 text-yellow-500 font-bold">✦</span> Plus Zone</Link></li>
                      <li><Link to="/cart" className="flex items-center px-4 py-2.5 hover:bg-gray-50"><Package className="w-4 h-4 mr-3 text-gray-400" /> Orders</Link></li>
                      <li><Link to="/wishlist" className="flex items-center px-4 py-2.5 hover:bg-gray-50"><Heart className="w-4 h-4 mr-3 text-gray-400" /> Wishlist</Link></li>
                      <li><Link to="/sell" className="flex items-center px-4 py-2.5 hover:bg-gray-50"><ShoppingBag className="w-4 h-4 mr-3 text-gray-400" /> Become a Seller</Link></li>
                      <li><Link to="#" className="flex items-center px-4 py-2.5 hover:bg-gray-50"><span className="w-4 h-4 mr-3 text-green-500 font-bold">₹</span> Rewards</Link></li>
                      <li><Link to="#" className="flex items-center px-4 py-2.5 hover:bg-gray-50"><span className="w-4 h-4 mr-3 text-red-400 font-bold">🎁</span> Gift Cards</Link></li>
                    </ul>
                  </div>
                </div>

                <Link to="/cart" className="flex items-center text-sm font-medium text-gray-800 hover:text-primary-600">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Cart
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-primary-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearch} className="w-full relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..." 
              className="w-full bg-gray-100 border-none rounded-md py-2 px-4 pr-10 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button type="submit" className="absolute right-0 top-0 h-full px-3 text-gray-500">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link to="/marketplace" className="block px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Marketplace</Link>
            <Link to="/sell" className="block px-3 py-3 text-base font-medium text-primary-600 hover:bg-gray-50 rounded-md">Sell an Item</Link>
            
            {user ? (
              <>
                <div className="border-t border-gray-100 my-2"></div>
                <Link to="/profile" className="block px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">My Profile</Link>
                <Link to="/cart" className="block px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Orders</Link>
                <Link to="/wishlist" className="block px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Wishlist</Link>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-3 text-base font-medium text-red-600 hover:bg-red-50 rounded-md">Logout</button>
              </>
            ) : (
              <>
                <div className="border-t border-gray-100 my-2"></div>
                <Link to="/login" className="block px-3 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Login</Link>
                <Link to="/register" className="block px-3 py-3 text-base font-medium text-primary-600 hover:bg-gray-50 rounded-md">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
