import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Send, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface ContactSectionProps {
  onSuccessToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onSuccessToast }) => {
  const { theme } = useTheme();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    domain: 'Hospital & Healthcare',
    service: 'Mobile & Web Application',
    budget: '$15k - $35k',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      onSuccessToast('Thank you! Your inquiry has been routed to our Lead Solution Architect. We will reach out within 24 hours.');
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-xs font-bold uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Start Building Today</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Ready To Launch Your Next <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              High-Impact Digital Solution?
            </span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Schedule an architectural discovery session with our senior engineering team. We deliver fixed-scope estimates, technical blueprints, and wireframes within 48 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: CONTACT DETAILS & CREDENTIALS */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`p-8 rounded-3xl border ${
              theme === 'light' ? 'bg-white border-slate-200 shadow-xl' : 'bg-slate-900/90 border-white/10 shadow-2xl'
            }`}>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Nistta Global Delivery</span>
              </h3>

              <div className="space-y-5 text-xs sm:text-sm">
                
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase">Direct Engineering Desk</div>
                    <a href="mailto:solutions@nistta.com" className="font-bold hover:text-indigo-400 transition-colors">
                      solutions@nistta.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase">Consultation Hotline & WhatsApp</div>
                    <a
                      href="https://wa.me/917816058810"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold hover:text-indigo-400 transition-colors"
                    >
                      +91 7816058810
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase">Response SLA</div>
                    <div className="font-bold text-emerald-400">Under 24 Hours Guaranteed</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase">Delivery Hubs</div>
                    <div className="font-medium">San Francisco &bull; London &bull; Hyderabad</div>
                  </div>
                </div>

              </div>

              <div className="mt-8 pt-6 border-t border-slate-700/20 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Standard Non-Disclosure Agreement (NDA) signed upon request</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Direct architectural consultation with Principal Engineers, never sales reps</span>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: INTERACTIVE RFP FORM */}
          <div className="lg:col-span-7">
            
            <div className={`p-6 sm:p-10 rounded-3xl border backdrop-blur-xl ${
              theme === 'light' ? 'bg-white border-slate-200 shadow-2xl' : 'bg-slate-900/90 border-white/10 shadow-2xl'
            }`}>
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black">Project Ingestion Successful!</h3>
                  <p className={`text-sm max-w-md mx-auto ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                    We have received your project details. A Senior Solutions Architect from the <strong>{formData.domain}</strong> practice group will contact you with initial wireframes and an architectural roadmap.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className={`w-full px-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                            : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className={`w-full px-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                            : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className={`w-full px-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                            : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Enterprise Health / Construction Group"
                        className={`w-full px-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                            : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Target Industry
                      </label>
                      <select
                        value={formData.domain}
                        onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                        className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 text-slate-900'
                            : 'bg-slate-900 border-white/10 text-white'
                        }`}
                      >
                        <option>Hospital & Healthcare</option>
                        <option>Clinic & OPD Practices</option>
                        <option>Real Estate & PropTech</option>
                        <option>Constructions & Civil DPR</option>
                        <option>Housing Society OS</option>
                        <option>Gas Cylinder Distribution</option>
                        <option>Transport Agency & TMS</option>
                        <option>Salons & Hair Studios</option>
                        <option>Nail Studio & Aesthetics</option>
                        <option>Gym & Fitness Centers</option>
                        <option>Cafe & QR Dining POS</option>
                        <option>Grocery & Quick Commerce</option>
                        <option>School & Campus ERP</option>
                        <option>Custom Enterprise AI</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Core Service Needed
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 text-slate-900'
                            : 'bg-slate-900 border-white/10 text-white'
                        }`}
                      >
                        <option>Website Development (Next.js)</option>
                        <option>Application Development (Cloud SaaS)</option>
                        <option>Mobile App (Flutter / React Native)</option>
                        <option>AI Services & Autonomous Agents</option>
                        <option>Turnkey Full-Stack Ecosystem</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          theme === 'light'
                            ? 'bg-slate-50 border-slate-200 text-slate-900'
                            : 'bg-slate-900 border-white/10 text-white'
                        }`}
                      >
                        <option>$5k - $15k</option>
                        <option>$15k - $35k</option>
                        <option>$35k - $75k</option>
                        <option>$75k+ Enterprise</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Tell Us About Your Vision & Workflows
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe what you are looking to build (e.g. 'We need a patient booking app synced with our existing hospital EHR and WhatsApp reminders...')"
                      className={`w-full px-4 py-2.5 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                          : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl shadow-indigo-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group"
                  >
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span>{isSubmitting ? 'Submitting Specification...' : 'Request Architectural Discovery & SOW'}</span>
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
