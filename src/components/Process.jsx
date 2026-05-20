import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Circle, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Discovery call & requirements analysis',
      desc: 'In-person or via video call to map out exactly what workflows, integrations, and branding are required.'
    },
    {
      num: '02',
      title: 'Custom agent design & knowledge base setup',
      desc: 'We design your chat widget interface, outline your customer-journey flows, and build out your training logic.'
    },
    {
      num: '03',
      title: 'Development, testing & iteration with your team',
      desc: 'Our engineers build out your endpoints, test corner-cases, and present intermediate updates for testing and feedback.'
    },
    {
      num: '04',
      title: 'Deployment, training & ongoing optimization',
      desc: 'We launch across Web, WhatsApp, and Slack. We train your team on our simple dashboard and continuously optimize performance.'
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-blue-500/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header content */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
            Our Process
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            From brief to deployment in four steps
          </h2>
          <p className="font-sans text-base md:text-lg text-gray-600 font-normal leading-relaxed">
            A proven process designed for speed and quality. No templates, no guesswork — just a dedicated team building exactly what your business needs.
          </p>
        </div>

        {/* Layout grid integrating list steps & animated Console terminal mock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Steps List */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-5 text-left group"
              >
                <span className="font-mono text-xl font-bold text-[#ff6200] shrink-0 mt-1">
                  {step.num}
                </span>
                <div className="flex flex-col">
                  <h3 className="font-sans text-lg font-bold tracking-tight text-gray-900 group-hover:text-[#ff6200] transition-colors mb-2">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-600 font-normal leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive week timeline Terminal console mock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 rounded-3xl bg-gray-50 border border-gray-200/80 shadow-md p-6 font-mono text-xs relative overflow-hidden"
          >
            {/* Header row mimics window controls */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 mb-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Circle className="w-3 h-3 text-[#ef4444] fill-[#ef4444]" />
                <Circle className="w-3 h-3 text-[#f59e0b] fill-[#f59e0b]" />
                <Circle className="w-3 h-3 text-[#10b981] fill-[#10b981]" />
              </div>
              <span className="font-bold text-gray-600 font-mono tracking-tight select-none">
                lexry_terminal ~ bash
              </span>
              <Terminal className="w-4 h-4 text-gray-400" />
            </div>

            {/* Lines of text mimic progressive shell automation logs */}
            <div className="space-y-4">
              <div className="flex gap-2 text-left">
                <span className="text-[#ff6200] font-bold select-none">&gt;</span>
                <p className="text-gray-800 font-medium">init project AcmeCorp --type="Support Agent"</p>
              </div>

              {/* Progress steps logs */}
              <div className="space-y-2.5 pl-4 text-left border-l border-gray-200">
                <div className="flex items-center gap-2.5 text-gray-650">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                  <span>Week 1 (Discovery &amp; Consultation Requirements)</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-650">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                  <span>Week 2 (Interface Design &amp; Knowledge Base Scopes Setup)</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#ff6200] font-semibold">
                  <motion.span 
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="w-2.5 h-2.5 rounded-full bg-[#ff6200] shrink-0 inline-block"
                  />
                  <span>Week 3 (Build, Train, Intent Logic, Internal Testing)</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-200 shrink-0 inline-block" />
                  <span>Week 4 (Multi-Channel Deploys, Staff Onboarding, GO-LIVE)</span>
                </div>
              </div>

              {/* Live Status logs mock */}
              <div className="pt-4 border-t border-gray-200 space-y-1.5 text-left text-gray-500 text-[11px]">
                <p>Retrieved documents: 148 pages</p>
                <p>System status: <span className="text-[#10b981] font-semibold">ONLINE</span> / Retool integration active</p>
                <p className="flex items-center gap-1 flex-wrap">
                  <span>Target destinations:</span>
                  <span className="text-gray-900 font-semibold hover:underline cursor-pointer">Web vA-Widget</span>
                  <ChevronRight className="w-3 h-3 text-[#ff6200]" />
                  <span className="text-gray-900 font-semibold hover:underline cursor-pointer">WhatsApp API</span>
                  <ChevronRight className="w-3 h-3 text-[#ff6200]" />
                  <span className="text-gray-900 font-semibold hover:underline cursor-pointer">Slack Enterprise</span>
                </p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
