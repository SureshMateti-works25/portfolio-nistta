import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SolutionsSection } from './components/SolutionsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ServicesSection } from './components/ServicesSection';
import { ApplicationsGallery } from './components/ApplicationsGallery';
import { TechStackSection } from './components/TechStackSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AppDetailModal } from './components/AppDetailModal';
import { CostEstimatorModal } from './components/CostEstimatorModal';
import { QuickSearchModal } from './components/QuickSearchModal';
import { EmailFlyerModal } from './components/EmailFlyerModal';
import { applicationsData } from './data/applicationsData';
import { CheckCircle2, X } from 'lucide-react';
import './App.css';

const PortfolioContent: React.FC = () => {

  // Modals & Navigation state
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [isFlyerOpen, setIsFlyerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedIndustryFilter, setSelectedIndustryFilter] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Global keydown for Search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectIndustry = (indId: string) => {
    setSelectedIndustryFilter(indId);
    handleNavigate('applications');
  };

  const handleSelectApp = (appId: string) => {
    setSelectedAppId(appId);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const selectedApp = applicationsData.find(a => a.id === selectedAppId) || null;

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-indigo-500 selection:text-white">
      
      {/* GLOBAL NAVBAR */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
        onOpenFlyer={() => setIsFlyerOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* MAIN CONTENT LANDMARKS */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <Hero
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          onOpenFlyer={() => setIsFlyerOpen(true)}
          onNavigate={handleNavigate}
          onSelectApp={handleSelectApp}
        />

        {/* GROUP 1: SOLUTIONS SECTION */}
        <SolutionsSection
          onSelectApp={handleSelectApp}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
        />

        {/* GROUP 2: INDUSTRIES SECTION (15+ DOMAINS) */}
        <IndustriesSection
          onSelectIndustry={handleSelectIndustry}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
        />

        {/* GROUP 3: SERVICES SECTION (WEB, APP, MOBILE, AI) */}
        <ServicesSection
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* APPLICATIONS PORTFOLIO GALLERY */}
        <ApplicationsGallery
          onSelectApp={handleSelectApp}
          selectedIndustryFilter={selectedIndustryFilter}
          onClearIndustryFilter={() => setSelectedIndustryFilter(null)}
        />

        {/* TECH STACK & ENGINEERING ARSENAL */}
        <TechStackSection />

        {/* ABOUT NISTTA & COMPANY CULTURE */}
        <AboutSection
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* CLIENT TESTIMONIALS & RESULTS */}
        <TestimonialsSection />

        {/* CONTACT & RFP FORM */}
        <ContactSection onSuccessToast={showToast} />

      </main>

      {/* FOOTER */}
      <Footer
        onNavigate={handleNavigate}
        onSelectIndustry={handleSelectIndustry}
      />

      {/* MODAL 1: APPLICATION DEEP DIVE ARCHITECTURE MODAL */}
      <AppDetailModal
        app={selectedApp}
        onClose={() => setSelectedAppId(null)}
        onOpenEstimator={() => {
          setSelectedAppId(null);
          setIsEstimatorOpen(true);
        }}
      />

      {/* MODAL 2: INTERACTIVE COST & SOW ESTIMATOR */}
      <CostEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onSuccessToast={showToast}
      />

      {/* MODAL 3: QUICK SEARCH MODAL */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectApp={handleSelectApp}
        onSelectIndustry={handleSelectIndustry}
        onNavigate={handleNavigate}
      />

      {/* MODAL 4: ENTERPRISE DIGITAL FLYER & EMAIL STUDIO */}
      <EmailFlyerModal
        isOpen={isFlyerOpen}
        onClose={() => setIsFlyerOpen(false)}
        onSuccessToast={showToast}
      />

      {/* FLOATING SUCCESS TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-4 rounded-2xl bg-slate-900 border border-emerald-500/40 text-white shadow-2xl flex items-start gap-3 backdrop-blur-xl animate-fade-in">
          <div className="p-1.5 rounded-full bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs leading-relaxed font-medium">
            {toastMessage}
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
