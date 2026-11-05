import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const sendWhatsApp = (text) => {
    const defaultText = text || "Hi Sanna Innovations, I'm interested in digital marketing services for my business in Bangalore.";
    const url = `https://wa.me/919972788225?text=${encodeURIComponent(defaultText)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Popover Window */}
      {open && (
        <div className="mb-4 bg-[#0F172A] border border-red-500/40 rounded-2xl p-5 shadow-2xl max-w-xs w-72 space-y-3 animate-in fade-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-auto p-1 bg-white rounded-lg flex items-center justify-center border border-slate-700">
                <img src="/sanna_logo_golden_New.png" alt="Sanna Innovations" className="h-6 w-auto object-contain" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Sanna Innovations</h4>
                <span className="text-[10px] text-amber-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span> Online Now
                </span>
              </div>
            </div>
            <button 
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-slate-900/90 rounded-xl p-3 text-xs text-slate-300 space-y-1 border border-slate-800">
            <p className="font-semibold text-white">👋 Hello!</p>
            <p className="leading-relaxed">How can we help your business generate more qualified leads in Bangalore today?</p>
            <span className="font-cursive text-amber-400 text-xs block pt-1">Delivering Reality...</span>
          </div>

          <div className="space-y-1.5">
            <button
              onClick={() => sendWhatsApp("Hi Sanna Innovations, I want a free Google Ads consultation.")}
              className="w-full text-left p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-[11px] text-slate-300 hover:text-amber-400 transition-colors"
            >
              🎯 Free Google Ads Consultation
            </button>
            <button
              onClick={() => sendWhatsApp("Hi Sanna Innovations, I want to improve my SEO Google ranking.")}
              className="w-full text-left p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-[11px] text-slate-300 hover:text-amber-400 transition-colors"
            >
              📈 SEO Ranking & Audit Request
            </button>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              onKeyDown={(e) => { if (e.key === 'Enter') sendWhatsApp(message); }}
            />
            <button
              onClick={() => sendWhatsApp(message)}
              className="p-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 text-white hover:from-red-500 hover:to-amber-400 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white shadow-xl shadow-red-600/30 flex items-center justify-center transition-transform hover:scale-110 group relative"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-[#0B0F17] animate-pulse"></span>
      </button>
    </div>
  );
}
