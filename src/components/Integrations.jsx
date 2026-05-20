import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Database, Cable, RefreshCw, Check } from 'lucide-react';

export default function Integrations() {
  const [activeTab, setActiveTab] = useState('crm');

  const categories = [
    { id: 'crm', label: 'CRM & Helpdesk' },
    { id: 'channels', label: 'Communication Channels' },
    { id: 'calendar', label: 'Calendar & Scheduling' },
    { id: 'analytics', label: 'Analytics Dashboard' }
  ];

  const integrationData = {
    crm: [
      { name: 'Salesforce', status: 'Connected', speed: 'Real-time' },
      { name: 'HubSpot', status: 'Connected', speed: 'Real-time' },
      { name: 'Zendesk', status: 'Connected', speed: 'Real-time' },
      { name: 'Intercom', status: 'Connected', speed: 'Real-time' }
    ],
    channels: [
      { name: 'Web Widget', status: 'Connected', speed: 'Live Stream' },
      { name: 'WhatsApp Business', status: 'Connected', speed: 'Real-time' },
      { name: 'Slack Workplace', status: 'Connected', speed: 'Real-time' },
      { name: 'Microsoft Teams', status: 'Connected', speed: 'Real-time' }
    ],
    calendar: [
      { name: 'Google Calendar', status: 'Connected', speed: 'On Event' },
      { name: 'Cal.com API', status: 'Connected', speed: 'On Event' },
      { name: 'Outlook Calendar', status: 'Connected', speed: 'On Event' },
      { name: 'Calendly Platform', status: 'Connected', speed: 'On Event' }
    ],
    analytics: [
      { name: 'Lexry Dashboard Portal', status: 'Connected', speed: 'Live Tickers' },
      { name: 'Google Analytics 4', status: 'Connected', speed: 'Telemetry' },
      { name: 'Segment SDK', status: 'Connected', speed: 'Telemetry' },
      { name: 'PostHog Pipeline', status: 'Connected', speed: 'Telemetry' }
    ]
  };

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-[#ff6200]/2 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Content */}
        <div className="flex flex-col items-center text-center mb-16 max-w-2xl mx-auto">
          <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
            Integrations
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            Connects to your existing tools and channels
          </h2>
          <p className="font-sans text-base md:text-lg text-gray-650 font-normal leading-relaxed">
            Every agent we build integrates seamlessly with your CRM, helpdesk, calendar, and communication platforms.
          </p>
        </div>

        {/* Categories Tab Toggles & Console Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Controls list */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative flex items-center justify-between p-5 rounded-2xl border text-left transition-all duration-300 group cursor-pointer ${
                  activeTab === cat.id 
                    ? 'bg-[#ff6200]/5 border-[#ff6200] shadow-sm' 
                    : 'bg-white hover:bg-gray-50 border-gray-200 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Cable className={`w-5 h-5 ${activeTab === cat.id ? 'text-[#ff6200]' : 'text-gray-400'}`} />
                  <span className={`font-sans text-base font-bold ${activeTab === cat.id ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-900'}`}>
                    {cat.label}
                  </span>
                </div>
                <div className={`w-2.5 h-2.5 rounded-full ${activeTab === cat.id ? 'bg-[#ff6200]' : 'bg-transparent'}`} />
              </button>
            ))}
          </div>

          {/* Sync Terminal Log Box */}
          <div className="lg:col-span-7 rounded-3xl bg-gray-50 border border-gray-200/80 shadow-md p-6 font-mono text-xs relative flex flex-col justify-between overflow-hidden">
            
            <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-[#ff6200]/60 uppercase tracking-widest pointer-events-none select-none font-bold">
              Live State
            </div>

            <div>
              {/* Header row mimics logs window status */}
              <div className="flex items-center gap-2 pb-4 border-b border-gray-200 mb-6 text-gray-600">
                <RefreshCw className="w-3.5 h-3.5 text-[#ff6200] animate-spin" />
                <span className="font-bold text-gray-600 font-mono tracking-tight select-none">
                  integrations-sync-monitor.sh
                </span>
              </div>

              {/* Connected details based on tab */}
              <div className="space-y-4">
                <div className="flex gap-2 text-left">
                  <span className="text-[#ff6200] font-bold select-none">$</span>
                  <p className="text-gray-800 font-semibold">lexry-agent --check-integrations --category="{activeTab}"</p>
                </div>

                <div className="space-y-3.5 pl-4 text-left border-l border-gray-200">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-3"
                    >
                      {integrationData[activeTab].map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-gray-650">
                          <div className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#10b981] font-bold" />
                            <span className="text-gray-900 font-bold">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-4 text-[11px]">
                            <span className="px-2 py-0.5 rounded bg-[#10b981]/15 text-[#10b981] font-bold">{item.status}</span>
                            <span className="text-gray-500 font-mono font-medium">{item.speed}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Sync summary bar at footer of console */}
            <div className="mt-8 pt-4 border-t border-gray-200 flex flex-wrap justify-between gap-4 text-gray-500 text-[11px] text-left">
              <div>Sync standard: <span className="text-gray-800 uppercase font-bold">Real-Time bidirectional</span></div>
              <div className="flex items-center gap-1">
                <span>Network state: </span>
                <span className="text-[#10b981] font-bold">ONLINE</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] shrink-0 animate-ping inline-block" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
