import React, { useState } from 'react';
import { Compass, Lightbulb, Rocket, LineChart, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function GrowthProcess({ onOpenAuditModal }) {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      step: 1,
      name: "Discover",
      icon: Compass,
      title: "1. Comprehensive Audit & Market Discovery",
      description: "We analyze your current website traffic, existing ad campaigns, target demographics in Bangalore, and competitor positioning to identify untapped growth opportunities.",
      deliverables: ["Full Technical & On-Page SEO Audit", "Competitor Ad Strategy Breakdown", "Audience Persona & Intent Mapping"]
    },
    {
      step: 2,
      name: "Strategize",
      icon: Lightbulb,
      title: "2. Tailored Digital Growth Roadmap",
      description: "Our strategists build a custom multi-channel acquisition plan combining high-intent Google Ads keywords, Meta ad funnels, conversion landing pages, and long-term SEO milestones.",
      deliverables: ["Custom Funnel & Landing Page Blueprints", "Budget Allocation & Projected Cost-Per-Lead", "Keyword Matrix & Channel Selection"]
    },
    {
      step: 3,
      name: "Execute",
      icon: Rocket,
      title: "3. Rapid Campaign Launch & Funnel Build",
      description: "We design high-converting ad creatives, launch optimized Google Search & Meta campaigns, refine your landing pages, and configure precise analytics conversion tracking.",
      deliverables: ["High-Converting Ad Copy & Video Creatives", "Sub-Second Conversion Landing Pages", "Google Analytics 4 & Meta Pixel Setup"]
    },
    {
      step: 4,
      name: "Optimize",
      icon: LineChart,
      title: "4. Continuous Optimization & Scaling",
      description: "We rigorously test ad copy, bid strategies, and landing page elements daily to lower your Cost Per Acquisition (CPA) and maximize qualified lead volume month over month.",
      deliverables: ["Weekly Transparent ROI Performance Reports", "A/B Split Testing & Conversion Rate Optimization", "Scalable Budget Scaling Recommendations"]
    }
  ];

  return (
    <section id="process" className="py-20 lg:py-28 bg-[#0F172A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>PROVEN 4-STEP FRAMEWORK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Our 4-Step <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400">Growth Process</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            A systematic, data-backed strategy designed to turn cold clicks into high-value paying customers.
          </p>
        </div>

        {/* Interactive Stepper Control Tabs */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {steps.map((item) => {
              const Icon = item.icon;
              const isActive = activeStep === item.step;
              return (
                <button
                  key={item.step}
                  onClick={() => setActiveStep(item.step)}
                  className={`p-4 rounded-xl text-left border transition-all duration-300 flex items-center gap-3 ${
                    isActive 
                      ? 'bg-red-600/20 border-red-500 text-white shadow-lg shadow-red-600/10 scale-105' 
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    isActive ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    0{item.step}
                  </div>
                  <div>
                    <span className="block text-xs font-bold">{item.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium">Phase 0{item.step}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detailed Content Card */}
        {steps.map((item) => {
          if (item.step !== activeStep) return null;
          const Icon = item.icon;

          return (
            <div
              key={item.step}
              className="mt-8 max-w-4xl mx-auto glass-card rounded-2xl p-8 border border-red-500/30 bg-slate-900/90 shadow-2xl transition-all duration-500"
            >
              <div className="grid md:grid-cols-12 gap-8 items-center">
                
                <div className="md:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                        STEP {item.step} OF 4
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Key Phase Deliverables:</h4>
                    <div className="space-y-2">
                      {item.deliverables.map((deliv, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Step Visual Indicator */}
                <div className="md:col-span-4 bg-slate-950 p-6 rounded-xl border border-slate-800 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-red-500/10 text-amber-400 border border-red-500/30 flex items-center justify-center mx-auto text-2xl font-black">
                    0{item.step}
                  </div>
                  <h4 className="text-sm font-bold text-white">{item.name} Stage</h4>
                  <p className="text-[11px] text-slate-400">
                    Ready to initiate Phase 0{item.step} for your company in Bangalore?
                  </p>
                  <button
                    onClick={() => onOpenAuditModal(`Growth Process Step ${item.step}: ${item.name}`)}
                    className="w-full py-2.5 px-3 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-md transition-all"
                  >
                    Start Step 0{item.step} Now
                  </button>
                </div>

              </div>
            </div>
          );
        })}

        {/* Global Process CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onOpenAuditModal('Start Your Growth Journey')}
            className="px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-xl shadow-red-600/20 inline-flex items-center gap-2 transition-all hover:scale-105"
          >
            Start Your Growth Journey
            <ArrowRight className="w-4 h-4 text-amber-200" />
          </button>
        </div>

      </div>
    </section>
  );
}
