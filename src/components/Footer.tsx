import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-8">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={scrollToTop}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-[#39FF14] to-emerald-400 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <span className="font-bold text-2xl text-white">
              Deepflx Adwrld
            </span>
          </motion.div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-gray-400">
            {['Home', 'About', 'Services', 'Clients', 'Portfolio', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  const element = document.getElementById(item.toLowerCase());
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="hover:text-[#39FF14] transition-colors duration-300"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

          {/* Copyright */}
          <div className="flex items-center space-x-2 text-gray-400">
            <span>© 2025 Deepflx Adwrld. All Rights Reserved.</span>
            <Heart className="w-4 h-4 text-red-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;