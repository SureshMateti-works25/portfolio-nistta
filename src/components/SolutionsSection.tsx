import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { solutionsData } from '../data/solutionsData';
import { 
  Check, 
  ArrowRight, 
  Layers, 
  Activity, 
  Building2, 
  Truck, 
  Scissors, 
  ShoppingBag, 
  GraduationCap, 
  Cpu
} from 'lucide-react';

interface SolutionsSectionProps {
  onSelectApp: (appId: string) => void;
  onOpenEstimator: () => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onSelectApp, onOpenEstimator }) => {
  const { theme } = useTheme();
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>(solutionsData[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return Activity;
      case 'Building2': return Building2;
      case 'Truck': return Truck;
      case 'Sparkles': return Scissors;
      case 'ShoppingBag': return ShoppingBag;
      case 'GraduationCap': return GraduationCap;
      case 'Cpu': return Cpu;
      default: return Layers;
    }
  };

  const activeSolution = solutionsData.find(s => s.id === selectedSolutionId) || solutionsData[0];
  const ActiveIcon = getIcon(activeSolution.iconName);

  return (
    <section id="solutions" className="py-24 relative overflow-hidden">
      {/* BACKGROUND ACCENTS */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Group 01 &bull; Turnkey Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Comprehensive Digital Ecosystems <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Engineered For Scalability
            </span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Nistta bundles specialized domain workflows into pre-architected, highly customizable enterprise suites. Fast to launch, battle-tested, and built on zero-legacy cloud foundations.
          </p>
        </div>

        {/* INTERACTIVE SOLUTION SELECTOR TABS */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {solutionsData.map((sol) => {
            const Icon = getIcon(sol.iconName);
            const isSelected = sol.id === selectedSolutionId;
            return (
              <button
                key={sol.id}
                type="button"
                onClick={() => setSelectedSolutionId(sol.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30 scale-[1.03]'
                    : theme === 'light'
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-indigo-400'}`} />
                <span>{sol.name.replace('Nistta ', '')}</span>
              </button>
            );
          })}
        </div>

        {/* ACTIVE SOLUTION SPOTLIGHT CARD */}
        <div 
          className={`rounded-3xl border overflow-hidden backdrop-blur-xl transition-all duration-300 shadow-2xl ${
            theme === 'light'
              ? 'bg-white border-slate-200 shadow-slate-200/80'
              : 'bg-slate-900/90 border-white/15 shadow-black/80'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* LEFT SIDE: VISUAL & HERO IMAGE */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[480px] overflow-hidden">
              <img 
                src={activeSolution.image} 
                alt={activeSolution.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-900/90" />
              
              {/* TOP BADGE */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/60 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                  {activeSolution.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg">
                  {activeSolution.impactMetric}
                </span>
              </div>

              {/* BOTTOM FLOATING BAR */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/15 text-white">
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">Supported Platforms</div>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  {activeSolution.supportedPlatforms.map((plat, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-white/10 text-slate-200 border border-white/10"
                    >
                      {plat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: SOLUTION DETAILS */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                        {activeSolution.name}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-400 mt-0.5">
                        {activeSolution.tagline}
                      </p>
                    </div>
                  </div>

                  <p className={`mt-4 text-sm sm:text-base leading-relaxed ${
                    theme === 'light' ? 'text-slate-600' : 'text-slate-300'
                  }`}>
                    {activeSolution.description}
                  </p>
                </div>

                {/* FEATURE LIST */}
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Architectural Capabilities
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeSolution.features.map((feat, idx) => (
                      <div 
                        key={idx} 
                        className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs font-medium ${
                          theme === 'light' 
                            ? 'bg-slate-50 border-slate-200 text-slate-800' 
                            : 'bg-white/5 border-white/10 text-slate-200'
                        }`}
                      >
                        <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 mt-0.5 shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* ACTION FOOTER */}
              <div className="pt-8 mt-6 border-t border-slate-700/30 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectApp(activeSolution.featuredApp)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Launch Application Demo & Architecture</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className={`w-full sm:w-auto px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider border transition-all text-center ${
                    theme === 'light'
                      ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  Configure Custom Solution
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* ALL SOLUTIONS QUICK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {solutionsData.map((sol) => {
            const Icon = getIcon(sol.iconName);
            return (
              <div 
                key={sol.id}
                onClick={() => setSelectedSolutionId(sol.id)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer group ${
                  sol.id === selectedSolutionId
                    ? 'ring-2 ring-indigo-500 border-transparent shadow-xl'
                    : theme === 'light'
                    ? 'bg-slate-50/80 border-slate-200 hover:bg-white hover:border-indigo-300'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-indigo-500/40'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {sol.impactMetric}
                  </span>
                </div>
                <h4 className={`text-lg font-bold group-hover:text-indigo-400 transition-colors ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}>
                  {sol.name}
                </h4>
                <p className={`text-xs mt-1.5 line-clamp-2 ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                  {sol.description}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-indigo-400 group-hover:gap-2.5 transition-all">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
