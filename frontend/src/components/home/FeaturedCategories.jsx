import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Laptop, Camera, Headphones, Watch, Shirt } from 'lucide-react';

const categories = [
  { id: 1, name: 'Phones', icon: Smartphone, color: 'bg-blue-50 text-blue-600' },
  { id: 2, name: 'Laptops', icon: Laptop, color: 'bg-orange-50 text-orange-600' },
  { id: 3, name: 'Audio', icon: Headphones, color: 'bg-green-50 text-green-600' },
  { id: 4, name: 'Cameras', icon: Camera, color: 'bg-purple-50 text-purple-600' },
  { id: 5, name: 'Wearables', icon: Watch, color: 'bg-pink-50 text-pink-600' },
  { id: 6, name: 'Fashion', icon: Shirt, color: 'bg-indigo-50 text-indigo-600' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const FeaturedCategories = () => {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-text-main tracking-tight mb-2">Shop by Category</h2>
            <p className="text-text-muted">Explore our wide range of premium categories</p>
          </div>
        </div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div 
                key={category.id} 
                variants={itemVariants}
                className="group cursor-pointer"
              >
                <div className="bg-gray-50 rounded-3xl p-8 flex flex-col items-center justify-center transition-all duration-300 hover:bg-white hover:shadow-soft border border-transparent hover:border-gray-100">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${category.color} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <span className="font-semibold text-text-main group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
