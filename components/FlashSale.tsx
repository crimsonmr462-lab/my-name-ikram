
import React, { useState, useEffect } from 'react';
import { Clock, Zap } from 'lucide-react';

const FlashSale: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNum = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="relative glass p-10 md:p-16 rounded-[3rem] overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF2E9A]/20 blur-[100px] -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#6C3BFF]/20 blur-[100px] -z-10"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#FF2E9A]/10 border border-[#FF2E9A]/20 rounded-full text-[#FF2E9A] font-black text-sm tracking-widest uppercase">
              <Zap className="w-4 h-4 fill-[#FF2E9A]" />
              Limited Time Offer
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black">Flash Sale Is Live! <br /> <span className="text-[#FF2E9A]">UP TO 60% OFF</span></h2>
            
            <div className="flex gap-4 md:gap-8">
              {[
                { label: 'Hours', val: timeLeft.hours },
                { label: 'Mins', val: timeLeft.minutes },
                { label: 'Secs', val: timeLeft.seconds },
              ].map((t) => (
                <div key={t.label} className="flex flex-col items-center">
                  <div className="w-20 md:w-24 h-20 md:h-24 glass border-white/10 rounded-3xl flex items-center justify-center text-3xl md:text-4xl font-black mb-2 shadow-xl">
                    {formatNum(t.val)}
                  </div>
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">{t.label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button className="px-10 py-5 bg-[#FF2E9A] hover:bg-[#FF2E9A]/80 rounded-2xl font-black text-lg shadow-xl shadow-[#FF2E9A]/30 transition-all">
                Claim Deals Now
              </button>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[#FF2E9A]">Hurry up!</span>
                <span className="text-xs text-gray-400">Limited stock available</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative z-10 p-8 glass rounded-[3rem] border-white/10 transform rotate-6 hover:rotate-0 transition-transform duration-500 shadow-2xl">
              <img 
                src="https://picsum.photos/seed/gadget-deal/600/400" 
                alt="Product Deal" 
                className="w-full h-auto rounded-2xl"
              />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-white text-black rounded-full flex flex-col items-center justify-center font-black shadow-2xl border-4 border-[#FF2E9A]">
                <span className="text-sm">Save</span>
                <span className="text-2xl">$200</span>
              </div>
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold">Limited Availability</span>
                  <span className="text-sm font-bold text-[#FF2E9A]">Only 12 left</span>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#6C3BFF] to-[#FF2E9A] w-3/4 rounded-full"></div>
                </div>
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#FF2E9A]/10 blur-[80px] -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashSale;
