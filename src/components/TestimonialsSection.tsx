import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { testimonialsData } from '../data/testimonialsData';
import { Star, CheckCircle2, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Trusted By Domain Leaders <br />
            <span className="bg-gradient-to-r from-amber-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
              Across Healthcare, Real Estate & Logistics
            </span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Read firsthand accounts from hospital directors, builders, logistics executives, and studio founders who deployed Nistta applications.
          </p>
        </div>

        {/* TESTIMONIAL CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsData.map((t) => (
            <div
              key={t.id}
              className={`p-6 sm:p-7 rounded-3xl border backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
                theme === 'light'
                  ? 'bg-white border-slate-200 shadow-slate-200/60'
                  : 'bg-slate-900/80 border-white/10 shadow-black/70'
              }`}
            >
              <div className="space-y-4">
                
                {/* RATING & INDUSTRY */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {t.industry}
                  </span>
                </div>

                {/* QUOTE TEXT */}
                <p className={`text-xs sm:text-sm leading-relaxed italic ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                  "{t.content}"
                </p>

              </div>

              {/* CLIENT INFO */}
              <div className="pt-6 mt-6 border-t border-slate-700/20 flex items-center gap-3">
                <img 
                  src={t.avatar} 
                  alt={t.clientName}
                  className="w-11 h-11 rounded-full object-cover border-2 border-indigo-500/40" 
                />
                <div>
                  <div className={`text-sm font-bold flex items-center gap-1.5 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    <span>{t.clientName}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-[11px] text-indigo-400 font-semibold">
                    {t.role}, {t.organization}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* CLIENT LOGOS MARQUEE */}
        <div className="mt-16 pt-10 border-t border-slate-700/20 text-center">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            Powering Digital Infrastructure For Progressive Organizations
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-70">
            {['Apex Health', 'Skyline Infra', 'Lumiere Studios', 'Northern Gas & Freight', 'Heritage Academy', 'PulseFit Arena'].map((brand, idx) => (
              <span key={idx} className="text-sm sm:text-base font-black tracking-wider uppercase font-mono">
                {brand}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
