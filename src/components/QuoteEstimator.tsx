import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHAIR_OPTIONS, TABLE_OPTIONS, TENT_OPTIONS, ONTARIO_REGIONS } from '../data';
import { QuoteEstimate, ChairRentalOption, TableRentalOption, TentRentalOption, OntarioRegion } from '../types';
import { Calculator, ClipboardCheck, Info, Sparkles, MapPin, Check, Plus, Minus, Clock, Sun, Moon, AlertCircle } from 'lucide-react';
import InteractiveSiteMap from './InteractiveSiteMap';

interface QuoteEstimatorProps {
  selectedChairId: string;
  onQuoteCalculated: (quote: QuoteEstimate) => void;
  onProceedToBooking: () => void;
}

export default function QuoteEstimator({ selectedChairId, onQuoteCalculated, onProceedToBooking }: QuoteEstimatorProps) {
  // State variables
  const [selectedChair, setSelectedChair] = useState<ChairRentalOption>(CHAIR_OPTIONS[0]);
  const [chairCount, setChairCount] = useState<number>(150);
  
  const [selectedTable, setSelectedTable] = useState<TableRentalOption>(TABLE_OPTIONS[0]);
  const [tableCount, setTableCount] = useState<number>(15);
  
  const [selectedTent, setSelectedTent] = useState<TentRentalOption>(TENT_OPTIONS[0]);
  const [tentCount, setTentCount] = useState<number>(0);
  
  const [layoutStyle, setLayoutStyle] = useState<string>('grid');
  
  const [durationDays, setDurationDays] = useState<number>(1);
  const [startTime, setStartTime] = useState<string>('08:00');
  const [endTime, setEndTime] = useState<string>('18:00');

  const [selectedRegion, setSelectedRegion] = useState<OntarioRegion>(ONTARIO_REGIONS[0]);
  const [hasSetup, setHasSetup] = useState<boolean>(true);
  const [hasPermit, setHasPermit] = useState<boolean>(false);
  const [hasLogistics, setHasLogistics] = useState<boolean>(false);

  // Sync selected chair from external prop
  useEffect(() => {
    const matched = CHAIR_OPTIONS.find(c => c.id === selectedChairId);
    if (matched) {
      setSelectedChair(matched);
    }
  }, [selectedChairId]);

  // Recalculate on any parameters change
  const [breakdown, setBreakdown] = useState({
    subtotalChairs: 0,
    subtotalTables: 0,
    subtotalTents: 0,
    setupFee: 0,
    permitFee: 0,
    logisticsFee: 0,
    subtotal: 0,
    tax: 0,
    total: 0
  });

  const [timingNotes, setTimingNotes] = useState<string[]>([]);

  useEffect(() => {
    // 1. Chairs pricing
    const subtotalChairs = selectedChair.pricePerUnit * chairCount * durationDays;

    // 2. Tables pricing
    const subtotalTables = selectedTable.pricePerUnit * tableCount * durationDays;

    // 3. Tents pricing
    const subtotalTents = selectedTent.pricePerUnit * tentCount * durationDays;

    // 4. Setup Fee: Scale based on counts ($1.10 per chair, $3.00 per table, $75.00 per tent if toggled, min $150)
    const setupFee = hasSetup 
      ? Math.max(150, (chairCount * 1.10) + (tableCount * 3.00) + (tentCount * 75.00)) 
      : 0;

    // 5. Permit Fee: Region's base fee + $150 handling fee if toggled
    const permitFee = hasPermit ? (selectedRegion.avgPermitFee + 150) : 0;

    // 6. Timing surcharges calculation
    let timingSurcharge = 0;
    const notes: string[] = [];

    const [startH, startM] = (startTime || '08:00').split(':').map(Number);
    const [endH, endM] = (endTime || '18:00').split(':').map(Number);
    const startDec = startH + (startM || 0) / 60;
    const endDec = endH + (endM || 0) / 60;

    // Early-start check (start time before 7:00 AM)
    if (startDec < 7) {
      timingSurcharge += 150;
      notes.push('Early-Start Staging Flag: Operations crew dispatch scheduled before 7:00 AM');
    }

    // Overnight or late night tear down check (end time past 10:00 PM / 22:00 or end <= start)
    if (endDec <= startDec || endDec >= 22 || startDec >= 22) {
      timingSurcharge += 225;
      notes.push('Overnight / Late-Night Tear Down Flag: Logistics crew operations scheduled past 10:00 PM');
    }

    setTimingNotes(notes);

    // 7. Logistics Fee: Base volume fee + timing surcharges if toggled
    let logisticsFee = 0;
    if (hasLogistics) {
      const scaleVolume = chairCount + (tableCount * 8) + (tentCount * 50);
      logisticsFee = 450 + (scaleVolume > 300 ? (scaleVolume - 300) * 0.75 : 0) + timingSurcharge;
    } else if (timingSurcharge > 0 && hasSetup) {
      // Apply surcharge to setup logistics if setup is active even if full logistics is unselected
      logisticsFee = timingSurcharge;
    }

    const subtotal = subtotalChairs + subtotalTables + subtotalTents + setupFee + permitFee + logisticsFee;
    const tax = subtotal * 0.13; // Ontario HST (13%)
    const total = subtotal + tax;

    setBreakdown({
      subtotalChairs,
      subtotalTables,
      subtotalTents,
      setupFee,
      permitFee,
      logisticsFee,
      subtotal,
      tax,
      total
    });

    onQuoteCalculated({
      chairId: selectedChair.id,
      chairCount,
      tableId: selectedTable.id,
      tableCount,
      tentId: selectedTent.id,
      tentCount,
      layoutStyle,
      hasSetupAndTearDown: hasSetup,
      hasPermitProcess: hasPermit,
      hasFullLogistics: hasLogistics,
      startTime,
      endTime,
      regionId: selectedRegion.id,
      subtotalChairs,
      subtotalTables,
      subtotalTents,
      setupFee,
      permitFee,
      logisticsFee,
      totalEstimate: total
    });
  }, [selectedChair, chairCount, selectedTable, tableCount, selectedTent, tentCount, layoutStyle, durationDays, startTime, endTime, selectedRegion, hasSetup, hasPermit, hasLogistics]);

  // Preset quick counts
  const quickCounts = [100, 250, 500, 1000];
  const quickTableCounts = [10, 25, 50, 100];

  return (
    <section id="calculator" className="py-20 bg-slate-100 text-slate-900 relative border-b border-slate-200">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(217,119,6,0.02),rgba(255,255,255,0))]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-700 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20 uppercase">
            Interactive Project Planner
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 flex items-center justify-center gap-2">
            <Calculator className="w-8 h-8 text-amber-600" /> Instant Project Planner
          </h2>
          <p className="text-slate-600">
            Select your chairs, tables, and tent options, specify setup logistics requirements, and choose your Ontario region. Receive a comprehensive equipment manifest and tailored logistics proposal.
          </p>
        </div>

        {/* Master Box Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column - Controls (8 cols) */}
          <div className="lg:col-span-7 space-y-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            
            {/* 1. Chair Selection & Quantity */}
            <div className="space-y-4 pb-6 border-b border-slate-100">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase font-mono">
                  Step 1: Select Chair Style & Quantity
                </label>
                <span className="text-sm font-mono font-bold text-amber-600">{chairCount} Chairs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CHAIR_OPTIONS.map((chair) => (
                  <button
                    key={chair.id}
                    onClick={() => setSelectedChair(chair)}
                    className={`text-left p-3 rounded-xl border transition-all flex flex-col justify-between ${
                      selectedChair.id === chair.id
                        ? 'bg-amber-500/10 border-amber-500 text-slate-950 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full mb-1">
                      <span className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded ${
                        selectedChair.id === chair.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 text-slate-600'
                      }`}>
                        {chair.id === 'white-resin' ? 'Padded Resin' : chair.id === 'black-padded' ? 'Comfort Vinyl' : 'Commercial Poly'}
                      </span>
                      {selectedChair.id === chair.id && <Check className="w-3.5 h-3.5 text-amber-600" />}
                    </div>
                    <span className="font-bold text-xs text-slate-900 leading-tight">{chair.name}</span>
                  </button>
                ))}
              </div>

              {/* Chair Quantity Selector */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <div className="flex items-center space-x-3 bg-slate-50 p-1.5 rounded-xl border border-slate-200 flex-grow">
                  <button
                    onClick={() => setChairCount(prev => Math.max(0, prev - 25))}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm"
                    disabled={chairCount <= 0}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1500"
                    step="25"
                    value={chairCount}
                    onChange={(e) => setChairCount(parseInt(e.target.value))}
                    className="flex-grow accent-amber-500 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <button
                    onClick={() => setChairCount(prev => Math.min(5000, prev + 25))}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex gap-1.5 items-center">
                  {[0, 100, 250, 500].map((qty) => (
                    <button
                      key={qty}
                      onClick={() => setChairCount(qty)}
                      className={`text-[10px] font-mono px-2.5 py-2 rounded-lg border transition-colors ${
                        chairCount === qty 
                          ? 'bg-amber-500 text-slate-950 border-amber-600 font-bold shadow-sm' 
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {qty === 0 ? 'None' : qty}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Table Selection & Quantity */}
            <div className="space-y-4 pb-6 border-b border-slate-100">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase font-mono">
                  Step 2: Select Table Style & Quantity
                </label>
                <span className="text-sm font-mono font-bold text-amber-600">{tableCount} Tables</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TABLE_OPTIONS.map((table) => (
                  <button
                    key={table.id}
                    onClick={() => setSelectedTable(table)}
                    className={`text-left p-3 rounded-xl border transition-all flex flex-col justify-between ${
                      selectedTable.id === table.id
                        ? 'bg-amber-500/10 border-amber-500 text-slate-950 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full mb-1">
                      <span className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded ${
                        selectedTable.id === table.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 text-slate-600'
                      }`}>
                        {table.id === 'banquet-round' ? 'Seats 8-10' : table.id === 'trestle-rect' ? 'Seats 6-8' : 'Stand-Up'}
                      </span>
                      {selectedTable.id === table.id && <Check className="w-3.5 h-3.5 text-amber-600" />}
                    </div>
                    <span className="font-bold text-xs text-slate-900 leading-tight">{table.name}</span>
                  </button>
                ))}
              </div>

              {/* Table Quantity Selector */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <div className="flex items-center space-x-3 bg-slate-50 p-1.5 rounded-xl border border-slate-200 flex-grow">
                  <button
                    onClick={() => setTableCount(prev => Math.max(0, prev - 5))}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm"
                    disabled={tableCount <= 0}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="150"
                    step="5"
                    value={tableCount}
                    onChange={(e) => setTableCount(parseInt(e.target.value))}
                    className="flex-grow accent-amber-500 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <button
                    onClick={() => setTableCount(prev => Math.min(500, prev + 5))}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex gap-1.5 items-center">
                  {[0, 10, 25, 50].map((qty) => (
                    <button
                      key={qty}
                      onClick={() => setTableCount(qty)}
                      className={`text-[10px] font-mono px-2.5 py-2 rounded-lg border transition-colors ${
                        tableCount === qty 
                          ? 'bg-amber-500 text-slate-950 border-amber-600 font-bold shadow-sm' 
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {qty === 0 ? 'None' : qty}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Tent Selection & Quantity */}
            <div className="space-y-4 pb-6 border-b border-slate-100">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase font-mono">
                  Step 3: Select Tent Style & Quantity
                </label>
                <span className="text-sm font-mono font-bold text-amber-600">{tentCount} {tentCount === 1 ? 'Tent' : 'Tents'}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                {TENT_OPTIONS.map((tent) => (
                  <button
                    key={tent.id}
                    onClick={() => {
                      setSelectedTent(tent);
                      if (tent.id !== 'none' && tentCount === 0) {
                        setTentCount(1);
                      } else if (tent.id === 'none') {
                        setTentCount(0);
                      }
                    }}
                    className={`text-left p-2.5 rounded-xl border transition-all flex flex-col justify-between ${
                      selectedTent.id === tent.id
                        ? 'bg-amber-500/10 border-amber-500 text-slate-950 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full mb-1">
                      <span className={`text-[9px] font-mono font-semibold px-1 py-0.5 rounded ${
                        selectedTent.id === tent.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 text-slate-600'
                      }`}>
                        {tent.id === 'none' ? 'No Tent' : tent.id === 'canopy-pop' ? 'Compact' : tent.id === 'marquee-large' ? 'Large High-Peak' : 'Commercial'}
                      </span>
                      {selectedTent.id === tent.id && <Check className="w-3 h-3 text-amber-600" />}
                    </div>
                    <span className="font-bold text-[11px] text-slate-900 leading-tight">{tent.name}</span>
                  </button>
                ))}
              </div>

              {/* Tent Quantity Selector */}
              {selectedTent.id !== 'none' && (
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <div className="flex items-center space-x-3 bg-slate-50 p-1.5 rounded-xl border border-slate-200 flex-grow">
                    <button
                      onClick={() => setTentCount(prev => Math.max(0, prev - 1))}
                      className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm"
                      disabled={tentCount <= 0}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="1"
                      value={tentCount}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setTentCount(val);
                        if (val === 0) {
                          setSelectedTent(TENT_OPTIONS[0]); // none
                        }
                      }}
                      className="flex-grow accent-amber-500 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <button
                      onClick={() => setTentCount(prev => Math.min(20, prev + 1))}
                      className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex gap-1.5 items-center">
                    {[0, 1, 2, 4].map((qty) => (
                      <button
                        key={qty}
                        onClick={() => {
                          setTentCount(qty);
                          if (qty === 0) {
                            setSelectedTent(TENT_OPTIONS[0]); // none
                          }
                        }}
                        className={`text-[10px] font-mono px-2.5 py-2 rounded-lg border transition-colors ${
                          tentCount === qty 
                            ? 'bg-amber-500 text-slate-950 border-amber-600 font-bold shadow-sm' 
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {qty === 0 ? 'None' : qty}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Step 4: Choose Chair & Table Layout Style */}
            <div className="space-y-4 pb-6 border-b border-slate-100">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase font-mono">
                  Step 4: Select Seating & Site Plan Layout
                </label>
                <span className="text-xs font-mono font-bold bg-amber-500/10 text-amber-700 border border-amber-500/20 px-2.5 py-1 rounded-lg">
                  {layoutStyle.toUpperCase()}
                </span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'grid', name: 'Classic Grid', desc: 'Linear rows', disabled: tableCount > 0 },
                  { id: 'theater', name: 'Theater Arc', desc: 'Curved arcs', disabled: tableCount > 0 },
                  { id: 'circular', name: 'Concentric Circle', desc: 'Concentric rings', disabled: tableCount > 0 },
                  { id: 'banquet', name: 'Banquet Groups', desc: 'Table groups', disabled: false }
                ].map((style) => (
                  <button
                    key={style.id}
                    disabled={style.disabled}
                    onClick={() => setLayoutStyle(style.id)}
                    className={`text-left p-3 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
                      layoutStyle === style.id
                        ? 'bg-amber-500/10 border-amber-500 text-slate-950 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed'
                    }`}
                    title={style.disabled ? 'Requires no tables selected for empty chair formats.' : ''}
                  >
                    <div className="flex justify-between items-start w-full mb-1">
                      <span className="text-[9px] font-mono font-bold uppercase text-slate-400">
                        {style.id}
                      </span>
                      {layoutStyle === style.id && <Check className="w-3.5 h-3.5 text-amber-600" />}
                    </div>
                    <div className="space-y-0.5">
                      <h5 className="font-bold text-xs text-slate-900 leading-tight">{style.name}</h5>
                      <p className="text-[10px] text-slate-500 leading-tight">{style.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              {tableCount > 0 && (
                <p className="text-[10px] font-mono text-amber-600">
                  ℹ️ Banquet Groups is selected automatically to align with your table count of {tableCount}. Remove tables to enable open field seating layouts.
                </p>
              )}
            </div>

            {/* 5. Rental Duration & Schedule Times */}
            <div className="space-y-4 pb-6 border-b border-slate-100">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase font-mono">
                  Step 5: Rental Duration & Schedule Times
                </label>
                <span className="text-lg font-mono font-extrabold text-amber-600">{durationDays} {durationDays === 1 ? 'Day' : 'Days'}</span>
              </div>

              {/* Duration Days Slider */}
              <div className="flex items-center space-x-3 bg-slate-50 p-2 rounded-xl border border-slate-200 h-[52px]">
                <button
                  onClick={() => setDurationDays(prev => Math.max(1, prev - 1))}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm cursor-pointer"
                  disabled={durationDays <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min="1"
                  max="14"
                  value={durationDays}
                  onChange={(e) => setDurationDays(parseInt(e.target.value))}
                  className="flex-grow accent-amber-500 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <button
                  onClick={() => setDurationDays(prev => Math.min(14, prev + 1))}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600 shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Start Time and End Time Inputs */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-slate-600 font-semibold uppercase flex items-center gap-1">
                    <Sun className="w-3.5 h-3.5 text-amber-500" /> Start Time
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-slate-600 font-semibold uppercase flex items-center gap-1">
                    <Moon className="w-3.5 h-3.5 text-indigo-500" /> End Time
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Timing Surcharge Alerts */}
              {timingNotes.length > 0 && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 space-y-1.5 text-xs text-amber-900">
                  <div className="flex items-center gap-1.5 font-mono font-bold text-[11px] text-amber-700">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    Logistics Surcharge Auto-Applied:
                  </div>
                  <ul className="space-y-1 pl-5 list-disc text-[11px]">
                    {timingNotes.map((note, idx) => (
                      <li key={idx} className="leading-snug">{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="text-[10px] font-mono text-slate-500">Multi-day discounts & off-hours crew dispatch rules calculated automatically.</p>
            </div>

            {/* 6. Ontario Region Selection */}
            <div className="space-y-4 pb-6 border-b border-slate-100 pt-2">
              <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase font-mono flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-600" /> Step 6: Select Ontario Region
              </label>
              <div className="relative">
                <select
                  value={selectedRegion.id}
                  onChange={(e) => {
                    const matched = ONTARIO_REGIONS.find(r => r.id === e.target.value);
                    if (matched) setSelectedRegion(matched);
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm font-medium focus:outline-none focus:border-amber-500 transition-colors cursor-pointer appearance-none shadow-sm"
                >
                  {ONTARIO_REGIONS.map((region) => (
                    <option key={region.id} value={region.id} className="bg-white text-slate-900">
                      {region.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
                  ▼
                </div>
              </div>

              {/* Regional Permit Context Info Box */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRegion.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-amber-700 font-semibold uppercase tracking-wider text-[10px] font-mono">
                    <Info className="w-3.5 h-3.5" /> Regional Permit Details
                  </div>
                  <p className="leading-relaxed text-[11px]">{selectedRegion.municipalNotes}</p>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200 font-mono text-[10px] text-slate-500">
                    <div>Filing Clearance: <span className="text-slate-900 font-bold">Full Municipal Liaison</span></div>
                    <div>Recommended Permit Lead-Time: <span className="text-slate-900 font-bold">{selectedRegion.permitLeadTimeDays} Days</span></div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 7. Operations & Logistics Options */}
            <div className="space-y-4 pt-2">
              <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase font-mono">
                Step 7: Logistics & Operations Support
              </label>

              <div className="space-y-3">
                {/* Setup Option */}
                <div 
                  onClick={() => setHasSetup(!hasSetup)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    hasSetup ? 'bg-amber-500/5 border-amber-500/50 shadow-sm' : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex gap-3 items-start">
                    <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                      hasSetup ? 'bg-amber-500 border-amber-600 text-slate-950' : 'border-slate-300 text-transparent bg-white'
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Professional Setup & Tear-down</h4>
                      <p className="text-xs text-slate-600 mt-1">Crews layout and anchor chairs, tables, and tents complying with safety layout codes.</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">Crew Deployment</span>
                </div>

                {/* Permit Option */}
                <div 
                  onClick={() => setHasPermit(!hasPermit)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    hasPermit ? 'bg-amber-500/5 border-amber-500/50 shadow-sm' : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex gap-3 items-start">
                    <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                      hasPermit ? 'bg-amber-500 border-amber-600 text-slate-950' : 'border-slate-300 text-transparent bg-white'
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Full Permit & Compliance Acquisition</h4>
                      <p className="text-xs text-slate-600 mt-1">We interact with {selectedRegion.name} city hall and secure safety documents.</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">Municipal Liaison</span>
                </div>

                {/* Full Logistics Option */}
                <div 
                  onClick={() => setHasLogistics(!hasLogistics)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    hasLogistics ? 'bg-amber-500/5 border-amber-500/50 shadow-sm' : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex gap-3 items-start">
                    <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                      hasLogistics ? 'bg-amber-500 border-amber-600 text-slate-950' : 'border-slate-300 text-transparent bg-white'
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Full-Scale Site & Logistics Management</h4>
                      <p className="text-xs text-slate-600 mt-1">Ground survey, site seating drafting, safety exit pathways, dedicated supervisor.</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">Dedicated Supervisor</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Equipment & Logistics Manifest Summary (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl relative h-fit shadow-md">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-amber-600" /> Equipment & Logistics Manifest
                </h3>
                <span className="text-[10px] font-mono uppercase bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded font-bold">
                  Active Specification
                </span>
              </div>

              {/* Specification Lines */}
              <div className="space-y-3 text-xs text-slate-600 font-mono">
                {chairCount > 0 && (
                  <>
                    <div className="flex justify-between items-start gap-4">
                      <span className="text-slate-500">Chair Model:</span>
                      <span className="text-right text-slate-900 font-sans font-semibold">{selectedChair.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Chair Qty:</span>
                      <span className="text-slate-900 font-bold">{chairCount} Units</span>
                    </div>
                  </>
                )}
                {tableCount > 0 && (
                  <>
                    <div className="flex justify-between items-start gap-4 pt-1 border-t border-slate-100">
                      <span className="text-slate-500">Table Model:</span>
                      <span className="text-right text-slate-900 font-sans font-semibold">{selectedTable.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Table Qty:</span>
                      <span className="text-slate-900 font-bold">{tableCount} Units</span>
                    </div>
                  </>
                )}
                {tentCount > 0 && selectedTent.id !== 'none' && (
                  <>
                    <div className="flex justify-between items-start gap-4 pt-1 border-t border-slate-100">
                      <span className="text-slate-500">Tent Model:</span>
                      <span className="text-right text-slate-900 font-sans font-semibold">{selectedTent.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Tent Qty:</span>
                      <span className="text-slate-900 font-bold">{tentCount} Units</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between pt-1 border-t border-slate-100">
                  <span className="text-slate-500">Duration:</span>
                  <span className="text-slate-900 font-bold">{durationDays} Day(s)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Operating Window:</span>
                  <span className="text-slate-900 font-bold">{startTime} — {endTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Target Region:</span>
                  <span className="text-right text-slate-900 font-sans font-semibold">{selectedRegion.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Layout Format:</span>
                  <span className="text-right text-amber-700 font-sans font-semibold capitalize">{layoutStyle} Alignment</span>
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Service Capabilities Breakdown */}
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                  Logistics & Service Scope
                </span>

                <div className="space-y-2.5 text-xs">
                  <div className={`flex items-center justify-between p-2.5 rounded-xl border ${
                    hasSetup ? 'bg-amber-500/10 border-amber-500/30 text-slate-900' : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    <span className="font-medium">Setup & Tear-Down Crew</span>
                    <span className="font-mono text-[10px] font-bold">{hasSetup ? 'INCLUDED' : 'NOT REQUESTED'}</span>
                  </div>

                  <div className={`flex items-center justify-between p-2.5 rounded-xl border ${
                    hasPermit ? 'bg-amber-500/10 border-amber-500/30 text-slate-900' : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    <span className="font-medium">Municipal Permit Acquisition</span>
                    <span className="font-mono text-[10px] font-bold">{hasPermit ? 'INCLUDED' : 'NOT REQUESTED'}</span>
                  </div>

                  <div className={`flex items-center justify-between p-2.5 rounded-xl border ${
                    hasLogistics ? 'bg-amber-500/10 border-amber-500/30 text-slate-900' : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    <span className="font-medium">Full Site & Logistics Management</span>
                    <span className="font-mono text-[10px] font-bold">{hasLogistics ? 'INCLUDED' : 'NOT REQUESTED'}</span>
                  </div>
                </div>
              </div>

              {/* Custom Quote Notice Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs">
                  <Clock className="w-4 h-4 text-amber-600" /> Fast Turnaround Guarantee
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Our Ontario logistics desk reviews equipment availability, route transit, and safety compliance to deliver a comprehensive formal quotation within 4 business hours.
                </p>
              </div>

              {/* Lead-Time Warning indicator */}
              {hasPermit && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-[11px] text-slate-700 flex items-start gap-2 shadow-sm">
                  <span className="text-amber-600 font-bold mt-0.5">⚠️</span>
                  <span>
                    Note: Municipal approvals in <strong>{selectedRegion.name}</strong> require about <strong>{selectedRegion.permitLeadTimeDays} days</strong> of advance notice. Book early!
                  </span>
                </div>
              )}
            </div>

            {/* Launch Action */}
            <div className="pt-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onProceedToBooking}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 hover:text-white font-bold py-4 px-6 rounded-2xl shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors text-base"
              >
                Proceed to Submit Inquiry
                <span className="text-lg">→</span>
              </motion.button>
              <p className="text-center text-[10px] text-slate-400 mt-3 font-mono">
                Logistics review begins immediately upon submission.
              </p>
            </div>

          </div>

        </div>

        {/* Interactive Site Map Component */}
        <div className="mt-12">
          <InteractiveSiteMap
            chairCount={chairCount}
            chairId={selectedChair.id}
            tableCount={tableCount}
            tableId={selectedTable.id}
            tentCount={tentCount}
            tentId={selectedTent.id}
            layout={layoutStyle as any}
            onLayoutChange={(newLayout) => setLayoutStyle(newLayout)}
          />
        </div>

      </div>
    </section>
  );
}
