import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, Truck, Star, Clock, AlertCircle, ChevronRight, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { mockAuctions as mockProducts } from '../data/mockAuctions';
import { useChatStore } from '../store/useChatStore';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useAuthStore();
  const { addToCart } = useCartStore();
  const { openChat } = useChatStore();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [bidAmount, setBidAmount] = useState('');
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    // In a real app, fetch from backend
    const found = mockProducts.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setBidAmount(found.currentBid + 100);
    }
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!product) return;
    
    const calculateTimeLeft = () => {
      const difference = new Date(product.endDate) - new Date();
      if (difference <= 0) return "Auction Ended";
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      const pad = (n) => n.toString().padStart(2, '0');
      
      if (days > 0) return `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
      return `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const handleBid = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to place a bid");
      return;
    }
    if (bidAmount <= product.currentBid) {
      toast.error("Bid must be higher than the current bid");
      return;
    }
    toast.success(`Successfully placed a bid of $${bidAmount} on ${product.title}!`);
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      category: product.category,
      image: product.images?.[0] || product.image,
      winningBid: product.currentBid,
      seller: product.seller?.name || 'Unknown',
      wonDate: new Date().toISOString().split('T')[0]
    });
    toast.success(`${product.title} added to your cart!`);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-500 flex items-center space-x-2">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to={`/marketplace?category=${product.category}`} className="hover:text-primary-600">{product.category}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium truncate">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left Column: Images (Flipkart Style) */}
            <div className="lg:w-2/5 p-6 border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col md:flex-row gap-4">
              {/* Thumbnails (Vertical on Desktop, Horizontal on Mobile) */}
              <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible order-2 md:order-1">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 flex-shrink-0 rounded-md border-2 overflow-hidden ${activeImage === idx ? 'border-primary-600' : 'border-gray-200 hover:border-primary-300'} transition-colors`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
              
              {/* Main Image */}
              <div className="flex-1 relative aspect-square bg-gray-50 rounded-lg overflow-hidden order-1 md:order-2 border border-gray-100">
                <img 
                  src={product.images[activeImage]} 
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-contain p-4"
                />
              </div>
            </div>

            {/* Right Column: Product Details & Bidding */}
            <div className="lg:w-3/5 p-6 lg:p-10 flex flex-col">
              
              {/* Header Info */}
              <div className="mb-6 border-b border-gray-100 pb-6">
                <div className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">
                  {product.category} • {product.condition} Condition
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                  {product.title}
                </h1>
                
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center bg-green-600 text-white px-2 py-0.5 rounded text-xs font-bold">
                    {product.rating} <Star className="w-3 h-3 ml-1 fill-current" />
                  </div>
                  <span className="text-gray-500">{product.reviews.length} Ratings & Reviews</span>
                  <span className="text-gray-300">|</span>
                  <span className="text-primary-600 font-medium">{product.bids} Active Bids</span>
                </div>
              </div>

              {/* Pricing & Auction Data */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8 border border-gray-100">
                <div className="grid grid-cols-2 gap-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Current Bid</p>
                    <p className="text-3xl font-extrabold text-gray-900">${product.currentBid.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1 flex justify-end items-center">
                      <Clock className="w-4 h-4 mr-1 text-red-500" /> Ends In
                    </p>
                    <p className="text-xl font-bold text-red-600">{timeLeft}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Starting Bid</p>
                    <p className="text-lg font-semibold text-gray-700">${product.startingBid.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Bidding Action */}
              {timeLeft === "Auction Ended" ? (
                <div className="mb-8 bg-green-50 border border-green-200 rounded-xl p-6 text-center shadow-sm">
                  <h3 className="text-xl font-bold text-green-800 mb-2">Auction Ended! You Won!</h3>
                  <p className="text-green-600 mb-6">Congratulations, you are the highest bidder.</p>
                  <button 
                    onClick={handleAddToCart}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all w-full"
                  >
                    Add Won Item to Cart
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBid} className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Place your bid (USD)</label>
                  <div className="flex space-x-3">
                    <div className="relative flex-1">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 text-lg font-medium">$</span>
                      <input
                        type="number"
                        min={product.currentBid + 1}
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        className="block w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-lg font-bold text-gray-900"
                        required
                      />
                    </div>
                    <button 
                      type="submit"
                      className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all"
                    >
                      Place Bid
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 flex items-center">
                    <AlertCircle className="w-3.5 h-3.5 mr-1" />
                    Enter ${product.currentBid + 10} or more. Bids are legally binding.
                  </p>
                </form>
              )}

              {/* Seller & Trust Info */}
              <div className="mt-auto pt-6 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Verified Seller</p>
                    <p className="text-xs text-gray-500">Sold by <span className="font-bold text-primary-600">{product.seller.name}</span> (Rating: {product.seller.rating})</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Truck className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Insured Shipping</p>
                    <p className="text-xs text-gray-500">Fully tracked & insured delivery worldwide.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Details & Reviews Tabs (Below the main section) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Description */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Product Description</h2>
              <p className="text-gray-700 leading-relaxed text-base">
                {product.description}
              </p>
            </div>

            {/* Ratings & Reviews Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">Ratings & Reviews</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl font-bold text-gray-900">{product.rating}</span>
                  <div className="flex flex-col">
                    <Star className="w-5 h-5 text-green-600 fill-current" />
                    <span className="text-xs text-gray-500">{product.reviews.length} Ratings</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map(review => (
                    <div key={review.id} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="bg-green-600 text-white px-1.5 py-0.5 rounded text-xs font-bold flex items-center">
                          {review.rating} <Star className="w-2.5 h-2.5 ml-0.5 fill-current" />
                        </div>
                        <span className="font-semibold text-gray-900 text-sm">{review.comment}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span className="font-medium text-gray-700">{review.user}</span>
                        <span>•</span>
                        <span>{new Date(review.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="flex items-center text-gray-400"><ShieldCheck className="w-3 h-3 mr-1" /> Certified Buyer</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No reviews yet for this product.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar (Safe Buying Tips) */}
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
              <h3 className="font-bold text-blue-900 mb-3 flex items-center">
                <ShieldCheck className="w-5 h-5 mr-2" /> Safe Bidding Guide
              </h3>
              <ul className="space-y-3 text-sm text-blue-800">
                <li className="flex items-start"><span className="mr-2">•</span> All items are physically verified for authenticity before shipment.</li>
                <li className="flex items-start"><span className="mr-2">•</span> Bids placed in the last 5 minutes extend the auction by 5 minutes.</li>
                <li className="flex items-start"><span className="mr-2">•</span> Funds are held in escrow until you receive and verify the item.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
