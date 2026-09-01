import React from 'react';
import { motion } from 'motion/react';
import { Shield, Truck, ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react';

interface HeroProps {
  onStartPlanning: () => void;
}

export default function Hero({ onStartPlanning }: HeroProps) {
  return (
    <section className="relative bg-[#F8FAFC] text-[#0F294A] py-14 sm:py-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Simple Subtitle Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-[#0F294A] bg-[#0F294A]/8 border border-[#0F294A]/15 uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#0F294A]" />
              <span>Ontario Commercial Rental Fleet & Logistics</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-[#0F294A] font-display">
                Commercial Chair, Table & Tent Rentals
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Pristine folding chairs, banquet tables, and outdoor canopies delivered across Ontario with optional setup, teardown, and event logistics support.
              </p>
            </div>

            {/* 3 Simple Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <CheckCircle2 className="w-5 h-5 text-[#0F294A] mb-2" />
                <h3 className="font-bold text-xs text-[#0F294A]">5,000+ Units in Stock</h3>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Commercial poly & resin chairs, round & rectangle tables.</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <Truck className="w-5 h-5 text-[#0F294A] mb-2" />
                <h3 className="font-bold text-xs text-[#0F294A]">Delivery & Setup</h3>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Scheduled drop-off & placement. Delivery charges based upon distance.</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <Shield className="w-5 h-5 text-[#0F294A] mb-2" />
                <h3 className="font-bold text-xs text-[#0F294A]">Flame-Tested Tents</h3>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Our tents are flame tested & ready for municipal permits.</p>
              </div>
            </div>

            {/* Action Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onStartPlanning}
                className="inline-flex items-center justify-center gap-2 bg-[#0F294A] hover:bg-[#163A66] text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-all cursor-pointer text-sm"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <a
                href="tel:4378375552"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0F294A] font-bold px-5 py-3.5 rounded-xl border border-slate-300 transition-colors text-sm shadow-xs"
              >
                <Phone className="w-4 h-4 text-[#0F294A]" />
                <span>437-837-5552</span>
              </a>

              <span className="text-xs text-slate-500 font-mono">
                Direct email: <strong>info@eprentals.ca</strong>
              </span>
            </div>

          </div>

          {/* Hero Right Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg p-2.5">
              <div className="relative h-[360px] sm:h-[400px] rounded-xl overflow-hidden bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=800" 
                  alt="EP Event & Party Rentals Ontario Gathering" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F294A]/50 via-transparent to-transparent" />
                
                {/* Clean Bottom Caption */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#0F294A] uppercase tracking-wider block">
                      Ontario Fleet Logistics
                    </span>
                    <span className="text-xs font-semibold text-slate-800">
                      Weddings • Corporate Galas • Festivals
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-1 rounded">
                    Ready to Deploy
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
