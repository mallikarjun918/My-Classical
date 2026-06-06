import React from 'react';
import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Package className="w-8 h-8 text-primary-600" />
              <span className="font-bold text-2xl tracking-tight text-gray-900">
                Vintage<span className="text-primary-600">Vault</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              The premier marketplace to buy and sell premium items securely. Verified sellers, authentic products, and buyer protection.
            </p>
            <div className="flex space-x-4 text-gray-400 text-sm">
              <a href="#" className="hover:text-primary-600 transition-colors">Facebook</a>
              <a href="#" className="hover:text-primary-600 transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary-600 transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary-600 transition-colors">LinkedIn</a>
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 font-semibold mb-6">Marketplace</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/marketplace" className="hover:text-primary-600 transition-colors">All Categories</Link></li>
              <li><Link to="/marketplace?category=Electronics" className="hover:text-primary-600 transition-colors">Electronics</Link></li>
              <li><Link to="/marketplace?category=Vehicles" className="hover:text-primary-600 transition-colors">Vehicles</Link></li>
              <li><Link to="/marketplace?category=Property" className="hover:text-primary-600 transition-colors">Property</Link></li>
              <li><Link to="/marketplace?category=Furniture" className="hover:text-primary-600 transition-colors">Furniture & Decor</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-semibold mb-6">Support</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/help" className="hover:text-primary-600 transition-colors">Help Center</Link></li>
              <li><Link to="/safety" className="hover:text-primary-600 transition-colors">Trust & Safety</Link></li>
              <li><Link to="/selling-guide" className="hover:text-primary-600 transition-colors">Selling Guidelines</Link></li>
              <li><Link to="/contact" className="hover:text-primary-600 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-semibold mb-6">Legal</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/terms" className="hover:text-primary-600 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-primary-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="hover:text-primary-600 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} VintageVault Marketplace. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6 grayscale opacity-50" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 mt-1 grayscale opacity-50" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
