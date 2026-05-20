import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Integrations from './components/Integrations.jsx';
import Resources from './components/Resources.jsx';
import Pricing from './components/Pricing.jsx';
import Enterprise from './components/Enterprise.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Dashboard from './components/Dashboard.jsx';
import Footer from './components/Footer.jsx';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Smooth scroll back to top on page switches to mimic page routing
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 flex flex-col justify-between selection:bg-[#ff6200]/25 selection:text-gray-900">
      
      {/* Top Navigation */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Content Router */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {activeSection === 'home' && (
              <>
                <Hero setActiveSection={setActiveSection} />
                <Services setActiveSection={setActiveSection} />
                <Process />
                <Integrations />
                <Resources />
                <Pricing setActiveSection={setActiveSection} />
                <Enterprise />
                <FAQ />
                <Contact />
              </>
            )}

            {activeSection === 'services' && (
              <div className="pt-20">
                <Services setActiveSection={setActiveSection} />
                <Pricing setActiveSection={setActiveSection} />
                <Enterprise />
              </div>
            )}

            {activeSection === 'about' && (
              <div className="pt-20">
                <About />
                <Process />
              </div>
            )}

            {activeSection === 'contact' && (
              <div className="pt-20">
                <Contact />
                <FAQ />
              </div>
            )}

            {activeSection === 'admin' && (
              <div className="pt-20">
                <Dashboard />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Universal Footer */}
      <Footer setActiveSection={setActiveSection} />
    </div>
  );
}
