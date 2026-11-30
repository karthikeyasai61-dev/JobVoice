"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle,
  Clock,
  Gauge,
  Info,
  Lightbulb,
  Mic,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import { VoiceInput } from "@/components/VoiceInput";
import type { FluencyReport } from "@/lib/score";

interface ReadingPassage {
  id: string;
  category: string;
  title: string;
  text: string;
  wordCount: number;
}

const READING_PASSAGES: ReadingPassage[] = [
  {
    id: "p1",
    category: "Customer Service & Operations",
    title: "Clear Communication in Operations",
    text: "Effective communication is essential in modern business operations. When speaking with customers or team members, clarity and confidence ensure that instructions are understood without delay. Maintaining a steady speaking pace helps listeners process critical information accurately, while eliminating filler words makes every explanation more professional and persuasive.",
    wordCount: 50,
  },
  {
    id: "p2",
    category: "Problem Solving & Support",
    title: "Active Listening & Issue Resolution",
    text: "In any professional support role, problem solving begins with active listening. Understanding the user's issue before jumping to a conclusion saves valuable time. By methodically checking every step of the process and documenting the solution clearly, team members can prevent future errors and ensure high satisfaction.",
    wordCount: 47,
  },
  {
    id: "p3",
    category: "Career Growth & Initiative",
    title: "Taking Initiative at Work",
    text: "Professional growth requires continuous learning and dedication. Whether managing daily inventory records or coordinating between departments, taking initiative sets high performers apart. Communicating your progress openly and delivering results on time builds strong trust with managers and colleagues across the organization.",
    wordCount: 44,
  },
  {
    id: "p4",
    category: "Teamwork & Deadlines",
    title: "Delivering Under Pressure",
    text: "Working effectively under tight deadlines requires calm focus and organized teamwork. Prioritizing critical tasks, asking questions early when doubts arise, and staying accountable for daily targets guarantees consistent quality. A dependable employee always communicates challenges proactively rather than waiting for problems to grow.",
    wordCount: 46,
  },
];

export default function FluencyTestPage() {
  const router = useRouter();
  const [passageIdx, setPassageIdx] = useState(0);
  const [report, setReport] = useState<FluencyReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const currentPassage = READING_PASSAGES[passageIdx] || READING_PASSAGES[0]!;

  useEffect(() => {
    fetch("/api/profile")
      .then(async (r) => {
        if (r.status === 401) {
          router.replace("/login");
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data?.seeker?.fluencyReport) {
          setReport(data.seeker.fluencyReport);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  function randomizePassage() {
    setPassageIdx((prev) => (prev + 1) % READING_PASSAGES.length);
  }

  async function handlePassageRead(spokenRaw: string, durationSec: number) {
    setBusy(true);
    try {
      const payload = [
        {
          prompt: `Read Aloud Passage: ${currentPassage.text}`,
          spokenRaw,
          durationSec: Math.max(5, durationSec),
        },
      ];

      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "fluency_report", promptsAndTranscripts: payload }),
      });
      const generated = (await res.json()) as FluencyReport;

      // Attach passage reference for context
      generated.targetPassage = currentPassage.text;

      setReport(generated);
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fluencyReport: generated, currentStage: 7 }),
      });
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <AppShell>
        <LoadingIndicator
          title="Loading English Fluency Studio..."
          description="Preparing reading passages and retrieving past fluency metrics."
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-[28px] font-extrabold text-slate-900 tracking-tight">
              Spoken English Fluency Test
            </h1>
            <p className="text-[14px] text-slate-500">
              Read the professional passage aloud. AI analyzes your speaking speed (WPM), fillers, pronunciation, and gives improvement tips.
            </p>
          </div>
          {!report && (
            <button
              type="button"
              onClick={randomizePassage}
              className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[13px] font-bold text-slate-700 inline-flex items-center gap-1.5 self-start shadow-xs transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-600" />
              <span>Change Passage</span>
            </button>
          )}
        </header>

        {/* Info callout */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-[14px] text-amber-950 shadow-xs">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" strokeWidth={2} />
          <p className="leading-relaxed">
            This oral test uses raw, unedited microphone recognition. Speak into your microphone at your natural reading pace without rushing.
          </p>
        </div>

        {!report ? (
          busy ? (
            <LoadingIndicator
              title="Analyzing Your Spoken English Fluency..."
              description="Calculating words per minute (WPM), counting filler words, evaluating sentence pacing, and assembling tailored improvement tips."
              steps={[
                "Measuring Words Per Minute (WPM) against professional benchmarks",
                "Detecting filler words (um, uh, like, actually, basically)",
                "Evaluating reading accuracy, pronunciation, and rhythm",
                "Compiling actionable improvement recommendations",
              ]}
              currentStepIndex={1}
            />
          ) : (
            <div className="space-y-5">
              {/* Reading Passage Card */}
              <article className="bg-white border-2 border-amber-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_12px_36px_-6px_rgba(217,119,6,0.08)]">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                    <span className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
                      Read-Aloud Exercise • {currentPassage.category}
                    </span>
                  </div>
                  <span className="text-[12px] font-bold text-slate-400">
                    {currentPassage.wordCount} words
                  </span>
                </div>

                <h2 className="font-heading text-[20px] font-bold text-slate-900">
                  {currentPassage.title}
                </h2>

                <div className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-5 sm:p-6">
                  <p className="font-sans text-[18px] sm:text-[20px] leading-relaxed text-slate-800 select-all font-medium">
                    &ldquo;{currentPassage.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[12px] text-slate-500 pt-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    Tip: Read with steady breath. Aim for approximately 25 to 30 seconds for this passage.
                  </span>
                </div>
              </article>

              {/* Voice Input capture */}
              <VoiceInput
                sttProvider="browser"
                sttMode="live"
                forceRawBrowser={true}
                langCode="en"
                bcp47="en-IN"
                onConfirmed={handlePassageRead}
                confirmLabel="Analyze My English Fluency"
                placeholder="Click microphone and read the passage above out loud in English..."
                disabled={busy}
              />
            </div>
          )
        ) : (
          /* Report & Improvement Tips View */
          <section className="space-y-6">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_12px_40px_-8px_rgba(15,23,42,0.06)]">
              {/* Overall Score Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="text-[12px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    Fluency Test Results
                  </span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <p className="font-heading text-[36px] font-extrabold text-slate-900">
                      {report.overallScore ?? 0}
                    </p>
                    <span className="text-[18px] font-semibold text-slate-400">/ 25 Points</span>
                  </div>
                  <p className="text-[13px] text-slate-500">
                    Contributes up to 25 points to your total 100-point Job-Ready Score.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setReport(null);
                      randomizePassage();
                    }}
                    className="min-h-[44px] px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[14px] font-bold text-slate-700 inline-flex items-center gap-2 shadow-xs transition-all"
                  >
                    <RotateCcw className="w-4 h-4 text-slate-500" />
                    <span>Try Another Passage</span>
                  </button>
                  <Link
                    href="/app/plan"
                    className="min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[14px] font-bold inline-flex items-center gap-2 shadow-md shadow-slate-900/10 transition-all"
                  >
                    <span>View 7-Day Plan</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* 5 Core Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                {/* Pace */}
                <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
                  <div className="flex items-center justify-center gap-1 text-[12px] font-bold uppercase text-slate-400 mb-1">
                    <Gauge className="w-3.5 h-3.5" />
                    <span>Pace</span>
                  </div>
                  <p className="font-heading text-[22px] font-extrabold text-slate-900">
                    {report.paceWpm ?? 110} <span className="text-[12px] font-normal text-slate-500">WPM</span>
                  </p>
                  <span
                    className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                      (report.paceWpm ?? 110) >= 110 && (report.paceWpm ?? 110) <= 150
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {(report.paceWpm ?? 110) >= 110 && (report.paceWpm ?? 110) <= 150
                      ? "Ideal Pace"
                      : (report.paceWpm ?? 110) < 110
                      ? "Slow / Hesitant"
                      : "Rushed"}
                  </span>
                </div>

                {/* Fillers */}
                <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
                  <div className="flex items-center justify-center gap-1 text-[12px] font-bold uppercase text-slate-400 mb-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Fillers</span>
                  </div>
                  <p className="font-heading text-[22px] font-extrabold text-slate-900">
                    {report.fillerCount ?? 0}
                  </p>
                  <span
                    className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                      (report.fillerCount ?? 0) === 0
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {(report.fillerCount ?? 0) === 0 ? "Clean Speech" : "Needs Pause Practice"}
                  </span>
                </div>

                {/* Accuracy */}
                <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
                  <div className="flex items-center justify-center gap-1 text-[12px] font-bold uppercase text-slate-400 mb-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Accuracy</span>
                  </div>
                  <p className="font-heading text-[22px] font-extrabold text-slate-900">
                    {report.accuracyPct ?? 88}%
                  </p>
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-1 bg-emerald-100 text-emerald-800">
                    Pronunciation
                  </span>
                </div>

                {/* Grammar */}
                <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
                  <p className="text-[12px] font-bold uppercase text-slate-400 mb-1">Grammar</p>
                  <p className="font-heading text-[22px] font-extrabold text-slate-900">
                    {report.grammarScore ?? 4}/5
                  </p>
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-1 bg-slate-200/60 text-slate-700">
                    Structure
                  </span>
                </div>

                {/* Clarity */}
                <div className="bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
                  <p className="text-[12px] font-bold uppercase text-slate-400 mb-1">Clarity</p>
                  <p className="font-heading text-[22px] font-extrabold text-slate-900">
                    {report.clarityScore ?? 4}/5
                  </p>
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-1 bg-slate-200/60 text-slate-700">
                    Tone & Voice
                  </span>
                </div>
              </div>

              {/* Dedicated Improvement Tips & Recommendations Box */}
              <div className="bg-gradient-to-br from-amber-50/60 via-amber-50/30 to-white border-2 border-amber-200/90 rounded-3xl p-6 sm:p-7 space-y-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-[18px] font-bold text-slate-900">
                      Where You Should Improve & Practical Tips
                    </h3>
                    <p className="text-[12px] text-slate-500">
                      Personalized drills based on your recorded reading performance.
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
                  {(report.improvementTips && report.improvementTips.length > 0
                    ? report.improvementTips
                    : [
                        `Pacing Practice: Your reading pace was ${report.paceWpm ?? 110} WPM. Aim for 120-140 WPM by grouping words into 4-word thought phrases.`,
                        "Silent Pause Technique: When hesitating, pause silently for half a second instead of saying 'um' or 'like'.",
                        "Vocal Projection: Take a breath before long sentences to avoid vocal fade at sentence endings.",
                        "Word Endings: Clearly articulate consonants like -ed, -t, and -s to project strong professional polish.",
                      ]
                  ).map((tip, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-amber-200/70 rounded-2xl p-4 flex items-start gap-3 shadow-xs"
                    >
                      <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-[13px] text-slate-800 leading-relaxed font-medium">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sentence Analysis Examples */}
              {report.examples && report.examples.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-heading text-[17px] font-bold text-slate-900">
                    Sentence-by-Sentence Breakdown
                  </h3>
                  <div className="space-y-3">
                    {report.examples.map((ex, i) => (
                      <div key={i} className="border border-slate-200 rounded-2xl p-4 space-y-2 text-[14px]">
                        <p className="text-slate-900">
                          <strong className="text-slate-500 text-[12px] uppercase tracking-wider block mb-0.5">
                            Spoken Audio Transcript:
                          </strong>
                          &ldquo;{ex.spoken}&rdquo;
                        </p>
                        <p className="text-amber-800 bg-amber-50/70 p-2.5 rounded-xl border border-amber-200/60 text-[13px]">
                          <strong>Observation: </strong> {ex.issue}
                        </p>
                        <p className="text-emerald-800 bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200/60 text-[13px]">
                          <strong>Cleaner Delivery: </strong> &ldquo;{ex.better}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
