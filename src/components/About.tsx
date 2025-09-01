import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Rocket, Palette, Bot } from 'lucide-react';

const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <motion.h2
                variants={itemVariants}
                className="text-4xl sm:text-5xl font-bold text-black mb-6"
              >
                About{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-emerald-400">
                  Deepflx Adwrld
                </span>
              </motion.h2>
              
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-600 leading-relaxed"
              >
                Deepflx Adwrld started as a freelance digital marketing journey, working with local businesses in Gorakhpur. Over time, it evolved into a full-service creative and performance marketing brand, known for powerful ads, innovative content, and high-performing campaigns.
              </motion.p>
            </div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-[#39FF14]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Rocket className="w-6 h-6 text-[#39FF14]" />
                </div>
                <h3 className="font-bold text-black mb-2">Performance Marketing</h3>
                <p className="text-sm text-gray-600">Data-driven campaigns that deliver real ROI</p>
              </div>

              <div className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-[#39FF14]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-6 h-6 text-[#39FF14]" />
                </div>
                <h3 className="font-bold text-black mb-2">Creative Design</h3>
                <p className="text-sm text-gray-600">Stunning visuals that capture attention</p>
              </div>

              <div className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-[#39FF14]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-6 h-6 text-[#39FF14]" />
                </div>
                <h3 className="font-bold text-black mb-2">AI Automation</h3>
                <p className="text-sm text-gray-600">Smart solutions for modern businesses</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="relative z-10 bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-[#39FF14] rounded-full animate-pulse"></div>
                  <span className="text-white font-medium">Growing Local Businesses</span>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <h4 className="text-[#39FF14] font-semibold mb-2">Our Mission</h4>
                    <p className="text-gray-300 text-sm">
                      Empowering local businesses with digital marketing strategies that work in today's competitive landscape.
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <h4 className="text-[#39FF14] font-semibold mb-2">Our Approach</h4>
                    <p className="text-gray-300 text-sm">
                      Combining creative excellence with performance-driven results to deliver campaigns that convert.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-[#39FF14]/20 to-emerald-400/20 rounded-full blur-xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;