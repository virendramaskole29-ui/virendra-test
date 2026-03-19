import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Star, ShoppingCart, CheckCircle2, ArrowLeft, Shield, Leaf, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl font-serif font-bold mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-ayur-green underline">Back to Shop</Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-stone-500 hover:text-ayur-green mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-stone-50 shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-ayur-gold fill-ayur-gold' : 'text-stone-200'}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-stone-400 font-medium">({product.reviews} Customer Reviews)</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4">{product.name}</h1>
              <p className="text-xl text-ayur-green font-bold mb-6">${product.price.toFixed(2)}</p>
              <p className="text-stone-600 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-stone-900">Why You'll Love It:</h4>
              <ul className="space-y-3">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center space-x-3 text-stone-600">
                    <CheckCircle2 className="h-5 w-5 text-ayur-green shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-stone-100">
              <button
                onClick={() => addToCart(product)}
                className="w-full sm:w-auto px-12 py-5 bg-ayur-green hover:bg-ayur-dark text-white font-bold rounded-full transition-all flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add to Cart</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="flex flex-col items-center text-center space-y-2">
                <Shield className="h-6 w-6 text-stone-400" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-stone-500">Pure & Safe</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <Leaf className="h-6 w-6 text-stone-400" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-stone-500">100% Organic</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <Zap className="h-6 w-6 text-stone-400" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-stone-500">Fast Acting</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductPage;
