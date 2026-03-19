import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-stone-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isBestSeller && (
          <span className="absolute top-4 left-4 bg-ayur-gold text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Best Seller
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Sale
          </span>
        )}
      </Link>

      <div className="p-6">
        <div className="flex items-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'text-ayur-gold fill-ayur-gold' : 'text-stone-200'}`}
            />
          ))}
          <span className="text-[10px] text-stone-400 font-medium ml-1">({product.reviews})</span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-serif font-bold text-stone-900 mb-1 group-hover:text-ayur-green transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-stone-500 mb-4 line-clamp-1">{product.benefit}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-ayur-green">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-stone-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="p-2 bg-stone-50 text-stone-600 hover:bg-ayur-green hover:text-white rounded-full transition-all"
            title="Add to Cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
