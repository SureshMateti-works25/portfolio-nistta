import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { industriesData } from '../data/industriesData';
import { 
  Building2, 
  Stethoscope, 
  Microscope, 
  HeartPulse, 
  Home, 
  Briefcase, 
  Hammer, 
  ShieldCheck, 
  Scissors, 
  Sparkles, 
  Dumbbell, 
  Coffee, 
  ShoppingBag, 
  Flame, 
  Truck, 
  GraduationCap, 
  Building,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

interface IndustriesSectionProps {
  onSelectIndustry: (industryId: string) => void;
  onOpenEstimator: () => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onSelectIndustry, onOpenEstimator }) => {
  const { theme } = useTheme();
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const groups = [
    'All',
    'Healthcare & Clinical',
    'Property & Living',
    'Lifestyle & Wellness',
    'Retail & F&B',
    'Logistics & Utilities',
    'Education'
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building': return Building;
      case 'Stethoscope': return Stethoscope;
      case 'Microscope': return Microscope;
      case 'HeartPulse': return HeartPulse;
      case 'Home': return Home;
      case 'Briefcase': return Briefcase;
      case 'Hammer': return Hammer;
      case 'ShieldCheck': return ShieldCheck;
      case 'Scissors': return Scissors;
      case 'Sparkles': return Sparkles;
      case 'Dumbbell': return Dumbbell;
      case 'Coffee': return Coffee;
      case 'ShoppingBag': return ShoppingBag;
      case 'Flame': return Flame;
      case 'Truck': return Truck;
      case 'GraduationCap': return GraduationCap;
      default: return Building2;
    }
  };

  const filteredIndustries = industriesData.filter(ind => {
    const matchesGroup = selectedGroup === 'All' || ind.group === selectedGroup;
    const matchesSearch = ind.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ind.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ind.tagline.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  return (
    <section id="industries" className="py-24 relative overflow-hidden">
      {/* BACKGROUND ELEMENTS */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Building2 className="w-3.5 h-3.5" />
            <span>Group 02 &bull; Industry Verticals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            15+ Specialized Industry Domains <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
              Tailored To Real-World Workflows
            </span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            We don’t build generic software. Every application is deeply grounded in the operational nuances of the industry — from clinical laboratory analyzers to construction site BOQs.
          </p>
        </div>

        {/* CONTROLS: CATEGORY TABS & SEARCH */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* GROUP TABS */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border backdrop-blur-md overflow-x-auto max-w-full">
            {groups.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedGroup === grp
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : theme === 'light'
                    ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>

          {/* QUICK FILTER SEARCH */}
          <div className="w-full md:w-64">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search domains (e.g. gym, cafe, hospital)..."
              className={`w-full px-4 py-2 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                theme === 'light'
                  ? 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                  : 'bg-slate-900/80 border-white/10 text-white placeholder-slate-500'
              }`}
            />
          </div>

        </div>

        {/* INDUSTRIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredIndustries.map((ind) => {
            const Icon = getIcon(ind.iconName);
            return (
              <div
                key={ind.id}
                className={`rounded-3xl border overflow-hidden backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl group ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 shadow-slate-200/60 hover:border-indigo-300'
                    : 'bg-slate-900/85 border-white/10 shadow-black/70 hover:border-indigo-500/40'
                }`}
              >
                <div>
                  
                  {/* CARD IMAGE & OVERLAYS */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={ind.image} 
                      alt={ind.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    
                    {/* GROUP BADGE */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-black/60 text-slate-200 border border-white/20 backdrop-blur-md">
                        {ind.group}
                      </span>
                    </div>

                    {/* METRICS PILL */}
                    {ind.metrics[0] && (
                      <div className="absolute top-4 right-4">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-black bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {ind.metrics[0].value} {ind.metrics[0].label}
                        </span>
                      </div>
                    )}

                    {/* TITLE OVERLAY */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2.5 text-white">
                      <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black tracking-tight leading-tight">
                          {ind.name}
                        </h3>
                        <p className="text-[11px] text-slate-300 line-clamp-1">
                          {ind.tagline}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* BODY DETAILS */}
                  <div className="p-5 space-y-4">
                    
                    <p className={`text-xs leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                      {ind.description}
                    </p>

                    {/* KEY METRICS BAR */}
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-700/20">
                      {ind.metrics.map((m, i) => (
                        <div key={i} className="text-center">
                          <div className="text-xs font-black text-indigo-400">{m.value}</div>
                          <div className={`text-[10px] truncate ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* PAIN POINT & NISTTA FIX */}
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 text-[11px]">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>
                          <strong className="text-rose-400">Challenge:</strong> {ind.painPoints[0]}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className={theme === 'light' ? 'text-slate-700 font-medium' : 'text-slate-200'}>
                          <strong className="text-emerald-400">Nistta Fix:</strong> {ind.nisttaSolutions[0]}
                        </span>
                      </div>
                    </div>

                    {/* APPLICATIONS DEVELOPED */}
                    <div className="pt-2">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Apps Developed by Nistta:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {ind.keyApplications.map((app, i) => (
                          <span 
                            key={i} 
                            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                              theme === 'light' 
                                ? 'bg-slate-100 border-slate-200 text-slate-700' 
                                : 'bg-white/5 border-white/10 text-slate-300'
                            }`}
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>

                {/* CARD FOOTER */}
                <div className="p-5 pt-0">
                  <button
                    type="button"
                    onClick={() => onSelectIndustry(ind.id)}
                    className="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 text-indigo-400 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 border border-indigo-500/20 transition-all flex items-center justify-center gap-1.5 group"
                  >
                    <span>View {ind.name} Applications</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* BOTTOM CALLOUT */}
        <div className={`mt-16 p-8 rounded-3xl border text-center relative overflow-hidden backdrop-blur-xl ${
          theme === 'light' 
            ? 'bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-indigo-200' 
            : 'bg-gradient-to-r from-indigo-950/50 via-purple-950/40 to-slate-900 border-indigo-500/30'
        }`}>
          <div className="max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl font-black tracking-tight">
              Don’t see your exact industry listed?
            </h3>
            <p className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              Nistta engineers custom digital solutions for any business domain. We specialize in complex business logic, hardware integrations, and rapid prototype-to-production execution.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all"
              >
                Scope Your Custom Project
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
