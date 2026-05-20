import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, HelpCircle, Flame } from 'lucide-react';

export default function Pricing({ setActiveSection }) {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Standard',
      priceMonthly: '690',
      priceAnnualSub: '345',
      priceAnnualSetup: '4,140',
      desc: 'Perfect for growing businesses looking to validate AI customer automation pipelines.',
      features: [
        '1 done-for-you AI Agent',
        '600 autonomous conversations/month',
        'Knowledge base up to 150 pages',
        'Lead capture & qualification logic',
        'Frictional-free in-chat calendars booking',
        'Audited resolution rate (AI Judge)',
        'Website + WhatsApp API deployment'
      ],
      color: '#ff6200',
      popular: false
    },
    {
      name: 'Pro',
      priceMonthly: '1,490',
      priceAnnualSub: '745',
      priceAnnualSetup: '8,940',
      desc: 'Our flagship plan coordinating multiple agents to resolve multi-channel business workloads.',
      features: [
        'Up to 3 coordinated AI agents',
        '1,800 autonomous conversations/month',
        'Knowledge base up to 400 pages',
        'Automatic intent-based routing',
        'Custom conversation pathways & integrations',
        'Audited resolution rate (AI Judge)',
        'Website, WhatsApp, email, Slack, Teams + webhooks'
      ],
      color: '#3b82f6',
      popular: true
    },
    {
      name: 'Custom',
      priceMonthly: 'Let\'s talk',
      priceAnnualSub: 'Let\'s talk',
      priceAnnualSetup: 'Negotiated contract',
      desc: 'Robust customized AI infrastructure matched specifically for large corporate and helpdesk requirements.',
      features: [
        'Unlimited AI Agents',
        'Custom conversation volume',
        'Custom knowledge base scale',
        'Extended Enterprise CRM integrations',
        'Multi-lingual support (70+ languages)',
        'Premium dedicated support & Custom SLA',
        'On-Premises data residency options'
      ],
      color: '#10b981',
      popular: false
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff6200]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header content */}
        <div className="flex flex-col items-center text-center mb-16 max-w-2xl mx-auto">
          <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
            Pricing Plans
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            AI agents that pay for themselves
          </h2>
          <p className="font-sans text-base md:text-lg text-gray-650 font-normal leading-relaxed mb-8">
            Custom AI chatbots with transparent pricing. Fully managed service with EU data residency and no lock-in.
          </p>

          {/* Toggle Switch */}
          <div className="flex items-center gap-3 p-1 bg-gray-100 rounded-full border border-gray-200 relative z-10 w-fit">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                !isAnnual ? 'bg-gradient-to-r from-[#ff6200] to-[#ff8133] text-white shadow-md' : 'text-gray-500 hover:text-gray-905'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                isAnnual ? 'bg-gradient-to-r from-[#ff6200] to-[#ff8133] text-white shadow-md' : 'text-gray-500 hover:text-gray-905'
              }`}
            >
              Annual Prepay <span className="bg-white/20 text-white text-[9px] px-1.5 py-0.5 rounded-full border border-white/10 font-bold">Waived Setup</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards bento row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative flex flex-col p-8 md:p-10 rounded-3.5xl border ${
                plan.popular ? 'border-[#ff6200] bg-white shadow-xl' : 'border-gray-200 bg-gray-50 shadow-sm'
              } h-full overflow-hidden relative`}
            >
              {/* Popular tag badge inside card */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-[#ff6200] to-[#ff8133] text-white font-sans text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl flex items-center gap-1.5 border-l border-b border-[#ff6200]/20">
                  <Flame className="w-3.5 h-3.5 text-white animate-pulse" /> Popular Choice
                </div>
              )}

              {/* Title representation */}
              <div className="flex flex-col items-start mb-6 text-left">
                <h3 className="font-sans text-2xl font-bold tracking-tight text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="font-sans text-xs text-gray-650 leading-relaxed min-h-[48px]">
                  {plan.desc}
                </p>
              </div>

              {/* Pricing digits panel with transitions */}
              <div className="flex flex-col items-start text-left mb-8 pb-8 border-b border-gray-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isAnnual ? 'annual' : 'monthly'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-baseline"
                  >
                    <span className="font-sans text-xl font-bold text-gray-900 mr-1">
                      {plan.name !== 'Custom' && '$'}
                    </span>
                    <span className="font-sans text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                      {isAnnual ? plan.priceAnnualSub : plan.priceMonthly}
                    </span>
                    {plan.name !== 'Custom' && (
                      <span className="font-sans text-sm text-gray-500 font-bold ml-2">
                        / month
                      </span>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Setup Fee logs */}
                {plan.name !== 'Custom' && (
                  <p className="font-sans text-[11px] text-gray-500 font-bold mt-2">
                    {isAnnual 
                      ? `USD ${plan.priceAnnualSetup} setup fee applied (prepaid annually)`
                      : 'Zero setup fee contract applied on monthly plan'
                    }
                  </p>
                )}
              </div>

              {/* Offer Features list */}
              <ul className="space-y-3.5 mb-10 flex-grow text-left">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#ff6200] shrink-0 mt-1" />
                    <span className="font-sans text-sm text-gray-700 font-medium leading-tight">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Purchase key button switcher */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveSection('admin')}
                className={`w-full py-4 rounded-2xl font-sans text-sm font-bold uppercase tracking-wider transition-all select-none cursor-pointer ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-[#ff6200] to-[#ff8133] text-white shadow-lg shadow-[#ff6200]/15 hover:brightness-105 active:brightness-95' 
                    : 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 shadow-sm'
                }`}
              >
                {plan.name === 'Custom' ? 'Discuss Enterprise' : 'Sign In To Start'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Pricing footnote copy-pasted exact text */}
        <div className="rounded-3xl bg-gray-50 border border-gray-200 p-6 flex items-start gap-4 text-left max-w-4xl mx-auto">
          <HelpCircle className="w-5 h-5 text-[#ff6200] shrink-0 mt-0.5" />
          <p className="font-sans text-[12px] text-gray-500 font-semibold leading-relaxed">
            Billed per conversation, not per resolution — and we prove your real resolution rate with an audited AI judge. Additional conversations billed at your plan's flat rate (USD 1.15 to USD 1.30 per conversation). Setup fee waived on annual plans.
          </p>
        </div>

      </div>
    </section>
  );
}
