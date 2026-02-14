
import React from 'react';
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface FeaturedProductsProps {
  onAddToCart: () => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">Featured <span className="text-[#6C3BFF]">Tech</span></h2>
          <p className="text-gray-400 max-w-lg">
            Our most popular gadgets chosen by professionals and enthusiasts worldwide. Top quality guaranteed.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 glass rounded-full text-sm font-bold hover:bg-white/10 transition-all">All</button>
          <button className="px-6 py-2 glass rounded-full text-sm font-bold text-gray-500 hover:text-white transition-all">Phones</button>
          <button className="px-6 py-2 glass rounded-full text-sm font-bold text-gray-500 hover:text-white transition-all">Audio</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS.map((product) => (
          <div 
            key={product.id} 
            className="group glass rounded-3xl overflow-hidden hover:border-[#6C3BFF]/50 transition-all duration-500 hover:-translate-y-2 relative"
          >
            {product.tag && (
              <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-[#FF2E9A] text-white text-[10px] font-black uppercase tracking-widest rounded-full neon-glow-magenta">
                {product.tag}
              </div>
            )}
            
            {/* Action Buttons (Visible on hover) */}
            <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
              <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-[#FF2E9A] transition-colors">
                <Heart className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-[#6C3BFF] transition-colors">
                <Eye className="w-4 h-4" />
              </button>
            </div>

            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden bg-white/5">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-[#6C3BFF] font-bold uppercase tracking-wider mb-1">{product.category}</p>
                  <h3 className="text-xl font-bold group-hover:text-[#6C3BFF] transition-colors">{product.name}</h3>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold">{product.rating}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                  )}
                </div>
                <button 
                  onClick={onAddToCart}
                  className="w-12 h-12 bg-white text-black hover:bg-[#6C3BFF] hover:text-white rounded-2xl flex items-center justify-center transition-all duration-300 group/btn"
                >
                  <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <button className="px-12 py-4 border border-white/10 rounded-2xl font-bold hover:bg-white/5 transition-all">
          Explore All Products
        </button>
      </div>
    </div>
  );
};

export default FeaturedProducts;
