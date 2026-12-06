import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import type { Application } from '../types';
import { 
  X, 
  Check, 
  Server, 
  Database, 
  Cpu, 
  Layout, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  Code2,
  Layers
} from 'lucide-react';

interface AppDetailModalProps {
  app: Application | null;
  onClose: () => void;
  onOpenEstimator: () => void;
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({ app, onClose, onOpenEstimator }) => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'tech'>('overview');

  if (!app) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className={`relative w-full max-w-4xl max-h-[90vh] rounded-3xl border overflow-hidden shadow-2xl flex flex-col transition-all ${
          theme === 'light'
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-slate-950 border-white/15 text-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* MODAL HEADER */}
        <div className={`p-6 border-b flex items-center justify-between shrink-0 ${
          theme === 'light' ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900/60'
        }`}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-md">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">{app.title}</h3>
                {app.isRecent && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    ● {app.releaseDate || 'Recent'}
                  </span>
                )}
                {app.isFlagship && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    Flagship System
                  </span>
                )}
              </div>
              <p className="text-xs text-indigo-400 font-semibold">{app.domain} &bull; {app.tagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`p-2 rounded-xl border transition-colors ${
              theme === 'light'
                ? 'bg-slate-200/80 border-slate-300 text-slate-700 hover:bg-slate-300'
                : 'bg-white/10 border-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
            }`}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NAVIGATION TABS */}
        <div className={`px-6 py-2 border-b flex items-center gap-2 shrink-0 ${
          theme === 'light' ? 'border-slate-200 bg-slate-100/50' : 'border-white/5 bg-slate-900/30'
        }`}>
          {[
            { id: 'overview', label: 'Product Overview & Impact', icon: Sparkles },
            { id: 'architecture', label: 'Technical Architecture Blueprint', icon: Layers },
            { id: 'tech', label: 'Stack & Features', icon: Code2 }
          ].map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isCurrent
                    ? 'bg-indigo-600 text-white shadow-md'
                    : theme === 'light'
                    ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* MODAL BODY (SCROLLABLE) */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* HERO IMAGE BANNER */}
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                <img 
                  src={app.heroImage} 
                  alt={app.title}
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-indigo-400 font-bold">Client Target Industry</div>
                    <div className="text-xl font-bold">{app.domain} Ecosystem</div>
                  </div>

                  <div className="flex gap-1.5">
                    {app.serviceType.map((st, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-indigo-600/90 text-white backdrop-blur-md">
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Executive Summary</h4>
                <p className={`text-sm sm:text-base leading-relaxed ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                  {app.description}
                </p>
              </div>

              {/* CLIENT IMPACT METRICS */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Verified Business Outcomes</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {app.clientImpact.map((metric, idx) => (
                    <div 
                      key={idx}
                      className={`p-4 rounded-2xl border ${
                        theme === 'light' ? 'bg-indigo-50/60 border-indigo-200' : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <div className="text-2xl font-black text-emerald-400">{metric.metric}</div>
                      <div className={`text-xs mt-1 font-semibold ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* GALLERY PREVIEWS */}
              {app.galleryImages.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Application Gallery</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {app.galleryImages.map((img, i) => (
                      <div key={i} className="h-36 rounded-xl overflow-hidden border border-white/10">
                        <img src={img} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: ARCHITECTURE BLUEPRINT */}
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              
              <div className={`p-4 rounded-2xl border ${
                theme === 'light' ? 'bg-indigo-50 border-indigo-200' : 'bg-indigo-950/40 border-indigo-500/30'
              }`}>
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Production-Grade 4-Tier Cloud Architecture</span>
                </div>
                <p className="text-xs leading-relaxed opacity-90">
                  Every application engineered by Nistta follows strict separation of concerns, high-concurrency event pipelines, and zero-trust security postures.
                </p>
              </div>

              <div className="space-y-4">
                
                {/* TIER 1: CLIENT LAYER */}
                <div className={`p-4 rounded-2xl border ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">
                    <Layout className="w-4 h-4" />
                    <span>Tier 1: Client & Presentation Layer</span>
                  </div>
                  <p className={`text-xs sm:text-sm font-medium ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                    {app.architecture.client}
                  </p>
                </div>

                {/* TIER 2: BACKEND LAYER */}
                <div className={`p-4 rounded-2xl border ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">
                    <Server className="w-4 h-4" />
                    <span>Tier 2: Backend Microservices & API Gateway</span>
                  </div>
                  <p className={`text-xs sm:text-sm font-medium ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                    {app.architecture.backend}
                  </p>
                </div>

                {/* TIER 3: DATA & STORAGE */}
                <div className={`p-4 rounded-2xl border ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                    <Database className="w-4 h-4" />
                    <span>Tier 3: Database & Telemetry State Store</span>
                  </div>
                  <p className={`text-xs sm:text-sm font-medium ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                    {app.architecture.database}
                  </p>
                </div>

                {/* TIER 4: AI & CLOUD CLUSTER */}
                <div className={`p-4 rounded-2xl border ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                    <Cpu className="w-4 h-4" />
                    <span>Tier 4: AI Foundry, Security & DevOps Topology</span>
                  </div>
                  <p className={`text-xs sm:text-sm font-medium ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                    {app.architecture.aiCloud}
                  </p>
                </div>

              </div>

            </div>
          )}

          {/* TAB 3: STACK & FEATURES */}
          {activeTab === 'tech' && (
            <div className="space-y-6">
              
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Core Feature Matrix</h4>
                <div className="space-y-2.5">
                  {app.features.map((feat, idx) => (
                    <div 
                      key={idx}
                      className={`flex items-start gap-3 p-3 rounded-xl border text-xs sm:text-sm font-medium ${
                        theme === 'light' ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-white/5 border-white/10 text-slate-200'
                      }`}
                    >
                      <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Full Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {app.techStack.map((tech, idx) => (
                    <span 
                      key={idx}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border ${
                        theme === 'light'
                          ? 'bg-slate-100 border-slate-200 text-indigo-700'
                          : 'bg-white/10 border-white/10 text-cyan-300'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* MODAL FOOTER */}
        <div className={`p-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 ${
          theme === 'light' ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900/60'
        }`}>
          <div className="text-xs text-slate-400 text-center sm:text-left">
            <span>Want a customized version of <strong>{app.title}</strong> for your organization?</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {app.repoUrl && (
              <a
                href={app.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-4 py-2.5 rounded-xl font-bold text-xs border transition-all text-center ${
                  theme === 'light'
                    ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                    : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                }`}
              >
                GitHub Repo
              </a>
            )}
            <button
              type="button"
              onClick={() => { onClose(); onOpenEstimator(); }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>Calculate Build Cost</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
