import React, { useState } from 'react';
import { 
  Stethoscope, 
  GraduationCap, 
  Building2, 
  ShoppingBag, 
  Factory, 
  Hotel, 
  Briefcase, 
  Rocket, 
  Store, 
  Utensils,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function IndustriesSection({ onOpenAuditModal }) {
  const [selectedIndustry, setSelectedIndustry] = useState('Healthcare & Clinics');

  const industries = [
    { name: "Healthcare & Clinics", icon: Stethoscope, tag: "Patient Leads & Appointments", desc: "Drive high-intent local patient enquiries for specialty clinics, hospitals, and dental practices in Bangalore." },
    { name: "Education & Training", icon: GraduationCap, tag: "Student Enrolments & Admissions", desc: "Fill your courses and coaching batches with targeted student and parent acquisition campaigns." },
    { name: "Real Estate", icon: Building2, tag: "Property Buyers & Site Visits", desc: "Generate verified residential & commercial buyer leads with high site-visit conversion rates." },
    { name: "E-commerce", icon: ShoppingBag, tag: "Direct Purchase Sales & ROAS", desc: "Scale online brand sales through high-converting Google Shopping and Meta DPA ad funnels." },
    { name: "Manufacturing", icon: Factory, tag: "B2B Bulk Enquiries & Contracts", desc: "Connect directly with industrial buyers, distributors, and corporate procurement managers." },
    { name: "Hospitality", icon: Hotel, tag: "Direct Bookings & Event Enquiries", desc: "Bypass high OTA commission fees with direct hotel room and banquet booking strategies." },
    { name: "Professional Services", icon: Briefcase, tag: "High-Ticket Client Consultations", desc: "Acquire premium corporate clients for law firms, accounting practices, and IT agencies." },
    { name: "Startups", icon: Rocket, tag: "User Acquisition & Investor Deck", desc: "Rapidly validate market demand and scale paid & organic customer growth." },
    { name: "Retail", icon: Store, tag: "Foot Traffic & Store Visits", desc: "Drive hyper-local Bangalore footfall and omni-channel store purchases." },
    { name: "Restaurants", icon: Utensils, tag: "Table Reservations & Catering", desc: "Pack dining rooms and capture high-value corporate party catering contracts." }
  ];

  const current = industries.find(i => i.name === selectedIndustry) || industries[0];
  const Icon = current.icon;

  return (
    <section id="industries" className="py-20 lg:py-28 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>VERTICAL EXPERTISE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Tailored Growth Strategies For{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400">Your Specific Industry</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We understand the unique buyer behavior and compliance needs across key sectors in Bangalore.
          </p>
        </div>

        {/* Interactive Industry Chips Grid */}
        <div className="mt-12 flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
          {industries.map((ind) => {
            const IndIcon = ind.icon;
            const isSelected = selectedIndustry === ind.name;
            return (
              <button
                key={ind.name}
                onClick={() => setSelectedIndustry(ind.name)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                  isSelected 
                    ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white border-red-400 shadow-lg shadow-red-600/20 scale-105' 
                    : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                <IndIcon className="w-4 h-4" />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Industry Highlight Showcase Box */}
        <div className="mt-10 max-w-4xl mx-auto glass-card rounded-2xl p-8 border border-red-500/30 bg-slate-900/90 shadow-2xl">
          <div className="grid md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-8 space-y-3 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-red-500/10 text-amber-400 text-[11px] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-red-500" />
                <span>{current.tag}</span>
              </div>

              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Icon className="w-6 h-6 text-amber-400" />
                {current.name} Growth Engine
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {current.desc}
              </p>

              <p className="text-xs text-slate-400 pt-2">
                ⚡ Custom Google Ads campaigns & SEO funnels crafted specifically for {current.name} in the competitive Bangalore market.
              </p>
            </div>

            <div className="md:col-span-4 bg-slate-950 p-5 rounded-xl border border-slate-800 text-center space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                SPECIALIZED STRATEGY
              </span>
              <h4 className="text-sm font-bold text-white">Scale Your {current.name} Business</h4>
              <button
                onClick={() => onOpenAuditModal(`Industry Strategy Request: ${current.name}`)}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-md flex items-center justify-center gap-1.5 transition-all"
              >
                Get {current.name} Blueprint
                <ArrowRight className="w-3.5 h-3.5 text-amber-200" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
