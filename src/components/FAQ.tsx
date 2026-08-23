import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS, ONTARIO_REGIONS } from '../data';
import { HelpCircle, ChevronDown, Landmark, CalendarRange, Scale, AlertCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-100 text-slate-900 relative border-b border-slate-200">
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-amber-500/2 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-700 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20 uppercase">
            Planners Knowledge Desk
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 flex items-center justify-center gap-2">
            <Landmark className="w-8 h-8 text-amber-600" /> Ontario Permits & FAQs
          </h2>
          <p className="text-slate-600">
            Filing structure and noise documents with local governments is a critical prerequisite for large gatherings. Learn about municipality rules, timeline restrictions, and standard policies.
          </p>
        </div>

        {/* Info Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Permit Tracker Guide (5 cols) */}
          <div className="lg:col-span-5 space-y-6 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
              <CalendarRange className="w-5 h-5 text-amber-600" /> Regional Lead Time Tracker
            </h3>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              Different cities and districts across Ontario have disparate lead time requirements for processing Special Event Permits. We advise filing files within these windows:
            </p>

            <div className="space-y-4 pt-2">
              {ONTARIO_REGIONS.map((region) => (
                <div key={region.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-between items-center shadow-xs">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-900 block">{region.name}</span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide">
                      Municipal Permit Filing
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-amber-700 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                      {region.permitLeadTimeDays} Days Out
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* General Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 mt-4 text-xs text-slate-700 shadow-xs">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold text-slate-900 block">Noise & Assembly Bylaws</span>
                <p className="leading-relaxed text-[11px] text-slate-600">
                  Outdoor speaker amplification or setups exceeding 150 chairs in public parks typically trigger immediate noise and structural review under section 4-b of Ontario municipal codes. We manage these filings fully.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Q&A Accordion (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-200 mb-6">
              <Scale className="w-5 h-5 text-amber-600" /> Frequently Asked Questions
            </h3>

            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-colors duration-300 shadow-sm hover:border-slate-300"
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    <span className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-350 shrink-0 ${isOpen ? 'rotate-180 text-amber-600' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 font-normal">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
