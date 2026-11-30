"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle, Clock, Lightbulb, RotateCcw, Sparkles, Volume2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import { VoiceInput } from "@/components/VoiceInput";
import { ELEVENLABS_VOICES, speakText, stopSpeech } from "@/lib/speak";
import type { ResumeData } from "@/lib/score";

interface QuestionItem {
  question: string;
  focus: string;
}

interface QaResult {
  question: string;
  answer: string;
  clarity: number;
  confidence: number;
  content: number;
  feedback: string;
  corrections?: string[];
  improvements?: string[];
  strongerAnswer: string;
}

export default function MockInterviewPage() {
  const router = useRouter();
  const [sttProvider, setSttProvider] = useState<"wispr" | "browser">("wispr");
  const [sttMode, setSttMode] = useState<"mock" | "live">("mock");
  const [targetRole, setTargetRole] = useState("Customer Operations Associate");
  const [experienceLevel, setExperienceLevel] = useState("Fresher");
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [jobDesc, setJobDesc] = useState("");
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [results, setResults] = useState<QaResult[]>([]);
  const [currentResult, setCurrentResult] = useState<QaResult | null>(null);
  const [phase, setPhase] = useState<"setup" | "active" | "report">("setup");
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState(ELEVENLABS_VOICES[0]!.id);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    Promise.all([
      fetch("/api/config").then((r) => r.json()),
      fetch("/api/profile").then(async (r) => (r.ok ? r.json() : null)),
    ])
      .then(([cfg, prof]) => {
        if (!prof?.user) {
          router.replace("/login");
          return;
        }
        setSttProvider(cfg.sttProvider || "wispr");
        setSttMode(cfg.sttMode || "mock");
        if (prof.seeker) {
          setTargetRole(prof.seeker.targetRole || "Operations Associate");
          setExperienceLevel(prof.seeker.experienceLevel || "Fresher");
          setResume(prof.seeker.resume);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    if (phase !== "active" || currentResult) return;
    const id = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase, currentResult]);

  function speak(text: string) {
    setSpeaking(true);
    speakText(text, {
      voiceId: selectedVoice,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    }).catch(() => setSpeaking(false));
  }

  async function startInterview(e: React.FormEvent) {
    e.preventDefault();
    if (!resume) return;
    setBusy(true);
    try {
      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: "generate_interview",
          targetRole,
          experienceLevel,
          resume,
          jobDesc,
        }),
      });
      const data = (await res.json()) as { questions?: QuestionItem[] };
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setQIdx(0);
        setResults([]);
        setCurrentResult(null);
        setSecondsElapsed(0);
        setPhase("active");
        speak(data.questions[0]!.question);
      }
    } finally {
      setBusy(false);
    }
  }

  async function submitAnswer(spoken: string) {
    if (!resume || !questions[qIdx]) return;
    setBusy(true);
    try {
      const q = questions[qIdx]!.question;
      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: "score_interview",
          targetRole,
          question: q,
          answer: spoken,
          resume,
        }),
      });
      const scored = (await res.json()) as Omit<QaResult, "question" | "answer">;
      const item: QaResult = {
        question: q,
        answer: spoken,
        clarity: scored.clarity || 3,
        confidence: scored.confidence || 3,
        content: scored.content || 3,
        feedback: scored.feedback || "Good effort.",
        corrections: scored.corrections && scored.corrections.length > 0
          ? scored.corrections
          : ["Add specific quantitative results and metrics to validate your claim."],
        improvements: scored.improvements && scored.improvements.length > 0
          ? scored.improvements
          : ["Follow the STAR method: Situation, Task, Action, and Result."],
        strongerAnswer: scored.strongerAnswer || spoken,
      };
      setCurrentResult(item);
      setResults((prev) => [...prev, item]);
    } finally {
      setBusy(false);
    }
  }

  async function nextQuestionOrFinish() {
    if (qIdx + 1 < questions.length) {
      const next = qIdx + 1;
      setQIdx(next);
      setCurrentResult(null);
      setSecondsElapsed(0);
      speak(questions[next]!.question);
      return;
    }

    setBusy(true);
    try {
      await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetRole, jobDesc, qa: results }),
      });
      setPhase("report");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <AppShell>
        <LoadingIndicator
          title="Loading Interview Studio"
          description="Retrieving your profile, target role settings, and voice resume history..."
        />
      </AppShell>
    );
  }

  if (!resume) {
    return (
      <AppShell>
        <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
          <h1 className="font-heading text-[22px] font-bold">Resume needed first</h1>
          <p className="text-[15px] text-[#4B5563]">
            Interview questions quote your real resume and projects. Please complete your story first.
          </p>
          <Link
            href="/app/story"
            className="min-h-[48px] px-5 rounded-xl bg-[#1E293B] text-white font-semibold inline-flex items-center"
          >
            Go to Tell Your Story
          </Link>
        </div>
      </AppShell>
    );
  }

  const avgFinal =
    results.length > 0
      ? (
          results.reduce((s, r) => s + (r.clarity + r.confidence + r.content) / 3, 0) /
          results.length
        ).toFixed(1)
      : "0.0";

  return (
    <AppShell>
      <div className="space-y-6">
        <header>
          <h1 className="font-heading text-[26px] font-bold text-[#111827]">Voice Mock Interview</h1>
          <p className="text-[15px] text-[#4B5563]">
            Questions tailored to your target role, resume gaps, and optional job description.
          </p>
        </header>

        {phase === "setup" && (
          busy ? (
            <LoadingIndicator
              title="Tailoring Mock Interview Questions"
              description="Gemini AI is analyzing your target role competencies and cross-referencing your resume to craft 5 realistic interview questions."
              steps={[
                "Reading target role competencies & optional job description",
                "Referencing your resume projects and credentials",
                "Crafting behavioral, technical, and scenario questions",
              ]}
              currentStepIndex={1}
            />
          ) : (
          <form onSubmit={startInterview} className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
            <div>
              <label htmlFor="iv-role" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
                Target Role
              </label>
              <input
                id="iv-role"
                type="text"
                required
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#CBD5E1] text-[16px]"
              />
            </div>

            <div>
              <label htmlFor="iv-voice" className="block text-[14px] font-semibold text-[#111827] mb-1.5 flex items-center justify-between">
                <span>AI Interviewer Voice</span>
                <span className="text-[12px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                  ElevenLabs Realistic Speech
                </span>
              </label>
              <select
                id="iv-voice"
                value={selectedVoice}
                onChange={(e) => setSelectedVoice(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#CBD5E1] text-[15px] bg-white text-slate-800"
              >
                {ELEVENLABS_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="iv-jd" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
                Paste Job Description (Optional)
              </label>
              <textarea
                id="iv-jd"
                rows={4}
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                placeholder="Paste key responsibilities or skills from a job post..."
                className="w-full p-3 rounded-xl border border-[#CBD5E1] text-[15px]"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full min-h-[48px] rounded-xl bg-[#1E293B] hover:bg-[#0F172A] text-white font-semibold text-[16px] disabled:opacity-50"
            >
              Start 5-Question Mock Interview
            </button>
          </form>
          )
        )}

        {phase === "active" && questions[qIdx] && (
          <div className="space-y-4">
            <div className="bg-white border border-[#E2E0D8] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between text-[13px] font-semibold text-[#4B5563]">
                <span className="text-[#B45309] uppercase tracking-wider">
                  Question {qIdx + 1} of {questions.length} • {questions[qIdx]!.focus}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  {secondsElapsed}s
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <p className="font-heading text-[20px] font-bold text-[#111827]">
                  {questions[qIdx]!.question}
                </p>
                <button
                  type="button"
                  onClick={() => speak(questions[qIdx]!.question)}
                  className={`min-h-[44px] px-3.5 rounded-xl border text-[14px] font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                    speaking
                      ? "border-amber-400 bg-amber-50 text-amber-800 shadow-xs"
                      : "border-[#E2E0D8] bg-[#FAF9F6] text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <Volume2 className={`w-4 h-4 ${speaking ? "animate-pulse text-amber-600" : ""}`} strokeWidth={1.75} aria-hidden="true" />
                  <span>{speaking ? "Speaking..." : "Listen"}</span>
                </button>
              </div>
            </div>

            {!currentResult ? (
              busy ? (
                <LoadingIndicator
                  title="Evaluating Your Spoken Answer"
                  description="Gemini AI is evaluating your response against role criteria for clarity, confidence, and actionable substance..."
                  steps={[
                    "Analyzing response depth and clarity",
                    "Evaluating tone, confidence, and STAR structure",
                    "Composing constructive feedback and a stronger rewrite",
                  ]}
                  currentStepIndex={1}
                />
              ) : (
                <VoiceInput
                  sttProvider={sttProvider}
                  sttMode={sttMode}
                  langCode="en"
                  bcp47="en-IN"
                  dictionaryContext={[targetRole]}
                  onConfirmed={submitAnswer}
                  confirmLabel="Submit answer"
                  placeholder="Speak your answer in English..."
                  disabled={busy}
                />
              )
            ) : (
              <section aria-live="polite" className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl p-3">
                    <p className="text-[12px] text-[#4B5563]">Clarity</p>
                    <p className="font-heading text-[22px] font-bold text-[#1E293B]">{currentResult.clarity}/5</p>
                  </div>
                  <div className="bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl p-3">
                    <p className="text-[12px] text-[#4B5563]">Confidence</p>
                    <p className="font-heading text-[22px] font-bold text-[#1E293B]">{currentResult.confidence}/5</p>
                  </div>
                  <div className="bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl p-3">
                    <p className="text-[12px] text-[#4B5563]">Content</p>
                    <p className="font-heading text-[22px] font-bold text-[#1E293B]">{currentResult.content}/5</p>
                  </div>
                </div>

                {/* Overall Feedback Banner */}
                <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 text-[14px] text-amber-950">
                  <strong className="text-amber-900 font-bold block mb-1">Coach Assessment:</strong>
                  <p className="leading-relaxed">{currentResult.feedback}</p>
                </div>

                {/* Corrections & Improvements Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Corrections Box */}
                  <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-rose-800 font-bold text-[13px] uppercase tracking-wider">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>Corrections to Make</span>
                    </div>
                    <ul className="space-y-1.5 text-[13px] text-rose-950">
                      {(currentResult.corrections && currentResult.corrections.length > 0
                        ? currentResult.corrections
                        : ["Answer was too general. Include concrete details about your daily tasks."]
                      ).map((c, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-rose-500 font-bold mt-0.5">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements & Coaching Tips Box */}
                  <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-blue-800 font-bold text-[13px] uppercase tracking-wider">
                      <Lightbulb className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>How to Improve (Tips)</span>
                    </div>
                    <ul className="space-y-1.5 text-[13px] text-blue-950">
                      {(currentResult.improvements && currentResult.improvements.length > 0
                        ? currentResult.improvements
                        : ["Structure your answer with Situation, Action, and the measurable Result."]
                      ).map((imp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-blue-500 font-bold mt-0.5">•</span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Side-by-side Answer Comparison */}
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl p-4">
                    <p className="text-[12px] font-bold uppercase text-[#4B5563] mb-1">Your answer</p>
                    <p className="text-[14px] text-[#111827] leading-relaxed">{currentResult.answer}</p>
                  </div>
                  <div className="bg-[#ECFDF5] border border-[#15803D]/30 rounded-xl p-4">
                    <div className="flex items-center gap-1.5 text-[#15803D] text-[12px] font-bold uppercase mb-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Stronger answer (using your facts)</span>
                    </div>
                    <p className="text-[14px] text-[#111827] font-medium leading-relaxed">{currentResult.strongerAnswer}</p>
                  </div>
                </div>

                {/* Actions: Try Again or Continue */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentResult(null)}
                    disabled={busy}
                    className="w-full sm:w-auto min-h-[48px] px-5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[14px] inline-flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Answering Again</span>
                  </button>

                  <button
                    type="button"
                    onClick={nextQuestionOrFinish}
                    disabled={busy}
                    className="w-full sm:flex-1 min-h-[48px] rounded-xl bg-[#1E293B] hover:bg-[#0F172A] text-white font-semibold text-[16px] inline-flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span>
                      {qIdx + 1 < questions.length ? "Next Question" : "Finish & View Full Interview Report"}
                    </span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

        {phase === "report" && (
          <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E2E0D8] pb-4">
              <div>
                <p className="text-[13px] font-semibold uppercase text-[#B45309]">Interview complete</p>
                <h2 className="font-heading text-[24px] font-bold text-[#111827]">
                  Average Score: {avgFinal} / 5
                </h2>
              </div>
              <Link
                href="/app/fluency"
                className="min-h-[48px] px-5 rounded-xl bg-[#1E293B] text-white font-semibold text-[15px] inline-flex items-center gap-2"
              >
                <span>Next: English Fluency Test</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-4">
              {results.map((r, i) => (
                <div key={i} className="border border-[#E2E0D8] rounded-xl p-4 space-y-2">
                  <p className="font-semibold text-[15px] text-[#111827]">
                    Q{i + 1}: {r.question}
                  </p>
                  <p className="text-[14px] text-[#4B5563]">{r.feedback}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
