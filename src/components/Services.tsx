import React from 'react';
import { motion } from 'motion/react';
import { CHAIR_OPTIONS } from '../data';
import { ShieldAlert, Users, Truck, Sparkles, Building2, Eye, CalendarClock } from 'lucide-react';

interface ServicesProps {
  onSelectChair: (chairId: string) => void;
}

export default function Services({ onSelectChair }: ServicesProps) {
  const coreLogistics = [
    {
      icon: <Building2 className="w-6 h-6 text-amber-600" />,
      title: 'Setup & Permit Management',
      description: 'We draft layout plan files, communicate with local Ontario city halls, coordinate occupancy metrics, and submit structural declarations to secure noisy, tented, and mass assembly permits. Zero paperwork on your plate.'
    },
    {
      icon: <Truck className="w-6 h-6 text-amber-600" />,
      title: 'End-to-End Transport & Labor',
      description: 'Event logistics are heavily dependent on timing. Our professional crew loads, dispatches, unloads, sets up each chair in straight lines with accurate safety spacing, and executes efficient teardown and haul-away.'
    },
    {
      icon: <Users className="w-6 h-6 text-amber-600" />,
      title: 'Large-Scale Site Coordination',
      description: 'For gatherings of 500 to 5,000+ attendees, we perform comprehensive ground surveys, coordinate transport paths with cities, maintain safety ingress/egress routes, and oversee seating flow.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Fleet & Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Unrivaled Inventory, Turnkey Operations
          </h2>
          <p className="text-slate-600">
            Whether hosting a waterfront wedding, a municipal summer festival, or a corporate commencement, we bridge high-volume chair inventory with complete logistics security.
          </p>
        </div>

        {/* Chair Inventory Catalog */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Our Folding Chair Fleet</h3>
              <p className="text-sm text-slate-600 mt-1">Immaculately maintained, steam-cleaned after each dispatch, and ready for volume placement.</p>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-slate-600 bg-white px-3.5 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              Ontario Safety Standards Approved
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CHAIR_OPTIONS.map((chair, idx) => (
              <motion.div
                key={chair.id}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:border-amber-500 hover:shadow-md transition-all group flex flex-col h-full"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {/* Image Frame */}
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img
                    src={chair.image}
                    alt={chair.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-amber-700 font-mono font-bold text-xs px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    Available in Volume
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                      {chair.name}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed min-h-[72px]">
                      {chair.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Fleet volume: High
                    </span>
                    <button
                      onClick={() => onSelectChair(chair.id)}
                      className="bg-slate-50 hover:bg-amber-500 hover:text-slate-950 text-slate-700 font-medium text-xs px-4 py-2.5 rounded-xl border border-slate-200 transition-all flex items-center gap-1"
                    >
                      Choose & Calculate
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Services Logistics Grid */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm">
          <div className="max-w-3xl">
            <span className="text-xs font-mono text-amber-700 uppercase tracking-widest font-semibold flex items-center gap-1.5 mb-2">
              <CalendarClock className="w-4 h-4 text-amber-600" /> Comprehensive Site Solutions
            </span>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
              Ontario Event Permit & Complete Physical Logistics
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-10">
              Renting folding chairs is simple, but managing municipal compliance, site maps, loading docks, and rapid labor setup during active city celebrations requires strict operational expertise. We do the full heavy-lifting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreLogistics.map((srv, idx) => (
              <div key={idx} className="space-y-4">
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl w-fit">
                  {srv.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900">{srv.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{srv.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
