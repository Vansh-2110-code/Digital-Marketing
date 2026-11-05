import React, { useState, useEffect } from 'react';
import { Phone, Sparkles, MessageSquare, Zap, PhoneCall } from 'lucide-react';

export default function StickyBottomBar({ onOpenAuditModal, onOpenCallModal }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show sticky bottom bar after scrolling down 250px
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 transition-all duration-500 transform translate-y-0">
      {/* Top Border Glow Bar */}
      <div className="h-1 bg-gradient-to-r from-red-600 via-rose-500 to-amber-400"></div>

      <div className="bg-[#0B0F17]/95 backdrop-blur-xl border-t border-red-500/30 px-4 py-3 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Left Text / Value Prop */}
          <div className="flex items-center gap-3 text-left w-full sm:w-auto">
            <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/30 text-amber-400 flex items-center justify-center flex-shrink-0 animate-pulse">
              <Zap className="w-5 h-5 text-red-500 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
                  Ready To Turn Marketing Into Customers?
                </h4>
                <span className="hidden md:inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-amber-400 border border-red-500/30">
                  Bangalore Strategy
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Get a free customized ROI audit for Google Ads, SEO & Web Development.
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            
            {/* Animated "Connect With Expert" Button with Ringing Phone */}
            <a
              href="tel:+919972788225"
              className="group relative px-4 py-2.5 rounded-xl font-bold text-xs text-amber-300 bg-slate-900 hover:bg-slate-800 border border-amber-500/40 hover:border-amber-400 flex items-center gap-2 transition-all shadow-md btn-pop-up overflow-hidden"
            >
              <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
              </div>
              <span>Connect With Expert</span>
            </a>

            {/* Main Animated Primary CTA Button */}
            <button
              onClick={() => onOpenAuditModal('Sticky Footer: Free Audit')}
              className="group relative px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all btn-pop-up overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              <Sparkles className="w-3.5 h-3.5 text-amber-200 group-hover:rotate-12 transition-transform" />
              <span>Get Free Growth Audit</span>
            </button>

            {/* WhatsApp Quick Action */}
            <a
              href="https://wa.me/919972788225?text=Hi%20Sanna%20Innovations,%20I'd%20like%20to%20connect%20with%20a%20marketing%20expert."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-950/60 text-emerald-400 hover:bg-emerald-900 border border-emerald-500/40 transition-colors hidden md:flex"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

          </div>

        </div>
      </div>
    </div>
  );
}
