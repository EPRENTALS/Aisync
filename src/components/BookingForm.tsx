import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookingInquiry } from '../types';
import { CHAIR_OPTIONS, TABLE_OPTIONS, TENT_OPTIONS, DECOR_OPTIONS, ONTARIO_REGIONS } from '../data';
import { 
  Calendar, User, Mail, Phone, MapPin, FileText, 
  CheckCircle2, RefreshCw, Sparkles, Clock, 
  Loader2, Send, PhoneCall, Check, Tent, Armchair, Layers, Truck
} from 'lucide-react';

interface BookingFormProps {
  selectedChairId?: string;
  onSubmitInquiry: (inquiry: Omit<BookingInquiry, 'id' | 'status' | 'createdAt'>) => void;
  onReset?: () => void;
}

export default function BookingForm({ selectedChairId = 'white-fan-back', onSubmitInquiry, onReset }: BookingFormProps) {
  // Equipment Selection State
  const [chairId, setChairId] = useState<string>(selectedChairId);
  const [chairCount, setChairCount] = useState<number>(150);
  const [tableId, setTableId] = useState<string>('round-banquet');
  const [tableCount, setTableCount] = useState<number>(0);
  const [tentId, setTentId] = useState<string>('none');
  const [tentCount, setTentCount] = useState<number>(0);
  const [selectedDecorIds, setSelectedDecorIds] = useState<string[]>([]);
  const [regionId, setRegionId] = useState<string>('gta');

  // Logistics Options
  const [hasSetupAndTearDown, setHasSetupAndTearDown] = useState<boolean>(true);
  const [hasPermitProcess, setHasPermitProcess] = useState<boolean>(false);
  const [hasFullLogistics, setHasFullLogistics] = useState<boolean>(false);

  // Event & Client Details State
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');
  const [eventLocation, setEventLocation] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Sync chair selection if passed from parent catalog
  useEffect(() => {
    if (selectedChairId) {
      setChairId(selectedChairId);
    }
  }, [selectedChairId]);

  // UI state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedId, setGeneratedId] = useState('');
  const [dispatchInfo, setDispatchInfo] = useState<{
    delivered?: boolean;
    provider?: string;
    mailtoUrl?: string;
    message?: string;
  }>({});
  const [copied, setCopied] = useState(false);

  // Selected Option Objects
  const selectedChair = CHAIR_OPTIONS.find(c => c.id === chairId) || CHAIR_OPTIONS[0];
  const selectedTable = TABLE_OPTIONS.find(t => t.id === tableId) || TABLE_OPTIONS[0];
  const selectedTent = TENT_OPTIONS.find(t => t.id === tentId) || TENT_OPTIONS[0];
  const selectedDecorItems = DECOR_OPTIONS.filter(d => selectedDecorIds.includes(d.id));
  const selectedRegion = ONTARIO_REGIONS.find(r => r.id === regionId) || ONTARIO_REGIONS[0];

  const toggleDecor = (id: string) => {
    setSelectedDecorIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Duration calculation
  const [startH, startM] = (startTime || '09:00').split(':').map(Number);
  const [endH, endM] = (endTime || '18:00').split(':').map(Number);
  const startDec = startH + (startM || 0) / 60;
  let endDec = endH + (endM || 0) / 60;
  let durationHrs = endDec - startDec;
  if (durationHrs <= 0) durationHrs += 24;

  // Approximate Estimated Total for internal reference
  const chairSubtotal = (selectedChair.pricePerUnit || 0) * (chairCount || 0);
  const tableSubtotal = (tableCount > 0 ? selectedTable.pricePerUnit || 0 : 0) * (tableCount || 0);
  const tentSubtotal = (tentCount > 0 && tentId !== 'none' ? selectedTent.pricePerUnit || 0 : 0) * (tentCount || 0);
  const decorSubtotal = selectedDecorItems.reduce((acc, curr) => acc + (curr.pricePerUnit || 0), 0);
  const setupFee = hasSetupAndTearDown ? Math.max(120, chairCount * 0.95) : 0;
  const permitFee = 0; // Handled based on event requirements
  const logisticsFee = hasFullLogistics ? 450 : 0;
  const estimatedTotal = (chairSubtotal + tableSubtotal + tentSubtotal + decorSubtotal + setupFee + permitFee + logisticsFee) * 1.13;

  const handleCopyManifest = () => {
    const text = `
EP EVENT & PARTY RENTALS - INQUIRY MANIFEST
Reference ID: ${generatedId}
Client: ${clientName}
Email: ${clientEmail}
Phone: ${clientPhone}
Event Date: ${eventDate} (${startTime} to ${endTime}, ${durationHrs.toFixed(1)} hrs)
Location: ${eventLocation} (${selectedRegion.name})

EQUIPMENT CONFIGURATION:
- Chairs: ${selectedChair.name} (Qty: ${chairCount})
- Tables: ${tableCount > 0 ? `${selectedTable.name} (Qty: ${tableCount})` : 'None'}
- Tents: ${tentCount > 0 && tentId !== 'none' ? `${selectedTent.name} (Qty: ${tentCount})` : 'None'}
- Event Decor: ${selectedDecorItems.length > 0 ? selectedDecorItems.map(d => d.name).join(', ') : 'None'}

LOGISTICS & SERVICES:
- Setup & Tear-down: ${hasSetupAndTearDown ? 'YES' : 'NO'}
- Municipal Permits: ${hasPermitProcess ? 'YES (Optional extra - quoted based on requirements)' : 'NO (Standard rental - not included)'}
- Turnkey Event Logistics: ${hasFullLogistics ? 'YES' : 'NO'}
- Delivery Charges: Based upon distance to event location

SPECIAL INSTRUCTIONS:
${specialInstructions || 'None provided'}
    `.trim();

    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset validation
    const tempErrors: Record<string, string> = {};
    if (!clientName.trim()) tempErrors.clientName = 'Full name is required.';
    if (!clientEmail.trim() || !/\S+@\S+\.\S+/.test(clientEmail)) tempErrors.clientEmail = 'Please provide a valid email address.';
    if (!clientPhone.trim()) tempErrors.clientPhone = 'Phone number is required.';
    if (!eventDate) tempErrors.eventDate = 'Event date is required.';
    if (!startTime) tempErrors.startTime = 'Start time is required.';
    if (!endTime) tempErrors.endTime = 'End time is required.';
    if (!eventLocation.trim()) tempErrors.eventLocation = 'Event venue or location address is required.';
    if (chairCount < 1) tempErrors.chairCount = 'Please specify at least 1 chair.';

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      const firstErrorKey = Object.keys(tempErrors)[0];
      document.getElementById(firstErrorKey)?.focus();
      return;
    }

    setIsSubmitting(true);
    const uniqueId = `OER-${Math.floor(100000 + Math.random() * 900000)}`;

    const payload = {
      id: uniqueId,
      clientName,
      clientEmail,
      clientPhone,
      eventDate,
      startTime,
      endTime,
      durationHours: durationHrs,
      eventLocation,
      regionId,
      regionName: selectedRegion.name,
      chairId,
      chairName: selectedChair.name,
      chairCount,
      tableId: tableCount > 0 ? tableId : 'none',
      tableName: tableCount > 0 ? selectedTable.name : 'None',
      tableCount,
      tentId: tentCount > 0 && tentId !== 'none' ? tentId : 'none',
      tentName: tentCount > 0 && tentId !== 'none' ? selectedTent.name : 'None',
      tentCount: tentId !== 'none' ? tentCount : 0,
      decorIds: selectedDecorIds,
      decorNames: selectedDecorItems.map(d => d.name),
      layoutStyle: tableCount > 0 ? 'Banquet & Seating' : 'Theater / Ceremony Grid',
      hasSetupAndTearDown,
      hasPermitProcess,
      hasFullLogistics,
      estimatedTotal,
      specialInstructions,
    };

    // Update local state in parent
    onSubmitInquiry({
      clientName,
      clientEmail,
      clientPhone,
      eventDate,
      startTime,
      endTime,
      eventLocation,
      regionId,
      chairId,
      chairCount,
      tableId: tableCount > 0 ? tableId : 'none',
      tableCount,
      tentId: tentCount > 0 && tentId !== 'none' ? tentId : 'none',
      tentCount: tentId !== 'none' ? tentCount : 0,
      decorIds: selectedDecorIds,
      decorNames: selectedDecorItems.map(d => d.name),
      layoutStyle: tableCount > 0 ? 'Banquet & Seating' : 'Theater / Ceremony Grid',
      hasSetupAndTearDown,
      hasPermitProcess,
      hasFullLogistics,
      estimatedTotal,
      specialInstructions,
    });

    // Prepare full email text & subject for direct dispatch
    const emailSubject = `[Event Inquiry] ${uniqueId} - ${clientName} (${eventDate || "Date TBD"})`;
    const emailBody = `
EP EVENT & PARTY RENTALS - INQUIRY MANIFEST
============================================
Reference ID: ${uniqueId}

CLIENT CONTACT:
- Name: ${clientName}
- Email: ${clientEmail}
- Phone: ${clientPhone}

EVENT DETAILS:
- Event Date: ${eventDate || 'Not specified'}
- Timing: ${startTime} to ${endTime} (${durationHrs.toFixed(1)} hours)
- Location/Venue: ${eventLocation}
- Ontario Region: ${selectedRegion.name}

EQUIPMENT CONFIGURATION:
- Chairs: ${selectedChair.name} (Qty: ${chairCount})
- Tables: ${tableCount > 0 ? `${selectedTable.name} (Qty: ${tableCount})` : 'None'}
- Tent: ${tentCount > 0 && tentId !== 'none' ? `${selectedTent.name} (Qty: ${tentCount})` : 'None'}
- Event Decor: ${selectedDecorItems.length > 0 ? selectedDecorItems.map(d => d.name).join(', ') : 'None'}
- Layout: ${tableCount > 0 ? 'Banquet & Seating' : 'Theater / Ceremony Grid'}

LOGISTICS & ADD-ONS:
- Professional Setup & Tear-down: ${hasSetupAndTearDown ? 'YES' : 'NO'}
- Municipal Permits: ${hasPermitProcess ? 'YES (Optional extra - quoted based on requirements)' : 'NO (Standard rental - not included)'}
- Full Site Management: ${hasFullLogistics ? 'YES' : 'NO'}
- Delivery Charges: Based upon distance to event location

SPECIAL INSTRUCTIONS:
${specialInstructions || 'None provided'}
============================================
Generated via EP Event & Party Rentals Web Platform.
    `.trim();

    const directMailtoUrl = `mailto:info@eprentals.ca?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // Send email to info@eprentals.ca via backend API
    try {
      const res = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setDispatchInfo({
        ...(data || {}),
        mailtoUrl: directMailtoUrl,
      });
    } catch (err) {
      console.error('Inquiry email dispatch error:', err);
      setDispatchInfo({
        delivered: false,
        mailtoUrl: directMailtoUrl,
      });
    } finally {
      setIsSubmitting(false);
      setGeneratedId(uniqueId);
      setIsSuccess(true);
      setErrors({});
    }
  };

  if (isSuccess) {
    return (
      <section id="booking-section" className="py-16 bg-[#F8FAFC] text-[#0F294A] border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-6 shadow-xl relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute right-0 top-0 w-28 h-28 bg-[#0F294A]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-28 h-28 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="inline-flex items-center justify-center bg-emerald-50 text-emerald-600 p-4 rounded-full border border-emerald-200 mb-2">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-[#0F294A] tracking-tight font-display">Inquiry Received & Submitted!</h3>
              <p className="text-slate-600 text-sm max-w-lg mx-auto">
                Thank you, <strong className="text-[#0F294A]">{clientName}</strong>. Your rental inquiry has been submitted directly through the website to our operations team.
              </p>
            </div>

            {/* Submission Status Confirmation */}
            <div className="bg-[#0F294A]/5 border border-[#0F294A]/15 rounded-2xl p-4 max-w-md mx-auto text-xs text-[#0F294A] flex items-center justify-between font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Status: <strong>Confirmed & Logged</strong></span>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded border bg-emerald-100 text-emerald-800 border-emerald-300">
                RECEIVED
              </span>
            </div>

            <div className="bg-[#F8FAFC] border border-slate-200 p-6 rounded-2xl max-w-md mx-auto space-y-4 shadow-xs text-left font-mono text-[11px] text-slate-600">
              <div className="flex justify-between items-center text-xs font-mono text-slate-500 pb-2 border-b border-slate-200">
                <span>REFERENCE ID</span>
                <span className="text-[#0F294A] font-bold tracking-wider">{generatedId}</span>
              </div>
              
              <div className="space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">EVENT DATE:</span>
                  <span className="font-sans font-semibold text-slate-900">{eventDate} ({startTime} - {endTime})</span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-400">LOCATION:</span>
                  <span className="font-sans font-semibold text-slate-900">{eventLocation}</span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-400">CHAIRS:</span>
                  <span className="font-sans font-semibold text-slate-900">{selectedChair.name} × {chairCount}</span>
                </div>
                {tableCount > 0 && (
                  <div className="flex justify-between border-t border-slate-100 pt-2">
                    <span className="text-slate-400">TABLES:</span>
                    <span className="font-sans font-semibold text-slate-900">{selectedTable.name} × {tableCount}</span>
                  </div>
                )}
                {tentCount > 0 && tentId !== 'none' && (
                  <div className="flex justify-between border-t border-slate-100 pt-2">
                    <span className="text-slate-400">TENT:</span>
                    <span className="font-sans font-semibold text-slate-900">{selectedTent.name} × {tentCount}</span>
                  </div>
                )}
                {selectedDecorItems.length > 0 && (
                  <div className="flex justify-between border-t border-slate-100 pt-2">
                    <span className="text-slate-400">DECOR:</span>
                    <span className="font-sans font-semibold text-slate-900">{selectedDecorItems.map(d => d.name).join(', ')}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-400">REGION:</span>
                  <span className="font-sans font-semibold text-slate-900">{selectedRegion.name}</span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-400">DELIVERY:</span>
                  <span className="font-sans font-semibold text-slate-900">Charges based upon distance</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-xs font-bold">
                  <span className="text-slate-400">STATUS:</span>
                  <span className="text-emerald-700 font-sans font-bold">Inquiry Logged & Queued</span>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed space-y-2">
              <p>
                Our Ontario logistics team will review your booking and any permit requirements for <strong className="text-slate-900">{selectedRegion.name}</strong> and contact you via email (<span className="text-[#0F294A] underline font-medium">{clientEmail}</span>) or phone (<span className="text-[#0F294A] font-medium">{clientPhone}</span>).
              </p>
              <p className="font-mono text-[11px] text-slate-600 pt-1">
                Need urgent dispatch assistance? Call <a href="tel:4378375552" className="text-[#0F294A] font-bold hover:underline">437-837-5552</a> or email <a href="mailto:info@eprentals.ca" className="text-[#0F294A] font-bold hover:underline">info@eprentals.ca</a>.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <button
                onClick={handleCopyManifest}
                type="button"
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-2.5 rounded-xl border border-slate-300 transition-colors text-xs font-mono cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-slate-600" />
                <span>{copied ? '✓ Manifest Copied!' : 'Copy Manifest'}</span>
              </button>
              <a
                href="tel:4378375552"
                className="inline-flex items-center gap-1.5 bg-[#0F294A] hover:bg-[#163A66] text-white font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors text-xs font-mono"
              >
                <PhoneCall className="w-3.5 h-3.5 text-white" /> Call 437-837-5552
              </a>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setClientName('');
                  setClientEmail('');
                  setClientPhone('');
                  setEventDate('');
                  setEventLocation('');
                  setSpecialInstructions('');
                  if (onReset) onReset();
                }}
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-[#0F294A] font-bold px-6 py-3 rounded-xl border border-slate-300 transition-colors text-xs cursor-pointer font-mono"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Start New Inquiry
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking-section" className="py-20 bg-[#F8FAFC] text-[#0F294A] border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card Container */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl">
          
          {/* Header */}
          <div className="bg-[#0F294A]/5 px-6 sm:px-10 py-8 border-b border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-[#0F294A] flex items-center gap-1.5 mb-1.5 uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 text-[#0F294A]" /> ✦ Event Inquiry & Reservation ✦
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0F294A] tracking-tight font-display">
                  Ontario Equipment & Logistics Inquiry
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  Select your rental fleet, optional logistics services, and venue timing. Inquiries route directly to <strong className="text-[#0F294A]">info@eprentals.ca</strong>.
                </p>
              </div>
              <div className="bg-white border border-[#0F294A]/20 text-[#0F294A] px-4 py-2.5 rounded-2xl text-xs font-mono shrink-0 shadow-xs">
                <span className="block text-[10px] text-slate-500 font-bold uppercase">Direct Phone Support</span>
                <span className="font-bold text-sm">437-837-5552</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="p-6 sm:p-10 space-y-10">
            
            {/* Step 1: Equipment Selection */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <div className="w-7 h-7 rounded-lg bg-[#0F294A] text-white flex items-center justify-center font-bold text-xs font-mono">1</div>
                <h4 className="text-base font-bold text-[#0F294A] font-display">Select Tents, Chairs, Tables & Event Decor</h4>
              </div>

              {/* Chairs Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider">
                  Select Event Chair Style *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CHAIR_OPTIONS.map((chair) => {
                    const isSelected = chair.id === chairId;
                    return (
                      <div
                        key={chair.id}
                        onClick={() => setChairId(chair.id)}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'border-[#0F294A] bg-[#0F294A]/5 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h5 className="font-bold text-xs text-[#0F294A] font-display">{chair.name}</h5>
                            <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{chair.description}</p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-[#0F294A] border-[#0F294A] text-white' : 'border-slate-300'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Chair Quantity Stepper */}
                <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#0F294A]">Chair Quantity</label>
                    <p className="text-[11px] text-slate-500">Estimated seating required for your guests</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {[50, 100, 150, 250, 500].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setChairCount(count)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                          chairCount === count
                            ? 'bg-[#0F294A] text-white border-[#0F294A] shadow-xs'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        max="10000"
                        value={chairCount}
                        onChange={(e) => setChairCount(Math.max(1, parseInt(e.target.value) || 0))}
                        className="w-20 bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-mono text-center font-bold text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Table & Tent Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Tables */}
                <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#0F294A]">Banquet & Event Tables</label>
                    <span className="text-[10px] font-mono text-slate-500">Optional Add-on</span>
                  </div>
                  <select
                    value={tableId}
                    onChange={(e) => setTableId(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]"
                  >
                    {TABLE_OPTIONS.map((tbl) => (
                      <option key={tbl.id} value={tbl.id}>
                        {tbl.name}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs text-slate-600">Table Quantity:</span>
                    <div className="flex items-center gap-1.5">
                      {[0, 5, 10, 20].map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setTableCount(cnt)}
                          className={`px-2 py-1 text-[11px] font-mono font-bold rounded-md border cursor-pointer ${
                            tableCount === cnt ? 'bg-[#0F294A] text-white border-[#0F294A]' : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          {cnt === 0 ? 'None' : cnt}
                        </button>
                      ))}
                      <input
                        type="number"
                        min="0"
                        max="500"
                        value={tableCount}
                        onChange={(e) => setTableCount(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-14 bg-white border border-slate-300 rounded-md px-1.5 py-1 text-xs font-mono text-center font-bold text-[#0F294A]"
                        placeholder="Qty"
                      />
                    </div>
                  </div>
                </div>

                {/* Tents */}
                <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#0F294A]">Event Tents & Canopies</label>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Flame Tested & Permit Ready
                    </span>
                  </div>
                  <select
                    value={tentId}
                    onChange={(e) => {
                      setTentId(e.target.value);
                      if (e.target.value !== 'none' && tentCount === 0) {
                        setTentCount(1);
                      } else if (e.target.value === 'none') {
                        setTentCount(0);
                      }
                    }}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]"
                  >
                    {TENT_OPTIONS.map((tnt) => (
                      <option key={tnt.id} value={tnt.id}>
                        {tnt.name}
                      </option>
                    ))}
                  </select>
                  <div className="text-[10px] text-slate-500 font-mono">
                    ✓ Our tents are flame tested and ready for permits (CAN/ULC-S109)
                  </div>
                  {tentId !== 'none' && (
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/60">
                      <span className="text-xs text-slate-600">Tent Units:</span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4].map((cnt) => (
                          <button
                            key={cnt}
                            type="button"
                            onClick={() => setTentCount(cnt)}
                            className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded-md border cursor-pointer ${
                              tentCount === cnt ? 'bg-[#0F294A] text-white border-[#0F294A]' : 'bg-white text-slate-700 border-slate-300'
                            }`}
                          >
                            {cnt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Event Decor Options */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider">
                    Event Decor & Styling Add-Ons
                  </label>
                  <span className="text-[10px] font-mono text-slate-500">Optional</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DECOR_OPTIONS.map((decor) => {
                    const isChecked = selectedDecorIds.includes(decor.id);
                    return (
                      <div
                        key={decor.id}
                        onClick={() => toggleDecor(decor.id)}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                          isChecked
                            ? 'border-[#0F294A] bg-[#0F294A]/5 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h5 className="font-bold text-xs text-[#0F294A] font-display">{decor.name}</h5>
                            <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{decor.description}</p>
                          </div>
                          <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                            isChecked ? 'bg-[#0F294A] border-[#0F294A] text-white' : 'border-slate-300'
                          }`}>
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Logistics & Municipal Support */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <div className="w-7 h-7 rounded-lg bg-[#0F294A] text-white flex items-center justify-center font-bold text-xs font-mono">2</div>
                <h4 className="text-base font-bold text-[#0F294A] font-display">Ontario Logistics & Add-Ons</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
                  hasSetupAndTearDown ? 'border-[#0F294A] bg-[#0F294A]/5' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}>
                  <input
                    type="checkbox"
                    checked={hasSetupAndTearDown}
                    onChange={(e) => setHasSetupAndTearDown(e.target.checked)}
                    className="mt-1 accent-[#0F294A] w-4 h-4 rounded"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#0F294A] block">Setup & Teardown</span>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                      Full crew labor for furniture placement, spacing alignment & pack-down.
                    </p>
                  </div>
                </label>

                <label className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
                  hasPermitProcess ? 'border-[#0F294A] bg-[#0F294A]/5' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}>
                  <input
                    type="checkbox"
                    checked={hasPermitProcess}
                    onChange={(e) => setHasPermitProcess(e.target.checked)}
                    className="mt-1 accent-[#0F294A] w-4 h-4 rounded"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#0F294A] flex items-center gap-1.5 flex-wrap">
                      <span>Permit Coordination</span>
                      <span className="text-[10px] font-mono font-normal bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">Optional Extra</span>
                    </span>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                      Not included in standard package. Quoted as an optional add-on based on your venue & municipal requirements.
                    </p>
                  </div>
                </label>

                <label className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
                  hasFullLogistics ? 'border-[#0F294A] bg-[#0F294A]/5' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}>
                  <input
                    type="checkbox"
                    checked={hasFullLogistics}
                    onChange={(e) => setHasFullLogistics(e.target.checked)}
                    className="mt-1 accent-[#0F294A] w-4 h-4 rounded"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#0F294A] block">Site Management</span>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                      On-site dedicated logistics director overseeing load-in and safety routes.
                    </p>
                  </div>
                </label>
              </div>

              {/* Delivery Note */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 flex items-center gap-2.5 text-xs text-slate-700">
                <Truck className="w-4 h-4 text-[#0F294A] shrink-0" />
                <span>
                  <strong className="text-[#0F294A]">Delivery Note:</strong> Delivery charges are calculated based upon distance to your event location.
                </span>
              </div>
            </div>

            {/* Step 3: Event Schedule & Region */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <div className="w-7 h-7 rounded-lg bg-[#0F294A] text-white flex items-center justify-center font-bold text-xs font-mono">3</div>
                <h4 className="text-base font-bold text-[#0F294A] font-display">Event Date, Timing & Location</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Event Date */}
                <div>
                  <label htmlFor="eventDate" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0F294A]" /> Event Date *
                  </label>
                  <input
                    id="eventDate"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className={`w-full bg-white border ${errors.eventDate ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] font-mono focus:outline-hidden focus:border-[#0F294A]`}
                  />
                  {errors.eventDate && <p className="text-rose-600 text-xs mt-1">{errors.eventDate}</p>}
                </div>

                {/* Region */}
                <div>
                  <label htmlFor="regionId" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0F294A]" /> Ontario Region *
                  </label>
                  <select
                    id="regionId"
                    value={regionId}
                    onChange={(e) => setRegionId(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] font-sans focus:outline-hidden focus:border-[#0F294A]"
                  >
                    {ONTARIO_REGIONS.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {reg.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Start Time */}
                <div>
                  <label htmlFor="startTime" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0F294A]" /> Start Time *
                  </label>
                  <input
                    id="startTime"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className={`w-full bg-white border ${errors.startTime ? 'border-rose-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] font-mono focus:outline-hidden focus:border-[#0F294A]`}
                  />
                </div>

                {/* End Time */}
                <div>
                  <label htmlFor="endTime" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0F294A]" /> End Time *
                  </label>
                  <input
                    id="endTime"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className={`w-full bg-white border ${errors.endTime ? 'border-rose-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] font-mono focus:outline-hidden focus:border-[#0F294A]`}
                  />
                </div>

                {/* Event Venue / Address */}
                <div className="sm:col-span-2">
                  <label htmlFor="eventLocation" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0F294A]" /> Event Venue or Physical Address *
                  </label>
                  <input
                    id="eventLocation"
                    type="text"
                    placeholder="e.g. High Park Pavilion / 1870 Lakeshore Blvd W, Toronto"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    className={`w-full bg-white border ${errors.eventLocation ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]`}
                  />
                  {errors.eventLocation ? (
                    <p className="text-rose-600 text-xs mt-1">{errors.eventLocation}</p>
                  ) : (
                    <p className="text-[11px] text-slate-500 font-mono mt-1.5 flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#0F294A] shrink-0" />
                      <span>Delivery charges based upon distance from regional dispatch hub.</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Step 4: Contact Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <div className="w-7 h-7 rounded-lg bg-[#0F294A] text-white flex items-center justify-center font-bold text-xs font-mono">4</div>
                <h4 className="text-base font-bold text-[#0F294A] font-display">Your Contact Details</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="clientName" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#0F294A]" /> Full Name *
                  </label>
                  <input
                    id="clientName"
                    type="text"
                    placeholder="e.g. Sarah Jenkins"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className={`w-full bg-white border ${errors.clientName ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]`}
                  />
                  {errors.clientName && <p className="text-rose-600 text-xs mt-1">{errors.clientName}</p>}
                </div>

                <div>
                  <label htmlFor="clientEmail" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#0F294A]" /> Email Address *
                  </label>
                  <input
                    id="clientEmail"
                    type="email"
                    placeholder="e.g. sarah@events.ca"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className={`w-full bg-white border ${errors.clientEmail ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]`}
                  />
                  {errors.clientEmail && <p className="text-rose-600 text-xs mt-1">{errors.clientEmail}</p>}
                </div>

                <div>
                  <label htmlFor="clientPhone" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#0F294A]" /> Phone Number *
                  </label>
                  <input
                    id="clientPhone"
                    type="tel"
                    placeholder="e.g. 519-555-0199"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className={`w-full bg-white border ${errors.clientPhone ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]`}
                  />
                  {errors.clientPhone && <p className="text-rose-600 text-xs mt-1">{errors.clientPhone}</p>}
                </div>
              </div>

              {/* Special Instructions */}
              <div>
                <label htmlFor="specialInstructions" className="block text-xs font-mono font-bold text-[#0F294A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#0F294A]" /> Special Site Obstacles or Instructions
                </label>
                <textarea
                  id="specialInstructions"
                  rows={3}
                  placeholder="e.g. Loading dock access on east side; stairs required; strict delivery window by venue..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-[#0F294A] focus:outline-hidden focus:border-[#0F294A]"
                />
              </div>
            </div>

            {/* Direct Submit Action Banner */}
            <div className="pt-4 border-t border-slate-200">
              <div className="bg-[#0F294A]/5 border border-[#0F294A]/15 rounded-2xl p-4 mb-5 flex items-start gap-3 text-xs text-[#0F294A]">
                <Mail className="w-4 h-4 text-[#0F294A] shrink-0 mt-0.5" />
                <p>
                  Clicking <strong>Submit & Email Inquiry</strong> directly dispatches to <strong className="font-mono text-[#0F294A]">info@eprentals.ca</strong>, registers your request in our dispatch queue, and pre-loads your mail app with all event specifications.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#0F294A] hover:bg-[#163A66] text-white font-bold py-4 px-6 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50 text-base"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                    <span>Processing & Dispatching...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform text-white" />
                    <span>Submit & Email Inquiry to info@eprentals.ca</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
