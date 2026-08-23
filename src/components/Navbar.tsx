import React from 'react';
import { motion } from 'motion/react';
import { Armchair, Calendar, Layout, ShieldCheck, ClipboardList, Radio, Clock, Zap, Activity } from 'lucide-react';
import { BookingInquiry } from '../types';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
  showAdmin: boolean;
  setShowAdmin: (show: boolean) => void;
  inquiries?: BookingInquiry[];
}

export default function Navbar({ onNavigate, activeSection, showAdmin, setShowAdmin, inquiries = [] }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'calculator', label: 'Quote Estimator' },
    { id: 'service-areas', label: 'Service Areas' },
    { id: 'faq', label: 'FAQs & Permits' }
  ];

  // Calculate live pending/reviewing inquiries count
  const pendingInquiriesCount = inquiries.filter(i => i.status === 'pending').length;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Logo / Brand Name */}
        <motion.div 
          className="flex items-center space-x-3 cursor-pointer shrink-0"
          onClick={() => {
            setShowAdmin(false);
            onNavigate('home');
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-amber-500 text-slate-950 p-2.5 rounded-xl shadow-sm flex items-center justify-center">
            <Armchair className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
              EP Event & Party <span className="text-amber-600">Rentals</span>
            </h1>
            <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
              Logistics & Planning
            </p>
          </div>
        </motion.div>

        {/* Floating Badge: Operations Terminal Reviewing Inquiries */}
        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="hidden lg:flex items-center gap-2.5 bg-slate-950 text-white text-xs px-3.5 py-1.5 rounded-full border border-slate-800 shadow-md relative group cursor-pointer shrink-0"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          
          <div className="flex items-center gap-1.5 font-mono">
            <span className="text-amber-400 font-bold uppercase tracking-wider text-[10px]">Operations Terminal</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-300 font-medium text-[11px]">
              Reviewing Inquiries ({pendingInquiriesCount > 0 ? `${pendingInquiriesCount} Pending` : 'Active Review'})
            </span>
          </div>

          <span className="bg-amber-500/20 text-amber-300 font-mono text-[9px] px-2 py-0.5 rounded-md border border-amber-500/30 flex items-center gap-1 font-bold">
            <Clock className="w-2.5 h-2.5" /> &lt;15m Response
          </span>

          {/* Floating Hover Tooltip */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 p-3.5 bg-slate-950/95 backdrop-blur-md text-slate-200 text-xs rounded-2xl border border-slate-800 shadow-2xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 space-y-2 font-sans">
            <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400 font-bold border-b border-slate-800 pb-1.5">
              <span className="flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" /> TERMINAL STATUS: ONLINE
              </span>
              <span className="text-slate-400 font-normal">Active Desk</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Our Ontario logistics desk is actively validating permits, seat inventory, and transport routes for new quote submissions.
            </p>
            <div className="text-[10px] text-slate-400 font-mono pt-1.5 flex items-center justify-between border-t border-slate-800/80">
              <span className="flex items-center gap-1 text-slate-300">
                <Zap className="w-3 h-3 text-amber-400" /> Avg. Turnaround: <strong>~12 mins</strong>
              </span>
              <span className="text-emerald-400 font-bold">Guaranteed Fast Response</span>
            </div>
          </div>
        </motion.div>

        {/* Navigation Actions */}
        <div className="hidden md:flex items-center space-x-6">
          {!showAdmin ? (
            <nav className="flex space-x-5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-2 ${
                    activeSection === item.id 
                      ? 'text-amber-600' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div 
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>
          ) : (
            <span className="text-sm font-mono text-amber-700 font-semibold uppercase tracking-wider bg-amber-50/80 px-3.5 py-1.5 rounded-full border border-amber-500/20 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              Owner Operations Portal
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAdmin(!showAdmin)}
            className={`flex items-center gap-1.5 text-xs font-mono font-medium uppercase tracking-wider px-3.5 py-2.5 rounded-xl border transition-all ${
              showAdmin 
                ? 'bg-amber-500 text-slate-950 border-amber-600' 
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/80 hover:text-slate-900'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            {showAdmin ? 'Client Site' : 'Owner Portal'}
          </motion.button>

          {!showAdmin && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('calculator')}
              className="bg-amber-500 text-slate-950 hover:bg-amber-400 font-semibold text-sm px-4 py-2.5 rounded-xl shadow-md transition-colors"
            >
              Get Instant Quote
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
}
