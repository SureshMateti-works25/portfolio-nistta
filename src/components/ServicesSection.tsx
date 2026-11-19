import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { servicesData } from '../data/servicesData';
import { 
  Globe, 
  Layers, 
  Smartphone, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  Terminal,
  Zap
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenEstimator: () => void;
  onNavigate: (sectionId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenEstimator, onNavigate }) => {
  const { theme } = useTheme();
  const [activeServiceId, setActiveServiceId] = useState<string>(servicesData[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return Globe;
      case 'Layers': return Layers;
      case 'Smartphone': return Smartphone;
      case 'Cpu': return Cpu;
      case 'Cloud': return ShieldCheck;
      default: return Code2;
    }
  };

  const activeService = servicesData.find(s => s.id === activeServiceId) || servicesData[0];
  const ActiveIcon = getIcon(activeService.iconName);

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Code2 className="w-3.5 h-3.5" />
            <span>Group 03 &bull; Engineering Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Next-Gen Software Engineering <br />
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Built For Enterprise Demands
            </span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            From sub-second web platforms to multi-tenant cloud backends, native mobile ecosystems, and agentic AI systems — we build end-to-end with precision.
          </p>
        </div>

        {/* SERVICE SELECTION TABS */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-12">
          {servicesData.map((srv) => {
            const Icon = getIcon(srv.iconName);
            const isSelected = srv.id === activeServiceId;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => setActiveServiceId(srv.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl shadow-indigo-600/25 scale-[1.02] border-transparent'
                    : theme === 'light'
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-indigo-300'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-white/20 text-white' : 'bg-indigo-500/10 text-indigo-400'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {isSelected && <Zap className="w-4 h-4 text-amber-300" />}
                </div>
                <div>
                  <div className={`text-xs font-bold leading-tight ${isSelected ? 'text-white' : theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    {srv.category}
                  </div>
                  <div className={`text-[10px] mt-1 line-clamp-1 ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                    {srv.badge}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ACTIVE SERVICE DEEP DIVE */}
        <div 
          className={`rounded-3xl border overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-300 ${
            theme === 'light'
              ? 'bg-white border-slate-200 shadow-slate-200/80'
              : 'bg-slate-900/90 border-white/15 shadow-black/80'
          }`}
        >
          <div className="p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              {/* LEFT COLUMN: DESCRIPTION & DELIVERABLES */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
                    <ActiveIcon className="w-3.5 h-3.5" />
                    <span>{activeService.badge}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                    {activeService.title}
                  </h3>
                  <p className={`mt-3 text-sm sm:text-base leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                    {activeService.fullDesc}
                  </p>
                </div>

                {/* DELIVERABLES */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Production Deliverables & Standards
                  </div>
                  <div className="space-y-2.5">
                    {activeService.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className={theme === 'light' ? 'text-slate-800' : 'text-slate-200'}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CASE STUDY HIGHLIGHT */}
                <div className={`p-4 rounded-2xl border ${
                  theme === 'light'
                    ? 'bg-indigo-50/70 border-indigo-200 text-slate-800'
                    : 'bg-indigo-950/40 border-indigo-500/30 text-indigo-200'
                }`}>
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Proven Engineering Impact</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    {activeService.caseStudyHighlight}
                  </p>
                </div>

              </div>

              {/* RIGHT COLUMN: TECH STACK & ARCHITECTURE BLUEPRINT */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* TECH STACK BADGES */}
                <div className={`p-6 rounded-2xl border ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-indigo-400" />
                      <span>Modern Tech Arsenal</span>
                    </div>
                    <span className="text-[10px] font-mono text-indigo-400 font-bold">Latest Stable Release</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeService.technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border ${
                          theme === 'light'
                            ? 'bg-white border-slate-200 text-indigo-700 shadow-sm'
                            : 'bg-slate-900 border-white/10 text-cyan-300 shadow-md'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* WHY CHOOSE NISTTA BOX */}
                <div className={`p-6 rounded-2xl border space-y-4 ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Why Nistta Engineering?
                  </div>
                  
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>Development Methodology</span>
                      <span className="font-bold text-indigo-400">Agile Bi-Weekly Sprints</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>Code Quality & Testing</span>
                      <span className="font-bold text-emerald-400">Automated CI/CD & Unit/E2E</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>IP & Copyright</span>
                      <span className="font-bold text-purple-400">100% Client Ownership</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>Post-Launch Warranty</span>
                      <span className="font-bold text-cyan-400">90-Day Free SLA Support</span>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={onOpenEstimator}
                      className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Get Service Cost & Timeline</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider border transition-colors text-center ${
                        theme === 'light'
                          ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
                          : 'border-white/10 text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      Speak With Our Tech Lead
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
