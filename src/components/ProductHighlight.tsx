import React from 'react';
import { PRODUCTS } from '../constants';
import { CheckCircle2, Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

const ProductHighlight = () => {
  const product = PRODUCTS[0]; // Highlight the first product
  const { addToCart } = useCart();

  return (
    <section className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Big Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-stone-100 max-w-[200px]">
              <div className="flex items-center space-x-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-ayur-gold fill-ayur-gold" />
                ))}
              </div>
              <p className="text-sm font-medium text-stone-900">"The best natural supplement I've ever used."</p>
              <p className="text-xs text-stone-400 mt-2">— Verified Customer</p>
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-ayur-green font-bold text-xs uppercase tracking-widest mb-4 block">Product Spotlight</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4">{product.name}</h2>
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-ayur-green">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-xl text-stone-400 line-through">${product.originalPrice.toFixed(2)}</span>
                )}
                <span className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full">Save 30%</span>
              </div>
              <p className="text-stone-600 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-stone-900">Key Benefits:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center space-x-3 text-stone-600">
                    <CheckCircle2 className="h-5 w-5 text-ayur-green shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 space-y-4">
              <div className="flex items-center space-x-2 text-red-600 text-sm font-bold">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span>Limited Stock: Only 12 items left!</span>
              </div>
              
              <button
                onClick={() => addToCart(product)}
                className="w-full sm:w-auto px-12 py-5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-full transition-all flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Buy Now</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductHighlight;
