
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Zap, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080411] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#6C3BFF] to-[#FF2E9A] rounded-xl flex items-center justify-center neon-glow-purple">
              <Zap className="text-white fill-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tighter">GadgetZY</span>
          </div>
          <p className="text-gray-400 leading-relaxed text-sm">
            Elevating lifestyles with high-performance gadgets and premium tech gear. Experience the next generation of electronics.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-[#6C3BFF] transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6">Explore</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Latest Gadgets</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gaming Setup</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Smart Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Flash Deals</a></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h4 className="text-lg font-bold mb-6">Customer Care</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Warranty Info</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-6">Get in Touch</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[#6C3BFF]">
                <Mail size={16} />
              </div>
              support@gadgetzy.com
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[#6C3BFF]">
                <Phone size={16} />
              </div>
              +1 (800) 123-GADGET
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[#6C3BFF]">
                <MapPin size={16} />
              </div>
              Tech District, SF 94103
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-500">
          © {currentYear} GadgetZY Inc. All rights reserved.
        </p>
        <div className="flex gap-6 grayscale opacity-30">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" alt="Apple Pay" className="h-6" />
        </div>
        <div className="flex gap-6 text-xs text-gray-500">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
