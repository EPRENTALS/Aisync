import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Shield, MapPin, Truck, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onStartPlanning: () => void;
}

export default function Hero({ onStartPlanning }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-100 text-slate-900 min-h-[90vh] flex items-center py-12 md:py-20 border-b border-slate-200">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.08),rgba(255,255,255,0))]" />
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-10 bottom-10 w-[250px] h-[250px] bg-slate-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <motion.div 
            className="lg:col-span-7 flex flex-col justify-center space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Launch Badge */}
            <motion.div variants={itemVariants} className="inline-flex">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider text-amber-700 bg-amber-500/10 border border-amber-500/20 uppercase">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Officially Launching Across Ontario — 2026 Season
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-none text-slate-900">
                Turnkey Logistics & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700">
                  Premium Event Rentals
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
                Planning a large outdoor gathering in Ontario? We provide immaculate folding chairs, custom layout setups, municipality permit processing, and end-to-end site logistics management.
              </p>
            </motion.div>

            {/* Quick Core Benefits Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-amber-600 bg-amber-500/10 p-2 rounded-lg mt-0.5">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">Folding Chair Fleet</h3>
                  <p className="text-xs text-slate-600 mt-1">Immaculate, premium wedding resin & commercial poly options in high volume.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-amber-600 bg-amber-500/10 p-2 rounded-lg mt-0.5">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">Permits & Approvals</h3>
                  <p className="text-xs text-slate-600 mt-1">Complete management of Ontario city hall noise, tent, and occupancy permits.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-amber-600 bg-amber-500/10 p-2 rounded-lg mt-0.5">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">Full Logistics Routing</h3>
                  <p className="text-xs text-slate-600 mt-1">Site drafting, delivery tracking, and rapid physical setup & teardown.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-amber-600 bg-amber-500/10 p-2 rounded-lg mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">Ontario-Wide Fleet</h3>
                  <p className="text-xs text-slate-600 mt-1">Proudly dispatching out to GTA, Eastern, Southwestern & Cottage country.</p>
                </div>
              </div>
            </motion.div>

            {/* Action Group */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={onStartPlanning}
                className="inline-flex items-center justify-center gap-2 bg-amber-500 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-md shadow-amber-500/10 hover:bg-amber-600 transition-colors group cursor-pointer"
              >
                Estimate Event Cost
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-3 px-2">
                <div className="flex -space-x-2">
                  <div className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-amber-600 font-mono">5k+</div>
                  <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 border-2 border-white flex items-center justify-center text-[10px] font-bold">ONT</div>
                </div>
                <div>
                  <div className="text-xs font-mono font-medium text-slate-600">Chairs Ready to Deploy</div>
                  <div className="text-xs text-amber-600 font-bold">100% Fully Managed Logistics</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Right Visual Column */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl p-2.5">
              
              {/* Main Image Mask */}
              <div className="relative h-[420px] rounded-2xl overflow-hidden bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=800" 
                  alt="Outdoor Gathering Event Logistics" 
                  className="object-cover w-full h-full opacity-90 hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Overlay Shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-slate-900/10" />
                
                {/* Floating On-Site Status Box */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 border border-slate-200 p-5 rounded-2xl backdrop-blur-md shadow-lg flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-amber-600 uppercase">Live Operations Update</span>
                    <h4 className="text-sm font-semibold text-slate-900">Lakeside Ceremony Setup</h4>
                    <p className="text-xs text-slate-600">Oakville Waterfront — 350 Resin Chairs</p>
                  </div>
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" title="Crews Active" />
                </div>
              </div>

              {/* Little visual accent ribbon */}
              <div className="absolute -top-3 -right-3 bg-amber-500 text-slate-950 font-mono font-extrabold text-[11px] px-3.5 py-1.5 rounded-lg rotate-12 uppercase tracking-wider shadow-md">
                100% Ontario Owned
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
