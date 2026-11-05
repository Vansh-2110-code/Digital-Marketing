import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, Menu, X, Sparkles, MessageSquare } from 'lucide-react';

export default function Navbar({ onOpenAuditModal, onOpenCallModal, onOpenAdminModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Challenges', href: '#challenges' },
    { name: 'Services', href: '#services' },
    { name: 'Growth Process', href: '#process' },
    { name: 'Industries', href: '#industries' },
    { name: 'Ads vs SEO', href: '#strategy' },
    { name: 'FAQs', href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#0B0F17]/95 backdrop-blur-md py-2.5 border-b border-slate-800/80 shadow-2xl' 
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo with Image */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="h-12 w-auto flex items-center justify-center p-1 rounded-xl bg-white/90 border border-slate-700/50 shadow-md group-hover:scale-105 transition-transform">
              <img 
                src="/sanna_logo_golden_New.png" 
                alt="Sanna Innovations Logo" 
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5 font-bold text-lg text-white tracking-tight leading-none">
                <span>SANNA</span>
                <span className="text-red-500">INNOVATIONS</span>
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              </div>
              <span className="font-cursive text-amber-400 text-xs tracking-wider block mt-0.5">
                Delivering Reality...
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/919972788225?text=Hi%20Sanna%20Innovations,%20I'm%20interested%20in%20scaling%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 flex items-center gap-1.5 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
              WhatsApp
            </a>
            
            <button
              onClick={() => onOpenAuditModal('Free Audit')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-md shadow-red-600/25 flex items-center gap-1.5 transition-all hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              Get Free Audit
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => onOpenAuditModal('Free Audit')}
              className="px-3 py-1.5 text-xs font-bold text-white bg-red-600 rounded-lg shadow"
            >
              Free Audit
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-lg bg-slate-800/60"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0F17]/98 border-b border-slate-800 px-4 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-200 hover:text-amber-400 py-1"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAuditModal('Free Audit'); }}
              className="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-600 to-amber-500 text-center flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Get Free Marketing Audit
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenCallModal(); }}
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 border border-slate-700 text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-amber-400" /> Book Strategy Call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
