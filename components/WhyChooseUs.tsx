
import React from 'react';
import { BENEFITS } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {BENEFITS.map((benefit, index) => (
          <div key={index} className="space-y-4 group">
            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              {benefit.icon}
            </div>
            <h3 className="text-xl font-bold">{benefit.title}</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              {benefit.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyChooseUs;
