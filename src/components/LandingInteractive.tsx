"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

const PREVIEWS = [
  {
    id: "resume",
    label: "1. Resume & Vague-Line Check",
    title: "Honest resume with concrete rewrites",
    subtitle: "Vague claims are flagged and rewritten using only facts you spoke.",
    leftLabel: "Flagged line from draft",
    leftText: "\"Helped with daily store work and billing.\"",
    rightLabel: "Concrete rewrite (from your story)",
    rightText: "\"Tracked 400+ daily inventory SKUs in Excel and Tally; cut peak billing errors.\"",
    meta: "3 templates (Classic, Modern, Compact) • PDF download • Opt-in QR link",
  },
  {
    id: "interview",
    label: "2. Role Mock Interview",
    title: "Your answer vs a stronger answer",
    subtitle: "Questions adapt to your target role, resume gaps, and optional job description.",
    leftLabel: "What you said (Clarity 3/5 • Content 3/5)",
    leftText: "\"I check the bill in Tally and explain politely to the customer.\"",
    rightLabel: "Stronger answer (built from your facts)",
    rightText:
      "\"I listen calmly, open the Tally invoice to verify item quantities, and resolve the mismatch within two minutes.\"",
    meta: "Timed questions • First vs Latest score tracking",
  },
  {
    id: "fluency",
    label: "3. English Fluency Test",
    title: "Raw speech analysis with real examples",
    subtitle: "Measured from unedited speech so filler words and pauses are never hidden.",
    leftLabel: "Sample from your recording",
    leftText: "\"Actually I was um handling the billing work daily.\" (Pace: 118 WPM • 3 fillers)",
    rightLabel: "Direct improvement",
    rightText: "\"I handled daily customer billing and stock updates.\" (Pause 0.5s instead of 'um')",
    meta: "Pace • Filler words • Grammar • Vocabulary • Clarity",
  },
  {
    id: "plan",
    label: "4. 7-Day Action Plan",
    title: "Top 3 fixes + 5-minute daily tasks",
    subtitle: "Every score connects to specific daily practice you can tick off.",
    leftLabel: "Top 3 priorities this week",
    leftText: "1. Add exact numbers to resume  2. Cut 'um/actually'  3. Practise 3-line conflict story",
    rightLabel: "Today's 5-minute task (Day 4)",
    rightText: "Record a 30-second answer on handling an upset customer without filler words.",
    meta: "Worth 15 points in your Job-Ready Score",
  },
];

export function ProductPreviewTabs() {
  const [activeId, setActiveId] = useState("resume");
  const current = PREVIEWS.find((p) => p.id === activeId) ?? PREVIEWS[0]!;

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-[0_14px_40px_-6px_rgba(15,23,42,0.06),0_4px_16px_rgba(15,23,42,0.02)]">
      <div
        role="tablist"
        aria-label="Product screens"
        className="p-2.5 gap-2 border-b border-slate-200/70 bg-slate-50/80 flex flex-wrap sm:flex-nowrap"
      >
        {PREVIEWS.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(tab.id)}
              className={`flex-1 min-h-[44px] px-4 py-2.5 text-center text-[13px] sm:text-[14px] font-semibold rounded-2xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                active
                  ? "bg-white text-slate-900 shadow-sm border border-slate-200/80"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Browser frame preview */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <h3 className="font-heading text-[22px] font-bold text-slate-900">{current.title}</h3>
            <p className="text-[15px] text-slate-600 mt-0.5">{current.subtitle}</p>
          </div>
          <span className="text-[12px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200/60 self-start sm:self-center shadow-xs">
            Live app module
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-5 space-y-2.5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
              {current.leftLabel}
            </p>
            <p className="text-[16px] text-slate-800 leading-relaxed font-medium">{current.leftText}</p>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-200/60 rounded-2xl p-5 space-y-2.5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              {current.rightLabel}
            </p>
            <p className="text-[16px] text-slate-900 font-semibold leading-relaxed">
              {current.rightText}
            </p>
          </div>
        </div>

        <p className="text-[13px] text-slate-500 font-medium">{current.meta}</p>
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: "Do I need strong English or fast typing to start?",
    a: "No. You speak about your education, projects, or work in your own language (such as Telugu, Hindi, Tamil, Kannada, Marathi, Bengali, or English). JobVoice turns your confirmed transcript into an English resume.",
  },
  {
    q: "Does JobVoice store my voice recordings?",
    a: "Never. Audio is processed only for transcription and is not saved. We only store the written transcripts you review and confirm, and you can delete all your data in one click from Settings.",
  },
  {
    q: "Why does the English fluency test use a different speech capture mode?",
    a: "Standard smart dictation removes filler words like 'um' and fixes grammar automatically. To measure your real spoken English pace, fillers, and grammar accurately, our fluency test captures raw, unedited speech.",
  },
  {
    q: "Can JobVoice guarantee me a job?",
    a: "No. JobVoice is a preparation and coaching tool. All scores and feedback are practice guidance, and we never ask for money in exchange for a job.",
  },
  {
    q: "How do colleges, training centres, or companies track groups?",
    a: "Organisations create cohorts with invite codes, view member progress and First vs Latest interview scores, track completion rates, and export CSV reports without seeing any candidate audio.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`border rounded-2xl p-5 transition-colors duration-150 ${
              isOpen
                ? "bg-white border-amber-300 shadow-sm"
                : "bg-white/80 border-slate-200/80 hover:bg-white"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 text-left font-heading text-[17px] font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-lg"
            >
              <span>{item.q}</span>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                isOpen ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
              }`}>
                {isOpen ? (
                  <Minus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <p className="pt-3 text-[15px] text-slate-600 leading-relaxed max-w-3xl">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
