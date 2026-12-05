import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Calendar, 
  TrendingUp, 
  MessageSquare, 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  Users, 
  ArrowRight,
  Send,
  Zap,
  Flame,
  Star
} from 'lucide-react';

import { leadService } from '../services/leadService';
import { sanitizePhoneInput, validateLeadFields } from '../utils/formValidation';
import { TurnstileWidget, HoneypotField } from './TurnstileWidget';

export default function HeroSection({ onOpenAuditModal, onOpenCallModal }) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    mobileNumber: '',
    email: '',
    serviceInterested: 'Performance Marketing (Google & Meta Ads)'
  });

  const [companyWebsite, setCompanyWebsite] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Rotating Typewriter target words
  const dynamicWords = [
    "More Customers.",
    "Qualified Leads.",
    "Higher Revenue.",
    "Predictable Growth.",
    "Top Google Ranks."
  ];

  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Smooth Typewriter Animation logic
  useEffect(() => {
    const fullText = dynamicWords[wordIndex];
    let timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, 40);
    } else {
      timeout = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, 80);
    }

    if (!isDeleting && currentText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % dynamicWords.length);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, wordIndex]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateLeadFields({
      name: formData.fullName,
      company: formData.companyName,
      requireCompany: true,
      phone: formData.mobileNumber,
      email: formData.email
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!companyWebsite.trim() && !turnstileToken) {
      setSubmitError('Please wait for security verification to complete.');
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);
    const cleanedData = {
      ...formData,
      fullName: formData.fullName.trim(),
      companyName: formData.companyName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      email: formData.email.trim(),
      turnstileToken,
      company_website: companyWebsite
    };
    const result = await leadService.saveLead(cleanedData);

    if (result?.success) {
      // Keep button locked while navigating to Thank You Page (fires Google Ads conversion only on 200/201 OK)
      window.location.href = `/thank-you?name=${encodeURIComponent(cleanedData.fullName)}`;
      return;
    }

    setIsSubmitting(false);

    if (result?.dropped) {
      // Honeypot triggered: show non-converting confirmation without firing Google Ads conversion
      setSubmitted(true);
      setTurnstileReset((prev) => prev + 1);
      return;
    }

    setSubmitError(result?.error || 'Verification failed. Please try again.');
    setTurnstileReset((prev) => prev + 1);
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-mesh-grid">
      {/* Background Animated Ambient Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Animated Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/90 border border-red-500/40 shadow-lg shadow-red-500/10 text-amber-400 text-xs font-semibold tracking-wide">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>BANGALORE'S #1 DATA-DRIVEN DIGITAL GROWTH AGENCY</span>
            </div>

            {/* Main Headline with Typewriter + Gradient Text Animation */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
              Your Business Doesn't Need More Marketing.{' '}
              <span className="block mt-2">
                It Needs{' '}
                <span className="relative inline-flex items-center align-bottom py-1 min-h-[1.25em]">
                  <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400 font-black animate-gradient-text">
                    {currentText}
                  </span>
                  {/* Blinking Typewriter Cursor */}
                  <span className="w-1.5 h-[0.8em] bg-amber-400 ml-1.5 rounded-sm animate-pulse inline-block"></span>
                </span>
              </span>
            </h1>

            {/* Supporting Text with Animated Highlight */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              You've invested in ads, posted on social media, and even hired agencies—but the enquiries still aren't consistent. At <strong className="text-white font-semibold underline decoration-red-500/80 decoration-2 underline-offset-4">Sanna Innovations</strong>, we help businesses in Bangalore generate qualified leads, improve Google rankings, and grow revenue through data-driven digital marketing strategies tailored to your goals.
            </p>

            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/90 border border-amber-500/30 text-slate-200 text-xs">
              <img src="/sanna_logo_golden_New.png" alt="Sanna Logo" className="h-6 w-auto" />
              <div>
                <span className="font-bold text-white block">Sanna Innovations</span>
                <span className="font-cursive text-amber-400 text-sm tracking-wider">Delivering Reality...</span>
              </div>
            </div>

            {/* Live Social Proof Floating Badge */}
            <div className="inline-flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
              <div className="flex items-center -space-x-2">
                <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-[#0B0F17]">
                  SI
                </div>
                <div className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-[10px] ring-2 ring-[#0B0F17]">
                  ⭐
                </div>
                <div className="w-7 h-7 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-[#0B0F17]">
                  <Flame className="w-3.5 h-3.5 fill-current text-amber-300" />
                </div>
              </div>
              <div>
                <span className="font-bold text-white block">🔥 148+ Qualified Leads Generated</span>
                <span className="text-[11px] text-slate-400">For Bangalore Clinics, Real Estate & E-com brands this week</span>
              </div>
            </div>

            {/* 4 CTA Buttons Grid with Red & Gold Branding */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
              <button
                onClick={() => onOpenAuditModal('Free Marketing Audit')}
                className="group relative w-full px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-xl shadow-red-600/25 flex items-center justify-center gap-2 transition-all hover:-translate-y-1 overflow-hidden btn-pop-up"
              >
                <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
                <Sparkles className="w-4 h-4 text-amber-200 group-hover:rotate-12 transition-transform" />
                Get Free Marketing Audit
              </button>

              <button
                onClick={() => onOpenCallModal()}
                className="group w-full px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-800/90 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 flex items-center justify-center gap-2 transition-all hover:-translate-y-1 btn-pop-up"
              >
                <Calendar className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                Book Free Strategy Call
              </button>

              <button
                onClick={() => onOpenAuditModal('Custom Growth Plan')}
                className="group w-full px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-red-950/40 hover:bg-red-900/50 border border-red-500/40 hover:border-red-400 flex items-center justify-center gap-2 transition-all hover:-translate-y-1 btn-pop-up"
              >
                <TrendingUp className="w-4 h-4 text-red-400 group-hover:translate-x-0.5 transition-transform" />
                Get Custom Growth Plan
              </button>

              <a
                href="https://wa.me/919972788225?text=Hi%20Sanna%20Innovations,%20I'd%20like%20to%20chat%20about%20lead%20generation."
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-amber-300 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/40 flex items-center justify-center gap-2 transition-all hover:-translate-y-1 btn-pop-up"
              >
                <MessageSquare className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Micro proof line */}
            <div className="pt-2 flex items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-500" /> 100% Free Strategy
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" /> Tailored for Bangalore
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-500" /> No Hard Sales
              </span>
            </div>

          </div>

          {/* Right Lead Form Container with Crimson Glow Border */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-700/60 shadow-2xl relative group">
              
              {/* Highlight Ribbon with Pulse Glow */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-red-600 to-amber-500 text-white text-[11px] font-bold tracking-wider uppercase shadow-lg shadow-red-600/30 flex items-center gap-1.5 animate-bounce">
                <Zap className="w-3.5 h-3.5 fill-current text-amber-200" /> Instant Growth Assessment
              </div>

              <div className="mb-6 text-center pt-2">
                <h2 className="text-xl font-bold text-white">Claim Your Free Strategy Consultation</h2>
                <p className="text-xs text-slate-400 mt-1">Fill out the form below to receive a personalized ROI audit for your business.</p>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto border border-red-500/40 animate-bounce">
                    <CheckCircle2 className="w-10 h-10 text-amber-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Thank You, {formData.fullName || 'Partner'}!</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Our Bangalore growth team is analyzing your request. A senior marketing strategist will connect with you via <strong className="text-amber-400">{formData.mobileNumber || 'phone'}</strong> within 2 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-4 py-2 rounded-lg bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all ${
                        errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-700/80 focus:border-red-500 focus:ring-red-500'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Company Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Tech Solutions"
                      value={formData.companyName}
                      onChange={(e) => {
                        setFormData({ ...formData, companyName: e.target.value });
                        if (errors.company) setErrors({ ...errors, company: '' });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all ${
                        errors.company ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-700/80 focus:border-red-500 focus:ring-red-500'
                      }`}
                    />
                    {errors.company && <p className="text-[11px] text-red-400 mt-1">{errors.company}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        inputMode="tel"
                        required
                        maxLength={18}
                        placeholder="+91 98765 43210"
                        value={formData.mobileNumber}
                        onChange={(e) => {
                          const sanitized = sanitizePhoneInput(e.target.value);
                          setFormData({ ...formData, mobileNumber: sanitized });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all ${
                          errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-700/80 focus:border-red-500 focus:ring-red-500'
                        }`}
                      />
                      {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="rahul@company.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all ${
                          errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-700/80 focus:border-red-500 focus:ring-red-500'
                        }`}
                      />
                      {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Services Interested In *</label>
                    <select
                      value={formData.serviceInterested}
                      onChange={(e) => setFormData({ ...formData, serviceInterested: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-sm text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                    >
                      <option value="Performance Marketing (Google & Meta Ads)">Performance Marketing (Google & Meta Ads)</option>
                      <option value="SEO & Content Marketing">SEO & Content Marketing</option>
                      <option value="Social Media Growth">Social Media Growth</option>
                      <option value="Website Development">Website Development</option>
                      <option value="Branding & Identity">Branding & Identity</option>
                      <option value="Creative Design & Videos">Creative Design & Videos</option>
                      <option value="Full Digital Growth Package">Full Digital Growth Package</option>
                    </select>
                  </div>

                  <HoneypotField value={companyWebsite} onChange={setCompanyWebsite} />

                  <TurnstileWidget
                    onVerify={(token) => {
                      setTurnstileToken(token);
                      if (token && submitError) setSubmitError('');
                    }}
                    resetSignal={turnstileReset}
                  />

                  {submitError && (
                    <p className="text-xs text-red-400 text-center bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 hover:scale-[1.02] btn-pop-up"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Processing...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-amber-200" /> Get Free Growth Audit Now
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-slate-500 text-center mt-2">
                    🔒 Your privacy is strictly protected. No spam ever.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Trust Badges Strip integrated into Hero bottom */}
        <div className="mt-16 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card rounded-xl p-4 flex items-center gap-3 border border-slate-800 hover:border-red-500/30 transition-all group">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Google Ads Certified</h4>
              <p className="text-[11px] text-slate-400">High-ROI Paid Campaigns</p>
            </div>
          </div>

          <div className="glass-card rounded-xl p-4 flex items-center gap-3 border border-slate-800 hover:border-amber-500/30 transition-all group">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">SEO Experts</h4>
              <p className="text-[11px] text-slate-400">Long-Term Organic Growth</p>
            </div>
          </div>

          <div className="glass-card rounded-xl p-4 flex items-center gap-3 border border-slate-800 hover:border-red-500/30 transition-all group">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Performance Marketing</h4>
              <p className="text-[11px] text-slate-400">Meta & Social Scale</p>
            </div>
          </div>

          <div className="glass-card rounded-xl p-4 flex items-center gap-3 border border-slate-800 hover:border-amber-500/30 transition-all group">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Website Development</h4>
              <p className="text-[11px] text-slate-400">Conversion Optimized</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
