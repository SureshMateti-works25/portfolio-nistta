import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Calculator,
  Mail,
  Flame,
  Stethoscope,
  Building2,
  Cpu
} from 'lucide-react';
import { companyStats } from '../data/testimonialsData';

interface HeroProps {
  onOpenEstimator: () => void;
  onOpenFlyer: () => void;
  onNavigate: (id: string) => void;
  onSelectApp: (appId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEstimator, onOpenFlyer, onNavigate, onSelectApp }) => {
  const { theme } = useTheme();

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] pt-32 pb-20 flex flex-col justify-center overflow-hidden"
    >
      {/* BACKGROUND GRADIENTS & GLOW MESH */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top left vibrant glow */}
        <div className="absolute -top-32 -left-32 w-96 sm:w-[500px] h-96 sm:h-[500px] bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-transparent rounded-full blur-3xl animate-pulse-slow" />
        {/* Center right vibrant glow */}
        <div className="absolute top-1/4 -right-32 w-96 sm:w-[550px] h-96 sm:h-[550px] bg-gradient-to-bl from-pink-600/25 via-rose-500/15 to-transparent rounded-full blur-3xl" />
        {/* Bottom center cyber glow */}
        <div className="absolute -bottom-20 left-1/3 w-96 sm:w-[600px] h-72 bg-gradient-to-t from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-3xl" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]" 
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '36px 36px'
          }} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: HERO CONTENT */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* ANNOUNCEMENT PILL */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                NISTTA TECHNOLOGIES & DIGITAL LABS
              </span>
              <span className="text-slate-400 text-xs hidden sm:inline">|</span>
              <span className="text-xs font-medium text-slate-300 hidden sm:inline">
                Web, Mobile & AI Solutions
              </span>
            </div>

            {/* MAIN HEADLINE */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
              Architecting <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                Specialized Digital Platforms
              </span> <br />
              & Intelligent AI Ecosystems.
            </h1>

            {/* VALUE PROPOSITION SUBTITLE */}
            <p className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed ${
              theme === 'light' ? 'text-slate-600' : 'text-slate-300'
            }`}>
              Nistta engineers high-performance web applications, native mobile apps, and agentic AI systems for world-class enterprises and modern businesses across 
              <span className="font-semibold text-indigo-400"> Real Estate, Healthcare, Clinical Labs, Logistics, Housing Societies, Retail, Lifestyle & Salons</span>.
            </p>

            {/* DOMAIN HIGHLIGHT TAGS */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {[
                { name: 'Hospital EHR & OPD', icon: Stethoscope },
                { name: '3D Real Estate & PropTech', icon: Building2 },
                { name: 'Transport & Gas Logistics', icon: Flame },
                { name: 'Autonomous AI Agents', icon: Cpu },
                { name: 'Housing Society OS', icon: ShieldCheck }
              ].map((pill, idx) => {
                const Icon = pill.icon;
                return (
                  <span 
                    key={idx} 
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border ${
                      theme === 'light'
                        ? 'bg-slate-100 border-slate-200 text-slate-700'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-indigo-400" />
                    {pill.name}
                  </span>
                );
              })}
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                type="button"
                onClick={() => onNavigate('applications')}
                className="w-full sm:w-auto px-7 py-4 rounded-xl font-bold text-sm tracking-wide bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              >
                <span>Explore Live Applications</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenEstimator}
                className={`w-full sm:w-auto px-6 py-4 rounded-xl font-bold text-sm border flex items-center justify-center gap-2.5 transition-all ${
                  theme === 'light'
                    ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 shadow-sm'
                    : 'bg-white/5 border-white/15 text-white hover:bg-white/10 backdrop-blur-md'
                }`}
              >
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Estimate Project Cost</span>
              </button>

              <button
                type="button"
                onClick={onOpenFlyer}
                className={`w-full sm:w-auto px-5 py-4 rounded-xl font-bold text-sm border flex items-center justify-center gap-2 transition-all ${
                  theme === 'light'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                    : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Share Email Flyer</span>
              </button>
            </div>

            {/* TRUST CERTIFICATIONS */}
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-semibold text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>HIPAA & GDPR Ready</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>High-Speed Jamstack & Cloud</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>100% Code Ownership</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: INTERACTIVE VISUAL SHOWCASE */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* GLOW BACKDROP */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 opacity-30 blur-2xl animate-pulse-slow" />

              {/* MAIN HERO CARD (FEATURED NISTTA APPS) */}
              <div 
                className={`relative rounded-3xl border overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-300 ${
                  theme === 'light' 
                    ? 'bg-white/95 border-slate-200/90 shadow-slate-300/60' 
                    : 'bg-slate-900/90 border-white/15 shadow-black/80'
                }`}
              >
                {/* WINDOW HEADER */}
                <div className={`px-5 py-3.5 border-b flex items-center justify-between ${
                  theme === 'light' ? 'border-slate-100 bg-slate-50/80' : 'border-white/10 bg-white/5'
                }`}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-xs font-mono font-bold text-slate-400">nistta.live/ecosystem</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    All Systems Operational
                  </span>
                </div>

                {/* FEATURED APP PREVIEW */}
                <div className="relative h-56 sm:h-64 overflow-hidden group">
                  <img 
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80" 
                    alt="Nistta CareMatrix Healthcare OS"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  {/* OVERLAY BADGE */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-600/90 text-white shadow-lg backdrop-blur-md">
                      Flagship Product
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/60 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                      Healthcare EHR & OPD
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-xl font-black">Nistta CareMatrix Suite</div>
                    <div className="text-xs text-slate-300 line-clamp-1">Multi-Specialty Bed Grid, Lab Analyzer Sync & OPD Telehealth</div>
                  </div>
                </div>

                {/* DOMAIN ROTATING MINI TILES */}
                <div className="p-5 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                    <span>Recent Client Deployments</span>
                    <span className="text-indigo-400">Click to View</span>
                  </div>

                  <div className="space-y-2">
                    {[
                      {
                        title: 'TransFlow Enterprise (LaaS)',
                        domain: 'Multi-Partner Logistics & AI ETA',
                        metric: 'Dec 2026',
                        appId: 'transflow-enterprise',
                        color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                      },
                      {
                        title: 'Aparts360 — Autonomous Society ERP',
                        domain: 'Housing Society & AI Accounting',
                        metric: 'Nov 2026',
                        appId: 'nistta-aparts360',
                        color: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                      },
                      {
                        title: 'WaCRM — WhatsApp Business CRM',
                        domain: 'Shared Inbox & Sales Pipelines',
                        metric: 'Dec 2026',
                        appId: 'nistta-wacrm',
                        color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
                      },
                      {
                        title: 'AromaCraft Cafe & Bistro OS',
                        domain: 'Table QR, KDS, POS & No-Code CMS',
                        metric: 'Nov 2026',
                        appId: 'nistta-aromacraft',
                        color: 'text-pink-400 bg-pink-500/10 border-pink-500/20'
                      }
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => onSelectApp(item.appId)}
                        className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all group ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 hover:bg-indigo-50/50 hover:border-indigo-200'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-indigo-500/40'
                        }`}
                      >
                        <div>
                          <div className={`text-xs font-bold flex items-center gap-1.5 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                            <span>{item.title}</span>
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-indigo-400" />
                          </div>
                          <div className={`text-[11px] ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                            {item.domain}
                          </div>
                        </div>
                        <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${item.color}`}>
                          {item.metric}
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('applications')}
                    className="w-full py-2.5 rounded-xl text-center text-xs font-bold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 border border-indigo-500/20 transition-colors flex items-center justify-center gap-1"
                  >
                    <span>View All 16+ Production Applications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

              {/* FLOATING BADGE 1: SPEED */}
              <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 p-3.5 rounded-2xl border backdrop-blur-xl bg-slate-950/80 border-cyan-500/30 text-white shadow-xl shadow-cyan-500/10 animate-float">
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-cyan-300">Core Web Vitals</div>
                  <div className="text-[11px] text-slate-300">Sub-second 99+ Scores</div>
                </div>
              </div>

              {/* FLOATING BADGE 2: AI */}
              <div className="absolute -top-6 -right-6 hidden sm:flex items-center gap-3 p-3.5 rounded-2xl border backdrop-blur-xl bg-slate-950/80 border-purple-500/30 text-white shadow-xl shadow-purple-500/10">
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-purple-300">Agentic AI Foundry</div>
                  <div className="text-[11px] text-slate-300">Enterprise LLMs & RAG</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* STATS METRIC BAR */}
        <div className="mt-20 pt-10 border-t border-slate-700/30">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {companyStats.map((stat, idx) => (
              <div 
                key={idx} 
                className={`p-5 rounded-2xl border transition-all ${
                  theme === 'light' 
                    ? 'bg-slate-50/80 border-slate-200/80' 
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className={`text-sm font-bold mt-1 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {stat.label}
                </div>
                <div className={`text-xs mt-0.5 ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                  {stat.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
