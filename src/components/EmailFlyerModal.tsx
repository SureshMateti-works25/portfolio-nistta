import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  X,
  Mail,
  Copy,
  Check,
  Download,
  ExternalLink,
  Sparkles,
  FileCode2,
  Send
} from 'lucide-react';

interface EmailFlyerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessToast: (msg: string) => void;
}

export const EmailFlyerModal: React.FC<EmailFlyerModalProps> = ({
  isOpen,
  onClose,
  onSuccessToast
}) => {
  const { theme } = useTheme();
  const [recipientEmail, setRecipientEmail] = useState('');
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  if (!isOpen) return null;

  const plainTextPitch = `Subject: Nistta Technologies — Enterprise Software, Mobile & AI Solutions

Hello,

We are Nistta Technologies — an enterprise software engineering studio and AI partner building high-performance digital platforms across 15+ specialized domains.

CORE SOFTWARE SERVICES:
• Website Development (Next.js 15, React 19, Three.js 3D Portals, 98+ Lighthouse Scores)
• Application Development (Multi-tenant Cloud SaaS, Enterprise ERPs, Microservices)
• Mobile App Development (Flutter, React Native, Swift/Kotlin, Offline-First & IoT)
• AI Services & Agents (Autonomous Agents, Private RAG, Document OCR, Computer Vision)

DOMAIN EXPERTISE & RECENT 2026 DELIVERIES:
• Logistics & Utilities: TransFlow Enterprise (LaaS + AI ETA), TIGAS Gas Distribution Platform
• Property & Living: Aparts360 (Autonomous Housing Society ERP), Real Estate 3D Portals, RR Constructions & GSR Engineering
• CRM & Automation: WaCRM (Self-Hosted WhatsApp Business CRM & No-Code Pipelines)
• Healthcare & Clinical: Sahaya (Offline-First Autism Clinical AI), Excelicare, CareMatrix EHR, LabPulse LIMS
• Retail, F&B & Lifestyle: AromaCraft Cafe & Bistro (POS/KDS/CMS), Numaish Bazaar 2027 PWA, WebkitFx v2, Salons, Nail Studios, Gyms & School ERPs

Explore our live portfolio & interactive architecture blueprints:
https://portfolio.nistta.com
Digital Flyer Link: https://portfolio.nistta.com/nistta-enterprise-flyer.html

Best regards,
Nistta Technologies
solutions@nistta.com`;

  const handleCopyHtml = async () => {
    try {
      const res = await fetch('/nistta-enterprise-flyer.html');
      const html = await res.text();
      await navigator.clipboard.writeText(html);
      setCopiedHtml(true);
      onSuccessToast('Email-ready HTML flyer copied to clipboard! Paste directly into your email campaign tool or Gmail.');
      setTimeout(() => setCopiedHtml(false), 2500);
    } catch {
      onSuccessToast('Could not copy HTML automatically. Use "Open Standalone Flyer" to view or save.');
    }
  };

  const handleCopyText = async () => {
    await navigator.clipboard.writeText(plainTextPitch);
    setCopiedText(true);
    onSuccessToast('Executive email pitch copied to clipboard!');
    setTimeout(() => setCopiedText(false), 2500);
  };

  const handleOpenMailClient = () => {
    const subject = encodeURIComponent('Nistta Technologies — Enterprise Software, Mobile & AI Solutions');
    const body = encodeURIComponent(plainTextPitch.replace(/^Subject:.*\n\n/, ''));
    const to = encodeURIComponent(recipientEmail.trim());
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-4xl max-h-[92vh] rounded-3xl border overflow-hidden shadow-2xl flex flex-col ${
          theme === 'light'
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-slate-950 border-white/15 text-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div
          className={`p-5 sm:p-6 border-b flex items-center justify-between shrink-0 ${
            theme === 'light' ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900/70'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-md">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black tracking-tight flex items-center gap-2">
                <span>Enterprise Digital Flyer &amp; Email Studio</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Share-Ready
                </span>
              </h3>
              <p className="text-xs text-indigo-400 font-semibold">
                Preview, copy email-safe HTML, or share Nistta&apos;s capabilities flyer with clients
              </p>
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
            aria-label="Close flyer modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ACTION BAR */}
        <div
          className={`px-5 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 shrink-0 ${
            theme === 'light' ? 'border-slate-200 bg-white' : 'border-white/10 bg-slate-900/40'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all"
            >
              {copiedHtml ? <Check className="w-3.5 h-3.5" /> : <FileCode2 className="w-3.5 h-3.5" />}
              <span>{copiedHtml ? 'HTML Copied!' : 'Copy Email HTML'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyText}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                theme === 'light'
                  ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                  : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
              }`}
            >
              {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedText ? 'Text Copied!' : 'Copy Text Pitch'}</span>
            </button>

            <a
              href="/nistta-enterprise-flyer.html"
              download="nistta-enterprise-flyer.html"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                theme === 'light'
                  ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                  : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download HTML</span>
            </a>

            <a
              href="/nistta-enterprise-flyer.html"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                theme === 'light'
                  ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                  : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Printable</span>
            </a>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              placeholder="client@company.com"
              className={`px-3 py-2 rounded-xl text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-48 ${
                theme === 'light'
                  ? 'bg-slate-50 border-slate-200 text-slate-900'
                  : 'bg-white/5 border-white/10 text-white placeholder-slate-500'
              }`}
            />
            <button
              type="button"
              onClick={handleOpenMailClient}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md hover:scale-[1.02] transition-all shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Email</span>
            </button>
          </div>
        </div>

        {/* LIVE FLYER PREVIEW */}
        <div className="flex-1 overflow-y-auto bg-[#0b1120] p-4 sm:p-6">
          <div className="max-w-[680px] mx-auto rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <iframe
              src="/nistta-enterprise-flyer.html"
              title="Nistta Enterprise Flyer Preview"
              className="w-full h-[640px] bg-[#0b1120] border-0"
            />
          </div>
          <div className="text-center mt-4 text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Shareable direct link: <strong className="text-indigo-400">https://portfolio.nistta.com/nistta-enterprise-flyer.html</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
