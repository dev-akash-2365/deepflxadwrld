import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { clients } from '../data/clients';

const Clients: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="clients" className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-emerald-400">
              Local Leaders
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Proud to work with amazing businesses across Gorakhpur and beyond
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative overflow-hidden"
        >
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
          
          <motion.div
            animate={{ x: [0, -100 * clients.length] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex space-x-12"
            style={{ width: `${(clients.length * 2) * 300}px` }}
          >
            {/* Double the clients for seamless loop */}
            {[...clients, ...clients].map((client, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex-shrink-0 w-64 h-32 bg-gray-50 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#39FF14]/10 to-emerald-400/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:from-[#39FF14]/20 group-hover:to-emerald-400/20 transition-all duration-300">
                    <span className="text-2xl font-bold text-[#39FF14]">
                      {client.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-black text-sm group-hover:text-[#39FF14] transition-colors duration-300">
                    {client.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-gray-600">
            Join these successful businesses in their digital transformation journey
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;