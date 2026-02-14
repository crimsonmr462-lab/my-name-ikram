
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4">Loved by <span className="text-[#6C3BFF]">Thousands</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Don't just take our word for it. Join our community of 50k+ tech lovers who have upgraded their life with GadgetZY.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review) => (
          <div key={review.id} className="glass p-8 rounded-[2.5rem] relative group hover:-translate-y-2 transition-all">
            <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-[#6C3BFF]/20 transition-colors" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < review.rating ? 'text-[#FF2E9A] fill-[#FF2E9A]' : 'text-gray-600'}`} 
                />
              ))}
            </div>

            <p className="text-lg text-gray-300 mb-8 italic leading-relaxed">
              "{review.comment}"
            </p>

            <div className="flex items-center gap-4">
              <img 
                src={review.avatar} 
                alt={review.name} 
                className="w-14 h-14 rounded-2xl object-cover border-2 border-white/10"
              />
              <div>
                <h4 className="font-bold">{review.name}</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
