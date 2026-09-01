import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import AdminPortal from './components/AdminPortal';
import Footer from './components/Footer';
import { INITIAL_INQUIRIES } from './data';
import { BookingInquiry, InquiryStatus } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showAdmin, setShowAdmin] = useState(false);
  const [selectedChairId, setSelectedChairId] = useState('white-fan-back');
  
  // Database State - initialized from LocalStorage or INITIAL_INQUIRIES
  const [inquiries, setInquiries] = useState<BookingInquiry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('oer_bookings');
    if (stored) {
      try {
        setInquiries(JSON.parse(stored));
      } catch (e) {
        setInquiries(INITIAL_INQUIRIES);
      }
    } else {
      setInquiries(INITIAL_INQUIRIES);
      localStorage.setItem('oer_bookings', JSON.stringify(INITIAL_INQUIRIES));
    }

    const handleHash = () => {
      if (window.location.hash === '#admin' || window.location.hash === '#owner') {
        setShowAdmin(true);
      } else {
        setShowAdmin(false);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Update localStorage helper
  const saveToStorage = (updatedList: BookingInquiry[]) => {
    setInquiries(updatedList);
    localStorage.setItem('oer_bookings', JSON.stringify(updatedList));
  };

  // Handlers for section navigation
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    setShowAdmin(false);
    
    // Smooth scroll support
    const targetElement = document.getElementById(sectionId === 'home' ? 'root' : sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handler: When user clicks "Select & Inquire" from services catalog
  const handleSelectChairFromCatalog = (chairId: string) => {
    setSelectedChairId(chairId);
    handleNavigate('booking-section');
  };

  // Handler: Submission of brand new lead
  const handleNewInquiry = (leadData: Omit<BookingInquiry, 'id' | 'status' | 'createdAt'>) => {
    const newLead: BookingInquiry = {
      ...leadData,
      id: `OER-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    const updated = [newLead, ...inquiries];
    saveToStorage(updated);
  };

  // Handlers for Admin Dashboard Actions
  const handleUpdateStatus = (id: string, newStatus: InquiryStatus) => {
    const updated = inquiries.map(item => 
      item.id === id ? { ...item, status: newStatus } : item
    );
    saveToStorage(updated);
  };

  const handleUpdateNotes = (id: string, newNotes: string) => {
    const updated = inquiries.map(item => 
      item.id === id ? { ...item, adminNotes: newNotes } : item
    );
    saveToStorage(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(item => item.id !== id);
    saveToStorage(updated);
  };

  const handleAddSampleLead = () => {
    const sampleNames = ['Arthur Pendelton', 'Clara Henderson', 'Vikas Patel', 'Danielle Moreau'];
    const sampleEmails = ['arthur.p@eventsontario.ca', 'clara.h@hamiltonweddings.ca', 'vik@patelconsulting.com', 'danielle.m@niagaragala.ca'];
    const samplePhones = ['416-555-0104', '905-555-8833', '519-555-4322', '905-555-9011'];
    const sampleLocations = ['High Park, Toronto', 'Dundurn Castle, Hamilton', 'Victoria Park, London', 'Queenston Heights, Niagara'];
    const sampleRegions = ['gta', 'golden-horseshoe', 'southwestern', 'golden-horseshoe'];
    const sampleChairs = ['black-padded', 'classic-poly'];
    
    const index = Math.floor(Math.random() * sampleNames.length);
    const randomChairId = sampleChairs[Math.floor(Math.random() * sampleChairs.length)];
    const randomChairCount = [120, 300, 650, 1500][Math.floor(Math.random() * 4)];
    const randomRegionId = sampleRegions[index];
    
    const isSetup = Math.random() > 0.3;
    const isPermit = Math.random() > 0.5;
    const isLogistics = Math.random() > 0.5;

    // Fast calculation mapping
    const basePrice = randomChairId === 'black-padded' ? 3.25 : 1.85;
    const chairsCost = basePrice * randomChairCount;
    const setupCost = isSetup ? Math.max(150, randomChairCount * 1.10) : 0;
    const permitCost = isPermit ? 450 : 0;
    const logisticsCost = isLogistics ? 450 : 0;
    const total = (chairsCost + setupCost + permitCost + logisticsCost) * 1.13;

    const tableCountVal = Math.random() > 0.5 ? Math.floor(5 + Math.random() * 20) : 0;
    const layoutStyleVal = tableCountVal > 0 ? 'banquet' : 'grid';

    const mockLead: BookingInquiry = {
      id: `OER-${Math.floor(100000 + Math.random() * 900000)}`,
      clientName: sampleNames[index],
      clientEmail: sampleEmails[index],
      clientPhone: samplePhones[index],
      eventDate: `2026-09-${Math.floor(10 + Math.random() * 18)}`,
      eventLocation: sampleLocations[index],
      regionId: randomRegionId,
      chairId: randomChairId,
      chairCount: randomChairCount,
      tableId: 'round-banquet',
      tableCount: tableCountVal,
      tentId: Math.random() > 0.7 ? 'marquee-tent-20x40' : 'none',
      tentCount: Math.random() > 0.7 ? 1 : 0,
      layoutStyle: layoutStyleVal,
      hasSetupAndTearDown: isSetup,
      hasPermitProcess: isPermit,
      hasFullLogistics: isLogistics,
      estimatedTotal: total,
      specialInstructions: 'Trial inquiry for event equipment & setup.',
      status: 'pending',
      createdAt: new Date().toISOString(),
      adminNotes: 'Sample lead created from Owner Portal.'
    };

    const updated = [mockLead, ...inquiries];
    saveToStorage(updated);
    alert('Simulated inquiry added! Review it in the "Pending Review" tab.');
  };

  const handleResetChair = () => {
    setSelectedChairId('white-resin');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col justify-between">
      
      {/* Upper Navigation Header */}
      <Navbar 
        onNavigate={handleNavigate} 
        activeSection={activeSection}
      />

      {/* Main Container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {!showAdmin ? (
            <motion.div
              key="client-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Alert Ribbon */}
              <div className="bg-[#0F294A] text-white px-4 py-2 text-center text-xs font-mono font-medium tracking-wider flex items-center justify-center gap-2 uppercase select-none border-b border-white/10 shadow-xs">
                <Sparkles className="w-4 h-4 text-white/90" />
                <span>Ontario 2026 Event Season: Turnkey Chairs, Tables, Flame-Tested Canopies & Permits</span>
                <ArrowRight className="w-3.5 h-3.5 hidden sm:inline text-white/80" />
              </div>

              {/* Hero Stage */}
              <Hero onStartPlanning={() => handleNavigate('booking-section')} />

              {/* About Section */}
              <About onStartInquiry={() => handleNavigate('booking-section')} />

              {/* Services & Chairs Directory */}
              <Services onSelectChair={handleSelectChairFromCatalog} />

              {/* Direct Inquiry & Booking Form */}
              <BookingForm 
                selectedChairId={selectedChairId}
                onSubmitInquiry={handleNewInquiry}
                onReset={handleResetChair}
              />
            </motion.div>
          ) : (
            <motion.div
              key="admin-portal"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              {/* Internal warning banner */}
              <div className="bg-slate-100 border-b border-slate-200 text-amber-700 px-4 py-2.5 text-center text-[11px] font-mono font-semibold flex items-center justify-center gap-1.5 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                Authorized Access Only • Ontario Fleet & Dispatch Management
              </div>

              {/* Core Owner Lead Manager Dashboard */}
              <AdminPortal 
                inquiries={inquiries}
                onUpdateStatus={handleUpdateStatus}
                onUpdateNotes={handleUpdateNotes}
                onDeleteInquiry={handleDeleteInquiry}
                onAddSampleLead={handleAddSampleLead}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Corporate legal footer */}
      <Footer />

    </div>
  );
}
