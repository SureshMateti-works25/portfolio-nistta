import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Terminal } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'mobile' | 'ai' | 'cloud'>('all');

  const stack = [
    // Frontend
    { name: 'React 19', cat: 'frontend', desc: 'Server Actions, modern concurrent rendering', level: 'Core Frontend' },
    { name: 'Next.js 15', cat: 'frontend', desc: 'App router, Turbopack, SSR & Static optimization', level: 'Production Standard' },
    { name: 'TypeScript', cat: 'frontend', desc: 'Strict end-to-end type safety', level: 'Language' },
    { name: 'Tailwind CSS v4', cat: 'frontend', desc: 'High-speed utility styling & modern CSS primitives', level: 'Design System' },
    { name: 'Three.js / WebGL', cat: 'frontend', desc: '3D interactive walkthroughs & visualizers', level: '3D Graphics' },

    // Mobile
    { name: 'Flutter', cat: 'mobile', desc: 'Cross-platform iOS & Android single codebase', level: 'Primary Mobile' },
    { name: 'React Native', cat: 'mobile', desc: 'Native bridging & high performance apps', level: 'Mobile Hybrid' },
    { name: 'Swift (iOS)', cat: 'mobile', desc: 'Hardware-level iOS BLE & CoreML integration', level: 'Native iOS' },
    { name: 'Kotlin', cat: 'mobile', desc: 'Android native kiosk & turnstile drivers', level: 'Native Android' },

    // Backend
    { name: 'Python / FastAPI', cat: 'backend', desc: 'High-speed asynchronous REST & gRPC endpoints', level: 'Backend Microservices' },
    { name: 'Node.js / Bun', cat: 'backend', desc: 'Event-driven real-time WebSocket servers', level: 'WebSockets & API' },
    { name: 'Go (Golang)', cat: 'backend', desc: 'High-concurrency streaming & queue workers', level: 'Distributed Systems' },
    { name: 'PostgreSQL', cat: 'backend', desc: 'Rock-solid relational database with JSONB and PostGIS', level: 'Primary Database' },
    { name: 'Redis', cat: 'backend', desc: 'In-memory caching and distributed locking', level: 'Caching & PubSub' },

    // AI & ML
    { name: 'PyTorch', cat: 'ai', desc: 'Deep learning & computer vision model pipelines', level: 'Machine Learning' },
    { name: 'LangChain / LlamaIndex', cat: 'ai', desc: 'Agentic orchestration & tool calling', level: 'AI Agents' },
    { name: 'ChromaDB / Pinecone', cat: 'ai', desc: 'High-dimensional vector indexing & semantic RAG', level: 'Vector Database' },
    { name: 'Ollama / Local LLMs', cat: 'ai', desc: 'Private, air-gapped clinical and legal AI models', level: 'Private AI' },

    // Cloud & DevOps
    { name: 'Docker & Kubernetes', cat: 'cloud', desc: 'Container orchestration & auto-healing clusters', level: 'Containerization' },
    { name: 'AWS / GCP Cloud', cat: 'cloud', desc: 'Multi-region failover, HIPAA & SOC-2 compliance', level: 'Cloud Infrastructure' },
    { name: 'Terraform', cat: 'cloud', desc: 'Infrastructure as Code (IaC) versioned in Git', level: 'Cloud Automation' },
    { name: 'Cloudflare Edge', cat: 'cloud', desc: 'DDoS protection, Global CDN & Edge Functions', level: 'Edge Network' }
  ];

  const filtered = activeCategory === 'all' 
    ? stack 
    : stack.filter(s => s.cat === activeCategory);

  return (
    <section className="py-24 relative overflow-hidden border-t border-slate-700/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>Technology Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Engineered With Modern <br />
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              High-Velocity Technology
            </span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            We strictly select modern frameworks that guarantee fast execution, ironclad security, and effortless scaling as your user base expands.
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Technologies' },
            { id: 'frontend', label: 'Web & Frontend' },
            { id: 'mobile', label: 'Mobile (iOS/Android)' },
            { id: 'backend', label: 'Backend & Database' },
            { id: 'ai', label: 'AI, LLMs & Vision' },
            { id: 'cloud', label: 'Cloud & DevOps' }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : theme === 'light'
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* TECH CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition-all hover:scale-[1.02] ${
                theme === 'light'
                  ? 'bg-white border-slate-200 shadow-sm hover:border-indigo-300'
                  : 'bg-white/5 border-white/10 hover:border-indigo-500/40 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
                  {item.level}
                </span>
                <span className={`w-2 h-2 rounded-full ${
                  item.cat === 'ai' ? 'bg-purple-400' :
                  item.cat === 'frontend' ? 'bg-cyan-400' :
                  item.cat === 'mobile' ? 'bg-pink-400' :
                  item.cat === 'cloud' ? 'bg-emerald-400' : 'bg-amber-400'
                }`} />
              </div>
              <h4 className={`text-base font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                {item.name}
              </h4>
              <p className={`text-xs mt-1 leading-snug ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
