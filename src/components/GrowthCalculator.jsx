import React, { useState } from 'react';
import { Calculator, TrendingUp, Sparkles, DollarSign, Users, Target, ArrowRight } from 'lucide-react';

export default function GrowthCalculator({ onOpenAuditModal }) {
  const [budget, setBudget] = useState(50000); // INR 50k default
  const [ticketSize, setTicketSize] = useState(25000); // INR 25k per customer deal

  // Estimates based on standard performance benchmarks in Bangalore
  const estimatedClicks = Math.round(budget / 35); // ~35 INR CPC avg
  const estimatedLeads = Math.round(estimatedClicks * 0.12); // ~12% landing page conv
  const estimatedCustomers = Math.round(estimatedLeads * 0.20); // ~20% close rate
  const estimatedRevenue = estimatedCustomers * ticketSize;
  const estimatedROI = Math.round(((estimatedRevenue - budget) / budget) * 100);

  return (
    <section className="py-20 bg-[#0F172A] relative border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-amber-400 text-xs font-semibold">
              <Calculator className="w-3.5 h-3.5 text-red-500" />
              <span>INTERACTIVE ROI ESTIMATOR</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              See How Much Revenue You Could Generate With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400">Sanna Innovations</span>
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              Adjust your monthly ad budget and customer order value to calculate your projected lead volume and return on ad spend (ROAS).
            </p>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2 text-white font-semibold">
                <Sparkles className="w-4 h-4 text-amber-400" /> Sanna Performance Benchmark
              </div>
              <p>Our campaigns achieve 2x to 4x higher lead conversion rates compared to average Bangalore agencies due to hyper-targeted ad copy and custom landing pages.</p>
            </div>
          </div>

          {/* Right Interactive Calculator Box */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-700/80 bg-slate-900/90 shadow-2xl">
              
              <div className="grid md:grid-cols-2 gap-8">
                
                {/* Sliders */}
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-300 mb-2">
                      <span>Monthly Marketing Budget</span>
                      <span className="text-red-400">₹{budget.toLocaleString('en-IN')} / mo</span>
                    </div>
                    <input
                      type="range"
                      min="20000"
                      max="500000"
                      step="10000"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                      <span>₹20,000</span>
                      <span>₹5,00,000</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-300 mb-2">
                      <span>Average Customer Deal Value</span>
                      <span className="text-amber-400">₹{ticketSize.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                      type="range"
                      min="5000"
                      max="200000"
                      step="5000"
                      value={ticketSize}
                      onChange={(e) => setTicketSize(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                      <span>₹5,000</span>
                      <span>₹2,00,000</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                    <div className="flex justify-between">
                      <span>Est. Monthly Clicks:</span>
                      <span className="text-slate-200 font-semibold">{estimatedClicks.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Landing Page Conversion Rate:</span>
                      <span className="text-red-400 font-semibold">12%</span>
                    </div>
                  </div>
                </div>

                {/* Live Calculated Output */}
                <div className="bg-slate-950/90 rounded-xl p-6 border border-red-500/30 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-amber-400 tracking-wider uppercase block mb-1">
                      PROJECTED MONTHLY OUTCOME
                    </span>
                    <h3 className="text-2xl font-extrabold text-white">
                      {estimatedLeads} <span className="text-base font-normal text-slate-400">Qualified Leads</span>
                    </h3>
                  </div>

                  <div className="space-y-3 py-3 border-y border-slate-800">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Est. Closed Deals (20% close):</span>
                      <span className="text-white font-bold">{estimatedCustomers} Sales</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Est. Monthly Revenue:</span>
                      <span className="text-red-400 font-bold text-base">₹{estimatedRevenue.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Estimated ROI:</span>
                      <span className="text-amber-400 font-extrabold text-base">+{estimatedROI}%</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenAuditModal(`ROI Calculator Request: Budget ₹${budget}, Target Revenue ₹${estimatedRevenue}`)}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-md flex items-center justify-center gap-1.5 transition-all"
                  >
                    Lock In This Growth Target
                    <ArrowRight className="w-3.5 h-3.5 text-amber-200" />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
