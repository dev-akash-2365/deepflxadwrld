import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Clients from './components/Clients';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Update document title
    document.title = "Deepflx Adwrld | Freelance Digital Marketing Portfolio";
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Deepflx Adwrld - Freelance digital marketing services in Gorakhpur. Specializing in Meta Ads, Google Ads, Content Creation, and AI Automation for local businesses.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Deepflx Adwrld - Freelance digital marketing services in Gorakhpur. Specializing in Meta Ads, Google Ads, Content Creation, and AI Automation for local businesses.';
      document.head.appendChild(meta);
    }

    // Add viewport meta tag for mobile optimization
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }

    // Smooth scrolling for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="font-inter antialiased"
    >
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Clients />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  );
}

export default App;