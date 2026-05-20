import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HeartPulse, GraduationCap, Coins, ShoppingCart } from 'lucide-react';

export default function Enterprise() {
  const industries = [
    { name: 'Financial Services', icon: Coins, desc: 'Portfolio Q&A and routine onboarding automation' },
    { name: 'Healthcare', icon: HeartPulse, desc: 'Patient booking flows and compliant triage scheduling' },
    { name: 'SaaS Platforms', icon: ShieldCheck, desc: 'Account activation help and billing routing pipelines' },
    { name: 'E-Commerce', icon: ShoppingCart, desc: 'Order tracking lookup and refund qualification bots' },
    { name: 'Education', icon: GraduationCap, desc: 'Class enrollment guides and admissions FAQs handlers' }
  ];

  const standards = [
    { title: 'SOC 2 Infrastructure', value: 'Enterprise Certified' },
    { title: 'GDPR / PIPEDA', value: '100% Data Sovereignty' },
    { title: '24/7 Priority Support', value: 'Dedicated slack channel' },
    { title: 'Multi-lingual Scale', value: 'Support for 100+ languages' }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-blue-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left information column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
              Elite Enterprise Scale
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
              Built for enterprise requirements
            </h2>
            <p className="font-sans text-base md:text-lg text-gray-600 font-normal leading-relaxed mb-8">
              Lexry AI serves enterprises in financial services, healthcare, SaaS, E-commerce, and education with certified infrastructure, stringent compliance standards, and dedicated client success partners.
            </p>

            {/* standards grid list */}
            <div className="grid grid-cols-2 gap-6 w-full pt-10 border-t border-gray-200/80">
              {standards.map((std, idx) => (
                <div key={idx} className="flex flex-col items-start gap-1">
                  <span className="font-sans text-sm text-gray-500 font-semibold">
                    {std.title}
                  </span>
                  <span className="font-sans text-[#ff6200] text-sm font-bold uppercase tracking-wider">
                    {std.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right industrial vertical list boxes */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {industries.map((ind, idx) => {
              const IconComp = ind.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex items-center gap-5 p-5 rounded-2xl bg-gray-55 hover:bg-gray-100 border border-gray-200/85 transition-all group text-left shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#ff6200] border border-gray-200 shrink-0">
                    <IconComp className="w-5 h-5 group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-sans text-base font-bold tracking-tight text-gray-900">
                      {ind.name}
                    </h4>
                    <span className="font-sans text-xs text-gray-600 font-normal leading-relaxed">
                      {ind.desc}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
