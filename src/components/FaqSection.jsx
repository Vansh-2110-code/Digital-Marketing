import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';

export default function FaqSection({ onOpenCallModal }) {
  const [openIndex, setOpenIndex] = useState(0); // first open by default

  const faqs = [
    {
      question: "How quickly can I expect leads from Google Ads?",
      answer: "Google Ads can start driving targeted traffic and leads within 24 to 48 hours of campaign launch. Once campaigns are live, we continuously optimize keywords, ad copy, and bidding to improve lead quality and lower your cost per lead."
    },
    {
      question: "How long does SEO take to show results?",
      answer: "SEO is a long-term strategy. Initial improvements in keyword rankings and traffic are typically seen in 3 to 6 months. Over time, SEO delivers a steady stream of organic leads with high ROI and lower customer acquisition costs."
    },
    {
      question: "Do you provide custom marketing packages?",
      answer: "Yes, every business has unique goals and budgets. We offer customized digital marketing packages tailored to your specific requirements, combining Google Ads, SEO, Meta Ads, and web development as needed."
    },
    {
      question: "How do you measure the success of marketing campaigns?",
      answer: "We track key performance metrics including lead volume, cost per lead (CPL), conversion rates, return on ad spend (ROAS), and overall sales growth. You receive transparent monthly reports with clear insights into campaign performance."
    },
    {
      question: "Why should I choose Sanna Innovations over other agencies in Bangalore?",
      answer: "We focus on measurable business growth rather than vanity metrics. Our data-driven strategies, customized plans, transparent reporting, and experienced team ensure your marketing budget delivers real revenue results."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#0F172A] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-amber-400 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-red-500" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Got Questions? We Have{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-amber-400">Clear Answers</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Everything you need to know about partnering with Sanna Innovations for digital growth.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`glass-card rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen 
                    ? 'border-red-500/40 bg-slate-900/90 shadow-xl' 
                    : 'border-slate-800 hover:border-slate-700 bg-slate-900/50'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-white flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center flex-shrink-0 ${
                      isOpen ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      0{index + 1}
                    </span>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                    isOpen ? 'bg-red-500/20 text-amber-400 rotate-180' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80">
                    <p className="pl-10">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="text-base font-bold text-white">Have a specific question not answered here?</h4>
            <p className="text-xs text-slate-400">Our Bangalore marketing strategists are available for a 1-on-1 consultation.</p>
          </div>
          <button
            onClick={onOpenCallModal}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-md flex items-center gap-2 whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" /> Ask an Expert
          </button>
        </div>

      </div>
    </section>
  );
}
