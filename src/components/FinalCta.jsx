import React from 'react';
import { Sparkles, Calendar, FileText, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function FinalCta({ onOpenAuditModal, onOpenCallModal }) {
  return (
    <section className="py-20 lg:py-28 bg-[#0B0F17] relative overflow-hidden">
      
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-red-600/10 to-amber-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="glass-card rounded-3xl p-8 sm:p-14 border border-red-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-red-950/60 shadow-2xl text-center space-y-8 max-w-5xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/20 text-amber-400 text-xs font-bold tracking-wide">
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>TAKE THE NEXT STEP FOR YOUR BUSINESS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Ready to Turn Your Marketing Into{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400 block mt-2">
              Measurable Business Growth?
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Whether you're looking to generate more leads, improve your Google rankings, build a stronger brand, or launch high-performing advertising campaigns, Sanna Innovations has the expertise to help your business succeed.
          </p>

          {/* 4 Action CTAs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-2">
            
            <button
              onClick={() => onOpenAuditModal('Final CTA: Free Audit')}
              className="w-full px-5 py-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-xl shadow-red-600/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              Get Free Audit
            </button>

            <button
              onClick={onOpenCallModal}
              className="w-full px-5 py-4 rounded-xl font-semibold text-xs sm:text-sm text-slate-200 bg-slate-800/90 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              Book Strategy Call
            </button>

            <button
              onClick={() => onOpenAuditModal('Final CTA: Request Proposal')}
              className="w-full px-5 py-4 rounded-xl font-semibold text-xs sm:text-sm text-slate-200 bg-red-950/40 hover:bg-red-900/50 border border-red-500/40 hover:border-red-400 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <FileText className="w-4 h-4 text-red-400" />
              Request Proposal
            </button>

            <a
              href="https://wa.me/919972788225?text=Hi%20Sanna%20Innovations,%20I'm%20ready%20to%20grow%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-5 py-4 rounded-xl font-semibold text-xs sm:text-sm text-amber-300 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/40 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              WhatsApp Now
            </a>

          </div>

          <div className="pt-4 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-red-500" /> Fast 2-Hour Response
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400" /> Bangalore Local Office
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-red-500" /> Customized Growth Proposal
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
