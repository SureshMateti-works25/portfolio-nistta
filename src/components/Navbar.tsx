import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Building2, 
  Search, 
  Sun, 
  Moon, 
  Zap, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Smartphone, 
  Globe, 
  Cpu, 
  Calculator,
  Mail,
  ShieldCheck,
  Stethoscope,
  Scissors,
  Coffee,
  Truck,
  GraduationCap
} from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenEstimator: () => void;
  onOpenFlyer: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenEstimator, onOpenFlyer, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | 'services' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    onNavigate(id);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? theme === 'light' 
            ? 'bg-white/90 shadow-md backdrop-blur-md border-b border-slate-200/80 py-3' 
            : 'bg-slate-950/85 shadow-2xl backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <a 
            href="#hero" 
            onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg p-1"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform duration-200">
              <span className="font-extrabold text-white text-xl tracking-tight">N</span>
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                nistta
              </span>
              <span className={`text-[10px] font-semibold tracking-widest uppercase ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                Digital Products & AI
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary">
            
            {/* SOLUTIONS DROPDOWN */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('solutions')}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  theme === 'light' 
                    ? 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100' 
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={activeDropdown === 'solutions'}
              >
                Solutions
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'solutions' && (
                <div 
                  className={`absolute top-full left-0 w-80 p-3 rounded-2xl shadow-2xl transition-all border backdrop-blur-xl ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200 shadow-slate-300/50' 
                      : 'bg-slate-900/95 border-white/10 shadow-black/80'
                  }`}
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 px-3 py-1 mb-1">
                    Turnkey Enterprise Suites
                  </div>
                  <div className="space-y-1">
                    {[
                      { name: 'HealthSync Enterprise', desc: 'Hospital, Clinic & Patient Portal', icon: Stethoscope, id: 'solutions' },
                      { name: 'PropNex & LivingSuite', desc: 'Real Estate, Brokers & Housing Society', icon: Building2, id: 'solutions' },
                      { name: 'FleetFlow & GasConnect', desc: 'Transport TMS & Cylinder Distribution', icon: Truck, id: 'solutions' },
                      { name: 'GlowCraft & StudioOS', desc: 'Salons, Nail Boutiques & Gym Clubs', icon: Scissors, id: 'solutions' },
                      { name: 'RetailBreeze & CafePOS', desc: 'QR Dining, KDS & Supermart Quick Commerce', icon: Coffee, id: 'solutions' },
                      { name: 'EduSphere Campus OS', desc: 'K-12 School Administration & Parent App', icon: GraduationCap, id: 'solutions' }
                    ].map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl transition-all ${
                            theme === 'light' ? 'hover:bg-indigo-50/80' : 'hover:bg-white/5'
                          }`}
                        >
                          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className={`text-xs font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                              {item.name}
                            </div>
                            <div className={`text-[11px] ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                              {item.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* INDUSTRIES MEGA MENU */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('industries')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('industries')}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  theme === 'light' 
                    ? 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100' 
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={activeDropdown === 'industries'}
              >
                Industries
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'industries' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'industries' && (
                <div 
                  className={`absolute top-full -left-20 w-[640px] p-5 rounded-2xl shadow-2xl transition-all border backdrop-blur-xl ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200 shadow-slate-300/50' 
                      : 'bg-slate-900/95 border-white/10 shadow-black/80'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 mb-2 px-2">
                        Healthcare & Living
                      </div>
                      <div className="space-y-1">
                        {[
                          { name: 'Hospital Management', icon: '🏥' },
                          { name: 'Clinic Management', icon: '🩺' },
                          { name: 'Clinical Applications & Labs', icon: '🔬' },
                          { name: 'Patient Engagement & Telehealth', icon: '📱' },
                          { name: 'Real Estate & Builders', icon: '🏢' },
                          { name: 'Property Dealers & Brokers', icon: '🤝' },
                          { name: 'Constructions & Civil', icon: '🏗️' },
                          { name: 'Housing Society Management', icon: '🏘️' }
                        ].map((ind, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleNavClick('industries')}
                            className={`w-full text-left flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                              theme === 'light' 
                                ? 'text-slate-700 hover:text-indigo-600 hover:bg-indigo-50' 
                                : 'text-slate-300 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            <span>{ind.icon}</span>
                            <span>{ind.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 mb-2 px-2">
                        Lifestyle, Commerce & Utilities
                      </div>
                      <div className="space-y-1">
                        {[
                          { name: 'Saloon & Hair Studios', icon: '💇' },
                          { name: 'Nail Studios & Aesthetic', icon: '💅' },
                          { name: 'Gym & Fitness Centers', icon: '🏋️' },
                          { name: 'Cafe & Specialty Bistros', icon: '☕' },
                          { name: 'Grocery & Quick Commerce', icon: '🛒' },
                          { name: 'Gas Distribution & Logistics', icon: '🔥' },
                          { name: 'Transport Agency & Freight', icon: '🚛' },
                          { name: 'School & Campus Management', icon: '🎓' }
                        ].map((ind, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleNavClick('industries')}
                            className={`w-full text-left flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                              theme === 'light' 
                                ? 'text-slate-700 hover:text-indigo-600 hover:bg-indigo-50' 
                                : 'text-slate-300 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            <span>{ind.icon}</span>
                            <span>{ind.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* SERVICES */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('services')}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  theme === 'light' 
                    ? 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100' 
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={activeDropdown === 'services'}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'services' && (
                <div 
                  className={`absolute top-full left-0 w-72 p-3 rounded-2xl shadow-2xl transition-all border backdrop-blur-xl ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200 shadow-slate-300/50' 
                      : 'bg-slate-900/95 border-white/10 shadow-black/80'
                  }`}
                >
                  <div className="space-y-1">
                    {[
                      { name: 'Website Development', desc: 'Next.js, Jamstack, WebGL', icon: Globe },
                      { name: 'Application Development', desc: 'Cloud SaaS, Microservices, ERP', icon: Layers },
                      { name: 'Mobile App Development', desc: 'iOS, Android, Flutter Native', icon: Smartphone },
                      { name: 'AI Services & Agents', desc: 'Custom LLMs, Vision, RAG', icon: Cpu },
                      { name: 'Cloud & DevOps Architecture', desc: 'Kubernetes, AWS, HIPAA/SOC-2', icon: ShieldCheck }
                    ].map((srv, i) => {
                      const Icon = srv.icon;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleNavClick('services')}
                          className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl transition-all ${
                            theme === 'light' ? 'hover:bg-indigo-50/80' : 'hover:bg-white/5'
                          }`}
                        >
                          <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className={`text-xs font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                              {srv.name}
                            </div>
                            <div className={`text-[11px] ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                              {srv.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* APPLICATIONS LINK */}
            <button
              type="button"
              onClick={() => handleNavClick('applications')}
              className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                theme === 'light' 
                  ? 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Applications
            </button>

            {/* ABOUT */}
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                theme === 'light' 
                  ? 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Company
            </button>

            {/* ESTIMATOR CTA */}
            <button
              type="button"
              onClick={onOpenEstimator}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/40 hover:bg-amber-500/30 transition-all shadow-sm"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Estimator</span>
            </button>

            {/* DIGITAL FLYER CTA */}
            <button
              type="button"
              onClick={onOpenFlyer}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 text-emerald-400 border border-emerald-500/35 hover:bg-emerald-500/25 transition-all shadow-sm"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Flyer</span>
            </button>
          </nav>

          {/* ACTIONS & CONTROLS */}
          <div className="flex items-center gap-2">
            
            {/* SEARCH BUTTON */}
            <button
              type="button"
              onClick={onOpenSearch}
              className={`p-2.5 rounded-xl border transition-all ${
                theme === 'light'
                  ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
              title="Search Solutions, Industries & Apps (Ctrl + K)"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* THEME TOGGLE */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl border transition-all flex items-center justify-center ${
                theme === 'light'
                  ? 'bg-slate-100 border-slate-200 text-amber-600 hover:bg-slate-200'
                  : theme === 'cyber'
                  ? 'bg-purple-900/40 border-purple-500/40 text-purple-300 hover:bg-purple-900/60 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                  : 'bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10 hover:text-white'
              }`}
              title={`Switch Theme (Current: ${theme})`}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <Sun className="w-4 h-4" />
              ) : theme === 'cyber' ? (
                <Zap className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* TALK TO US BUTTON */}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs tracking-wide uppercase bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Build With Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* MOBILE MENU TOGGLE */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl border lg:hidden transition-all ${
                theme === 'light'
                  ? 'bg-slate-100 border-slate-200 text-slate-800'
                  : 'bg-white/5 border-white/10 text-slate-200'
              }`}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE FULLSCREEN MENU OVERLAY */}
      {mobileMenuOpen && (
        <div 
          className={`lg:hidden fixed inset-x-0 top-[73px] bottom-0 p-6 overflow-y-auto backdrop-blur-2xl transition-all border-t ${
            theme === 'light' 
              ? 'bg-white/98 border-slate-200 text-slate-900' 
              : 'bg-slate-950/98 border-white/10 text-white'
          }`}
        >
          <div className="space-y-4">
            
            <div className="p-3 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-indigo-400">Plan Your Software</div>
                <div className="text-xs opacity-80">Calculate custom build costs</div>
              </div>
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenEstimator(); }}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold shadow"
              >
                Estimate
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-emerald-400">Share Nistta Flyer</div>
                <div className="text-xs opacity-80">HTML Email &amp; Capabilities Deck</div>
              </div>
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenFlyer(); }}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow"
              >
                Open Flyer
              </button>
            </div>

            <div className="space-y-1">
              {[
                { label: 'Enterprise Solutions', id: 'solutions', icon: Sparkles },
                { label: 'Industry Domains (15+)', id: 'industries', icon: Building2 },
                { label: 'Services & Tech Stack', id: 'services', icon: Layers },
                { label: 'Portfolio Applications', id: 'applications', icon: Globe },
                { label: 'About Nistta', id: 'about', icon: ShieldCheck },
                { label: 'Contact & RFP', id: 'contact', icon: ArrowRight }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left font-bold text-sm transition-colors ${
                      theme === 'light' ? 'hover:bg-slate-100 text-slate-800' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-indigo-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-700/30">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full py-3.5 rounded-xl font-bold text-center text-sm bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white shadow-xl"
              >
                Schedule Engineering Consultation
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};
