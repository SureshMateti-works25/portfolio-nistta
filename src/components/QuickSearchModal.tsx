import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { applicationsData } from '../data/applicationsData';
import { industriesData } from '../data/industriesData';
import { servicesData } from '../data/servicesData';
import { Search, X, ArrowRight, Sparkles, Building2, Layers } from 'lucide-react';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectApp: (appId: string) => void;
  onSelectIndustry: (indId: string) => void;
  onNavigate: (sectionId: string) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectApp,
  onSelectIndustry,
  onNavigate
}) => {
  const { theme } = useTheme();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Handled in parent
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchedApps = q
    ? applicationsData.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.domain.toLowerCase().includes(q) ||
        a.techStack.some(t => t.toLowerCase().includes(q))
      ).slice(0, 5)
    : applicationsData.slice(0, 3);

  const matchedIndustries = q
    ? industriesData.filter(i => 
        i.name.toLowerCase().includes(q) || 
        i.group.toLowerCase().includes(q)
      ).slice(0, 4)
    : industriesData.slice(0, 4);

  const matchedServices = q
    ? servicesData.filter(s => 
        s.title.toLowerCase().includes(q) || 
        s.category.toLowerCase().includes(q) ||
        s.technologies.some(t => t.toLowerCase().includes(q))
      )
    : servicesData.slice(0, 3);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        className={`relative w-full max-w-2xl rounded-3xl border overflow-hidden shadow-2xl transition-all ${
          theme === 'light'
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-slate-950 border-white/15 text-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* INPUT HEADER */}
        <div className={`p-4 border-b flex items-center gap-3 ${
          theme === 'light' ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900/60'
        }`}>
          <Search className="w-5 h-5 text-indigo-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all solutions, industries (gym, cafe, hospital...), services, or apps..."
            className="w-full bg-transparent text-sm font-medium focus:outline-none placeholder-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* RESULTS BODY */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4 text-xs">
          
          {/* APPLICATIONS */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Applications Developed by Nistta</span>
            </div>
            <div className="space-y-1">
              {matchedApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => { onClose(); onSelectApp(app.id); }}
                  className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between transition-colors ${
                    theme === 'light' ? 'hover:bg-indigo-50' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={app.heroImage} alt="" className="w-9 h-9 rounded-lg object-cover" />
                    <div>
                      <div className="font-bold">{app.title}</div>
                      <div className="text-[11px] text-indigo-400">{app.domain} &bull; {app.tagline}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          {/* INDUSTRIES */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center gap-1.5">
              <Building2 className="w-3 h-3 text-purple-400" />
              <span>Industry Domains</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {matchedIndustries.map((ind) => (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => { onClose(); onSelectIndustry(ind.id); }}
                  className={`text-left p-2 rounded-xl flex items-center justify-between border transition-colors ${
                    theme === 'light' ? 'bg-slate-50 border-slate-200 hover:bg-slate-100' : 'bg-white/5 border-white/5 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="font-bold text-[11px]">{ind.name}</div>
                    <div className="text-[10px] text-slate-400">{ind.group}</div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-pink-400" />
              <span>Services & Capabilities</span>
            </div>
            <div className="space-y-1">
              {matchedServices.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => { onClose(); onNavigate('services'); }}
                  className={`w-full text-left p-2 rounded-xl flex items-center justify-between transition-colors ${
                    theme === 'light' ? 'hover:bg-slate-100' : 'hover:bg-white/5'
                  }`}
                >
                  <div>
                    <div className="font-bold">{srv.title}</div>
                    <div className="text-[10px] text-slate-400">{srv.category} &bull; {srv.technologies.slice(0, 4).join(', ')}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* FOOTER */}
        <div className={`p-3 border-t text-[11px] text-slate-400 flex items-center justify-between ${
          theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/40 border-white/5'
        }`}>
          <span>Press ESC to close</span>
          <span className="text-indigo-400 font-semibold">Nistta Quick Search</span>
        </div>

      </div>
    </div>
  );
};
