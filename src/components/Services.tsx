import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Target, Search, Palette, BarChart3, 
  Bot, PenTool, Video, TrendingUp 
} from 'lucide-react';
import { services } from '../data/services';

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Target, Search, Palette, BarChart3, Bot, PenTool, Video, TrendingUp
};

const Services: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.6
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-emerald-400">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions tailored for your business growth
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(57, 255, 20, 0.1)"
                }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-[#39FF14]/10 to-emerald-400/10 rounded-xl flex items-center justify-center mb-6 group-hover:from-[#39FF14]/20 group-hover:to-emerald-400/20 transition-all duration-300">
                  <IconComponent className="w-7 h-7 text-[#39FF14] group-hover:scale-110 transition-transform duration-300" />
                </div>
                
                <h3 className="text-xl font-bold text-black mb-3 group-hover:text-[#39FF14] transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  className="h-1 bg-gradient-to-r from-[#39FF14] to-emerald-400 rounded-full mt-4 origin-left"
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;