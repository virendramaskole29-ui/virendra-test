import React from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FeaturedProducts = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div className="max-w-xl">
            <span className="text-ayur-green font-bold text-xs uppercase tracking-widest mb-2 block">Curated Selection</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">
              Our Best Ayurvedic <br />Products 🌿
            </h2>
          </div>
          <Link to="/shop" className="flex items-center text-ayur-green font-bold hover:text-ayur-dark transition-colors group">
            View All Products
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
