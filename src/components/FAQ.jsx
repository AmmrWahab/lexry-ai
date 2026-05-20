import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      q: 'Why USD 690+/mo when there are tools for USD 29/mo?',
      a: 'Tools at USD 29/mo require you to build, train, and maintain the chatbot yourself. Lexry AI is a fully managed service — from design to deployment, including ongoing optimization and support. Your team never has to touch the technology. Every agent is custom-designed with a chat interface that matches your brand — not a generic template. Most of our clients see an ROI within the first 90 days.'
    },
    {
      q: 'How does getting started work?',
      a: 'After you get in touch, we schedule a 45-minute discovery call to understand your business, your tone, and your goals. You pay the setup/deployment fee (waived on annual plans). Your AI agent is designed, trained, and tested over 2 to 4 weeks. The monthly subscription only starts once your agent is live in production — you never pay for an agent that isn\'t active yet.'
    },
    {
      q: 'Is there a free trial?',
      a: 'No, and that\'s by design. A custom managed service can\'t be "tried" like self-service software — we design, train, and deploy your agent over 2 to 4 weeks. Instead, all our plans work with no commitment: you pay the deployment fee and first month, your agent goes live with your real data, and you decide freely whether to continue after 30 days. We guarantee unlimited iterations during that first month. Zero risk, zero commitment beyond 30 days.'
    },
    {
      q: 'Is the chatbot design customizable?',
      a: 'Every agent ships with a design tailored to your brand: colors, avatar, tone of voice, and on Pro, a fully custom conversational interface. Unlike generic solutions, we have full control over both the design and backend of your agents — no aesthetic or functional compromises.'
    },
    {
      q: 'Is my data secure?',
      a: 'Your data is stored at rest in the European Union (encrypted in transit and at rest). Lexry AI Ltd is incorporated in British Columbia, Canada (covered by the EU adequacy decision for PIPEDA-subject organizations). Fully, contractually guaranteed EU data residency is available on Custom plans. Contact us for your data-sovereignty requirements.'
    },
    {
      q: 'How does billing work for additional conversations?',
      a: 'Each plan includes a monthly conversation allowance. Beyond that, additional conversations are billed at a single flat per-conversation rate based on your plan (USD 1.15 to USD 1.30 per conversation). We bill per conversation — not per "resolution" — for predictable budgets, and we prove your real resolution rate with an audited AI judge. You have full visibility through your dashboard, and we alert you before any overage. No surprises on your invoice.'
    },
    {
      q: 'Am I locked into a long-term contract?',
      a: 'It depends on your billing cycle. Monthly plans have no commitment — cancel anytime from your billing portal, and access continues to the end of the current month. Annual plans are prepaid for 12 months (which is how the setup fee is waived): they are non-refundable, but your service runs through the term with no automatic re-lock beyond it.'
    },
    {
      q: 'What if my needs change — can I switch plans?',
      a: 'Yes. You can upgrade at any time from your dashboard — the change takes effect immediately and you only pay the prorated difference. Whether you need more conversations, additional channels, or multiple AI agents, scaling up is seamless.'
    },
    {
      q: 'Does my team need technical skills?',
      a: 'Not at all. Lexry AI is a fully managed service — we handle 100% of the technical side. Your team gets access to a simple dashboard to monitor conversations and performance, along with onboarding training to be self-sufficient from day one.'
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-blue-500/3 blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 max-w-xl mx-auto">
          <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
            FAQ
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-sm md:text-base text-gray-650 font-normal leading-relaxed">
            Everything you need to know about our managed Lexry agent service.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl border border-gray-200 bg-gray-50 overflow-hidden transition-all duration-300 hover:border-gray-300 hover:shadow-sm"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left gap-4 font-sans text-base md:text-lg font-bold text-gray-950 transition-colors hover:text-[#ff6200] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#ff6200] shrink-0" />
                    <span>{faq.q}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 shrink-0 border border-gray-200/80 shadow-sm"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 md:px-8 pb-8 pt-0 text-left border-t border-gray-200/60 mt-1">
                        <p className="font-sans text-sm md:text-base text-gray-650 font-normal leading-relaxed pt-6">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
