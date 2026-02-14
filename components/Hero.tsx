
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-20 pb-20 md:pt-32 md:pb-40">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-r from-[#6C3BFF] via-[#FF2E9A] to-[#6C3BFF] animate-gradient blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-xs font-semibold tracking-wider text-[#FF2E9A]">
            <span className="flex h-2 w-2 rounded-full bg-[#FF2E9A] animate-ping"></span>
            NEW ARRIVALS 2025
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight">
            Next-Gen <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C3BFF] to-[#FF2E9A]">Gadgets</span> <br />
            for Smart Life
          </h1>
          
          <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
            Experience the future today. Our curated collection of premium gadgets, gaming gear, and smart home tech is designed to elevate your everyday performance and style.
          </p>
          
          <div className="flex flex-wrap items-center gap-6">
            <button className="px-8 py-4 bg-[#6C3BFF] hover:bg-[#6C3BFF]/80 rounded-2xl font-bold flex items-center gap-2 group transition-all neon-glow-purple">
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 glass hover:bg-white/10 rounded-2xl font-bold flex items-center gap-2 transition-all">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Play className="w-4 h-4 fill-white" />
              </div>
              View Deals
            </button>
          </div>

          <div className="pt-8 flex items-center gap-8 border-t border-white/10">
            <div>
              <p className="text-2xl font-bold">50k+</p>
              <p className="text-sm text-gray-500">Products Sold</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div>
              <p className="text-2xl font-bold">4.9/5</p>
              <p className="text-sm text-gray-500">Customer Review</p>
            </div>
          </div>
        </div>

        {/* 3D Mockups Simulation */}
        <div className="relative">
          <div className="relative z-10 w-full h-[400px] md:h-[600px] flex items-center justify-center">
            {/* Main Center Image */}
            <div className="relative z-20 animate-bounce duration-[4000ms] ease-in-out">
               <img 
                src="https://picsum.photos/seed/phone-main/500/800" 
                alt="Smartphone" 
                className="w-48 md:w-64 h-auto rounded-[3rem] shadow-2xl border-4 border-white/20 transform rotate-[10deg] transition-all hover:rotate-0"
              />
              <div className="absolute -bottom-10 -right-10 glass p-4 rounded-2xl flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">In Stock</p>
                  <p className="text-sm font-bold">Ships Today</p>
                </div>
              </div>
            </div>

            {/* Floating Items */}
            <div className="absolute top-0 right-10 z-10 animate-bounce duration-[5000ms] ease-in-out">
               <img 
                src="https://picsum.photos/seed/watch-float/400/400" 
                alt="Smartwatch" 
                className="w-32 md:w-40 rounded-full shadow-2xl border-4 border-white/20 transform -rotate-[15deg]"
              />
            </div>
            
            <div className="absolute bottom-10 left-10 z-30 animate-bounce duration-[6000ms] ease-in-out">
               <img 
                src="https://picsum.photos/seed/headphone-float/500/500" 
                alt="Headphones" 
                className="w-32 md:w-48 rounded-3xl shadow-2xl border-4 border-white/20 transform rotate-[20deg]"
              />
            </div>

            {/* Glowing Rings Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] border border-white/5 rounded-full -z-10 animate-spin duration-[10000ms]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] border border-white/5 rounded-full -z-10 animate-spin duration-[15000ms] direction-reverse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
