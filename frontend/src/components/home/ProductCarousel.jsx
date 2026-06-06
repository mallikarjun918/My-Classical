import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../../store/useCartStore';

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Sony WH-1000XM5 Noise Cancelling',
    price: 348.00,
    rating: 4.8,
    reviews: 124,
    image: '/assets/product-1.png',
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Apple Watch Series 9 GPS',
    price: 399.00,
    rating: 4.9,
    reviews: 89,
    image: '/assets/product-2.png',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Premium Leather Weekend Bag',
    price: 245.00,
    rating: 4.7,
    reviews: 56,
    image: '/assets/product-3.png'
  },
  {
    id: 4,
    name: 'Minimalist Mechanical Keyboard',
    price: 159.00,
    rating: 4.6,
    reviews: 42,
    image: '/assets/product-4.png',
    badge: 'Sale'
  }
];

const ProductCarousel = ({ title, subtitle }) => {
  const { addToCart } = useCartStore();

  const handleAddToCart = (product) => {
    addToCart({ ...product, quantity: 1, color: 'Standard' });
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-text-main tracking-tight mb-2">{title}</h2>
            {subtitle && <p className="text-text-muted">{subtitle}</p>}
          </div>
          <Link to="/shop" className="hidden sm:flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors group">
            View All
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map((product) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group bg-surface rounded-2xl overflow-hidden hover:shadow-soft transition-all duration-300 border border-gray-100"
            >
              <div className="relative aspect-square bg-gray-50 overflow-hidden flex items-center justify-center">
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${
                      product.badge === 'Sale' ? 'bg-accent-500 text-white' : 
                      product.badge === 'New' ? 'bg-primary-600 text-white' : 
                      'bg-gray-900 text-white'
                    }`}>
                      {product.badge}
                    </span>
                  </div>
                )}
                
                <button className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/80 backdrop-blur-sm text-gray-500 hover:text-red-500 hover:bg-white transition-all shadow-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  <Heart className="w-5 h-5" />
                </button>

                {/* We will generate placeholder images later, falling back to a gray div for now */}
                <div className="w-full h-full bg-gray-200 transition-transform duration-500 group-hover:scale-105"
                     style={{
                       backgroundImage: `url(${product.image})`,
                       backgroundSize: 'cover',
                       backgroundPosition: 'center'
                     }}>
                </div>

                <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-10">
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="w-full py-3 bg-white/90 backdrop-blur-md text-text-main font-semibold rounded-xl shadow-sm hover:bg-primary-600 hover:text-white transition-colors flex items-center justify-center"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Quick Add
                  </button>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-text-main">{product.rating}</span>
                  <span className="text-sm text-text-muted">({product.reviews})</span>
                </div>
                <h3 className="font-semibold text-text-main mb-1 line-clamp-1">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-text-main">${product.price.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
