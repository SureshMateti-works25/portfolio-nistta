import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  ShieldCheck, 
  Code2
} from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectIndustry: (indId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectIndustry }) => {
  const { theme } = useTheme();

  return (
    <footer className={`border-t transition-colors ${
      theme === 'light' 
        ? 'bg-slate-50 border-slate-200 text-slate-700' 
        : 'bg-slate-950 border-white/10 text-slate-300'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* BRAND COLUMN (2 COLS ON LARGE SCREENS) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <span className="font-extrabold text-white text-xl">N</span>
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  nistta
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                  Engineering Digital Ecosystems
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed max-w-sm">
              Nistta is an enterprise software engineering studio and AI innovation partner. We build domain-first web platforms, native mobile applications, and intelligent agentic workflows across 15+ specialized industries.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5" />
                HIPAA & SOC-2 Ready
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold text-[11px]">
                <Code2 className="w-3.5 h-3.5" />
                Next.js & Flutter
              </span>
            </div>

            {/* NEWSLETTER */}
            <div className="pt-4 max-w-sm">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Engineering & Domain Insights Newsletter
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="name@company.com"
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    theme === 'light'
                      ? 'bg-white border-slate-300 text-slate-800'
                      : 'bg-white/5 border-white/10 text-white'
                  }`}
                />
                <button
                  type="button"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shrink-0"
                >
                  Join
                </button>
              </div>
            </div>

          </div>

          {/* SOLUTIONS COLUMN */}
          <div>
            <h4 className={`text-xs font-bold uppercase tracking-wider mb-4 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'HealthSync Enterprise', id: 'solutions' },
                { name: 'PropNex & LivingSuite', id: 'solutions' },
                { name: 'FleetFlow & GasConnect', id: 'solutions' },
                { name: 'GlowCraft & StudioOS', id: 'solutions' },
                { name: 'RetailBreeze & CafePOS', id: 'solutions' },
                { name: 'EduSphere Campus OS', id: 'solutions' },
                { name: 'Enterprise AI Foundry', id: 'solutions' }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-indigo-400 transition-colors text-left"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* INDUSTRIES COLUMN */}
          <div>
            <h4 className={`text-xs font-bold uppercase tracking-wider mb-4 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Industries (15+)
            </h4>
            <ul className="space-y-1.5 text-xs">
              {[
                { name: 'Hospital Management', id: 'hospital-management' },
                { name: 'Clinic Management', id: 'clinic-management' },
                { name: 'Clinical Applications', id: 'clinical-applications' },
                { name: 'Patient Engagement', id: 'patient-engagement' },
                { name: 'Real Estate Portals', id: 'real-estate' },
                { name: 'Property Dealers CRM', id: 'property-dealers' },
                { name: 'Constructions & Civil', id: 'constructions' },
                { name: 'Housing Society OS', id: 'housing-society-management' },
                { name: 'Salons & Hair Studios', id: 'saloon' },
                { name: 'Nail Studios', id: 'nail-studio' },
                { name: 'Gym & Fitness', id: 'gym' },
                { name: 'Cafe & Bistro POS', id: 'cafe' },
                { name: 'Grocery & Commerce', id: 'grocery' },
                { name: 'Gas Distribution', id: 'gas-distribution' },
                { name: 'Transport Agency TMS', id: 'transport-agency' },
                { name: 'School Management', id: 'school-management' }
              ].map((ind, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => onSelectIndustry(ind.id)}
                    className="hover:text-indigo-400 transition-colors text-left truncate max-w-full"
                  >
                    {ind.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES & COMPANY */}
          <div>
            <h4 className={`text-xs font-bold uppercase tracking-wider mb-4 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Services & Studio
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Website Development', id: 'services' },
                { name: 'Application Development', id: 'services' },
                { name: 'Mobile App Development', id: 'services' },
                { name: 'AI Services & Agents', id: 'services' },
                { name: 'Cloud & DevOps Architecture', id: 'services' },
                { name: 'Company & Culture', id: 'about' },
                { name: 'Case Studies Gallery', id: 'applications' },
                { name: 'Schedule Discovery Call', id: 'contact' }
              ].map((srv, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => onNavigate(srv.id)}
                    className="hover:text-indigo-400 transition-colors text-left"
                  >
                    {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT & LEGAL BAR */}
        <div className="mt-14 pt-8 border-t border-slate-700/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            &copy; {new Date().getFullYear()} Nistta Technologies Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }} className="hover:text-indigo-400 transition-colors">
              Privacy & HIPAA Safeguards
            </a>
            <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }} className="hover:text-indigo-400 transition-colors">
              Terms of Engagement
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }} className="hover:text-indigo-400 transition-colors">
              Security Whitepaper
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
