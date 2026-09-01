import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  Clock, 
  Award, 
  CheckCircle2, 
  PhoneCall, 
  MapPin,
  HeartHandshake,
  Layers
} from 'lucide-react';
import Logo from './Logo';

interface AboutProps {
  onStartInquiry?: () => void;
}

export default function About({ onStartInquiry }: AboutProps) {
  const pillars = [
    {
      icon: <Sparkles className="w-6 h-6 text-[#0F294A]" />,
      title: 'Pristine, Steam-Sanitized Inventory',
      description: 'We believe event furniture should look brand new. Every chair, banquet table, high-peak canopy, and linen is systematically inspected, wiped down, and steam-sanitized prior to every dispatch.'
    },
    {
      icon: <Truck className="w-6 h-6 text-[#0F294A]" />,
      title: 'Reliable Distance-Based Dispatch',
      description: 'With strategically positioned hubs serving the GTA, Golden Horseshoe, and Southwestern Ontario, our transport schedules are punctual with transparent delivery charges calculated fairly based on distance.'
    },
    {
      icon: <Layers className="w-6 h-6 text-[#0F294A]" />,
      title: 'Turnkey Setup & Precision Alignment',
      description: 'Our certified crews handle full delivery, laser-straight row alignments, tent anchoring, and swift teardown so you and your team can focus entirely on hosting your guests.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#0F294A]" />,
      title: 'Flame Tested & Ready for Permits',
      description: 'Our tents are flame tested and ready for permits. All structures strictly comply with Ontario Building Code standards, CAN/ULC-S109 & NFPA 701 fire retardancy, with optional turn-key municipal permit acquisition services.'
    }
  ];

  const commitments = [
    'Transparent pricing with zero hidden surcharge surprises',
    'Commercial-grade, weather-resistant materials designed for Canadian seasons',
    'Responsive, human customer support available for last-minute headcount adjustments',
    'Comprehensive staging plans tailored to indoor halls, private estates, and public parks'
  ];

  return (
    <section id="about" className="py-20 bg-white text-slate-800 border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#0F294A] bg-[#0F294A]/8 px-4 py-1.5 rounded-full border border-[#0F294A]/15 uppercase">
            <HeartHandshake className="w-3.5 h-3.5 text-[#0F294A]" />
            <span>About EP Event & Party Rentals Ltd</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F294A] font-display">
            Ontario's Dedicated Event Equipment & Logistics Partner
          </h2>
          
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From intimate backyard weddings to large-scale municipal festivals, we provide the foundational infrastructure that turns open spaces into unforgettable celebrations.
          </p>
        </div>

        {/* Narrative & Brand Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left: Narrative text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
              <h3 className="text-2xl font-bold text-[#0F294A] font-display tracking-tight">
                Built on Reliability, Quality & Flawless Execution
              </h3>
              
              <p>
                At <strong>EP Event & Party Rentals Ltd</strong>, we understand that event planning carries immense responsibility. Whether you are hosting 40 close family members for a milestone anniversary or managing logistics for a 1,500-person corporate gala, your seating, dining tables, and weather protection must be impeccable and arrive right on schedule.
              </p>
              
              <p>
                We founded our rental operations with a single mission: to replace the uncertainty of traditional equipment rentals with dependable, white-glove service. We maintain our entire fleet in state-of-the-art warehouses across Southern Ontario, ensuring that every fan-back chair, banquet table, and rectangular high-peak marquee tent meets commercial durability and immaculate cleanliness standards.
              </p>

              <p className="text-slate-600">
                Beyond physical equipment, our team brings deep logistical expertise in site mapping, municipal bylaws, load-in coordination, and on-site setup—giving planners, couples, and event directors complete peace of mind.
              </p>
            </div>

            {/* Checklist */}
            <div className="pt-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F294A] mb-3">
                Our Service Guarantee:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {commitments.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              {onStartInquiry && (
                <button
                  onClick={onStartInquiry}
                  className="bg-[#0F294A] hover:bg-[#163863] text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  Request Equipment Quote
                </button>
              )}
              <a
                href="tel:4378375552"
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0F294A] text-[#0F294A] font-bold text-sm px-5 py-3 rounded-xl transition-colors bg-white"
              >
                <PhoneCall className="w-4 h-4 text-[#0F294A]" />
                <span>Call Operations Desk: 437-837-5552</span>
              </a>
            </div>
          </div>

          {/* Right: Feature Highlight Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-[#0F294A] to-[#163863] text-white p-8 rounded-3xl shadow-xl relative overflow-hidden space-y-6">
              
              {/* Subtle background embellishment */}
              <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/15 pb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/70">Company Profile</span>
                  <h4 className="text-xl font-bold font-display text-white mt-0.5">EP Event & Party Rentals Ltd</h4>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-white/90 leading-relaxed">
                <div className="bg-white/10 rounded-xl p-4 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white" />
                    <span>Serving All of Southern Ontario</span>
                  </div>
                  <p className="text-[11px] text-white/80">
                    Primary dispatch hubs serving Greater Toronto Area (GTA), Golden Horseshoe (Hamilton & Niagara), and Southwestern Ontario (London & surrounding).
                  </p>
                </div>

                <div className="bg-white/10 rounded-xl p-4 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center gap-2">
                    <Truck className="w-4 h-4 text-white" />
                    <span>Distance-Based Transparent Transport</span>
                  </div>
                  <p className="text-[11px] text-white/80">
                    Calculated accurately from our nearest regional depot directly to your venue or private estate driveway.
                  </p>
                </div>

                <div className="bg-white/10 rounded-xl p-4 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white" />
                    <span>Flexible Rental Durations</span>
                  </div>
                  <p className="text-[11px] text-white/80">
                    Single-day events, weekend wedding packages, multi-day festivals, and long-term commencement stages.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs font-mono text-white/70">
                <span>Ontario Registered Fleet</span>
                <span>Licensed & Insured</span>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Core Pillars Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold tracking-wider text-[#0F294A] uppercase">
              Our Core Standards
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0F294A] font-display mt-1">
              Why Event Organizers Choose EP Rentals
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <div 
                key={idx}
                className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200/80 hover:border-slate-300 hover:shadow-sm transition-all space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-slate-200 shadow-2xs">
                  {pillar.icon}
                </div>
                <h4 className="font-bold text-base text-[#0F294A]">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
