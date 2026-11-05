import React, { useState } from 'react';
import { Zap, Search, ShieldCheck, TrendingUp, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function StrategySection({ onOpenAuditModal }) {
  const [activeTab, setActiveTab] = useState('combined');

  return (
    <section id="strategy" className="py-20 lg:py-28 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>GROWTH ENGINE SYNERGY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            SEO + Google Ads:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-400">
              The Complete Growth Blueprint
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Why choose between fast leads and long-term organic authority when you can leverage both? Discover how Sanna Innovations creates a multi-channel acquisition engine.
          </p>
        </div>

        {/* Tab Switchers */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-2 max-w-md w-full">
            <button
              onClick={() => setActiveTab('ads')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'ads' 
                  ? 'bg-red-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ⚡ Google Ads
            </button>
            <button
              onClick={() => setActiveTab('seo')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'seo' 
                  ? 'bg-amber-500 text-slate-950 shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📈 SEO Organic
            </button>
            <button
              onClick={() => setActiveTab('combined')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'combined' 
                  ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🚀 Combined Synergy
            </button>
          </div>
        </div>

        {/* Strategy Comparison Cards Grid */}
        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          
          {/* Card 1: Google Ads */}
          <div className={`glass-card rounded-2xl p-8 border transition-all duration-300 ${
            activeTab === 'ads' || activeTab === 'combined' 
              ? 'border-red-500/50 bg-slate-900/90 shadow-xl' 
              : 'border-slate-800 opacity-60'
          }`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Google Ads (Pay-Per-Click)</h3>
                <span className="text-xs text-red-400 font-semibold">Immediate Lead Velocity</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              PPC Google Ads place your business at the very top of search results within hours. Ideal for businesses needing immediate sales inquiries and fast customer acquisition in Bangalore.
            </p>

            <ul className="space-y-3 mb-6 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span><strong>Immediate Visibility:</strong> Appear at #1 on Google on Day 1.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span><strong>High-Intent Traffic:</strong> Capture users actively searching to buy right now.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span><strong>Fast Lead Generation:</strong> Turn ad budget into qualified calls immediately.</span>
              </li>
            </ul>

            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
              ⚡ <strong>Best for:</strong> Product launches, seasonal offers, and immediate revenue generation.
            </div>
          </div>

          {/* Card 2: SEO & Organic Content */}
          <div className={`glass-card rounded-2xl p-8 border transition-all duration-300 ${
            activeTab === 'seo' || activeTab === 'combined' 
              ? 'border-amber-500/50 bg-slate-900/90 shadow-xl' 
              : 'border-slate-800 opacity-60'
          }`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">SEO & Content Marketing</h3>
                <span className="text-xs text-amber-400 font-semibold">Long-Term Organic Authority</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              SEO builds compounding digital equity for your brand. By ranking organically for high-value Bangalore search terms, you secure free ongoing traffic without paying per click.
            </p>

            <ul className="space-y-3 mb-6 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span><strong>Long-Term Rankings:</strong> Dominant position on Google search engine results.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span><strong>Consistent Organic Traffic:</strong> 24/7 inbound stream of interested prospects.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span><strong>Lower Acquisition Costs:</strong> Dramatically reduces long-term cost per customer.</span>
              </li>
            </ul>

            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
              📈 <strong>Best for:</strong> Building long-term market leadership, trust, and enterprise equity.
            </div>
          </div>

        </div>

        {/* Combined Synergy Banner */}
        <div className="mt-10 glass-card rounded-2xl p-8 border border-red-500/30 bg-gradient-to-br from-slate-900 via-red-950/40 to-amber-950/30 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-amber-400 text-xs font-bold">
            🔥 THE SANNA INNOVATIONS ADVANTAGE
          </div>
          <h3 className="text-2xl font-bold text-white">
            Why Combine Both? Immediate Sales + Permanent Market Dominance
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Google Ads gives you immediate lead flow while SEO builds long-term organic authority. By analyzing Google Ads keyword conversion data, we feed high-intent keywords straight into your SEO roadmap for maximum compound ROI.
          </p>
          <div>
            <button
              onClick={() => onOpenAuditModal('SEO & Google Ads Combined Strategy')}
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-lg shadow-red-600/20 inline-flex items-center gap-2 transition-all hover:scale-105"
            >
              Get Custom Ads + SEO Strategy
              <ArrowRight className="w-4 h-4 text-amber-200" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
