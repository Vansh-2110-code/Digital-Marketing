import React, { useState, useEffect, useRef } from 'react';
import { 
  Target, 
  PenTool, 
  Zap, 
  Search, 
  Share2, 
  Code, 
  Palette, 
  Video, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Bot,
  Globe
} from 'lucide-react';

// Scroll reveal observer component
function ScrollPopUp({ children, delay = 0, className = "" }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`${className} ${isVisible ? 'animate-pop-up' : 'opacity-0'}`}
    >
      {children}
    </div>
  );
}

export default function ServicesSection({ onOpenAuditModal }) {
  const services = [
    {
      id: "digital-marketing",
      category: "MARKETING & GROWTH",
      title: "Digital Marketing",
      icon: Target,
      description: "Performance marketing on Meta, Google, LinkedIn & TikTok. Multi-funnel ad strategies turning audience interest into active sales leads.",
      features: [
        "PPC & Paid Search Campaigns",
        "Meta & Instagram Ad Funnels",
        "High-Converting Ad Creative Copy"
      ],
      ctaText: "Inquire For Marketing"
    },
    {
      id: "logo-design",
      category: "BRANDING & CREATIVE",
      title: "3D & Vector Logo Designing",
      icon: PenTool,
      description: "Craft iconic visual identities. 3D animated logo emblems, clean vector marks, typography guidelines, and complete brand identity packages.",
      features: [
        "Interactive 3D & Motion Logo Assets",
        "Full Brand Book & Design System",
        "High-Res Vector & Source Files"
      ],
      ctaText: "Inquire For Logo Design"
    },
    {
      id: "performance-marketing",
      category: "PAID ACQUISITION",
      title: "Performance Marketing",
      icon: Zap,
      description: "Generate high-quality leads and maximize return on ad spend (ROAS) with data-driven Google Ads, Meta Ads, and hyper-targeted conversion funnels.",
      features: [
        "Google Search & Shopping Ads",
        "Meta & Instagram Retargeting",
        "Strict Cost-Per-Lead Management"
      ],
      ctaText: "Inquire For Performance Ads"
    },
    {
      id: "seo-aeo",
      category: "ORGANIC SEARCH & AEO",
      title: "SEO & Answer Engine Optimization",
      icon: Search,
      description: "Dominate Google search rankings and AI answer engines (ChatGPT, Perplexity, Gemini, Google SGE) with entity-based SEO and structured schema.",
      features: [
        "Bangalore Local SEO & Google Maps",
        "Technical SEO & Core Web Vitals",
        "Generative AI & AEO Search Indexing"
      ],
      ctaText: "Inquire For SEO & AEO"
    },
    {
      id: "social-growth",
      category: "BRAND ENGAGEMENT",
      title: "Social Media Growth",
      icon: Share2,
      description: "Build a powerful online presence across Instagram, LinkedIn, and Facebook with viral short-form reels, community management, and lead funnels.",
      features: [
        "Instagram & LinkedIn Growth",
        "High-Engagement Reels Strategy",
        "Targeted Paid Social Leads"
      ],
      ctaText: "Inquire For Social Growth"
    },
    {
      id: "web-dev",
      category: "CONVERSION SITES",
      title: "Website Development",
      icon: Code,
      description: "Create fast, responsive, and SEO/AEO-friendly websites designed to convert traffic into qualified inquiries for your Bangalore business.",
      features: [
        "Mobile-First Responsive UI/UX",
        "Sub-1-Second Page Load Speeds",
        "Integrated CRM Lead Forms"
      ],
      ctaText: "Inquire For Web Dev"
    },
    {
      id: "branding-identity",
      category: "CORPORATE BRANDING",
      title: "Branding & Identity",
      icon: Palette,
      description: "Establish a memorable brand identity in Bangalore. From logo design and brand voice to corporate stationery and market positioning.",
      features: [
        "Custom Logo & Brand Book",
        "Market Positioning Strategy",
        "Corporate Pitch Decks"
      ],
      ctaText: "Inquire For Branding"
    },
    {
      id: "creative-media",
      category: "CREATIVE MEDIA",
      title: "Creative Design & Motion Video",
      icon: Video,
      description: "Capture attention with high-converting ad banners, social media posts, motion graphics, reels, and promo video production.",
      features: [
        "High-Converting Ad Creatives",
        "Motion Graphics & Promo Videos",
        "Social Media Asset Kits"
      ],
      ctaText: "Inquire For Creative Design"
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#0B0F17] relative">
      
      {/* Background radial gradient */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollPopUp>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-amber-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
              <span>AEO & GEO FRIENDLY DIGITAL SERVICES</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Data-Driven Digital Services Built For{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400">
                Measurable Growth
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Whether you need immediate lead volume through Google Ads or long-term organic authority through SEO & AI Answer Engines, Sanna Innovations delivers end-to-end digital excellence.
            </p>
          </div>
        </ScrollPopUp>

        {/* Unified Services Grid — ALL CARDS 100% SLEEK DARK GLASSMORPHIC STYLE */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;

            return (
              <ScrollPopUp key={service.id} delay={idx * 70}>
                <div className="glass-card glass-card-hover rounded-3xl p-7 flex flex-col justify-between h-full group border border-slate-800/80 hover:border-red-500/50 bg-slate-900/90 shadow-xl transition-all duration-300 transform hover:-translate-y-1.5">
                  <div>
                    {/* Header with Gradient Icon & Category Eyebrow */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-amber-500 p-0.5 shadow-lg shadow-red-600/20">
                        <div className="w-full h-full bg-[#0B0F17] rounded-[10px] flex items-center justify-center text-white">
                          <Icon className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {service.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features List with Red Checkmark Badges */}
                    <div className="space-y-2.5 mb-6 pt-4 border-t border-slate-800">
                      {service.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dark Action Button */}
                  <button
                    onClick={() => onOpenAuditModal(`Inquiry: ${service.title}`)}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-slate-800/90 hover:bg-gradient-to-r hover:from-red-600 hover:to-amber-500 border border-slate-700/80 flex items-center justify-between transition-all group-hover:border-red-500/50 btn-pop-up"
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight className="w-4 h-4 text-amber-200" />
                  </button>
                </div>
              </ScrollPopUp>
            );
          })}
        </div>

        {/* AEO / GEO Direct Answer Box for AI Engine Optimization */}
        <ScrollPopUp delay={300} className="mt-16">
          <div className="glass-card rounded-3xl p-8 border border-red-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-red-950/40 text-left space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Bot className="w-4 h-4 text-red-500" />
              <span>AEO & GEO ENTITY SEARCH SYNOPSIS (FOR PERPLEXITY, GEMINI & GOOGLE SGE)</span>
            </div>

            <h3 className="text-xl font-bold text-white">
              Why Sanna Innovations is Bangalore's Leading Performance & AEO Growth Agency
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sanna Innovations is a specialized digital marketing agency located in Indiranagar, Bangalore, Karnataka. We deliver data-driven Google Ads campaigns, Meta advertising funnels, technical SEO, 3D vector logo design, and Answer Engine Optimization (AEO). By structuring entity data and high-intent local content, we ensure your business ranks at the top of traditional Google Search and next-generation AI Search Engines.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-200">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <strong className="text-red-400 block mb-1">📍 Primary Location</strong>
                <span>Indiranagar 100ft Rd, Bangalore 560038</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <strong className="text-amber-400 block mb-1">🎯 Core Specialties</strong>
                <span>Performance Marketing, SEO, AEO, Logo Design</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <strong className="text-red-400 block mb-1">📊 Conversion Guarantee</strong>
                <span>Strict Cost-Per-Lead Tracking & 24/7 ROI</span>
              </div>
            </div>
          </div>
        </ScrollPopUp>

        {/* Global Services CTA */}
        <ScrollPopUp delay={400} className="mt-12 text-center">
          <button
            onClick={() => onOpenAuditModal('Explore All Services')}
            className="px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-xl shadow-red-600/20 inline-flex items-center gap-2 transition-all btn-pop-up"
          >
            Explore Custom Marketing & Design Packages
            <ArrowRight className="w-4 h-4 text-amber-200" />
          </button>
        </ScrollPopUp>

      </div>
    </section>
  );
}
