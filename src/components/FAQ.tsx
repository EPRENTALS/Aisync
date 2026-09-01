import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { HelpCircle, ChevronDown, Phone, Mail, Shield } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-[#F8FAFC] text-[#0F294A] border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#0F294A] bg-[#0F294A]/8 px-3.5 py-1.5 rounded-full border border-[#0F294A]/15 uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0F294A] font-display">
            Clear Answers for Event Planners
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Everything you need to know about our commercial rental fleet, delivery, setup, and optional permit coordination.
          </p>
        </div>

        {/* Q&A Accordion List */}
        <div className="space-y-3 mb-10">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0F294A] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-[#0F294A] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-[#0F294A]' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Clean Contact & Support Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Shield className="w-4 h-4 text-[#0F294A]" />
              <h4 className="text-base font-bold text-[#0F294A] font-display">Need custom assistance or large volume?</h4>
            </div>
            <p className="text-xs text-slate-500">
              Our Ontario logistics dispatch is ready to answer questions or prepare custom quotes.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:4378375552"
              className="inline-flex items-center gap-2 bg-[#0F294A] hover:bg-[#163A66] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>437-837-5552</span>
            </a>
            <a
              href="mailto:info@eprentals.ca"
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#0F294A] text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>info@eprentals.ca</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
