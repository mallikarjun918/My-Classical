import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CreditCard, Lock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-dark-900 pt-32 pb-16 px-4 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl mx-auto glass p-12 rounded-2xl border border-gold-500/30 text-center"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-serif text-white mb-4">Payment Successful</h2>
          <p className="text-gold-100/70 mb-8">
            Thank you for your purchase. We are securely processing your transaction and initiating the white-glove shipping process. A receipt has been sent to your email.
          </p>
          <div className="bg-dark-900/50 border border-gold-500/10 p-4 rounded-sm mb-8 text-left">
            <p className="text-sm text-gold-100/60 mb-1">Order Reference</p>
            <p className="text-gold-50 font-mono">VV-ORD-{Math.floor(Math.random() * 90000) + 10000}</p>
          </div>
          <Link 
            to="/profile"
            className="inline-block px-8 py-3 bg-gold-600 text-dark-900 font-bold uppercase tracking-wider text-sm hover:bg-gold-500 transition-colors rounded-sm shadow-gold"
          >
            View Order in Profile
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Secure Checkout</h1>
          <div className="flex items-center text-gold-100/60 text-sm">
            <Lock className="w-4 h-4 mr-2" />
            <span>256-bit SSL Encryption Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Payment Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Shipping Address */}
              <div className="glass p-8 rounded-sm">
                <h3 className="text-xl font-serif text-gold-200 mb-6 border-b border-gold-500/10 pb-4">Shipping Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gold-100/80 mb-2">Full Name</label>
                    <input type="text" required className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gold-100/80 mb-2">Street Address</label>
                    <input type="text" required className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gold-100/80 mb-2">City</label>
                    <input type="text" required className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gold-100/80 mb-2">Postal Code</label>
                    <input type="text" required className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gold-100/80 mb-2">Country</label>
                    <select className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500 appearance-none">
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Switzerland</option>
                      <option>France</option>
                      <option>United Arab Emirates</option>
                      <option>Japan</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="glass p-8 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-[80px] pointer-events-none"></div>
                <h3 className="text-xl font-serif text-gold-200 mb-6 border-b border-gold-500/10 pb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-3" /> Payment Method
                </h3>
                
                <div className="space-y-6 relative z-10">
                  <div className="p-4 border border-gold-500 rounded-sm bg-gold-500/5 flex items-center justify-between cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <input type="radio" checked readOnly className="accent-gold-500 w-4 h-4" />
                      <span className="text-gold-50 font-medium">Credit Card</span>
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-10 h-6 bg-dark-900 rounded border border-gold-500/20 flex items-center justify-center text-[10px] font-bold text-white">VISA</div>
                      <div className="w-10 h-6 bg-dark-900 rounded border border-gold-500/20 flex items-center justify-center text-[10px] font-bold text-white">MC</div>
                      <div className="w-10 h-6 bg-dark-900 rounded border border-gold-500/20 flex items-center justify-center text-[10px] font-bold text-white">AMEX</div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gold-100/80 mb-2">Card Number</label>
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500 font-mono tracking-widest" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gold-100/80 mb-2">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500 font-mono" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gold-100/80 mb-2">CVC</label>
                      <input type="text" placeholder="123" className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500 font-mono" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gold-100/80 mb-2">Name on Card</label>
                    <input type="text" placeholder="JOHN DOE" className="w-full bg-dark-900 border border-gold-500/20 rounded-sm text-gold-50 py-3 px-4 focus:outline-none focus:border-gold-500 uppercase" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-gold-600 text-dark-900 font-bold uppercase tracking-widest text-sm hover:bg-gold-500 transition-colors rounded-sm shadow-gold flex justify-center items-center disabled:opacity-70"
              >
                {isProcessing ? (
                  <span className="flex items-center space-x-2">
                    <span className="w-4 h-4 border-2 border-dark-900 border-t-transparent rounded-full animate-spin"></span>
                    <span>Processing Payment...</span>
                  </span>
                ) : (
                  <span>Pay $28,425.00</span>
                )}
              </button>
            </form>
          </div>

          {/* Right: Summary summary */}
          <div>
            <div className="bg-dark-800 border border-gold-500/10 p-8 rounded-sm sticky top-32">
              <h3 className="text-xl font-serif text-gold-200 mb-6 border-b border-gold-500/10 pb-4">Order Summary</h3>
              
              <div className="flex space-x-4 mb-6">
                <div className="w-20 h-20 bg-dark-900 flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop" alt="Item" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-gold-50 font-serif line-clamp-2 mb-1">18k Gold Patek Philippe Calatrava</h4>
                  <p className="text-xs text-gold-100/60 uppercase tracking-wider">Lot #1</p>
                </div>
              </div>

              <div className="space-y-4 text-sm mb-6 pb-6 border-b border-gold-500/10">
                <div className="flex justify-between text-gold-100/80">
                  <span>Winning Bid</span>
                  <span>$24,500.00</span>
                </div>
                <div className="flex justify-between text-gold-100/80">
                  <span>Buyer's Premium (15%)</span>
                  <span>$3,675.00</span>
                </div>
                <div className="flex justify-between text-gold-100/80">
                  <span>White-Glove Shipping</span>
                  <span>$250.00</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="text-gold-100 text-lg font-serif">Total Due</span>
                <span className="text-3xl font-serif text-white">$28,425.00</span>
              </div>

              <div className="flex items-start space-x-3 text-xs text-gold-100/50">
                <ShieldCheck className="w-6 h-6 text-gold-500 flex-shrink-0" />
                <p>Payment is held securely in escrow by our trusted financial partners until you receive and verify the item's authenticity.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
