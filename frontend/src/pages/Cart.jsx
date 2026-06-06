import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

const Cart = () => {
  const { cartItems, removeFromCart } = useCartStore();

  const items = cartItems || [];
  const subtotal = items.reduce((acc, item) => acc + (item.winningBid || item.price || 0), 0);
  const buyersPremium = subtotal * 0.15; // 15% Buyer's Premium
  const total = subtotal + buyersPremium;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-12 pb-24 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full bg-white p-10 rounded-2xl shadow-sm text-center border border-gray-100 mx-4"
        >
          <div className="mx-auto mb-8 flex items-center justify-center">
            <img 
              src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" 
              alt="Empty Cart" 
              className="w-48 h-48 object-contain"
            />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Your cart is empty!</h2>
          <p className="text-gray-500 mb-8 text-lg">Explore our wide selection and find something you like</p>
          <Link 
            to="/marketplace" 
            className="inline-flex justify-center items-center w-full py-4 px-6 bg-primary-600 text-white font-bold text-lg rounded-xl shadow-md hover:bg-primary-700 hover:shadow-lg transition-all"
          >
            Shop now
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Your Won Auctions</h1>
        <p className="text-gray-600 max-w-2xl mb-8">
          Congratulations! You've won the following lots. Please proceed to secure checkout to arrange payment and shipping.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row gap-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-full sm:w-32 h-32 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-primary-600 text-xs font-bold uppercase tracking-wider mb-1 block">{item.category}</span>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2 bg-gray-50 hover:bg-red-50 rounded-full"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Seller: <span className="font-semibold text-gray-700">{item.seller}</span></p>
                    <p className="text-xs text-gray-400">Lot won on {item.wonDate}</p>
                  </div>
                  
                  <div className="mt-4 flex justify-between items-end border-t border-gray-100 pt-4">
                    <span className="text-gray-500 text-sm font-medium">Winning Bid</span>
                    <span className="text-2xl font-extrabold text-gray-900">${(item.winningBid || item.price).toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="pt-4">
              <Link to="/marketplace" className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 transition-colors font-bold uppercase tracking-wider bg-primary-50 px-6 py-3 rounded-lg hover:bg-primary-100">
                <ArrowLeft className="w-4 h-4 mr-2" /> Continue Browsing Auctions
              </Link>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div>
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm sticky top-32">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal (Winning Bids)</span>
                  <span className="text-gray-900">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Buyer's Premium (15%)</span>
                  <span className="text-gray-900">${buyersPremium.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Shipping & Handling</span>
                  <span className="text-green-600 font-bold uppercase tracking-wider text-xs">Calculated at Checkout</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-6 mb-8">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-gray-700 font-bold">Total Due</span>
                  <span className="text-3xl font-extrabold text-gray-900">${total.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-500 text-right">Excluding local taxes and shipping</p>
              </div>

              <Link 
                to="/checkout"
                className="w-full py-4 bg-primary-600 text-white font-bold text-sm hover:bg-primary-700 transition-colors rounded-lg shadow-md hover:shadow-lg flex justify-center items-center group"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="mt-6 flex items-start space-x-3 text-xs text-gray-600 bg-blue-50/50 p-4 rounded-lg border border-blue-100">
                <ShieldCheck className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <p>All transactions are secured with end-to-end encryption. Funds are held in escrow until authenticity verification is complete.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
