"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, FileText, Mic, TrendingUp } from "lucide-react";

const STAGES = [
  {
    lang: "Telugu",
    spoken: "నేను B.Com పూర్తి చేసి, 8 నెలలు Excel మరియు Tally లో బిల్లింగ్ పని చేశాను.",
    english: "Managed 400+ daily SKUs in Excel & Tally; cut peak billing errors.",
    role: "Customer Operations Associate (88% match)",
    score: 79,
  },
  {
    lang: "Hindi",
    spoken: "मैंने 6 महीने लोकल ई-कॉमर्स स्टोर में ऑर्डर ट्रैकिंग और कस्टमर कॉल संभाले।",
    english: "Handled daily order tracking and customer escalations for 6 months.",
    role: "Operations Coordinator (85% match)",
    score: 82,
  },
];

export function HeroMicToResume() {
  const shouldReduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % STAGES.length), 4500);
    return () => clearInterval(timer);
  }, []);

  const current = STAGES[idx]!;
  const bars = [14, 24, 18, 30, 20, 28, 16, 22, 12];

  return (
    <div className="bg-white/95 backdrop-blur-sm border border-amber-200/50 rounded-3xl p-6 sm:p-7 space-y-5 shadow-[0_16px_40px_-8px_rgba(217,119,6,0.1),0_4px_20px_rgba(15,23,42,0.04)]">
      {/* Top voice capture strip */}
      <div className="flex items-center justify-between bg-amber-50/50 border border-amber-100 rounded-2xl p-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/25 flex items-center justify-center">
            <Mic className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </div>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
              Voice Input ({current.lang})
            </p>
            <p className="text-[13px] text-slate-500">Confirmed transcript only</p>
          </div>
        </div>

        {/* Live waveform bars */}
        <div className="flex items-center gap-1.5 h-8 px-2" aria-hidden="true">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-amber-600 to-amber-400 transition-all duration-300"
              style={{
                height: `${h}px`,
                opacity: 0.6 + (i % 3) * 0.2,
              }}
            />
          ))}
        </div>
      </div>

      {/* Spoken line */}
      <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4 shadow-sm">
        <p className="text-[15px] text-slate-800 font-medium leading-relaxed">&ldquo;{current.spoken}&rdquo;</p>
      </div>

      {/* Structured outputs */}
      <div className="space-y-3">
        <div className="flex items-start gap-3.5 p-3.5 bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
            <FileText className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Resume Bullet Generated
            </p>
            <p className="text-[14px] text-slate-800 font-medium">{current.english}</p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 p-3.5 bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
            <Briefcase className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Best-Fit Role
            </p>
            <p className="text-[14px] text-slate-800 font-medium">{current.role}</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50/70 border border-emerald-200/70 rounded-2xl shadow-sm">
          <span className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-emerald-950">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <TrendingUp className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </div>
            Job-Ready Score
          </span>
          <span className="font-heading text-[22px] font-extrabold text-emerald-800">
            {current.score} / 100
          </span>
        </div>
      </div>
    </div>
  );
}
