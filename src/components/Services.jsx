import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Users2, Target, CalendarDays, Share2, Workflow, ChevronRight } from 'lucide-react';

export default function Services({ setActiveSection }) {
  const serviceCards = [
    {
      title: 'Custom AI Chatbots',
      desc: 'Intelligent conversational agents trained on your knowledge base, handling customer inquiries around the clock.',
      icon: MessageSquare,
      color: '#ff6200',
      tag: 'Autonomous Support'
    },
    {
      title: 'Customer Service Agents',
      desc: 'Resolve up to 80% of support tickets automatically with agents that escalate only when needed.',
      icon: Users2,
      color: '#3b82f6',
      tag: 'Automated Resolutions'
    },
    {
      title: 'Lead Capture & Qualification',
      desc: 'Engage visitors in real-time, qualify leads with smart questions, and route them to your sales team.',
      icon: Target,
      color: '#10b981',
      tag: 'Leads Pipeline Optimization'
    },
    {
      title: 'Appointment Scheduling',
      desc: 'AI handles the back-and-forth booking, syncs with your calendar, and sends reminders automatically.',
      icon: CalendarDays,
      color: '#f59e0b',
      tag: 'Frictional-Free Calendars'
    },
    {
      title: 'Multi-Channel Deployment',
      desc: 'Deploys consistent customer experiences uniformly in under 4 weeks across Web, WhatsApp, Slack, Teams, SMS, and email.',
      icon: Share2,
      color: '#8b5cf6',
      tag: 'Every Channel Sync'
    },
    {
      title: 'Custom Workflows & Automation',
      desc: 'Automates routine backend tasks, synchronizes active sales databases, and triggers background operations on custom trigger events.',
      icon: Workflow,
      color: '#ec4899',
      tag: 'End-to-End Tasks integration'
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-500/3 blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
            What We Build
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            AI agents tailored to your business needs
          </h2>
          <p className="font-sans text-base md:text-lg text-gray-600 font-normal leading-relaxed">
            Every agent is custom-built by our engineers, trained on your data, and deployed across your channels. Lexry builds six types of custom AI Agents to elevate business outcomes.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCards.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative flex flex-col items-start p-8 rounded-3xl bg-gray-50 border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300"
              >
                {/* Accent glow on top header of each box */}
                <div 
                  className="absolute top-0 left-0 w-full h-[3px]" 
                  style={{ backgroundColor: service.color }}
                />

                {/* Subtag */}
                <span className="font-mono text-[9px] text-[#ff6200] font-bold uppercase tracking-wider mb-4 border border-[#ff6200]/20 rounded-full px-2.5 py-0.5 bg-[#ff6200]/5">
                  {service.tag}
                </span>

                {/* Icon wrapper */}
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 border border-gray-200"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <IconComponent className="w-6 h-6" style={{ color: service.color }} />
                </div>

                <h3 className="font-sans text-xl font-bold tracking-tight text-gray-900 mb-3 flex items-center gap-1.5 group cursor-pointer">
                  {service.title} 
                </h3>

                <p className="font-sans text-sm text-gray-600 font-normal leading-relaxed flex-grow text-left">
                  {service.desc}
                </p>

                <button 
                  onClick={() => setActiveSection('contact')}
                  className="mt-6 flex items-center gap-1 font-sans text-xs font-bold tracking-tight text-[#ff6200] hover:text-[#ff8133] cursor-pointer group"
                >
                  Request Customized Agent <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
