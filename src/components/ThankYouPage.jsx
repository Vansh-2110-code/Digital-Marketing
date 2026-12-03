import React, { useEffect } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  MessageSquare, 
  PhoneCall, 
  ArrowLeft, 
  Calendar, 
  ShieldCheck, 
  Zap, 
  Award, 
  TrendingUp,
  Clock
} from 'lucide-react';

export default function ThankYouPage({ onGoHome }) {
  // Get prospect name from URL params if available
  const urlParams = new URLSearchParams(window.location.search);
  const prospectName = urlParams.get('name') || '';

  useEffect(() => {
    window.scrollTo(0, 0);

    // Event snippet for Submit lead form (2) conversion page
    if (!window.__gtag_lead_fired && typeof window.gtag === 'function') {
      window.__gtag_lead_fired = true;
      window.gtag('event', 'conversion', {
        'send_to': 'AW-18362407543/qvfnCP6347EdEPe08LNE',
        'value': 1.0,
        'currency': 'INR'
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 font-sans selection:bg-red-600 selection:text-white flex flex-col justify-between relative overflow-hidden bg-mesh-grid">
      
      {/* Background Animated Ambient Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>

      {/* Header Bar */}
      <header className="py-6 px-4 sm:px-8 border-b border-slate-800/80 bg-[#0B0F17]/90 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="/" onClick={(e) => { e.preventDefault(); onGoHome(); }} className="flex items-center gap-3 group">
            <div className="h-11 w-auto flex items-center justify-center p-1 rounded-xl bg-white/90 border border-slate-700/50 shadow-md group-hover:scale-105 transition-transform">
              <img 
                src="/sanna_logo_golden_New.png" 
                alt="Sanna Innovations Logo" 
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-lg text-white tracking-tight leading-none">
                <span>SANNA</span>
                <span className="text-red-500">INNOVATIONS</span>
              </div>
              <span className="font-cursive text-amber-400 text-xs tracking-wider block mt-0.5">
                Delivering Reality...
              </span>
            </div>
          </a>

          <button
            onClick={onGoHome}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" /> Return to Website
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12 sm:py-20 relative z-10 text-center my-auto space-y-8">
        
        {/* Animated Celebration Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-amber-500/40 shadow-xl text-amber-400 text-xs font-bold tracking-wide animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>REQUEST SUBMITTED SUCCESSFULLY</span>
        </div>

        {/* Big Success Icon */}
        <div className="relative inline-block">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-red-600 via-rose-600 to-amber-500 p-1 shadow-2xl shadow-red-600/30 mx-auto flex items-center justify-center animate-pulse">
            <div className="w-full h-full bg-[#0B0F17] rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-14 h-14 sm:w-16 sm:h-16 text-amber-400" />
            </div>
          </div>
          <span className="absolute -top-2 -right-2 text-2xl animate-spin-slow">✨</span>
          <span className="absolute -bottom-2 -left-2 text-2xl animate-bounce">🚀</span>
        </div>

        {/* Personalized Heading */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Thank You{prospectName ? `, ${prospectName}` : ''}! 🎉
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Your growth audit request has been safely received by our team at <strong className="text-white font-semibold underline decoration-red-500 decoration-2 underline-offset-4">Sanna Innovations</strong>.
          </p>
        </div>

        {/* Status Tracker Card */}
        <div className="glass-card max-w-2xl mx-auto rounded-3xl p-6 sm:p-8 border border-red-500/30 shadow-2xl text-left space-y-6">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-4">
            <Zap className="w-4 h-4 text-amber-400 fill-current" /> What Happens Next?
          </h3>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  Data Analysis & Competitor Audit <span className="text-[10px] text-amber-400 font-medium bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">In Progress</span>
                </h4>
                <p className="text-xs text-slate-400 mt-1">Our Bangalore marketing strategists are reviewing your domain, competitors, and growth opportunities.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  Direct Expert Follow-Up <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1"><Clock className="w-3 h-3" /> Within 2 Hours</span>
                </h4>
                <p className="text-xs text-slate-400 mt-1">A senior marketing specialist will contact you via phone/email with your custom ROI proposal.</p>
              </div>
            </div>
          </div>

          {/* Direct Actions Grid */}
          <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="https://wa.me/919972788225?text=Hi%20Sanna%20Innovations,%20I%20just%20submitted%20a%20growth%20audit%20request%20on%20your%20website!"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl font-bold text-xs text-amber-300 bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/40 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              Need Urgent Help? Chat on WhatsApp
            </a>

            <a
              href="tel:+919972788225"
              className="px-4 py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <PhoneCall className="w-4 h-4 text-amber-200" />
              Call Specialist (+91 99727 88225)
            </a>
          </div>
        </div>

        {/* Micro Trust Badges */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" /> Certified Performance Partner
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-red-500" /> 100% Privacy Protection
          </span>
          <span className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-amber-400" /> Guaranteed Actionable ROI
          </span>
        </div>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-800 text-center text-xs text-slate-500 relative z-10">
        <p>© {new Date().getFullYear()} Sanna Innovations. All rights reserved. Delivering Reality...</p>
      </footer>

    </div>
  );
}
