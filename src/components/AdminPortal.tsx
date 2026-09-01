import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookingInquiry, InquiryStatus } from '../types';
import { CHAIR_OPTIONS, TABLE_OPTIONS, TENT_OPTIONS, ONTARIO_REGIONS } from '../data';
import { 
  Lock, Landmark, Users, ClipboardList, TrendingUp, Inbox, 
  MapPin, CheckCircle, Clock, Check, X, Eye, FileSpreadsheet, Trash2,
  Mail, RefreshCw, AlertTriangle, Send
} from 'lucide-react';

interface AdminPortalProps {
  inquiries: BookingInquiry[];
  onUpdateStatus: (id: string, status: InquiryStatus) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onDeleteInquiry: (id: string) => void;
  onAddSampleLead: () => void;
}

export default function AdminPortal({ 
  inquiries, 
  onUpdateStatus, 
  onUpdateNotes, 
  onDeleteInquiry,
  onAddSampleLead 
}: AdminPortalProps) {
  // Security lock state
  const [pin, setPin] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [pinError, setPinError] = useState('');

  // Filters state
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(null);

  // Notes intermediate editing state
  const [editingNotes, setEditingNotes] = useState<string>('');

  // Email dispatch status & test state
  const [emailStatus, setEmailStatus] = useState<any>(null);
  const [isTestingEmail, setIsTestingEmail] = useState(false);
  const [emailTestResult, setEmailTestResult] = useState<{ success?: boolean; message?: string } | null>(null);

  useEffect(() => {
    if (isAuthorized) {
      fetch('/api/email-status')
        .then(res => res.json())
        .then(data => setEmailStatus(data))
        .catch(err => console.error('Failed to load email status', err));
    }
  }, [isAuthorized]);

  const handleTestSmtp = async () => {
    setIsTestingEmail(true);
    setEmailTestResult(null);
    try {
      const res = await fetch('/api/test-email', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        setEmailTestResult({ success: true, message: data.message });
      } else {
        setEmailTestResult({ success: false, message: data.error || 'Test failed' });
      }
    } catch (err: any) {
      setEmailTestResult({ success: false, message: err?.message || 'Network error testing SMTP' });
    } finally {
      setIsTestingEmail(false);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') {
      setIsAuthorized(true);
      setPinError('');
    } else {
      setPinError('Incorrect authorization pin. (Use demo pin: 1234)');
    }
  };

  const handleSelectInquiry = (inquiry: BookingInquiry) => {
    setSelectedInquiryId(inquiry.id);
    setEditingNotes(inquiry.adminNotes || '');
  };

  const handleSaveNotes = (id: string) => {
    onUpdateNotes(id, editingNotes);
    alert('Logistics & dispatch notes updated successfully!');
  };

  // 1. Calculate pipeline statistics
  const totalPipelineRevenue = inquiries
    .filter(i => i.status !== 'cancelled')
    .reduce((sum, i) => sum + i.estimatedTotal, 0);

  const activeChairsVolume = inquiries
    .filter(i => i.status === 'approved' || i.status === 'quote_sent')
    .reduce((sum, i) => sum + i.chairCount, 0);

  const pendingCount = inquiries.filter(i => i.status === 'pending').length;
  const completedCount = inquiries.filter(i => i.status === 'completed').length;

  // 2. Filter inquiries
  const filteredInquiries = inquiries.filter(i => {
    const matchStatus = statusFilter === 'all' || i.status === statusFilter;
    const matchRegion = regionFilter === 'all' || i.regionId === regionFilter;
    return matchStatus && matchRegion;
  });

  const selectedInquiry = inquiries.find(i => i.id === selectedInquiryId) || null;

  // Helper to color statuses
  const getStatusBadgeClass = (status: InquiryStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'quote_sent':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'completed':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-500 border-slate-200';
    }
  };

  // Secure entry wall
  if (!isAuthorized) {
    return (
      <div className="py-24 bg-[#F8FAFC] text-[#0F294A] min-h-[80vh] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200 p-8 rounded-3xl max-w-md w-full space-y-6 shadow-xl text-center"
        >
          <div className="mx-auto bg-[#0F294A]/10 text-[#0F294A] p-4 rounded-full border border-[#0F294A]/20 w-fit mb-2">
            <Lock className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-black tracking-tight text-[#0F294A] font-display">Owner Operations Authorization</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              This portal is reserved for EP Event & Party Rentals managers to organize inventory routing and municipal permits.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label htmlFor="pin-code" className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                Enter Security Pin (Demo: 1234)
              </label>
              <input
                id="pin-code"
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full text-center bg-[#F8FAFC] border border-slate-200 rounded-xl py-3 text-lg font-mono tracking-widest text-[#0F294A] focus:outline-none focus:border-[#0F294A] placeholder:text-slate-400"
              />
            </div>

            {pinError && (
              <p className="text-xs font-mono text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-250">
                {pinError}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#0F294A] hover:bg-[#163A66] text-white font-bold py-3 rounded-xl transition-colors text-sm cursor-pointer shadow-sm"
            >
              Unlock Dashboard
            </button>
          </form>
          
          <div className="pt-2 border-t border-slate-150 text-[10px] font-mono text-slate-400 flex justify-between">
            <span>SSL Secured Connection</span>
            <span>Port: Internal</span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-[#F8FAFC] text-[#0F294A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Upper Header Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0F294A] tracking-tight font-display">
              Ontario Fleet & Lead Operations
            </h2>
            <p className="text-xs text-slate-500 font-mono mt-1">
              Active Dispatch • Managing GTA, Golden Horseshoe, and London Fleets
            </p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={onAddSampleLead}
              className="bg-[#0F294A] text-white hover:bg-[#163A66] font-bold px-4 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm font-mono"
            >
              <FileSpreadsheet className="w-4 h-4" /> Simulate Local Request
            </button>
            <button
              onClick={() => setIsAuthorized(false)}
              className="bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-mono transition-colors shadow-sm cursor-pointer"
            >
              Lock Portal
            </button>
          </div>
        </div>

        {/* Email Dispatch Health Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-[#0F294A]/10 text-[#0F294A] p-2.5 rounded-xl border border-[#0F294A]/20">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-[#0F294A]">
                    Ontario Operations Email Pipeline
                  </h4>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold border ${
                    emailStatus?.isConfigured 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : 'bg-[#0F294A]/10 text-[#0F294A] border-[#0F294A]/20'
                  }`}>
                    {emailStatus?.activeProvider || 'Loading status...'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Target Recipient: <span className="font-bold text-[#0F294A]">info@eprentals.ca</span>
                  {emailStatus?.smtpHost && ` • Host: ${emailStatus.smtpHost}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTestSmtp}
                disabled={isTestingEmail}
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono transition-colors disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isTestingEmail ? 'animate-spin' : ''}`} />
                <span>{isTestingEmail ? 'Testing...' : 'Test SMTP Connection'}</span>
              </button>
            </div>
          </div>

          {/* Diagnostic Warnings if any */}
          {emailStatus?.hostWarning && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2 font-mono">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Configuration Notice:</p>
                <p className="text-[11px] text-amber-800">{emailStatus.hostWarning}</p>
              </div>
            </div>
          )}

          {emailTestResult && (
            <div className={`border rounded-xl p-3 text-xs font-mono flex items-start gap-2 ${
              emailTestResult.success 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}>
              {emailTestResult.success ? (
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-bold">{emailTestResult.success ? 'Verification Succeeded' : 'Test Notice'}:</p>
                <p className="text-[11px]">{emailTestResult.message}</p>
              </div>
            </div>
          )}
        </div>

        {/* Stats Grid Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Revenue */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="flex justify-between items-center text-slate-500">
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Estimated Revenue</span>
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-black text-slate-900">${totalPipelineRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
              <p className="text-[10px] font-mono text-slate-500">Active Pipeline Valuation CAD</p>
            </div>
          </div>

          {/* Active Chairs volume */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="flex justify-between items-center text-slate-500">
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Active Chairs Out</span>
              <ClipboardList className="w-5 h-5 text-amber-600" />
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-black text-slate-900">{activeChairsVolume.toLocaleString()} Chairs</div>
              <p className="text-[10px] font-mono text-slate-500">Approved & Quote Sent Volume</p>
            </div>
          </div>

          {/* Pending Reviews */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="flex justify-between items-center text-slate-500">
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Needs Dispatch Audit</span>
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-black text-slate-900">{pendingCount} Leads</div>
              <p className="text-[10px] font-mono text-slate-500">Awaiting status assignments</p>
            </div>
          </div>

          {/* Completed */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="flex justify-between items-center text-slate-500">
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Completed Operations</span>
              <CheckCircle className="w-5 h-5 text-purple-600" />
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-black text-slate-900">{completedCount} Completed</div>
              <p className="text-[10px] font-mono text-slate-500">Successfully closed runs</p>
            </div>
          </div>
        </div>

        {/* Master Management Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
           {/* Left Block - Lead Rows (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            
            {/* Filter controls row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-sm tracking-wide text-slate-700 uppercase font-mono">
                Incoming Booking Inquiries ({filteredInquiries.length})
              </h3>
              
              <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-xs px-3 py-1.5 rounded-lg text-slate-700 focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending Review</option>
                  <option value="approved">Approved</option>
                  <option value="quote_sent">Quote Sent</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-xs px-3 py-1.5 rounded-lg text-slate-700 focus:outline-none"
                >
                  <option value="all">All Regions</option>
                  {ONTARIO_REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* List Rows */}
            <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
              {filteredInquiries.length === 0 ? (
                <div className="text-center py-12 text-slate-400 font-mono text-xs">
                  No event inquiry files match the specified filters.
                </div>
              ) : (
                filteredInquiries.map((item) => {
                  const chair = CHAIR_OPTIONS.find(c => c.id === item.chairId) || CHAIR_OPTIONS[0];
                  const region = ONTARIO_REGIONS.find(r => r.id === item.regionId) || ONTARIO_REGIONS[0];
                  const isSelected = selectedInquiryId === item.id;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelectInquiry(item)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center ${
                        isSelected 
                          ? 'bg-amber-500/5 border-amber-400 text-slate-900 shadow-xs' 
                          : 'bg-slate-50 border-slate-200 hover:border-slate-350 hover:bg-slate-100/40'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-bold text-sm text-slate-900">{item.clientName}</span>
                          <span className="text-[9px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                            {item.id}
                          </span>
                        </div>
                        
                        <div className="text-xs text-slate-650 space-y-0.5">
                          <div>📍 {item.eventLocation}</div>
                          <div className="font-mono text-[10px] flex flex-wrap items-center gap-1.5 text-slate-500">
                            <span>📅 {item.eventDate} {item.startTime && `(${item.startTime} - ${item.endTime})`}</span>
                            {item.chairCount > 0 && (
                              <>
                                <span>•</span>
                                <span>🪑 {item.chairCount} {chair.name.split(' ')[0]}s</span>
                              </>
                            )}
                            {item.tableCount > 0 && (
                              <>
                                <span>•</span>
                                <span>🪵 {item.tableCount} tbls</span>
                              </>
                            )}
                            {item.tentCount > 0 && item.tentId !== 'none' && (
                              <>
                                <span>•</span>
                                <span>🎪 {item.tentCount} tnt</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right flex flex-col items-end justify-between h-full space-y-2.5">
                        <span className={`text-[10px] font-mono uppercase tracking-wider font-semibold border px-2.5 py-1 rounded-md ${getStatusBadgeClass(item.status)}`}>
                          {item.status.replace('_', ' ')}
                        </span>
                        <span className="text-xs font-bold font-mono text-amber-700">
                          ${item.estimatedTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Block - Lead Inspector Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-bold text-sm tracking-wide text-slate-700 uppercase font-mono pb-4 border-b border-slate-100">
              Operations File Inspector
            </h3>

            {selectedInquiry ? (
              <div className="space-y-6">
                
                {/* Contact and Core Block */}
                <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Client Name:</span>
                    <span className="text-slate-900 font-bold">{selectedInquiry.clientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Client Email:</span>
                    <a href={`mailto:${selectedInquiry.clientEmail}`} className="text-amber-700 hover:underline font-medium">{selectedInquiry.clientEmail}</a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Client Phone:</span>
                    <a href={`tel:${selectedInquiry.clientPhone}`} className="text-amber-700 hover:underline font-medium">{selectedInquiry.clientPhone}</a>
                  </div>
                  <hr className="border-slate-200/60" />
                  <div className="flex justify-between">
                    <span className="text-slate-500">Event Date:</span>
                    <span className="text-slate-900 font-mono font-medium">{selectedInquiry.eventDate}</span>
                  </div>
                  {(selectedInquiry.startTime || selectedInquiry.endTime) && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Event Timing:</span>
                      <span className="text-amber-700 font-mono font-bold">{selectedInquiry.startTime || '08:00'} - {selectedInquiry.endTime || '18:00'}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-500">Event City:</span>
                    <span className="text-slate-900 font-mono font-medium">{selectedInquiry.eventLocation}</span>
                  </div>
                </div>

                {/* Operations Status Adjustment */}
                <div className="space-y-3">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Change Operations Status
                  </span>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {(['pending', 'approved', 'quote_sent', 'completed', 'cancelled'] as InquiryStatus[]).map((st) => (
                      <button
                        key={st}
                        onClick={() => onUpdateStatus(selectedInquiry.id, st)}
                        className={`py-2 px-2.5 rounded-xl border text-[11px] font-mono uppercase text-center transition-colors cursor-pointer ${
                          selectedInquiry.status === st
                            ? 'bg-amber-500 text-slate-950 border-amber-600 font-bold shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {st.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logistics breakdown details */}
                <div className="space-y-3">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Specifications
                  </span>
                  <div className="text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                    {selectedInquiry.chairCount > 0 && (
                      <>
                        <div className="flex justify-between text-slate-600">
                          <span>Seat Model:</span>
                          <span className="text-slate-900 font-medium">{(CHAIR_OPTIONS.find(c => c.id === selectedInquiry.chairId))?.name || 'Folding Chair'}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Seat Volume:</span>
                          <span className="text-slate-900 font-mono font-bold">{selectedInquiry.chairCount} chairs</span>
                        </div>
                      </>
                    )}
                    {selectedInquiry.tableCount > 0 && (
                      <>
                        <div className="flex justify-between text-slate-600 border-t border-slate-200/40 pt-1.5">
                          <span>Table Model:</span>
                          <span className="text-slate-900 font-medium">{(TABLE_OPTIONS.find(t => t.id === selectedInquiry.tableId))?.name || 'Banquet Table'}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Table Volume:</span>
                          <span className="text-slate-900 font-mono font-bold">{selectedInquiry.tableCount} tables</span>
                        </div>
                      </>
                    )}
                    {selectedInquiry.tentCount > 0 && selectedInquiry.tentId !== 'none' && (
                      <>
                        <div className="flex justify-between text-slate-600 border-t border-slate-200/40 pt-1.5">
                          <span>Tent Option:</span>
                          <span className="text-slate-900 font-medium">{(TENT_OPTIONS.find(t => t.id === selectedInquiry.tentId))?.name || 'Outdoor Tent'}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Tent Volume:</span>
                          <span className="text-slate-900 font-mono font-bold">{selectedInquiry.tentCount} tent(s)</span>
                        </div>
                      </>
                    )}
                    {selectedInquiry.decorNames && selectedInquiry.decorNames.length > 0 && (
                      <div className="flex justify-between text-slate-600 border-t border-slate-200/40 pt-1.5">
                        <span>Event Decor:</span>
                        <span className="text-slate-900 font-medium">{selectedInquiry.decorNames.join(', ')}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600 border-t border-slate-200/40 pt-1.5">
                      <span>Setup & Labor:</span>
                      <span className="text-slate-900 font-medium">{selectedInquiry.hasSetupAndTearDown ? '✅ Required' : '❌ Self setup'}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Permits (Optional Extra):</span>
                      <span className="text-slate-900 font-medium">{selectedInquiry.hasPermitProcess ? '✅ Quoted as Extra' : '❌ Standard (Not included)'}</span>
                    </div>
                    <div className="flex justify-between text-slate-650">
                      <span>Site & Logistics:</span>
                      <span className="text-slate-900 font-medium">{selectedInquiry.hasFullLogistics ? '✅ Fully Managed' : '❌ Transport only'}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 border-t border-slate-200/40 pt-1.5">
                      <span>Delivery & Transport:</span>
                      <span className="text-slate-900 font-mono text-[11px]">Charges based upon distance</span>
                    </div>
                  </div>
                </div>

                {/* Client Instructions */}
                {selectedInquiry.specialInstructions && (
                  <div className="space-y-2">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                      Client Notes
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-xs">
                      "{selectedInquiry.specialInstructions}"
                    </p>
                  </div>
                )}

                {/* Internal admin logistics notes */}
                <div className="space-y-2">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Logistics & Dispatch Notes (Internal)
                  </span>
                  <textarea
                    rows={3}
                    value={editingNotes}
                    onChange={(e) => setEditingNotes(e.target.value)}
                    placeholder="e.g. Assigned Toronto crew driver. Checked white resin count. City application uploaded."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 focus:outline-none focus:border-amber-500 placeholder:text-slate-400"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSaveNotes(selectedInquiry.id)}
                      className="bg-amber-500 hover:bg-amber-600 hover:text-white text-slate-950 font-bold py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer flex-grow shadow-xs"
                    >
                      Save Dispatch Notes
                    </button>
                    
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to dismiss this inquiry from the operations database?')) {
                          onDeleteInquiry(selectedInquiry.id);
                          setSelectedInquiryId(null);
                        }
                      }}
                      className="bg-rose-50 border border-rose-200 hover:bg-rose-100 hover:text-rose-700 text-rose-600 font-bold py-2 px-3 rounded-xl text-xs transition-colors cursor-pointer shadow-xs"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-center py-24 text-slate-400 font-mono text-xs border border-dashed border-slate-200 bg-slate-50 rounded-2xl">
                Please select an event inquiry from the ledger to load coordinates and details.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
