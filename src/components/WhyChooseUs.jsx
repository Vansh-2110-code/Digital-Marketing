import React from 'react';
import { Target, Sliders, LineChart, Award, Handshake, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function WhyChooseUs({ onOpenCallModal }) {
  const pillars = [
    {
      icon: Target,
      title: "Results-Focused Strategies",
      description: "We don't measure success by vanity metrics like clicks or impressions. We focus exclusively on cost per lead, qualified customer acquisition, and bottom-line revenue growth for your business."
    },
    {
      icon: Sliders,
      title: "Customized Marketing Plans",
      description: "No generic templates or cookie-cutter packages. We construct bespoke digital growth roadmaps tailored to your industry, target audience in Bangalore, and specific business goals."
    },
    {
      icon: LineChart,
      title: "Transparent Reporting",
      description: "Gain 24/7 visibility into your campaign performance with live multi-touch attribution dashboards. Know exactly where every rupee of your ad spend goes and what ROI it delivers."
    },
    {
      icon: Award,
      title: "Experienced Team",
      description: "Work directly with certified Google Ads partners, senior technical SEO specialists, and creative growth strategists who have scaled dozens of Bangalore brands."
    },
    {
      icon: Handshake,
      title: "Long-Term Partnership",
      description: "We act as an extended growth team for your business, continuously optimizing funnels, testing new ad channels, and scaling your market share over the long run."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-amber-400 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
            <span>THE SANNA DIFFERENCE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Why Bangalore Businesses Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400">Sanna Innovations</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We bridge the gap between creative marketing and hard financial performance. Here is what sets our agency apart.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-2xl p-7 border border-slate-800 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <CheckCircle2 className="w-4 h-4 text-red-500" /> 100% Client Commitment
                </div>
              </div>
            );
          })}

          {/* 6th Card: Call to action highlight card */}
          <div className="glass-card rounded-2xl p-7 border border-red-500/40 bg-gradient-to-br from-red-950/40 via-slate-900 to-amber-950/40 flex flex-col justify-between text-left">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase block mb-2">
                READY TO SCALE?
              </span>
              <h3 className="text-xl font-extrabold text-white mb-2">
                Experience Data-Driven Growth Today
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Schedule a 30-minute growth call with our principal strategists in Bangalore.
              </p>
            </div>
            <button
              onClick={onOpenCallModal}
              className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-md transition-all text-center"
            >
              Book Free Strategy Call
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
