import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  MessageSquare,
  TrendingUp,
  DollarSign,
  Search,
  Users,
  Target,
  BarChart3
} from 'lucide-react';

export default function ChallengesSection({ onOpenCallModal }) {
  const [activeCard, setActiveCard] = useState(null);

  const challenges = [
    {
      id: 1,
      icon: DollarSign,
      problem: "Running Google Ads but not getting quality leads",
      description: "Ad budget wasted on irrelevant clicks and low-intent searches with zero conversions.",
      solution: "Precision keyword targeting, negative keyword sculpting, and high-converting landing pages that attract real buyers."
    },
    {
      id: 2,
      icon: Users,
      problem: "Spending on social media without seeing sales",
      description: "Posting regular content and running Meta ads that yield likes but no real commercial enquiries.",
      solution: "Performance-focused ad creative strategies, custom audience retargeting, and lead-gen funnels optimized for ROI."
    },
    {
      id: 3,
      icon: Search,
      problem: "Competitors rank above you on Google",
      description: "Losing valuable prospective local & national customers to rivals who dominate Google search results.",
      solution: "Data-driven SEO campaigns: Technical optimization, authority link-building, and localized Bangalore keyword strategy."
    },
    {
      id: 4,
      icon: Target,
      problem: "Website gets visitors but no enquiries",
      description: "High bounce rates and high traffic volume that fails to convert into phone calls or form leads.",
      solution: "Conversion Rate Optimization (CRO), frictionless UI redesigns, prominent CTAs, and clear trust signals."
    },
    {
      id: 5,
      icon: BarChart3,
      problem: "No clear marketing strategy or ROI",
      description: "Trial and error marketing without tracking key performance indicators or cost per acquisition.",
      solution: "Transparent multi-touch attribution dashboards, weekly reporting, and dedicated growth strategy roadmap."
    },
    {
      id: 6,
      icon: TrendingUp,
      problem: "Inconsistent lead generation",
      description: "Feast-or-famine pipeline with unpredictable sales volume week after week.",
      solution: "Omnichannel growth engine combining immediate Google Ads velocity with long-term SEO momentum."
    }
  ];

  return (
    <section id="challenges" className="py-20 lg:py-28 bg-[#0B0F17] relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>IDENTIFY YOUR GROWTH BOTTLENECKS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Are These Challenges Holding Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400">
              Business Back?
            </span>
          </h2>
          
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Click on any challenge below to see how Sanna Innovations turns your biggest marketing frustration into a predictable growth driver.
          </p>
        </div>

        {/* 6 Challenges Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((item) => {
            const Icon = item.icon;
            const isHovered = activeCard === item.id;
            
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveCard(item.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`glass-card rounded-2xl p-6 transition-all duration-300 border cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isHovered 
                    ? 'border-red-500/50 bg-slate-800/90 shadow-xl shadow-red-600/10 -translate-y-1' 
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isHovered ? 'bg-red-500/20 text-amber-400' : 'bg-slate-800 text-red-400'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-500">0{item.id}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                    {item.problem}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Solution Reveal */}
                <div className={`pt-4 border-t transition-all duration-300 ${
                  isHovered ? 'border-red-500/30' : 'border-slate-800/80'
                }`}>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 transition-colors ${
                      isHovered ? 'text-amber-400' : 'text-slate-500'
                    }`} />
                    <div>
                      <span className="block text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1">
                        Sanna Innovations Solution
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-medium">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Banner & CTA */}
        <div className="mt-14 glass-card rounded-2xl p-8 border border-red-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-red-950/40 text-center max-w-4xl mx-auto space-y-5">
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            If any of these sound familiar, you're not alone.
          </h3>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            The good news is that they're all 100% solvable with the right digital marketing strategy designed specifically for your Bangalore target market.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenCallModal}
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-lg shadow-red-600/25 inline-flex items-center gap-2 transition-all hover:scale-105"
            >
              <MessageSquare className="w-4 h-4" />
              Talk to a Marketing Expert Now
              <ArrowRight className="w-4 h-4 text-amber-200" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
