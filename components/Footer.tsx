
import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4 md:px-12 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <h2 className="text-xl font-bold tracking-tighter mb-4">SOHO</h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-[240px]">
              Modern minimalist fashion for the contemporary soul. Quality, sustainability, and timeless design.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black">New Arrivals</a></li>
              <li><a href="#" className="hover:text-black">Best Sellers</a></li>
              <li><a href="#" className="hover:text-black">Accessories</a></li>
              <li><a href="#" className="hover:text-black">Sale</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-black">Size Guide</a></li>
              <li><a href="#" className="hover:text-black">FAQ</a></li>
              <li><a href="#" className="hover:text-black">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6">Newsletter</h4>
            <div className="flex flex-col space-y-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="border-b border-gray-300 py-2 focus:border-black outline-none text-sm transition-colors"
              />
              <button className="bg-[#0099ab] text-white text-xs font-bold uppercase tracking-widest py-3 px-8 hover:bg-[#008291] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-gray-400">
            © 2023 SOHO Fashion, Inc. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-gray-400">
            <a href="#" className="hover:text-black transition-colors"><Instagram size={18} /></a>
            <a href="#" className="hover:text-black transition-colors"><Twitter size={18} /></a>
            <a href="#" className="hover:text-black transition-colors"><Facebook size={18} /></a>
            <a href="#" className="hover:text-black transition-colors"><Mail size={18} /></a>
          </div>
          <div className="flex space-x-6 text-xs text-gray-400">
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
