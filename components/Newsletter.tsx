
import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';

const Newsletter: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
      <div className="glass p-10 md:p-20 rounded-[3rem] text-center relative overflow-hidden bg-gradient-to-br from-[#6C3BFF]/10 to-[#FF2E9A]/10 border-white/5">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#6C3BFF]/20 blur-[80px] -z-10"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#FF2E9A]/20 blur-[80px] -z-10"></div>
        
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10">
            <Mail className="w-8 h-8 text-[#6C3BFF]" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Join the <span className="text-[#6C3BFF]">Future</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Subscribe to our newsletter and get <span className="text-[#FF2E9A] font-bold">10% OFF</span> your first order. Plus, exclusive access to flash sales and new releases.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="flex-1 relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-[#6C3BFF] transition-all"
                required
              />
            </div>
            <button className="px-10 py-5 bg-[#6C3BFF] hover:bg-[#6C3BFF]/80 rounded-2xl font-black flex items-center justify-center gap-2 group transition-all shadow-xl shadow-[#6C3BFF]/20">
              Subscribe
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          
          <p className="text-xs text-gray-500">
            By subscribing, you agree to our Terms of Service and Privacy Policy. No spam, we promise.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
