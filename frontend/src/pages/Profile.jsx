import React, { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { User, Mail, ShieldCheck, MapPin, Heart, Clock, Settings, LogOut, Edit3, Check, X, Phone, ShoppingBag, CreditCard, ChevronRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { mockAuctions } from '../data/mockAuctions';

const Profile = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || 'User',
    phone: user?.phone || '+1 (555) 000-0000',
    email: user?.email || '',
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully!");
    // In a real app, dispatch to store/backend here.
  };

  if (!user) return null;

  // Mock data for user dashboard
  const userBids = mockAuctions.slice(0, 2); 
  const userWishlist = mockAuctions.slice(3, 6);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      
      {/* Top Banner Gradient */}
      <div className="bg-gradient-to-r from-primary-900 to-primary-700 h-32 md:h-48 w-full absolute top-16 left-0 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4 md:pt-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center shadow-lg text-center">
              <div className="relative group cursor-pointer mb-4">
                <img 
                  src={user.avatar || `https://ui-avatars.com/api/?name=${user?.fullName || 'User'}&background=2563EB&color=fff&size=128`} 
                  alt="Avatar" 
                  className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Edit3 className="w-6 h-6 text-white" />
                </div>
              </div>
              <h2 className="text-xl font-extrabold text-gray-900">{formData.fullName}</h2>
              <p className="text-gray-500 text-sm mb-4">{user.email}</p>
              {user.isVerified && (
                <div className="flex items-center space-x-1 text-[11px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Buyer</span>
                </div>
              )}
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <button onClick={() => setActiveTab('profile')} className={`w-full p-4 border-b border-gray-50 flex items-center justify-between transition-colors ${activeTab === 'profile' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5" />
                  <span className="font-semibold text-sm">Personal Information</span>
                </div>
                {activeTab === 'profile' && <ChevronRight className="w-4 h-4" />}
              </button>
              <button onClick={() => setActiveTab('bids')} className={`w-full p-4 border-b border-gray-50 flex items-center justify-between transition-colors ${activeTab === 'bids' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                <div className="flex items-center space-x-3">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="font-semibold text-sm">My Bids & Orders</span>
                </div>
                <div className="flex items-center">
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mr-2">2</span>
                  {activeTab === 'bids' && <ChevronRight className="w-4 h-4" />}
                </div>
              </button>
              <button onClick={() => setActiveTab('wishlist')} className={`w-full p-4 border-b border-gray-50 flex items-center justify-between transition-colors ${activeTab === 'wishlist' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                <div className="flex items-center space-x-3">
                  <Heart className="w-5 h-5" />
                  <span className="font-semibold text-sm">Wishlist</span>
                </div>
                {activeTab === 'wishlist' && <ChevronRight className="w-4 h-4" />}
              </button>
              <button onClick={() => setActiveTab('addresses')} className={`w-full p-4 border-b border-gray-50 flex items-center justify-between transition-colors ${activeTab === 'addresses' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold text-sm">Saved Addresses</span>
                </div>
                {activeTab === 'addresses' && <ChevronRight className="w-4 h-4" />}
              </button>
              <button onClick={() => setActiveTab('settings')} className={`w-full p-4 border-b border-gray-50 flex items-center justify-between transition-colors ${activeTab === 'settings' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                <div className="flex items-center space-x-3">
                  <Settings className="w-5 h-5" />
                  <span className="font-semibold text-sm">Account Settings</span>
                </div>
                {activeTab === 'settings' && <ChevronRight className="w-4 h-4" />}
              </button>
              <div 
                onClick={handleLogout}
                className="w-full p-4 flex items-center space-x-3 text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-semibold text-sm">Sign Out</span>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Tab: Profile */}
            {activeTab === 'profile' && (
              <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
                  {!isEditing ? (
                    <button onClick={() => setIsEditing(true)} className="flex items-center text-sm font-bold text-primary-600 hover:text-primary-700">
                      <Edit3 className="w-4 h-4 mr-1" /> Edit Profile
                    </button>
                  ) : (
                    <div className="flex space-x-2">
                      <button onClick={() => setIsEditing(false)} className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-700">
                        <X className="w-4 h-4 mr-1" /> Cancel
                      </button>
                      <button onClick={handleSaveProfile} className="flex items-center text-sm font-bold text-green-600 hover:text-green-700">
                        <Check className="w-4 h-4 mr-1" /> Save
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={formData.fullName} 
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        className="w-full bg-white border border-gray-300 text-gray-900 py-2.5 px-4 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none font-medium" 
                      />
                    ) : (
                      <div className="bg-gray-50 border border-gray-100 text-gray-900 py-3 px-4 rounded-lg flex items-center font-medium">
                        <User className="w-5 h-5 mr-3 text-gray-400" />
                        {formData.fullName}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                    <div className="bg-gray-50 border border-gray-100 text-gray-500 py-3 px-4 rounded-lg flex items-center font-medium cursor-not-allowed">
                      <Mail className="w-5 h-5 mr-3 text-gray-400" />
                      {formData.email}
                      <span className="ml-auto text-xs bg-gray-200 px-2 py-0.5 rounded text-gray-600">Verified</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Phone Number</label>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={formData.phone} 
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-white border border-gray-300 text-gray-900 py-2.5 px-4 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none font-medium" 
                      />
                    ) : (
                      <div className="bg-gray-50 border border-gray-100 text-gray-900 py-3 px-4 rounded-lg flex items-center font-medium">
                        <Phone className="w-5 h-5 mr-3 text-gray-400" />
                        {formData.phone}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Bids */}
            {activeTab === 'bids' && (
              <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Active Bids</h3>
                <div className="space-y-4">
                  {userBids.map(bid => (
                    <div key={bid.id} className="border border-gray-100 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center hover:shadow-md transition-shadow">
                      <img src={bid.image} alt={bid.title} className="w-24 h-24 rounded-lg object-cover bg-gray-50" />
                      <div className="flex-1 text-center md:text-left">
                        <h4 className="font-bold text-gray-900 text-lg">{bid.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">Highest Bidder: <span className="font-bold text-green-600">You</span></p>
                      </div>
                      <div className="text-center md:text-right">
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Your Bid</p>
                        <p className="text-2xl font-extrabold text-gray-900">${bid.currentBid.toLocaleString()}</p>
                        <Link to={`/product/${bid.id}`} className="text-xs font-bold text-primary-600 hover:underline mt-2 inline-block">View Auction &rarr;</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Wishlist */}
            {activeTab === 'wishlist' && (
              <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-6">My Wishlist</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userWishlist.map(item => (
                    <Link key={item.id} to={`/product/${item.id}`} className="border border-gray-100 rounded-xl overflow-hidden group hover:shadow-lg transition-all">
                      <div className="relative aspect-square bg-gray-50">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <button className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow-sm text-red-500">
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.title}</h4>
                        <p className="text-primary-600 font-extrabold mt-1">${item.currentBid.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab preview */}
            {activeTab === 'settings' && (
              <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Security Settings</h3>
                <p className="text-gray-500 text-sm mb-6">Manage your password, 2FA, and linked accounts.</p>
                
                <div className="border border-gray-100 rounded-xl divide-y divide-gray-100">
                  <div className="p-4 flex justify-between items-center hover:bg-gray-50">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Change Password</h4>
                      <p className="text-xs text-gray-500 mt-1">Last changed 3 months ago</p>
                    </div>
                    <button className="text-sm font-bold text-primary-600 hover:text-primary-800">Update</button>
                  </div>
                  <div className="p-4 flex justify-between items-center hover:bg-gray-50">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Two-Factor Authentication</h4>
                      <p className="text-xs text-green-600 mt-1 font-medium flex items-center"><ShieldCheck className="w-3 h-3 mr-1" /> Enabled (Authenticator App)</p>
                    </div>
                    <button className="text-sm font-bold text-primary-600 hover:text-primary-800">Manage</button>
                  </div>
                  <div className="p-4 flex justify-between items-center hover:bg-gray-50">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Delete Account</h4>
                      <p className="text-xs text-gray-500 mt-1">Permanently delete your account and data</p>
                    </div>
                    <button className="text-sm font-bold text-red-600 hover:text-red-800">Delete</button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
