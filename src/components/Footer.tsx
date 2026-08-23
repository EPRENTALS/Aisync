import React from 'react';
import { Armchair, ShieldAlert, Mail, Phone, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-slate-750 border-t border-slate-200 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer columns split */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="bg-amber-500 text-slate-950 p-1.5 rounded-lg shadow-sm">
                <Armchair className="w-5 h-5" />
              </div>
              <span className="text-base font-bold text-slate-900 tracking-tight">
                EP Event & Party Rentals
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Premium commercial-grade folding chairs, professional event setup, municipal permit acquisition, and complex outdoor logistics coordination across Ontario.
            </p>
          </div>

          {/* Quick Hub Links */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
              Coverage Territory
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>• Greater Toronto Area (GTA)</li>
              <li>• Golden Horseshoe & Niagara</li>
              <li>• Eastern Ontario & Ottawa Hub</li>
              <li>• Southwestern Ontario (London)</li>
              <li>• Muskoka & Cottage Country</li>
            </ul>
          </div>

          {/* Standards & Guidelines */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
              Operational Standards
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li className="flex items-center gap-1.5 text-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-amber-650" /> Steam Sanitized Fleet
              </li>
              <li className="flex items-center gap-1.5 text-slate-700">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-650" /> Fire & Safety Layout Codes
              </li>
              <li>• Ontario Building Code Complying</li>
            </ul>
          </div>

          {/* Direct Support */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
              Operations Desk
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <a 
                  href="tel:5197018378" 
                  className="flex items-center gap-2 hover:text-amber-700 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-650 shrink-0" />
                  <span className="font-semibold text-slate-900 font-mono">519-701-8378</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@eprentals.ca" 
                  className="flex items-center gap-2 hover:text-amber-700 transition-colors"
                >
                  <Mail className="w-4 h-4 text-amber-650 shrink-0" />
                  <span className="font-mono text-slate-900">info@eprentals.ca</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Regulatory Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
          <div>
            &copy; {currentYear} EP Event & Party Rentals. All rights reserved.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-amber-700 cursor-pointer">Bylaw Section 4 Compliance</span>
            <span className="hover:text-amber-700 cursor-pointer">HST #: 883921029 RT0001</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
