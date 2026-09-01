import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHAIR_OPTIONS, TABLE_OPTIONS, TENT_OPTIONS, DECOR_OPTIONS } from '../data';
import { Users, Truck, Shield, ShieldCheck, ArrowRight, Sparkles, Tent, Armchair, Layers, Palette } from 'lucide-react';

interface ServicesProps {
  onSelectChair: (chairId: string) => void;
}

export default function Services({ onSelectChair }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'tents' | 'chairs' | 'tables' | 'decor'>('tents');

  const coreLogistics = [
    {
      icon: <Truck className="w-5 h-5 text-[#0F294A]" />,
      title: 'Scheduled Delivery & Teardown',
      description: 'On-time transport, careful staging & alignment, and prompt pack-down. Delivery charges based upon distance.'
    },
    {
      icon: <Users className="w-5 h-5 text-[#0F294A]" />,
      title: 'Full Event Capacity',
      description: 'Equipment tailored for weddings, gala dinners, corporate gatherings, and outdoor celebrations.'
    },
    {
      icon: <Shield className="w-5 h-5 text-[#0F294A]" />,
      title: 'Permit Coordination (Optional Extra)',
      description: 'Not in standard packages. Optional assistance with municipal filings, CAD maps & park approvals.'
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-20 bg-white text-[#0F294A] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#0F294A] uppercase bg-[#0F294A]/8 px-3.5 py-1.5 rounded-full border border-[#0F294A]/15">
            Equipment & Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0F294A] font-display">
            Tents, Chairs, Tables & Event Decor
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Commercial-grade event equipment, outdoor shelter, dining furniture, and ambient decor maintained to the highest presentation standards.
          </p>

          {/* 4 Segmented Category Tabs */}
          <div className="pt-4 flex justify-center">
            <div className="inline-flex flex-wrap justify-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200 gap-1 shadow-inner">
              <button
                type="button"
                onClick={() => setActiveTab('tents')}
                className={`flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'tents'
                    ? 'bg-[#0F294A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0F294A] hover:bg-white/60'
                }`}
              >
                <Tent className="w-3.5 h-3.5" />
                <span>Tents & Canopies</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('chairs')}
                className={`flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'chairs'
                    ? 'bg-[#0F294A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0F294A] hover:bg-white/60'
                }`}
              >
                <Armchair className="w-3.5 h-3.5" />
                <span>Event Chairs</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tables')}
                className={`flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'tables'
                    ? 'bg-[#0F294A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0F294A] hover:bg-white/60'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Banquet Tables</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('decor')}
                className={`flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'decor'
                    ? 'bg-[#0F294A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0F294A] hover:bg-white/60'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Event Decor</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabbed Inventory Display */}
        <div className="mb-16">
          <AnimatePresence mode="wait">
            {/* Tents Tab */}
            {activeTab === 'tents' && (
              <motion.div
                key="tents-grid"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 max-w-4xl mx-auto"
              >
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex items-center gap-3 text-xs text-emerald-900 font-medium">
                  <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                  <div>
                    <strong className="font-bold text-emerald-950">Safety Certification:</strong> Our tents are flame tested and ready for permits (CAN/ULC-S109 & NFPA 701 certified for municipal event compliance).
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {TENT_OPTIONS.filter(t => t.id !== 'none').map((tent) => (
                    <div
                      key={tent.id}
                      className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="relative h-52 overflow-hidden bg-slate-100">
                        <img
                          src={tent.image}
                          alt={tent.name}
                          className="object-cover w-full h-full"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-emerald-800 font-mono font-bold text-xs px-2.5 py-1 rounded-lg border border-emerald-200 shadow-xs flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Flame Tested & Permit Ready</span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col flex-grow justify-between bg-white space-y-4">
                        <div>
                          <h4 className="text-base font-bold text-[#0F294A] font-display">{tent.name}</h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{tent.description}</p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            Setup & Anchoring Available
                          </span>
                          <a
                            href="#booking-section"
                            className="bg-[#0F294A] hover:bg-[#163A66] text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <span>Add to Quote</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Chairs Tab */}
            {activeTab === 'chairs' && (
              <motion.div
                key="chairs-grid"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
              >
                {CHAIR_OPTIONS.map((chair) => (
                  <div
                    key={chair.id}
                    className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <img
                        src={chair.image}
                        alt={chair.name}
                        className="object-cover w-full h-full"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#0F294A] font-mono font-bold text-xs px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs">
                        Steam Sanitized
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-grow justify-between bg-white space-y-4">
                      <div>
                        <h4 className="text-base font-bold text-[#0F294A] font-display">{chair.name}</h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{chair.description}</p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          Available for Delivery
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectChair(chair.id)}
                          className="bg-[#0F294A] hover:bg-[#163A66] text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                        >
                          <span>Select & Inquire</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tables Tab */}
            {activeTab === 'tables' && (
              <motion.div
                key="tables-grid"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto"
              >
                {TABLE_OPTIONS.map((table) => (
                  <div
                    key={table.id}
                    className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      <img
                        src={table.image}
                        alt={table.name}
                        className="object-cover w-full h-full"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#0F294A] font-mono font-bold text-xs px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs">
                        Commercial Grade
                      </div>
                    </div>

                    <div className="p-4 flex flex-col flex-grow justify-between bg-white space-y-3">
                      <div>
                        <h4 className="text-sm font-bold text-[#0F294A] font-display">{table.name}</h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{table.description}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-slate-500">Sturdy & Stable</span>
                        <a
                          href="#booking-section"
                          className="bg-[#0F294A] hover:bg-[#163A66] text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <span>Add to Quote</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Event Decor Tab */}
            {activeTab === 'decor' && (
              <motion.div
                key="decor-grid"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto"
              >
                {DECOR_OPTIONS.map((decor) => (
                  <div
                    key={decor.id}
                    className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      <img
                        src={decor.image}
                        alt={decor.name}
                        className="object-cover w-full h-full"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#0F294A] font-mono font-bold text-xs px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs">
                        Event Styling
                      </div>
                    </div>

                    <div className="p-4 flex flex-col flex-grow justify-between bg-white space-y-3">
                      <div>
                        <h4 className="text-sm font-bold text-[#0F294A] font-display">{decor.name}</h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{decor.description}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-slate-500">Full Setup</span>
                        <a
                          href="#booking-section"
                          className="bg-[#0F294A] hover:bg-[#163A66] text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <span>Add to Quote</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3-Column Logistics Strip */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreLogistics.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
                <div className="bg-[#0F294A]/8 border border-[#0F294A]/10 p-2.5 rounded-lg w-fit">
                  {item.icon}
                </div>
                <h4 className="text-sm font-bold text-[#0F294A] font-display">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between flex-wrap gap-2 text-xs text-slate-500 font-mono">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#0F294A]" />
              <strong>Note:</strong> Delivery charges are calculated based upon distance to the venue.
            </span>
            <span>Permit assistance quoted separately on request.</span>
          </div>
        </div>

      </div>
    </section>
  );
}

