import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Database, Shield } from 'lucide-react';

export default function Navbar({ activeSection, setActiveSection }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
    { label: 'Submissions Hub', id: 'admin', icon: Database }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/60">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveSection('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 90 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff6200] to-[#ff8133] flex items-center justify-center text-white"
          >
            <Shield className="w-5.5 h-5.5" />
          </motion.div>
          <div className="flex flex-col">
            <span className="font-sans text-xl font-bold tracking-tight text-gray-900 group-hover:text-[#ff6200] transition-colors">
              Lexry
            </span>
            <span className="font-mono text-[9px] text-[#ff6200] tracking-widest uppercase font-semibold">
              AI Systems
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => (
            <button
              id={`nav-link-${link.id}`}
              key={link.id}
              onClick={() => setActiveSection(link.id)}
              className={`relative px-4 py-2 rounded-lg font-sans text-sm font-medium tracking-tight overflow-hidden transition-colors duration-300 flex items-center gap-1.5 ${
                activeSection === link.id ? 'text-gray-900 font-semibold' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {link.icon && <link.icon className="w-3.5 h-3.5" />}
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeTabGlow"
                  className="absolute inset-0 bg-gray-100 rounded-lg -z-10 border border-gray-200/50"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Desktop Right Button */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveSection('admin')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff6200] to-[#ff8133] text-white font-sans text-sm font-semibold hover:brightness-105 active:brightness-95 transition-all shadow-md shadow-[#ff6200]/10 border border-[#ff6200]/25"
          >
            Sign In <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[81px] left-0 w-full bg-white border-b border-gray-200/60 backdrop-blur-3xl overflow-hidden shadow-lg"
          >
            <div className="px-6 py-8 flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: idx * 0.05 } }}
                  onClick={() => {
                    setActiveSection(link.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-2 text-left py-2 font-sans text-lg font-medium tracking-tight ${
                    activeSection === link.id ? 'text-[#ff6200] font-semibold' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {link.icon && <link.icon className="w-5 h-5 text-gray-400" />}
                  {link.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
                onClick={() => {
                  setActiveSection('admin');
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 mt-4 px-6 py-3.5 rounded-xl bg-[#ff6200] text-white font-sans text-base font-semibold shadow-md"
              >
                Sign In <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
