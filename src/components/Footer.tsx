import React from 'react';
import { ShieldAlert, Mail, Phone, Sparkles } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-slate-700 border-t border-slate-200 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer columns split */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Logo variant="horizontal" size={48} />
            <p className="text-xs text-slate-600 leading-relaxed pt-2">
              <strong>EP Event & Party Rentals Ltd</strong> is Ontario's premier event logistics & commercial rental fleet. Commercial poly & black resin folding chairs, banquet seating, canopy systems, and optional permit coordination.
            </p>
          </div>

          {/* Quick Hub Links */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F294A]">
              Coverage Territory
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>• Greater Toronto Area (GTA)</li>
              <li>• Golden Horseshoe (Hamilton & Niagara)</li>
              <li>• Southwestern Ontario (London Hub)</li>
            </ul>
          </div>

          {/* Standards & Guidelines */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F294A]">
              Operational Standards
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li className="flex items-center gap-1.5 text-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-[#0F294A]" /> Steam Sanitized Fleet
              </li>
              <li className="flex items-center gap-1.5 text-slate-700">
                <ShieldAlert className="w-3.5 h-3.5 text-[#0F294A]" /> Flame-Tested Tents & Ready for Permits
              </li>
              <li>• Ontario Building Code & CAN/ULC-S109</li>
            </ul>
          </div>

          {/* Direct Support */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F294A]">
              Operations Desk
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <a 
                  href="tel:4378375552" 
                  className="flex items-center gap-2 hover:text-[#0F294A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0F294A] shrink-0" />
                  <span className="font-semibold text-slate-900 font-mono">437-837-5552</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@eprentals.ca" 
                  className="flex items-center gap-2 hover:text-[#0F294A] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0F294A] shrink-0" />
                  <span className="font-mono text-slate-900">info@eprentals.ca</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
          <div>
            &copy; {currentYear} EP Event & Party Rentals Ltd. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
