import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuoteEstimate, BookingInquiry } from '../types';
import { CHAIR_OPTIONS, TABLE_OPTIONS, TENT_OPTIONS, ONTARIO_REGIONS } from '../data';
import { 
  Calendar, User, Mail, Phone, MapPin, FileText, 
  CheckCircle2, RefreshCw, Sparkles, Clock, Sun, Moon, 
  AlertCircle, Loader2, Send, PhoneCall 
} from 'lucide-react';

interface BookingFormProps {
  quote: QuoteEstimate;
  onSubmitInquiry: (inquiry: Omit<BookingInquiry, 'id' | 'status' | 'createdAt'>) => void;
  onReset: () => void;
}

export default function BookingForm({ quote, onSubmitInquiry, onReset }: BookingFormProps) {
  // Input fields
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [startTime, setStartTime] = useState(quote.startTime || '08:00');
  const [endTime, setEndTime] = useState(quote.endTime || '18:00');
  const [eventLocation, setEventLocation] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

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

  // Find names for selected IDs in the quote
  const selectedChair = CHAIR_OPTIONS.find(c => c.id === quote.chairId) || CHAIR_OPTIONS[0];
  const selectedTable = TABLE_OPTIONS.find(t => t.id === quote.tableId) || TABLE_OPTIONS[0];
  const selectedTent = TENT_OPTIONS.find(t => t.id === quote.tentId) || TENT_OPTIONS[0];
  const selectedRegion = ONTARIO_REGIONS.find(r => r.id === quote.regionId) || ONTARIO_REGIONS[0];

  // Duration & Surcharge calculation for form feedback
  const [startH, startM] = (startTime || '08:00').split(':').map(Number);
  const [endH, endM] = (endTime || '18:00').split(':').map(Number);
  const startDec = startH + (startM || 0) / 60;
  let endDec = endH + (endM || 0) / 60;
  let durationHrs = endDec - startDec;
  if (durationHrs <= 0) durationHrs += 24;

  const isEarlyStart = startDec < 7;
  const isOvernightLate = endDec <= startDec || endDec >= 22 || startDec >= 22;

  const handleCopyManifest = () => {
    const text = `
EP EVENT & PARTY RENTALS - INQUIRY MANIFEST
Reference: ${generatedId}
Client: ${clientName}
Email: ${clientEmail}
Phone: ${clientPhone}
Event Date: ${eventDate} (${startTime} to ${endTime}, ${durationHrs.toFixed(1)} hrs)
Location: ${eventLocation} (${selectedRegion.name})
Equipment:
- Chairs: ${selectedChair.name} (Qty: ${quote.chairCount})
- Tables: ${selectedTable.name} (Qty: ${quote.tableCount})
- Tents: ${selectedTent.name} (Qty: ${quote.tentCount})
- Layout Style: ${quote.layoutStyle}
Logistics:
- Setup & Tear-down: ${quote.hasSetupAndTearDown ? 'YES' : 'NO'}
- Municipal Permits: ${quote.hasPermitProcess ? 'YES' : 'NO'}
- Turnkey Management: ${quote.hasFullLogistics ? 'YES' : 'NO'}
Special Instructions: ${specialInstructions || 'None'}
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
    if (!clientEmail.trim() || !/\S+@\S+\.\S+/.test(clientEmail)) tempErrors.clientEmail = 'Please provide a valid email.';
    if (!clientPhone.trim()) tempErrors.clientPhone = 'Phone number is required.';
    if (!eventDate) tempErrors.eventDate = 'Event date is required.';
    if (!startTime) tempErrors.startTime = 'Start time is required.';
    if (!endTime) tempErrors.endTime = 'End time is required.';
    if (!eventLocation.trim()) tempErrors.eventLocation = 'Event venue or location is required.';

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      // Scroll to the first error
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
      regionId: quote.regionId,
      regionName: selectedRegion.name,
      chairId: quote.chairId,
      chairName: selectedChair.name,
      chairCount: quote.chairCount,
      tableId: quote.tableId,
      tableName: selectedTable.name,
      tableCount: quote.tableCount,
      tentId: quote.tentId,
      tentName: selectedTent.name,
      tentCount: quote.tentCount,
      layoutStyle: quote.layoutStyle,
      hasSetupAndTearDown: quote.hasSetupAndTearDown,
      hasPermitProcess: quote.hasPermitProcess,
      hasFullLogistics: quote.hasFullLogistics,
      estimatedTotal: quote.totalEstimate,
      specialInstructions,
    };

    // Update local state / storage
    onSubmitInquiry({
      clientName,
      clientEmail,
      clientPhone,
      eventDate,
      startTime,
      endTime,
      eventLocation,
      regionId: quote.regionId,
      chairId: quote.chairId,
      chairCount: quote.chairCount,
      tableId: quote.tableId,
      tableCount: quote.tableCount,
      tentId: quote.tentId,
      tentCount: quote.tentCount,
      layoutStyle: quote.layoutStyle,
      hasSetupAndTearDown: quote.hasSetupAndTearDown,
      hasPermitProcess: quote.hasPermitProcess,
      hasFullLogistics: quote.hasFullLogistics,
      estimatedTotal: quote.totalEstimate,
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
- Chairs: ${selectedChair.name} (Qty: ${quote.chairCount})
- Tables: ${selectedTable.name} (Qty: ${quote.tableCount})
- Tent: ${selectedTent.name} (Qty: ${quote.tentCount})
- Layout: ${quote.layoutStyle}

LOGISTICS & ADD-ONS:
- Professional Setup & Tear-down: ${quote.hasSetupAndTearDown ? 'YES' : 'NO'}
- Municipal Permit Management: ${quote.hasPermitProcess ? 'YES' : 'NO'}
- Turnkey Event Logistics: ${quote.hasFullLogistics ? 'YES' : 'NO'}

ESTIMATED BUDGET:
- Total Estimate: $${quote.totalEstimate.toLocaleString()} CAD (Excl. HST)

SPECIAL INSTRUCTIONS & SITE OBSTACLES:
${specialInstructions || 'None provided'}
    `.trim();

    const directMailtoUrl = `mailto:info@eprentals.ca?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // Trigger direct client email dispatch immediately upon submit
    try {
      const link = document.createElement('a');
      link.href = directMailtoUrl;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.click();
    } catch (e) {
      console.log('Direct mail link fallback:', e);
    }

    // Send email to info@eprentals.ca via backend API as well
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
      <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-6 shadow-lg relative overflow-hidden"
        >
          {/* Confetti decoration */}
          <div className="absolute right-0 top-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
          <div className="absolute left-0 bottom-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />

          <div className="inline-flex items-center justify-center bg-emerald-50 text-emerald-600 p-4 rounded-full border border-emerald-200 mb-2">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Inquiry Received & Prepared!</h3>
            <p className="text-slate-600 text-sm max-w-lg mx-auto">
              Thank you, <strong className="text-slate-900">{clientName}</strong>. Your rental request has been registered for <strong className="text-amber-700 font-mono">info@eprentals.ca</strong>.
            </p>
          </div>

          {/* Email Status Notice */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 max-w-md mx-auto text-xs text-amber-900 flex flex-col gap-2 font-mono">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Recipient: <strong>info@eprentals.ca</strong></span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                dispatchInfo.delivered 
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
                  : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}>
                {dispatchInfo.delivered ? 'DISPATCHED' : 'RECORDED IN QUEUE'}
              </span>
            </div>
            {dispatchInfo.provider && (
              <p className="text-[10px] text-amber-800/80 text-left">
                Channel: {dispatchInfo.provider}
              </p>
            )}
          </div>

          {/* Direct 1-Click Send Button */}
          {dispatchInfo.mailtoUrl && (
            <div className="max-w-md mx-auto space-y-1.5">
              <a
                href={dispatchInfo.mailtoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 hover:text-white font-bold py-3.5 px-4 rounded-2xl shadow transition-all text-xs font-mono"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Send Email to info@eprentals.ca</span>
              </a>
              <p className="text-[10px] text-slate-500 font-mono">
                Click to open your mail app (Gmail / Outlook) with all event specifications pre-loaded.
              </p>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl max-w-md mx-auto space-y-4 shadow-sm">
            <div className="flex justify-between items-center text-xs font-mono text-slate-500">
              <span>REFERENCE ID</span>
              <span className="text-amber-700 font-bold tracking-wider">{generatedId}</span>
            </div>
            <hr className="border-slate-200" />
            
            <div className="space-y-2.5 text-left font-mono text-[11px] text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-400">EVENT DATE & TIME:</span>
                <span className="font-sans font-semibold text-slate-900">{eventDate} ({startTime} - {endTime})</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2">
                <span className="text-slate-400">DURATION:</span>
                <span className="font-sans font-semibold text-slate-900">{durationHrs.toFixed(1)} Hours</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2">
                <span className="text-slate-400">LOCATION:</span>
                <span className="font-sans font-semibold text-slate-900">{eventLocation}</span>
              </div>
              {quote.chairCount > 0 && (
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-400">CHAIRS:</span>
                  <span className="font-sans font-semibold text-slate-900">{selectedChair.name} × {quote.chairCount}</span>
                </div>
              )}
              {quote.tableCount > 0 && (
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-400">TABLES:</span>
                  <span className="font-sans font-semibold text-slate-900">{selectedTable.name} × {quote.tableCount}</span>
                </div>
              )}
              {quote.tentCount > 0 && selectedTent.id !== 'none' && (
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-400">TENT:</span>
                  <span className="font-sans font-semibold text-slate-900">{selectedTent.name} × {quote.tentCount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-2 text-xs font-bold">
                <span className="text-slate-400">STATUS:</span>
                <span className="text-emerald-700 font-sans font-bold">Ontario Operations Logged</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed space-y-2">
            <p>
              Our Ontario logistics team will review municipal permit constraints for <strong className="text-slate-900">{selectedRegion.name}</strong> and contact you via email (<span className="text-slate-800 underline font-medium">{clientEmail}</span>) or phone (<span className="text-slate-800 font-medium">{clientPhone}</span>).
            </p>
            <p className="font-mono text-[11px] text-slate-600 pt-1">
              Need immediate dispatch assistance? Call <a href="tel:5197018378" className="text-amber-700 font-bold hover:underline">519-701-8378</a> or email <a href="mailto:info@eprentals.ca" className="text-amber-700 font-bold hover:underline">info@eprentals.ca</a>.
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
              href="tel:5197018378"
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl shadow-sm transition-colors text-xs font-mono"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-400" /> Call 519-701-8378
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
                onReset();
              }}
              className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 hover:text-white font-bold px-6 py-3 rounded-xl shadow-sm transition-colors text-xs cursor-pointer font-mono"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Create New Quote
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <section id="booking-section" className="py-20 bg-slate-100 text-slate-900 border-t border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Tracker / Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg">
          
          {/* Form Header */}
          <div className="bg-slate-50 px-6 sm:px-10 py-8 border-b border-slate-200">
            <span className="text-xs font-mono font-bold text-amber-700 flex items-center gap-1.5 mb-2 uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Final Step
            </span>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Lock In Your Logistics File</h3>
            <p className="text-slate-500 text-xs mt-1">
              Provide your details below to submit and email this inquiry directly to our Ontario scheduling desk at <strong className="text-slate-800">info@eprentals.ca</strong>.
            </p>
          </div>

          {/* Form Body */}
          <form onSubmit={handleFormSubmit} className="p-6 sm:p-10 space-y-6">
            
            {/* Split layout: Quote info summary */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-3 font-mono shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {quote.chairCount > 0 && (
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block font-bold">Chairs</span>
                    <span className="text-slate-900 font-sans font-semibold">{selectedChair.name} ({quote.chairCount} units)</span>
                  </div>
                )}
                {quote.tableCount > 0 && (
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block font-bold">Tables</span>
                    <span className="text-slate-900 font-sans font-semibold">{selectedTable.name} ({quote.tableCount} units)</span>
                  </div>
                )}
                {quote.tentCount > 0 && selectedTent.id !== 'none' && (
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block font-bold">Tents</span>
                    <span className="text-slate-900 font-sans font-semibold">{selectedTent.name} ({quote.tentCount} units)</span>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200/60">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-bold">Logistics Support</span>
                  <span className="text-slate-900 font-sans font-semibold">
                    {[
                      quote.hasSetupAndTearDown ? 'Setup' : null,
                      quote.hasPermitProcess ? 'Permit Services' : null,
                      quote.hasFullLogistics ? 'Site Logistics' : null
                    ].filter(Boolean).join(', ') || 'Rentals Only'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-bold">Jurisdiction Region</span>
                  <span className="text-slate-900 font-sans font-semibold">{selectedRegion.name}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-bold">Destination Email</span>
                  <span className="text-amber-700 font-bold text-xs font-mono">info@eprentals.ca</span>
                </div>
              </div>
            </div>

            <hr className="border-slate-150" />

            {/* Input fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-2">
                <label htmlFor="clientName" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                  Your Full Name *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    id="clientName"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Sarah Jenkins"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-900 text-sm focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-400"
                  />
                </div>
                {errors.clientName && <p className="text-xs text-rose-650 font-mono">{errors.clientName}</p>}
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label htmlFor="clientEmail" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                  Email Address *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="clientEmail"
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="sarah@example.ca"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-900 text-sm focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-400"
                  />
                </div>
                {errors.clientEmail && <p className="text-xs text-rose-650 font-mono">{errors.clientEmail}</p>}
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label htmlFor="clientPhone" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                  Contact Phone Number *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-slate-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    id="clientPhone"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="519-701-8378"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-900 text-sm focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-400"
                  />
                </div>
                {errors.clientPhone && <p className="text-xs text-rose-650 font-mono">{errors.clientPhone}</p>}
              </div>

              {/* Event Date, Start Time, End Time */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:col-span-2 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <div className="space-y-2">
                  <label htmlFor="eventDate" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                    Date of Event *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <input
                      id="eventDate"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-slate-900 text-xs font-medium focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                    />
                  </div>
                  {errors.eventDate && <p className="text-xs text-rose-650 font-mono">{errors.eventDate}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="startTime" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold flex items-center gap-1">
                    <Sun className="w-3.5 h-3.5 text-amber-500" /> Start Time *
                  </label>
                  <div className="relative">
                    <input
                      id="startTime"
                      type="time"
                      required
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 text-slate-900 text-xs font-mono focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                    />
                  </div>
                  {errors.startTime && <p className="text-xs text-rose-650 font-mono">{errors.startTime}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="endTime" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold flex items-center gap-1">
                    <Moon className="w-3.5 h-3.5 text-indigo-500" /> End Time *
                  </label>
                  <div className="relative">
                    <input
                      id="endTime"
                      type="time"
                      required
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 text-slate-900 text-xs font-mono focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                    />
                  </div>
                  {errors.endTime && <p className="text-xs text-rose-650 font-mono">{errors.endTime}</p>}
                </div>

                {/* Duration & Surcharge Note in Form */}
                <div className="sm:col-span-3 pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between text-[11px] font-mono gap-2">
                  <span className="text-slate-600 flex items-center gap-1.5 font-bold">
                    <Clock className="w-3.5 h-3.5 text-amber-600" /> Duration: <span className="text-slate-900 font-sans">{durationHrs.toFixed(1)} Hours</span>
                  </span>
                  
                  {(isEarlyStart || isOvernightLate) && (
                    <span className="bg-amber-500/10 text-amber-800 border border-amber-500/30 px-2.5 py-1 rounded-md text-[10px] font-bold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 text-amber-600 shrink-0" />
                      {isEarlyStart && 'Early-Start Schedule (<7am) '}
                      {isEarlyStart && isOvernightLate && '• '}
                      {isOvernightLate && 'Overnight/Late Tear-Down (>10pm)'}
                    </span>
                  )}
                </div>
              </div>

            </div>

            {/* Event Location */}
            <div className="space-y-2">
              <label htmlFor="eventLocation" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                Physical Event Location / City / Venue *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-slate-400">
                  <MapPin className="w-4 h-4" />
                </span>
                <input
                  id="eventLocation"
                  type="text"
                  required
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="e.g. Spencer Smith Park, Burlington, ON"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-900 text-sm focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-400"
                />
              </div>
              {errors.eventLocation && <p className="text-xs text-rose-650 font-mono">{errors.eventLocation}</p>}
            </div>

            {/* Special Instructions */}
            <div className="space-y-2">
              <label htmlFor="specialInstructions" className="block text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                Special Logistics Requirements, Site Obstacles, or Layout Requests
              </label>
              <div className="relative">
                <span className="absolute top-3 left-4 text-slate-400">
                  <FileText className="w-4 h-4" />
                </span>
                <textarea
                  id="specialInstructions"
                  rows={3}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Direct lakeside grass setup. Ground is slightly sloped. Need loading at the east gate. Tent permit paperwork assistance requested."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-900 text-sm focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-grow bg-amber-500 hover:bg-amber-600 text-slate-950 hover:text-white font-bold py-4 rounded-xl shadow-sm transition-all text-sm cursor-pointer text-center flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting & Emailing to info@eprentals.ca...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit & Email Inquiry to info@eprentals.ca</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onReset}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium px-6 py-4 rounded-xl border border-slate-200 transition-colors text-sm cursor-pointer"
              >
                Back to Planner
              </button>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
}
