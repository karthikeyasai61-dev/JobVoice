"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronRight, Globe, Sparkles, Volume2, VolumeX } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { VoiceInput } from "@/components/VoiceInput";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import { SUPPORTED_LANGUAGES, getBcp47ForLang } from "@/lib/config";
import { speakText as playSpeech, stopSpeech } from "@/lib/speak";

interface Turn {
  role: "student" | "assistant";
  text: string;
  sectionTitle?: string;
}

interface ResumeSectionPrompt {
  id: string;
  stepNumber: number;
  label: string;
  sectionName: string;
  question: string;
  hint: string;
}

const RESUME_STEPS: ResumeSectionPrompt[] = [
  {
    id: "personal",
    stepNumber: 1,
    label: "Personal Data",
    sectionName: "Personal Details & Target Goal",
    question:
      "Hello! I am your AI career coach. Let's create your professional resume together step-by-step. First, please share your full name, your current city or location, and what job role you are aiming for.",
    hint: "Example: 'My name is Rahul Sharma from Hyderabad, and I want to work as a Customer Operations Associate.'",
  },
  {
    id: "education",
    stepNumber: 2,
    label: "Education & Scores",
    sectionName: "Academic Qualifications & Marks",
    question:
      "Great! Now tell me about your education: What degree or diploma did you complete, from which college or institute, which year did you pass out, and what was your percentage or CGPA score?",
    hint: "Example: 'I completed my B.Com in 2024 from Osmania University with 72% marks.'",
  },
  {
    id: "experience",
    stepNumber: 3,
    label: "Work & Projects",
    sectionName: "Professional Experience & Hands-on Work",
    question:
      "Excellent. Now tell me about your professional work or practical projects: Have you worked in any company, done an internship, or completed major college projects? What were your daily responsibilities and tasks?",
    hint: "Example: 'I worked as an operations intern for 6 months handling customer records in Excel and tracking inventory deliveries.'",
  },
  {
    id: "skills",
    stepNumber: 4,
    label: "Skills & Knowledge",
    sectionName: "Technical Tools & Knowledge",
    question:
      "Now let's highlight your skills and knowledge: What specific tools, software, equipment, or technologies do you know? Mention any computer, technical, or communication skills you have.",
    hint: "Example: 'I am skilled in MS Excel with VLOOKUP, customer ticketing tools, email communication, and billing software.'",
  },
  {
    id: "achievement",
    stepNumber: 5,
    label: "Key Achievement",
    sectionName: "Achievements & Practical Outcomes",
    question:
      "Finally, what is one major achievement, problem you solved, or milestone you are proud of? For example, resolving difficult requests, speeding up a process, or completing a project ahead of schedule.",
    hint: "Example: 'I resolved 40+ customer requests daily with 95% satisfaction and was awarded best intern.'",
  },
];

export default function StoryPage() {
  const router = useRouter();
  const [sttProvider, setSttProvider] = useState<"wispr" | "browser">("browser");
  const [sttMode, setSttMode] = useState<"mock" | "live">("live");
  const [name, setName] = useState("Candidate");
  const [language, setLanguage] = useState("te");
  const [targetRole, setTargetRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Fresher");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeStep = RESUME_STEPS[currentStepIdx] || RESUME_STEPS[RESUME_STEPS.length - 1]!;
  const isAllStepsAnswered = currentStepIdx >= RESUME_STEPS.length;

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
        setSttProvider(cfg.sttProvider || "browser");
        setSttMode(cfg.sttMode || "live");
        setName(prof.user.name || "Candidate");
        if (prof.seeker) {
          setLanguage(prof.seeker.language || "te");
          setTargetRole(prof.seeker.targetRole || "");
          setExperienceLevel(prof.seeker.experienceLevel || "Fresher");
          if (Array.isArray(prof.seeker.story) && prof.seeker.story.length > 0) {
            setTurns(prof.seeker.story);
            const studentCount = prof.seeker.story.filter((t: Turn) => t.role === "student").length;
            setCurrentStepIdx(Math.min(studentCount, RESUME_STEPS.length));
          }
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  // Speak coach prompt whenever the active step changes
  useEffect(() => {
    if (loading || isAllStepsAnswered) return;
    const currentQ = RESUME_STEPS[currentStepIdx]?.question;
    if (currentQ) {
      speakPrompt(currentQ);
    }
  }, [currentStepIdx, loading]);

  function speakPrompt(text: string) {
    setSpeaking(true);
    playSpeech(text, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    }).catch(() => setSpeaking(false));
  }

  function toggleSpeech(text: string) {
    if (speaking) {
      stopSpeech();
      setSpeaking(false);
    } else {
      speakPrompt(text);
    }
  }

  async function handleSectionAnswer(spoken: string) {
    setBusy(true);
    setError(null);
    stopSpeech();
    setSpeaking(false);

    const stepLabel = RESUME_STEPS[currentStepIdx]?.sectionName || `Section ${currentStepIdx + 1}`;
    const questionText = RESUME_STEPS[currentStepIdx]?.question || "";

    const updated: Turn[] = [
      ...turns,
      { role: "assistant", text: questionText, sectionTitle: stepLabel },
      { role: "student", text: spoken, sectionTitle: stepLabel },
    ];
    setTurns(updated);

    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ story: updated }),
      });

      const nextIdx = currentStepIdx + 1;
      setCurrentStepIdx(nextIdx);

      if (nextIdx < RESUME_STEPS.length) {
        // Coach speaks next section question
        const nextQ = RESUME_STEPS[nextIdx]!.question;
        speakPrompt(nextQ);
      }
    } catch {
      setError("Failed to save section. You can still proceed to build your resume.");
    } finally {
      setBusy(false);
    }
  }

  async function handleGenerateResume() {
    setBusy(true);
    setError(null);
    stopSpeech();
    try {
      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: "generate_resume",
          name,
          targetRole,
          experienceLevel,
          language,
          turns,
        }),
      });
      const resume = await res.json();
      if (!res.ok || resume.error) {
        setError(resume.error || "Could not generate resume.");
        return;
      }
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, currentStage: 3 }),
      });
      router.push("/app/resume");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <AppShell>
        <LoadingIndicator
          title="Loading your AI Story Studio..."
          description="Preparing resume sections and loading ElevenLabs coach audio."
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header with Language Selector */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-[28px] font-extrabold text-slate-900 tracking-tight">
              Tell Your Story to AI Coach
            </h1>
            <p className="text-[14px] text-slate-500">
              Your AI coach will ask about each resume section in order. Speak naturally in your regional language.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white border border-slate-200/90 rounded-2xl px-3 py-1.5 shadow-xs">
              <Globe className="w-4 h-4 text-amber-600" strokeWidth={2} aria-hidden="true" />
              <label htmlFor="story-lang-select" className="sr-only">Speaking Language</label>
              <select
                id="story-lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-[13px] font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeLabel} ({l.label})
                  </option>
                ))}
              </select>
            </div>
            <span className="text-[12px] font-bold uppercase tracking-wider bg-amber-50 border border-amber-300 text-amber-800 px-3.5 py-1.5 rounded-full shadow-xs">
              Step {Math.min(currentStepIdx + 1, RESUME_STEPS.length)} of {RESUME_STEPS.length}
            </span>
          </div>
        </header>

        {/* 5-Step Visual Resume Progress Bar */}
        <nav aria-label="Resume Building Steps" className="bg-white border border-slate-200/80 rounded-2xl p-3 shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
            {RESUME_STEPS.map((step, idx) => {
              const isDone = idx < currentStepIdx;
              const isCurrent = idx === currentStepIdx;
              return (
                <div
                  key={step.id}
                  onClick={() => {
                    if (isDone || isCurrent) setCurrentStepIdx(idx);
                  }}
                  className={`p-2.5 rounded-xl border text-[12px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    isDone
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : isCurrent
                      ? "bg-amber-500 border-amber-600 text-white shadow-xs scale-102"
                      : "bg-slate-50 border-slate-200 text-slate-400"
                  }`}
                >
                  {isDone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" strokeWidth={3} />
                  ) : (
                    <span className="w-4 h-4 rounded-full bg-white/30 text-[10px] inline-flex items-center justify-center shrink-0">
                      {step.stepNumber}
                    </span>
                  )}
                  <span className="truncate">{step.label}</span>
                </div>
              );
            })}
          </div>
        </nav>

        {/* Active Coach Question Box (with ElevenLabs auto-play & replay) */}
        {!isAllStepsAnswered && (
          <div className="bg-gradient-to-br from-white via-amber-50/40 to-white border border-amber-200 rounded-3xl p-6 sm:p-7 space-y-4 shadow-[0_12px_36px_-6px_rgba(217,119,6,0.08)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/60 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
                  AI Coach • {activeStep.sectionName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => toggleSpeech(activeStep.question)}
                className={`min-h-[38px] px-3.5 rounded-xl border text-[12px] font-bold inline-flex items-center gap-1.5 transition-all ${
                  speaking
                    ? "bg-amber-500 border-amber-600 text-white shadow-xs"
                    : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"
                }`}
              >
                {speaking ? (
                  <>
                    <VolumeX className="w-4 h-4 animate-pulse" strokeWidth={2} />
                    <span>Speaking... (Pause)</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-amber-600" strokeWidth={2} />
                    <span>Listen Aloud</span>
                  </>
                )}
              </button>
            </div>

            <p className="font-heading text-[20px] sm:text-[22px] font-bold text-slate-900 leading-snug">
              {activeStep.question}
            </p>

            <div className="bg-amber-50/60 border border-amber-200/60 rounded-xl p-3 text-[13px] text-amber-900">
              <strong className="font-semibold text-amber-800">💡 Hint: </strong>
              {activeStep.hint}
            </div>
          </div>
        )}

        {error && (
          <div role="alert" className="bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl p-4 text-[14px] font-medium shadow-xs">
            {error}
          </div>
        )}

        {/* Voice Input Microphone Component */}
        {!isAllStepsAnswered && (
          <VoiceInput
            sttProvider={sttProvider}
            sttMode={sttMode}
            langCode={language}
            bcp47={getBcp47ForLang(language)}
            dictionaryContext={[targetRole, name, "degree", "marks", "percentage", "skills"]}
            onConfirmed={handleSectionAnswer}
            confirmLabel={`Confirm ${activeStep.label} & Next`}
            placeholder={`Speak your ${activeStep.label.toLowerCase()} in your comfortable language...`}
            disabled={busy}
          />
        )}

        {/* Loading Indicator while drafting resume */}
        {busy && (
          <LoadingIndicator
            title="AI Coach is building your resume..."
            description="Extracting personal details, academic scores, practical experience, and tools into a clean ATS-friendly resume."
            steps={[
              "Grounding personal details and role objectives",
              "Extracting degrees, institutions, and scores/percentages",
              "Synthesizing job responsibilities, skills, and key achievements",
            ]}
            currentStepIndex={1}
          />
        )}

        {/* All Steps Completed Congratulations Banner */}
        {isAllStepsAnswered && !busy && (
          <div className="bg-emerald-50 border border-emerald-300 rounded-3xl p-7 text-center space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
              <Sparkles className="w-6 h-6" strokeWidth={2} />
            </div>
            <div className="space-y-1">
              <h2 className="font-heading text-[22px] font-bold text-emerald-950">
                All 5 Resume Sections Answered!
              </h2>
              <p className="text-[14px] text-emerald-800 max-w-md mx-auto">
                You have shared your personal details, academic scores, work experience, tools, and achievements. Ready to generate your professional CV!
              </p>
            </div>
            <button
              type="button"
              onClick={handleGenerateResume}
              className="min-h-[50px] px-8 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[16px] inline-flex items-center gap-2 shadow-lg shadow-slate-900/20 hover:-translate-y-0.5 transition-all"
            >
              <span>Build My 1-Page Resume Now</span>
              <ChevronRight className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        )}

        {/* Generate Resume Button if partially answered & Transcript Section */}
        {turns.length > 0 && !busy && (
          <div className="space-y-5">
            {!isAllStepsAnswered && (
              <button
                type="button"
                onClick={handleGenerateResume}
                disabled={busy}
                className="w-full min-h-[50px] rounded-2xl font-bold text-[15px] bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-50 transition-all shadow-xs"
              >
                Generate Resume with Current {turns.filter((t) => t.role === "student").length} Answers
              </button>
            )}

            <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 space-y-4 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
                <h2 className="font-heading text-[18px] font-bold text-slate-900">
                  Confirmed Resume Data Transcript
                </h2>
                <span className="text-[12px] font-bold text-slate-500">
                  {turns.filter((t) => t.role === "student").length} Sections Captured
                </span>
              </div>

              <div className="space-y-3 text-[15px]">
                {turns.map((t, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-2xl border leading-relaxed ${
                      t.role === "assistant"
                        ? "bg-slate-50 border-slate-200/60 text-slate-600"
                        : "bg-amber-50/60 border-amber-200/70 text-slate-900 font-medium"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <strong className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {t.role === "assistant" ? `AI Coach Question` : `Your Answer`}
                      </strong>
                      {t.sectionTitle && (
                        <span className="text-[11px] font-semibold text-amber-800 bg-amber-100/60 px-2 py-0.5 rounded-md">
                          {t.sectionTitle}
                        </span>
                      )}
                    </div>
                    <p>{t.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </AppShell>
  );
}
