import React, { useState, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { applicationsData } from '../data/applicationsData';
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Filter,
  Eye,
  SlidersHorizontal
} from 'lucide-react';

interface ApplicationsGalleryProps {
  onSelectApp: (appId: string) => void;
  selectedIndustryFilter?: string | null;
  onClearIndustryFilter?: () => void;
}

export const ApplicationsGallery: React.FC<ApplicationsGalleryProps> = ({ 
  onSelectApp, 
  selectedIndustryFilter,
  onClearIndustryFilter 
}) => {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<string>('All');
  const [onlyRecent, setOnlyRecent] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Healthcare',
    'Real Estate',
    'Logistics',
    'CRM & Automation',
    'Food & Beverage',
    'Retail',
    'Engineering',
    'Lifestyle',
    'Education',
    'AI Tools'
  ];

  const serviceOptions = [
    'All',
    'Web SaaS',
    'Mobile App',
    'AI Automation',
    'Website'
  ];

  const filteredApplications = useMemo(() => {
    return applicationsData.filter(app => {
      // If external industry filter is active
      if (selectedIndustryFilter && app.industryId !== selectedIndustryFilter) {
        return false;
      }

      // Recent filter
      if (onlyRecent && !app.isRecent) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'All' && app.category !== selectedCategory) {
        return false;
      }

      // Service filter
      if (selectedService !== 'All' && !app.serviceType.includes(selectedService as any)) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = app.title.toLowerCase().includes(query);
        const matchesDomain = app.domain.toLowerCase().includes(query);
        const matchesDesc = app.description.toLowerCase().includes(query);
        const matchesTech = app.techStack.some(t => t.toLowerCase().includes(query));
        const matchesFeatures = app.features.some(f => f.toLowerCase().includes(query));
        return matchesTitle || matchesDomain || matchesDesc || matchesTech || matchesFeatures;
      }

      return true;
    });
  }, [selectedCategory, selectedService, onlyRecent, searchQuery, selectedIndustryFilter]);

  return (
    <section id="applications" className="py-24 relative overflow-hidden">
      {/* BACKGROUND ELEMENTS */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Applications Developed by Nistta</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Production Products & Platforms <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Live In The Real World
            </span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Explore 17+ mission-critical applications developed by Nistta across healthcare, housing, logistics, lifestyle, and commerce. Click any application to inspect its architecture and technical blueprint.
          </p>
        </div>

        {/* ACTIVE INDUSTRY FILTER BANNER (IF FILTERED FROM INDUSTRY SECTION) */}
        {selectedIndustryFilter && (
          <div className="mb-8 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
              <Filter className="w-4 h-4" />
              <span>Showing applications filtered by industry: <strong>{selectedIndustryFilter.replace('-', ' ')}</strong></span>
            </div>
            {onClearIndustryFilter && (
              <button
                type="button"
                onClick={onClearIndustryFilter}
                className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-lg transition-colors"
              >
                Clear Filter (Show All)
              </button>
            )}
          </div>
        )}

        {/* SEARCH & FILTER CONTROLS */}
        <div className="space-y-4 mb-12">
          
          {/* TOP ROW: SEARCH BAR & SERVICE FILTER */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* SEARCH INPUT */}
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by app name, domain, tech stack..."
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    : 'bg-slate-900/90 border-white/10 text-white placeholder-slate-500'
                }`}
              />
            </div>

            {/* SERVICE TYPE SELECTOR */}
            <div className="flex items-center gap-2 self-start sm:self-auto overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              <button
                type="button"
                onClick={() => setOnlyRecent(prev => !prev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                  onlyRecent
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                    : theme === 'light'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                }`}
              >
                ★ Recent Releases (2026)
              </button>
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1 shrink-0 ml-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Platform:</span>
              </span>
              {serviceOptions.map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    selectedService === srv
                      ? 'bg-indigo-600 text-white shadow-md'
                      : theme === 'light'
                      ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {srv}
                </button>
              ))}
            </div>

          </div>

          {/* DOMAIN CATEGORY PILLS */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-700/20">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : theme === 'light'
                    ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* APPLICATIONS GRID */}
        {filteredApplications.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-base font-semibold text-slate-400">No applications match your filter criteria.</p>
            <button
              type="button"
              onClick={() => { setSelectedCategory('All'); setSelectedService('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className={`rounded-3xl border overflow-hidden backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl group ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 shadow-slate-200/60 hover:border-indigo-300'
                    : 'bg-slate-900/85 border-white/10 shadow-black/80 hover:border-indigo-500/40'
                }`}
              >
                <div>
                  
                  {/* APP IMAGE & OVERLAYS */}
                  <div className="relative h-52 overflow-hidden">
                    <img 
                      src={app.heroImage} 
                      alt={app.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    
                    {/* TOP BADGES */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 max-w-[65%]">
                      {app.isRecent && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg">
                          ● {app.releaseDate || 'Recent'}
                        </span>
                      )}
                      {app.isFlagship && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg">
                          ★ Flagship
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-slate-200 border border-white/20 backdrop-blur-md">
                        {app.domain}
                      </span>
                    </div>

                    {/* PLATFORM BADGES */}
                    <div className="absolute top-4 right-4 flex flex-wrap gap-1">
                      {app.serviceType.map((st, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-indigo-600/80 text-white backdrop-blur-md"
                        >
                          {st}
                        </span>
                      ))}
                    </div>

                    {/* METRIC PILL */}
                    {app.clientImpact[0] && (
                      <div className="absolute bottom-3 right-4">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-black bg-emerald-500/90 text-white shadow-lg backdrop-blur-md">
                          {app.clientImpact[0].metric} {app.clientImpact[0].label}
                        </span>
                      </div>
                    )}

                    {/* TITLE */}
                    <div className="absolute bottom-3 left-4 text-white">
                      <h3 className="text-xl font-black tracking-tight drop-shadow-md">
                        {app.title}
                      </h3>
                    </div>
                  </div>

                  {/* BODY CONTENT */}
                  <div className="p-6 space-y-4">
                    
                    <p className="text-xs font-bold text-indigo-400">
                      {app.tagline}
                    </p>

                    <p className={`text-xs leading-relaxed line-clamp-3 ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                      {app.description}
                    </p>

                    {/* FEATURE HIGHLIGHTS */}
                    <div className="space-y-1.5 pt-1">
                      {app.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className={`line-clamp-1 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* TECH STACK CHIPS */}
                    <div className="pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {app.techStack.slice(0, 5).map((tech, idx) => (
                          <span 
                            key={idx}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-medium border ${
                              theme === 'light' 
                                ? 'bg-slate-100 border-slate-200 text-slate-700' 
                                : 'bg-white/5 border-white/10 text-cyan-300'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                        {app.techStack.length > 5 && (
                          <span className="px-1.5 py-0.5 text-[10px] text-slate-400">
                            +{app.techStack.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                  </div>

                </div>

                {/* ACTION FOOTER */}
                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => onSelectApp(app.id)}
                    className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Inspect Architecture & Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
