import React, { useState } from 'react';
import { Phone, Mail, MapPin, Linkedin, Instagram, Facebook, Twitter, Shield, FileText, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenAuditModal, onOpenAdminModal }) {
  const [activeModal, setActiveModal] = useState(null); // 'privacy' or 'terms'

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070A0F] border-t border-slate-800 text-slate-400 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand Info & Logo */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="h-12 w-auto p-1.5 rounded-xl bg-white/90 border border-slate-700/50 shadow-md">
                <img 
                  src="/sanna_logo_golden_New.png" 
                  alt="Sanna Innovations Logo" 
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <div className="text-lg font-bold tracking-tight text-white flex items-center gap-1">
                  <span>SANNA</span>
                  <span className="text-red-500">INNOVATIONS</span>
                </div>
                <span className="font-cursive text-amber-400 text-xs tracking-wider block">
                  Delivering Reality...
                </span>
              </div>
            </a>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Sanna Innovations is a performance-first digital marketing and web development agency in Bangalore. We help ambitious businesses generate consistent qualified leads, dominate Google rankings, and scale revenue.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-red-500/40 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-red-500/40 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-red-500/40 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-red-500/40 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Growth Solutions</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Performance Marketing</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">SEO & Content Marketing</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Social Media Growth</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Website Development</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Branding & Identity</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Creative Design & Videos</a></li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#challenges" className="hover:text-amber-400 transition-colors">Challenges Solved</a></li>
              <li><a href="#process" className="hover:text-amber-400 transition-colors">Growth Process</a></li>
              <li><a href="#industries" className="hover:text-amber-400 transition-colors">Industries Served</a></li>
              <li><a href="#strategy" className="hover:text-amber-400 transition-colors">Ads vs. SEO Strategy</a></li>
              <li><a href="#faq" className="hover:text-amber-400 transition-colors">Client FAQs</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Info (Bangalore Office) */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Bangalore Office</h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">
                  Sanna Innovations, Indiranagar 100ft Road, Bangalore, Karnataka 560038, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="tel:+919972788225" className="hover:text-white transition-colors">+91 99727 88225</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
                <a href="mailto:growth@sannainnovations.com" className="hover:text-white transition-colors">growth@sannainnovations.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar - Public Links Only */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Sanna Innovations. All rights reserved. Delivering Reality...</p>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setActiveModal('privacy')}
              className="hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => setActiveModal('terms')}
              className="hover:text-amber-400 transition-colors"
            >
              Terms & Conditions
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Privacy Policy / Terms Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">
                {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button 
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>
            
            <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
              {activeModal === 'privacy' ? (
                <>
                  <p>At Sanna Innovations, we respect your personal and commercial data privacy. Information collected through form submissions is strictly utilized to provide marketing assessments, ROI consultations, and service updates.</p>
                  <p>We do not share, sell, or rent your contact details, phone numbers, or corporate emails to third parties. All lead details are protected under standard encryption and privacy regulations in India.</p>
                </>
              ) : (
                <>
                  <p>By using the Sanna Innovations website and inquiring about our services, you agree to our engagement terms. All growth projections generated via our interactive calculators represent strategic benchmarks based on historical performance data.</p>
                  <p>Specific campaign outcomes depend on agreed marketing budgets, ad spend, and client sales close rates. Formal agreements are executed upon custom proposal approval.</p>
                </>
              )}
            </div>

            <div className="pt-3 border-t border-slate-800 text-right">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-600 to-amber-500 text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
}
