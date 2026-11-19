import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  X, 
  Calculator, 
  Check, 
  Sparkles, 
  Send
} from 'lucide-react';

interface CostEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessToast: (msg: string) => void;
}

export const CostEstimatorModal: React.FC<CostEstimatorModalProps> = ({ isOpen, onClose, onSuccessToast }) => {
  const { theme } = useTheme();

  // State
  const [selectedDomain, setSelectedDomain] = useState<string>('Healthcare & Clinics');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Web Application (SaaS)', 'Mobile App (iOS/Android)']);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['AI Assistant / Smart Chat', 'Payment Gateway & Invoicing']);
  const [timelineSpeed, setTimelineSpeed] = useState<'standard' | 'express'>('standard');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userPhone, setUserPhone] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const domains = [
    'Healthcare & Clinics',
    'Hospital ERP & Labs',
    'Real Estate & Property',
    'Constructions & Civil',
    'Housing Society OS',
    'Transport & Logistics',
    'Gas Cylinder Distribution',
    'Salons & Nail Studios',
    'Gym & Fitness Clubs',
    'Cafe & Restaurant POS',
    'Grocery Quick Commerce',
    'School & Campus ERP',
    'Custom AI Platform'
  ];

  const platforms = [
    'Web Application (SaaS)',
    'Mobile App (iOS/Android)',
    'Public Marketing Website',
    'Admin Analytics Console',
    'IoT / Hardware Gateway'
  ];

  const addons = [
    'AI Assistant / Smart Chat',
    'Document OCR & PDF Intelligence',
    'Real-time GPS / Route Optimization',
    'Payment Gateway & Invoicing',
    'Biometric / QR Gate Integration',
    'Multi-Language & WhatsApp Sync'
  ];

  const togglePlatform = (p: string) => {
    if (selectedPlatforms.includes(p)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(selectedPlatforms.filter(item => item !== p));
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, p]);
    }
  };

  const toggleAddon = (a: string) => {
    if (selectedAddons.includes(a)) {
      setSelectedAddons(selectedAddons.filter(item => item !== a));
    } else {
      setSelectedAddons([...selectedAddons, a]);
    }
  };

  // Calculation logic
  const calculateEstimate = () => {
    let baseWeeks = 4;
    let basePriceUSD = 4500;

    // Platform additions
    baseWeeks += (selectedPlatforms.length - 1) * 2;
    basePriceUSD += (selectedPlatforms.length - 1) * 2500;

    // Addons additions
    baseWeeks += selectedAddons.length * 1;
    basePriceUSD += selectedAddons.length * 900;

    if (timelineSpeed === 'express') {
      baseWeeks = Math.max(3, Math.round(baseWeeks * 0.7));
      basePriceUSD = Math.round(basePriceUSD * 1.25);
    }

    return {
      weeks: `${baseWeeks}-${baseWeeks + 2} weeks`,
      priceRange: `$${basePriceUSD.toLocaleString()} - $${(basePriceUSD + 3500).toLocaleString()}`,
      sprintCount: `${Math.ceil(baseWeeks / 2)} Bi-Weekly Sprints`
    };
  };

  const estimate = calculateEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onSuccessToast('Estimate proposal successfully dispatched! Our Solution Architect will email your detailed architectural roadmap shortly.');
      setIsSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className={`relative w-full max-w-3xl max-h-[92vh] rounded-3xl border overflow-hidden shadow-2xl flex flex-col transition-all ${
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
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-md">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">Interactive Project Estimator</h3>
              <p className="text-xs text-amber-500 font-semibold">Instant scoping & architectural cost modeling</p>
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
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* STEP 1: DOMAIN */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              1. Select Industry Domain
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {domains.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDomain(d)}
                  className={`p-2.5 rounded-xl text-xs font-semibold border text-left transition-all ${
                    selectedDomain === d
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : theme === 'light'
                      ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: PLATFORMS */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              2. Target Deliverable Platforms (Select all that apply)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {platforms.map((p) => {
                const isChecked = selectedPlatforms.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePlatform(p)}
                    className={`p-3 rounded-xl text-xs font-semibold border flex items-center justify-between transition-all ${
                      isChecked
                        ? 'bg-purple-600 text-white border-purple-600 shadow-md'
                        : theme === 'light'
                        ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{p}</span>
                    <div className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                      isChecked ? 'bg-white text-purple-600 border-white' : 'border-slate-500'
                    }`}>
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: ADDONS */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              3. Advanced Capabilities & Integrations
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {addons.map((a) => {
                const isChecked = selectedAddons.includes(a);
                return (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleAddon(a)}
                    className={`p-3 rounded-xl text-xs font-semibold border flex items-center justify-between transition-all ${
                      isChecked
                        ? 'bg-pink-600 text-white border-pink-600 shadow-md'
                        : theme === 'light'
                        ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{a}</span>
                    <div className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                      isChecked ? 'bg-white text-pink-600 border-white' : 'border-slate-500'
                    }`}>
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 4: TIMELINE PACING */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              4. Project Delivery Pace
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTimelineSpeed('standard')}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                  timelineSpeed === 'standard'
                    ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400 ring-2 ring-indigo-500/30'
                    : theme === 'light' ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
                }`}
              >
                <div className="font-bold">Standard Bi-Weekly Cadence</div>
                <div className="text-[11px] opacity-80 mt-0.5">Recommended agile pacing</div>
              </button>

              <button
                type="button"
                onClick={() => setTimelineSpeed('express')}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                  timelineSpeed === 'express'
                    ? 'border-amber-500 bg-amber-500/10 text-amber-400 ring-2 ring-amber-500/30'
                    : theme === 'light' ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
                }`}
              >
                <div className="font-bold">Express Dedicated Squad</div>
                <div className="text-[11px] opacity-80 mt-0.5">30% faster time-to-market</div>
              </button>
            </div>
          </div>

          {/* DYNAMIC ESTIMATE SUMMARY CARD */}
          <div className={`p-5 rounded-2xl border ${
            theme === 'light' 
              ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200' 
              : 'bg-gradient-to-br from-indigo-950/40 to-purple-950/30 border-indigo-500/30'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Instant Algorithmic Estimate
                </span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 font-bold">100% Fixed Quote Cap</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Estimated Timeline</div>
                <div className="text-xl font-black text-indigo-400 mt-0.5">{estimate.weeks}</div>
                <div className="text-[10px] text-slate-500">{estimate.sprintCount}</div>
              </div>

              <div>
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Estimated Budget Range</div>
                <div className="text-xl font-black text-emerald-400 mt-0.5">{estimate.priceRange}</div>
                <div className="text-[10px] text-slate-500">Based on scope & team size</div>
              </div>

              <div>
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Includes Warranty</div>
                <div className="text-xl font-black text-purple-400 mt-0.5">90 Days SLA</div>
                <div className="text-[10px] text-slate-500">Free bug fixes & monitoring</div>
              </div>
            </div>
          </div>

          {/* SUBMIT EMAIL TO GET FORMAL SPEC */}
          <form onSubmit={handleSubmit} className="space-y-3 pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Receive Full Technical Architecture & Detailed SOW
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="email"
                required
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="work.email@company.com"
                className={`px-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                  theme === 'light'
                    ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                }`}
              />
              <input
                type="tel"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                placeholder="+1 (555) 000-0000 / WhatsApp"
                className={`px-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                  theme === 'light'
                    ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitted}
              className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitted ? 'Generating SOW Proposal...' : 'Email Me Complete Architecture & Cost SOW'}</span>
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
