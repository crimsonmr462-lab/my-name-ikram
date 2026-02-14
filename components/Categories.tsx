
import React from 'react';
import * as LucideIcons from 'lucide-react';
import { CATEGORIES } from '../constants';

const Categories: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4">Shop by <span className="text-[#FF2E9A]">Category</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Whatever you need for your digital life, we've got you covered with premium selections across all categories.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((cat) => {
          const Icon = (LucideIcons as any)[cat.icon];
          return (
            <div 
              key={cat.id} 
              className="group relative p-8 glass rounded-[2.5rem] overflow-hidden cursor-pointer hover:border-[#6C3BFF]/30 transition-all text-center"
            >
              {/* Background Glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" 
                style={{ backgroundColor: cat.color }}
              ></div>
              
              <div 
                className="w-20 h-20 mx-auto rounded-3xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-500 shadow-xl"
                style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
              >
                <Icon size={40} />
              </div>
              
              <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
              <p className="text-sm text-gray-500 mb-6">120+ Products Available</p>
              
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
                Explore <LucideIcons.ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>

              {/* Glowing bar at bottom */}
              <div 
                className="absolute bottom-0 left-0 h-1.5 w-0 group-hover:w-full transition-all duration-700"
                style={{ backgroundColor: cat.color, boxShadow: `0 0 15px ${cat.color}` }}
              ></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
