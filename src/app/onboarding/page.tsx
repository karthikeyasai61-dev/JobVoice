"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { PublicNavbar } from "@/components/PublicNavbar";
import { EXPERIENCE_LEVELS, SUPPORTED_LANGUAGES } from "@/lib/config";

export default function OnboardingPage() {
  const router = useRouter();
  const [language, setLanguage] = useState("te");
  const [targetRole, setTargetRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<string>(EXPERIENCE_LEVELS[0]);
  const [consentGiven, setConsentGiven] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!consentGiven) {
      setError("Please confirm the voice privacy consent before continuing.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, targetRole, experienceLevel, consentGiven }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not save onboarding.");
        return;
      }
      router.push("/app/story");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <PublicNavbar />
      <main className="max-w-xl mx-auto px-4 py-10">
        <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#B45309]">
              Setup (1 minute)
            </p>
            <h1 className="font-heading text-[24px] font-bold text-[#111827] mt-1">
              Set your language, goal, and privacy consent
            </h1>
          </div>

          {error && (
            <div role="alert" className="bg-[#FEF2F2] border border-[#B91C1C] text-[#B91C1C] rounded-xl p-3 text-[14px] font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <p className="text-[14px] font-semibold text-[#111827] mb-2">
                1. Preferred speaking language
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUPPORTED_LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLanguage(l.code)}
                    className={`min-h-[52px] px-3 py-2 rounded-xl border text-left cursor-pointer transition-colors duration-150 ${language === l.code
                        ? "bg-amber-50 border-amber-500 text-slate-900 font-bold shadow-xs"
                        : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"
                      }`}
                  >
                    <span className="block text-[15px] font-bold">{l.nativeLabel}</span>
                    <span className="block text-[12px] text-[#4B5563]">{l.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="target-role" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
                2. Target role you are aiming for
              </label>
              <input
                id="target-role"
                type="text"
                required
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Customer Operations Associate, Junior Developer, Sales Executive"
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#CBD5E1] text-[16px]"
              />
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[#111827] mb-2">3. Experience level</p>
              <div className="grid sm:grid-cols-3 gap-2">
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setExperienceLevel(lvl)}
                    className={`min-h-[48px] px-3 rounded-xl border text-[14px] font-semibold ${experienceLevel === lvl
                        ? "bg-[#1E293B] border-[#1E293B] text-white"
                        : "bg-white border-[#CBD5E1] text-[#111827]"
                      }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl p-4 space-y-2">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <div className="text-[14px] text-[#4B5563]">
                  <strong className="text-[#111827]">Privacy commitment:</strong> We never store
                  raw audio. Only written transcripts you confirm are saved, and you can delete all
                  data anytime in Settings. AI feedback is guidance, not a job guarantee.
                </div>
              </div>
              <label className="flex items-center gap-2.5 pt-2 min-h-[44px] cursor-pointer text-[14px] font-semibold text-[#111827]">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="w-5 h-5 accent-[#1E293B]"
                />
                <span>I understand and consent to transcript-only processing</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full min-h-[48px] rounded-xl bg-[#1E293B] hover:bg-[#0F172A] text-white text-[16px] font-semibold disabled:opacity-50"
            >
              {saving ? "Saving..." : "Continue to Tell Your Story"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
