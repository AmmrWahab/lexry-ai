import React from 'react';
import { Shield, Mail, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer({ setActiveSection }) {
  
  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200/60 pt-20 pb-10 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 text-left">
        
        {/* Col 1 Brand column */}
        <div className="lg:col-span-2 flex flex-col items-start gap-4">
          <div onClick={handleLogoClick} className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#ff6200] to-[#ff8133] flex items-center justify-center text-white">
              <Shield className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-lg font-bold tracking-tight text-gray-900 group-hover:text-[#ff6200] transition-colors">
                Lexry
              </span>
              <span className="font-mono text-[8px] text-[#ff6200] tracking-widest uppercase font-bold">
                AI Systems
              </span>
            </div>
          </div>

          <p className="font-sans text-sm text-gray-600 leading-relaxed max-w-[320px] mt-2">
            Premium AI Agency. We design, build, and deploy custom AI agents for businesses worldwide.
          </p>

          <a 
            href="mailto:contact@lexry.ai" 
            className="flex items-center gap-2.5 mt-4 text-sm text-gray-500 hover:text-[#ff6200] transition-colors font-sans"
          >
            <Mail className="w-4 h-4 text-gray-400" />
            <span>contact@lexry.ai</span>
          </a>

          {/* Social icons */}
          <div className="flex gap-4 mt-6">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-gray-400 hover:text-[#ff6200] transition-colors border border-gray-200 shadow-sm">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-gray-400 hover:text-[#ff6200] transition-colors border border-gray-200 shadow-sm">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-gray-400 hover:text-[#ff6200] transition-colors border border-gray-200 shadow-sm">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2 Services */}
        <div className="flex flex-col gap-4">
          <span className="font-sans text-xs font-bold text-gray-900 uppercase tracking-widest border-l-2 border-[#ff6200] pl-2.5">
            Services
          </span>
          <ul className="space-y-2.5">
            {['AI Chatbots', 'Customer Service Agents', 'Lead Qualification', 'Custom Workflows'].map((srv) => (
              <li 
                key={srv} 
                onClick={() => setActiveSection('services')}
                className="font-sans text-sm text-gray-500 hover:text-[#ff6200] transition-colors cursor-pointer"
              >
                {srv}
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 Company */}
        <div className="flex flex-col gap-4">
          <span className="font-sans text-xs font-bold text-gray-900 uppercase tracking-widest border-l-2 border-[#ff6200] pl-2.5">
            Company
          </span>
          <ul className="space-y-2.5">
            {['About', 'Our Process', 'Pricing', 'Blog', 'Contact', 'Sign In'].map((item) => (
              <li 
                key={item} 
                onClick={() => {
                  if (item === 'About') setActiveSection('about');
                  else if (item === 'Pricing') setActiveSection('services');
                  else if (item === 'Contact') setActiveSection('contact');
                  else if (item === 'Our Process') setActiveSection('about');
                  else if (item === 'Sign In') setActiveSection('admin');
                  else setActiveSection('home');
                }}
                className="font-sans text-sm text-gray-500 hover:text-[#ff6200] transition-colors cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 Legal */}
        <div className="flex flex-col gap-4">
          <span className="font-sans text-xs font-bold text-gray-900 uppercase tracking-widest border-l-2 border-[#ff6200] pl-2.5">
            Legal
          </span>
          <ul className="space-y-2.5">
            {['Privacy Policy', 'Cookie Policy', 'Terms of Service', 'Legal Notice', 'Manage Cookies'].map((item) => (
              <li 
                key={item} 
                onClick={() => setActiveSection('home')}
                className="font-sans text-sm text-gray-500 hover:text-[#ff6200] transition-colors cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Copy footer divider and labels */}
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <span className="font-sans text-xs text-gray-500 font-semibold">
          © 2026 Lexry AI Ltd. All rights reserved. Registered, British Columbia, Canada.
        </span>
        <span className="font-mono text-[9px] text-[#ff6200] uppercase tracking-wider bg-[#ff6200]/5 px-2.5 py-1 rounded-md border border-[#ff6200]/20 font-bold">
          Enterprise Security Standard Secure
        </span>
      </div>
    </footer>
  );
}
