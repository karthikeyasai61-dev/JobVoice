"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { AlertTriangle, Check, Download, Pencil, QrCode, Volume2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import { speakText, stopSpeech } from "@/lib/speak";
import type { ResumeData } from "@/lib/score";

interface VagueFinding {
  original: string;
  reason: string;
  suggestedRewrite: string;
}

export default function ResumePage() {
  const router = useRouter();
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [template, setTemplate] = useState<"classic" | "modern" | "compact">("classic");
  const [storyTurns, setStoryTurns] = useState<Array<{ role: "student" | "assistant"; text: string }>>([]);
  const [editing, setEditing] = useState(false);
  const [findings, setFindings] = useState<VagueFinding[]>([]);
  const [checkingVague, setCheckingVague] = useState(false);
  const [publicEnabled, setPublicEnabled] = useState(false);
  const [publicToken, setPublicToken] = useState<string | null>(null);
  const [qrUrl, setQrUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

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
        if (!data?.seeker) return;
        setResume(data.seeker.resume);
        setTemplate(data.seeker.resumeTemplate || "classic");
        setStoryTurns(data.seeker.story || []);
        setPublicEnabled(Boolean(data.seeker.publicEnabled));
        setPublicToken(data.seeker.publicToken || null);
      })
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    if (publicEnabled && publicToken && typeof window !== "undefined") {
      QRCode.toDataURL(`${window.location.origin}/r/${publicToken}`, { width: 160, margin: 1 })
        .then(setQrUrl)
        .catch(() => {});
    } else {
      setQrUrl("");
    }
  }, [publicEnabled, publicToken]);

  function switchTemplate(tpl: "classic" | "modern" | "compact") {
    setTemplate(tpl);
    if (resume) {
      fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, resumeTemplate: tpl, currentStage: 4 }),
      }).catch(() => {});
    }
  }

  async function saveResume(nextResume: ResumeData, nextTemplate = template) {
    setResume(nextResume);
    setTemplate(nextTemplate);
    setEditing(false);
    setSaving(true);
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: nextResume,
          resumeTemplate: nextTemplate,
          currentStage: 4,
        }),
      });
    } finally {
      setSaving(false);
    }
  }

  async function runVagueCheck() {
    if (!resume) return;
    setCheckingVague(true);
    try {
      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "vague_check", resume, storyTurns }),
      });
      const data = (await res.json()) as { findings?: VagueFinding[] };
      setFindings(data.findings || []);
    } finally {
      setCheckingVague(false);
    }
  }

  function applyRewrite(finding: VagueFinding) {
    if (!resume) return;
    const updated: ResumeData = {
      ...resume,
      summary: resume.summary === finding.original ? finding.suggestedRewrite : resume.summary,
      experience: resume.experience.map((exp) => ({
        ...exp,
        bullets: exp.bullets.map((b) => (b === finding.original ? finding.suggestedRewrite : b)),
      })),
    };
    saveResume(updated);
    setFindings((prev) => prev.filter((f) => f.original !== finding.original));
  }

  function readAloud() {
    if (!resume) return;
    if (speaking) {
      stopSpeech();
      setSpeaking(false);
      return;
    }
    const summaryText = `${resume.fullName}. ${resume.headline}. ${resume.summary}. Key skills include ${resume.skills.slice(0, 8).join(", ")}. Education: ${resume.education}.`;
    setSpeaking(true);
    speakText(summaryText, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    }).catch(() => setSpeaking(false));
  }

  async function togglePublicShare() {
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicEnabled: !publicEnabled }),
    });
    const data = (await res.json()) as { publicEnabled?: boolean; publicToken?: string | null };
    setPublicEnabled(Boolean(data.publicEnabled));
    setPublicToken(data.publicToken ?? publicToken);
  }

  if (loading) {
    return (
      <AppShell>
        <LoadingIndicator
          title="Loading your resume..."
          description="Formatting your structured resume details and templates."
        />
      </AppShell>
    );
  }

  if (!resume) {
    return (
      <AppShell>
        <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
          <h1 className="font-heading text-[22px] font-bold">No resume yet</h1>
          <p className="text-[15px] text-[#4B5563]">
            Tell your story by voice first so JobVoice can generate your resume from your real facts.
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

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-[26px] font-bold text-[#111827]">Your Resume</h1>
            <p className="text-[15px] text-[#4B5563]">
              Pick a template, check for vague lines, download PDF, or share via QR.
            </p>
          </div>
          <Link
            href="/app/roles"
            className="min-h-[44px] px-4 rounded-xl bg-[#1E293B] hover:bg-[#0F172A] text-white font-semibold text-[14px] inline-flex items-center justify-center"
          >
            Next: Best-Fit Roles
          </Link>
        </header>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {(["classic", "modern", "compact"] as const).map((tpl) => (
            <button
              key={tpl}
              type="button"
              onClick={() => switchTemplate(tpl)}
              className={`min-h-[44px] px-3.5 rounded-xl border text-[14px] font-semibold capitalize transition-colors ${
                template === tpl
                  ? "bg-slate-900 border-slate-900 text-white shadow-xs"
                  : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"
              }`}
            >
              {tpl} template
            </button>
          ))}

          <button
            type="button"
            onClick={readAloud}
            className={`min-h-[44px] px-3.5 rounded-xl border text-[14px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
              speaking
                ? "bg-amber-500 border-amber-600 text-white shadow-xs"
                : "bg-white border-[#E2E0D8] text-slate-800 hover:bg-slate-50"
            }`}
          >
            <Volume2 className={`w-4 h-4 ${speaking ? "animate-pulse" : ""}`} strokeWidth={1.75} aria-hidden="true" />
            <span>{speaking ? "Stop narration" : "Read aloud (ElevenLabs)"}</span>
          </button>

          <button
            type="button"
            onClick={() => (editing ? saveResume(resume) : setEditing(true))}
            disabled={saving}
            className="min-h-[44px] px-3.5 rounded-xl border border-[#E2E0D8] bg-white text-[14px] font-semibold inline-flex items-center gap-1.5"
          >
            {editing ? <Check className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" /> : <Pencil className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />}
            <span>{editing ? (saving ? "Saving..." : "Save edits") : "Edit"}</span>
          </button>

          <button
            type="button"
            onClick={runVagueCheck}
            disabled={checkingVague}
            className="min-h-[44px] px-3.5 rounded-xl border border-[#D97706] bg-[#FFFBEB] text-[#B45309] text-[14px] font-semibold inline-flex items-center gap-1.5"
          >
            <AlertTriangle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{checkingVague ? "Checking..." : "Check vague lines"}</span>
          </button>

          <a
            href="/api/resume/pdf"
            className="min-h-[44px] px-4 rounded-xl bg-[#1E293B] text-white text-[14px] font-semibold inline-flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>

        {/* Checking Vague Loading Indicator */}
        {checkingVague && (
          <LoadingIndicator
            title="Auditing Resume for Vague Claims"
            description="Gemini AI is cross-referencing your resume bullet points with your voice story to identify ungrounded claims and craft honest, high-impact rewrites."
            steps={[
              "Reading resume bullet points and experience claims",
              "Verifying evidence against voice interview transcripts",
              "Drafting grounded rewrites with specific metrics",
            ]}
            currentStepIndex={1}
          />
        )}

        {/* Vague Line Findings */}
        {findings.length > 0 && (
          <section className="bg-[#FFFBEB] border border-[#D97706] rounded-2xl p-5 space-y-3">
            <h2 className="font-heading text-[16px] font-bold text-[#111827]">
              Vague-Line Checker Suggestions
            </h2>
            {findings.map((f, idx) => (
              <div key={idx} className="bg-white border border-[#E2E0D8] rounded-xl p-4 space-y-2">
                <p className="text-[14px] text-[#4B5563]">
                  <strong className="text-[#B45309]">Flagged:</strong> {f.original}
                </p>
                <p className="text-[14px] text-[#4B5563]">{f.reason}</p>
                <p className="text-[15px] font-medium text-[#15803D]">
                  <strong>Honest rewrite:</strong> {f.suggestedRewrite}
                </p>
                <button
                  type="button"
                  onClick={() => applyRewrite(f)}
                  className="min-h-[40px] px-3.5 rounded-xl bg-[#1E293B] text-white text-[13px] font-semibold"
                >
                  Apply rewrite
                </button>
              </div>
            ))}
          </section>
        )}

        {/* Live Resume Preview (3 templates) */}
        <article
          className={`bg-white border border-[#E2E0D8] rounded-2xl ${
            template === "compact" ? "p-5 space-y-3" : "p-6 sm:p-8 space-y-5"
          }`}
        >
          <header
            className={`pb-4 border-b border-[#E2E0D8] ${
              template === "modern" ? "bg-[#F3F1EC] -m-6 sm:-m-8 mb-4 p-6 sm:p-8" : ""
            }`}
          >
            {editing ? (
              <div className="space-y-2">
                <input
                  aria-label="Full Name"
                  value={resume.fullName}
                  onChange={(e) => setResume({ ...resume, fullName: e.target.value })}
                  className="w-full min-h-[44px] px-3 border border-[#CBD5E1] rounded-xl text-[18px] font-bold"
                />
                <input
                  aria-label="Headline"
                  value={resume.headline}
                  onChange={(e) => setResume({ ...resume, headline: e.target.value })}
                  className="w-full min-h-[44px] px-3 border border-[#CBD5E1] rounded-xl text-[15px]"
                />
              </div>
            ) : (
              <>
                <h2 className="font-heading text-[24px] font-bold text-[#111827]">{resume.fullName}</h2>
                <p className="text-[15px] text-[#4B5563]">
                  {resume.headline} | {resume.location}
                </p>
              </>
            )}
          </header>

          <section>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
              Summary
            </h3>
            {editing ? (
              <textarea
                aria-label="Summary"
                rows={3}
                value={resume.summary}
                onChange={(e) => setResume({ ...resume, summary: e.target.value })}
                className="w-full p-2.5 border border-[#CBD5E1] rounded-xl text-[15px]"
              />
            ) : (
              <p className="text-[15px] text-[#111827]">{resume.summary}</p>
            )}
          </section>

          <section>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
              Education
            </h3>
            {editing ? (
              <input
                aria-label="Education"
                value={resume.education}
                onChange={(e) => setResume({ ...resume, education: e.target.value })}
                className="w-full min-h-[44px] px-3 border border-[#CBD5E1] rounded-xl text-[15px]"
              />
            ) : (
              <p className="text-[15px] text-[#111827]">{resume.education}</p>
            )}
          </section>

          <section>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-2">
              Experience &amp; Projects
            </h3>
            <div className="space-y-3">
              {resume.experience.map((exp, i) => (
                <div key={i}>
                  <p className="font-semibold text-[15px] text-[#111827]">
                    {exp.title} — {exp.org} ({exp.duration})
                  </p>
                  <ul className="list-disc pl-5 text-[15px] text-[#4B5563] space-y-1 mt-1">
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
              Skills
            </h3>
            {editing ? (
              <input
                aria-label="Skills"
                value={resume.skills.join(", ")}
                onChange={(e) =>
                  setResume({
                    ...resume,
                    skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="w-full min-h-[44px] px-3 border border-[#CBD5E1] rounded-xl text-[15px]"
              />
            ) : (
              <p className="text-[15px] text-[#111827]">{resume.skills.join(" • ")}</p>
            )}
          </section>

          {resume.achievement && (
            <section>
              <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
                Key Achievement
              </h3>
              <p className="text-[15px] text-[#111827]">{resume.achievement}</p>
            </section>
          )}
        </article>

        {/* Shareable QR Link */}
        <section className="bg-white border border-[#E2E0D8] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-[16px] font-bold text-[#111827] flex items-center gap-2">
                <QrCode className="w-4 h-4 text-[#1E293B]" strokeWidth={1.75} aria-hidden="true" />
                Shareable Resume Link &amp; QR (Opt-in)
              </h2>
              <p className="text-[14px] text-[#4B5563]">
                Unlisted link for recruiters. Turn off anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={togglePublicShare}
              className={`min-h-[44px] px-4 rounded-xl border text-[14px] font-semibold ${
                publicEnabled
                  ? "bg-[#ECFDF5] border-[#15803D] text-[#15803D]"
                  : "bg-[#FAF9F6] border-[#CBD5E1] text-[#111827]"
              }`}
            >
              {publicEnabled ? "Enabled (Turn off)" : "Enable link"}
            </button>
          </div>
          {publicEnabled && publicToken && typeof window !== "undefined" && (
            <div className="pt-3 border-t border-[#E2E0D8] flex flex-col sm:flex-row items-center gap-4">
              {qrUrl && <img src={qrUrl} alt="Resume QR code" width={120} height={120} className="border border-[#E2E0D8]" />}
              <a
                href={`${window.location.origin}/r/${publicToken}`}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] text-[#1E293B] underline break-all"
              >
                {`${window.location.origin}/r/${publicToken}`}
              </a>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
