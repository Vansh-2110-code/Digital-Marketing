import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Send, Calendar, Phone, Clock, ShieldCheck } from 'lucide-react';
import { leadService } from '../services/leadService';
import { sanitizePhoneInput, validateLeadFields } from '../utils/formValidation';
import { TurnstileWidget, HoneypotField } from './TurnstileWidget';

export default function AuditModal({ isOpen, onClose, title = "Free Marketing Audit" }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    websiteUrl: '',
    monthlyBudget: '50k - 1L',
    notes: ''
  });
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const validationErrors = validateLeadFields({
      name: form.name,
      phone: form.phone,
      email: form.email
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
    setLoading(true);
    const cleanedForm = {
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      websiteUrl: form.websiteUrl.trim(),
      turnstileToken,
      company_website: companyWebsite
    };
    const result = await leadService.saveLead(cleanedForm);

    if (result?.success) {
      onClose();
      // Keep button locked while navigating to Thank You Page (fires Google Ads conversion only on 200/201 OK)
      window.location.href = `/thank-you?name=${encodeURIComponent(cleanedForm.name)}`;
      return;
    }

    setLoading(false);

    if (result?.dropped) {
      setIsSubmitted(true);
      setTurnstileReset((prev) => prev + 1);
      return;
    }

    setSubmitError(result?.error || 'Verification failed. Please try again.');
    setTurnstileReset((prev) => prev + 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0F172A] border border-slate-700/80 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden">
        
        {/* Top Glow bar with Brand Red and Gold */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-rose-500 to-amber-400"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-red-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-red-500/40 animate-bounce">
              <CheckCircle2 className="w-10 h-10 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-white">Request Received!</h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
              Our lead growth strategist in Bangalore will examine your website and ad history. We will reach out to <strong className="text-amber-400">{form.phone || form.email}</strong> within 2 business hours.
            </p>
            <button
              onClick={() => { setIsSubmitted(false); onClose(); }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 text-white font-bold text-xs shadow-md"
            >
              Done & Close Window
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-amber-400 text-[11px] font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-red-500" /> SANNA GROWTH ASSESSMENT
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">{title}</h3>
              <p className="text-xs text-slate-400 mt-1">Get a custom audit of your Google Ads, SEO rankings, and website conversion performance.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Rao"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none ${
                    errors.name ? 'border-red-500' : 'border-slate-700 focus:border-red-500'
                  }`}
                />
                {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    maxLength={18}
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => {
                      const sanitized = sanitizePhoneInput(e.target.value);
                      setForm({ ...form, phone: sanitized });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none ${
                      errors.phone ? 'border-red-500' : 'border-slate-700 focus:border-red-500'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="vikram@company.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none ${
                      errors.email ? 'border-red-500' : 'border-slate-700 focus:border-red-500'
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Website URL or Company Name</label>
                <input
                  type="text"
                  placeholder="https://yourcompany.com"
                  value={form.websiteUrl}
                  onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Est. Monthly Ad Budget</label>
                <select
                  value={form.monthlyBudget}
                  onChange={(e) => setForm({ ...form, monthlyBudget: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                >
                  <option value="Under 30k">Under ₹30,000 / month</option>
                  <option value="30k - 50k">₹30,000 - ₹50,000 / month</option>
                  <option value="50k - 1L">₹50,000 - ₹1,00,000 / month</option>
                  <option value="1L - 3L">₹1,00,000 - ₹3,00,000 / month</option>
                  <option value="3L+">₹3,00,000+ / month</option>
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
                disabled={loading}
                className="w-full mt-2 py-3.5 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {loading ? 'Submitting Audit Request...' : (
                  <>
                    <Send className="w-4 h-4 text-amber-200" /> Confirm Free Audit Request
                  </>
                )}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
