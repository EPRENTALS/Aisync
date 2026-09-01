import React from 'react';
import { motion } from 'motion/react';
import { PhoneCall, Send } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Fleet & Services' },
    { id: 'booking-section', label: 'Event Inquiry' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-navy-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Brand Logo Lockup */}
        <motion.div 
          className="flex items-center cursor-pointer shrink-0"
          onClick={() => onNavigate('home')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Logo size={52} showText={true} />
        </motion.div>

        {/* Navigation Actions */}
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex space-x-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-semibold tracking-wide transition-colors relative py-2 cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-[#0F294A] font-bold' 
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0F294A] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 shrink-0">
          <a
            href="tel:4378375552"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#0F294A] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3.5 py-2.5 rounded-xl transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#0F294A]" />
            <span>437-837-5552</span>
          </a>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate('booking-section')}
            className="bg-[#0F294A] hover:bg-[#163A66] text-white font-bold text-sm px-4.5 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer flex items-center gap-2"
          >
            <Send className="w-4 h-4 text-white" />
            <span>Book Rentals</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}

