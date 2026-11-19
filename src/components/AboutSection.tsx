import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  ShieldCheck, 
  Cpu, 
  Zap, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Globe2
} from 'lucide-react';

interface AboutSectionProps {
  onOpenEstimator: () => void;
  onNavigate: (sectionId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEstimator, onNavigate }) => {
  const { theme } = useTheme();

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: ABOUT NISTTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>About Nistta Technologies</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              We Bridge Deep Domain Realities With <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                Elite Software Engineering
              </span>
            </h2>

            <p className={`text-base sm:text-lg leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              <strong>Nistta</strong> was founded with a singular conviction: businesses do not fail because of code — they fail because software developers don’t understand the actual domain.
            </p>

            <p className={`text-sm sm:text-base leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              When we build for a hospital, our engineers sit with OPD triage nurses and lab technicians. When we build for transport agencies and gas distributors, we ride with the truck drivers. When we build for luxury salons and real estate developers, we map every single minute of client interaction. That is why our products achieve 90%+ adoption rates and generate immediate ROI.
            </p>

            {/* VALUE PILLARS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                {
                  title: '100% IP & Code Ownership',
                  desc: 'Every line of code, Docker file, and documentation belongs unconditionally to you.',
                  icon: ShieldCheck
                },
                {
                  title: 'Bi-Weekly Working Demos',
                  desc: 'See live, interactive software delivered in production every 14 days.',
                  icon: Zap
                },
                {
                  title: 'Production SLA & Warranty',
                  desc: 'Every project comes with 90 days of free architectural maintenance and monitoring.',
                  icon: Award
                },
                {
                  title: 'Zero Technical Debt',
                  desc: 'Strict TypeScript typing, automated CI/CD unit testing, and modular architecture.',
                  icon: Cpu
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={idx}
                    className={`p-4 rounded-2xl border ${
                      theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="p-2 w-fit rounded-xl bg-indigo-500/10 text-indigo-400 mb-2">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className={`text-sm font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      {item.title}
                    </div>
                    <div className={`text-xs mt-1 leading-snug ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                      {item.desc}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-600/30 hover:scale-[1.02] transition-all flex items-center gap-2"
              >
                <span>Partner With Nistta</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onOpenEstimator}
                className={`px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider border transition-colors ${
                  theme === 'light'
                    ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                    : 'bg-white/5 border-white/15 text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Estimate Custom Scope
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: HIGHLIGHT IMAGE & SOCIAL PROOF CARD */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80" 
                alt="Nistta Engineering Team" 
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 mb-1">
                  <Globe2 className="w-4 h-4" />
                  <span>Global Engineering DNA</span>
                </div>
                <div className="text-xl font-black">Built for High Concurrency & Uptime</div>
                <div className="text-xs text-slate-300 mt-1">
                  Serving clients across North America, Europe, Middle East, and Asia Pacific.
                </div>
              </div>
            </div>

            {/* QUALITY PROMISE CARD */}
            <div className={`p-6 rounded-3xl border ${
              theme === 'light'
                ? 'bg-gradient-to-br from-indigo-50 to-white border-indigo-200 shadow-md'
                : 'bg-slate-900/90 border-white/10 shadow-2xl'
            }`}>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3">
                Security & Regulatory Readiness
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>HIPAA Compliant</strong> healthcare data vaults & BAA execution</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span><strong>GDPR & CCPA</strong> data privacy & erasure lifecycle management</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span><strong>OWASP Top 10</strong> security audits & penetration testing ready</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Private LLMs:</strong> Zero-training leak guarantee for proprietary IP</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
