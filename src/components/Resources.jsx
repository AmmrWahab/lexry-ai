import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Bot, Cable, Globe, Database, ShieldAlert, ArrowUpRight } from 'lucide-react';

export default function Resources() {
  const resourceCards = [
    {
      title: 'Getting Started',
      icon: BookOpen,
      items: ['Our Process', 'What to Expect', 'Onboarding Guide'],
      color: '#ff6200'
    },
    {
      title: 'Agent Types',
      icon: Bot,
      items: ['Chatbots', 'Customer Service', 'Lead Capture', 'Scheduling'],
      color: '#3b82f6'
    },
    {
      title: 'Integration Guides',
      icon: Cable,
      items: ['CRM Setup', 'Helpdesk Guides', 'Calendar Sync'],
      color: '#10b981'
    },
    {
      title: 'Channel Deployment',
      icon: Globe,
      items: ['Web Widget', 'WhatsApp Business API', 'Slack & Teams'],
      color: '#f59e0b'
    },
    {
      title: 'Knowledge Base',
      icon: Database,
      items: ['Data Import Rules', 'Retraining Process', 'Ongoing Updates'],
      color: '#8b5cf6'
    },
    {
      title: 'Security & Compliance',
      icon: ShieldAlert,
      items: ['GDPR Compliance', 'Data Encryption Standards', 'Data Sovereignty'],
      color: '#ec4899'
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute top-1/2 right-1/4 w-[350px] h-[300px] bg-blue-500/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header content */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
            Resources
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            Resources to help you get started
          </h2>
          <p className="font-sans text-base md:text-lg text-gray-600 font-normal leading-relaxed">
            Learn how we build, deploy, and optimize AI agents for businesses like yours.
          </p>
        </div>

        {/* Dynamic Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resourceCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative flex flex-col p-8 rounded-3xl bg-gray-50 hover:bg-gray-100/80 border border-gray-250/70 hover:border-gray-300 shadow-sm transition-all text-left group"
              >
                {/* Header row of card */}
                <div className="flex justify-between items-start mb-6">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: `${card.color}15` }}
                  >
                    <IconComponent className="w-5 h-5" style={{ color: card.color }} />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-gray-800 transition-colors" />
                </div>

                <h3 className="font-sans text-lg font-bold tracking-tight text-gray-900 mb-4">
                  {card.title}
                </h3>

                {/* Bullets with fine-grain design style */}
                <ul className="space-y-2.5 flex-grow">
                  {card.items.map((item, itemIdx) => (
                    <li 
                      key={itemIdx} 
                      className="font-sans text-sm text-gray-600 hover:text-[#ff6200] hover:translate-x-0.5 cursor-pointer transition-all flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#ff6200]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
