import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Code, CheckCircle2, MapPin, Building } from 'lucide-react';

export default function About() {
  const coreValues = [
    {
      title: 'Done-For-You Execution',
      desc: 'We handle 100% of the architecture, design, knowledge base training, API integrations, and maintenance. Your team requires zero technical experience.',
      icon: Code,
      badge: 'Managed Service'
    },
    {
      title: 'Audited Accuracy Rates',
      desc: 'We never count generic silent abandonment as success. Our AI Judge audits exact resolution rates to prove your real return on investment.',
      icon: CheckCircle2,
      badge: 'Data Integrity'
    },
    {
      title: 'Enterprise Security Compliance',
      desc: 'Built on SOC 2 certified pipelines and fully GDPR & PIPEDA compliant infrastructure. We prioritize end-to-end data encryption and sovereignty.',
      icon: Shield,
      badge: 'Trust & Safety'
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ff6200]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* About Main Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
              About Lexry
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
              Enterprise custom AI agents, built specifically for you
            </h2>
            <p className="font-sans text-base md:text-lg text-gray-600 font-normal leading-relaxed mb-6">
              Lexry AI is a premium AI agency specializing in custom chatbot and AI agent development for businesses worldwide. We design, build, and deploy custom AI systems that integrate seamlessly with your CRM and helpdesk pipelines.
            </p>
            <p className="font-sans text-sm text-gray-500 font-normal leading-relaxed mb-8">
              Headquartered in British Columbia, Canada, our mission is to eliminate the complexity of deploying conversational AI. Your team never has to configure nodes or train LLMs — we handle the complete lifecycle.
            </p>

            {/* Address & Office Metadata */}
            <div className="grid grid-cols-2 gap-6 w-full pt-6 border-t border-gray-200/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-[#ff6200]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-sans text-xs text-gray-500 font-bold uppercase tracking-wider">Located In</span>
                  <span className="font-sans text-sm text-gray-900 font-semibold">B.C., Canada</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-[#ff6200]">
                  <Building className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-sans text-xs text-gray-500 font-bold uppercase tracking-wider">Incorporation</span>
                  <span className="font-sans text-sm text-gray-900 font-semibold">Est. 2025</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual card mimicking artificial intelligence design schema */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 p-6 md:p-10 rounded-3xl bg-gray-50 border border-gray-200/80 relative overflow-hidden"
          >
            {/* Mesh Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,98,0,0.04),transparent_70%)] pointer-events-none" />

            <div className="flex flex-col text-left relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center text-[#ff6200] mb-8">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-sans text-2xl font-bold tracking-tight text-gray-900 mb-4">
                Lexry System Mandate
              </h3>
              <p className="font-sans text-sm md:text-base text-gray-600 font-normal leading-relaxed mb-6">
                Most companies waste months attempting to configure chatbots using generic templates and messy node editors. Lexry provides a fully turn-key alternative. 
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#ff6200] shrink-0 mt-0.5" />
                  <span className="font-sans text-sm text-gray-700">Custom matching of interface to your brand style guides.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#ff6200] shrink-0 mt-0.5" />
                  <span className="font-sans text-sm text-gray-700">Dedicated machine engineers monitoring real-time pipelines.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#ff6200] shrink-0 mt-0.5" />
                  <span className="font-sans text-sm text-gray-700">Continuous retraining routines as your business expands.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Operational Values */}
        <div>
          <div className="flex flex-col items-center text-center mb-16 max-w-xl mx-auto">
            <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
              Why Lexry
            </span>
            <h3 className="font-sans text-2xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              The Lexry Advantage
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-start p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all text-left shadow-sm mb-4"
                >
                  <span className="font-mono text-[9px] text-[#ff6200] border border-[#ff6200]/25 rounded-full px-2 py-0.5 bg-[#ff6200]/5 mb-6 font-semibold">
                    {val.badge}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#ff6200]/10 flex items-center justify-center text-[#ff6200] mb-6">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="font-sans text-lg font-bold tracking-tight text-gray-900 mb-3">
                    {val.title}
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-gray-600 font-normal leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
