"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Briefcase, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import type { ResumeData } from "@/lib/score";

interface RoleSuggestion {
  role: string;
  matchPct: number;
  whyItFits: string;
  missing: string;
}

export default function BestFitRolesPage() {
  const router = useRouter();
  const [roles, setRoles] = useState<RoleSuggestion[]>([]);
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [expLevel, setExpLevel] = useState("Fresher");
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  async function fetchSuggestions(resData: ResumeData, level: string) {
    setGenerating(true);
    try {
      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "best_fit_roles", resume: resData, experienceLevel: level }),
      });
      const json = (await res.json()) as { roles?: RoleSuggestion[] };
      if (json.roles) {
        setRoles(json.roles);
        await fetch("/api/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ roles: json.roles, currentStage: 4 }),
        });
      }
    } finally {
      setGenerating(false);
    }
  }

  useEffect(() => {
    fetch("/api/profile")
      .then(async (r) => {
        if (r.status === 401) {
          router.replace("/login");
          return null;
        }
        return r.json();
      })
      .then(async (data) => {
        if (!data?.seeker) return;
        setResume(data.seeker.resume);
        setExpLevel(data.seeker.experienceLevel || "Fresher");
        if (Array.isArray(data.seeker.roles) && data.seeker.roles.length > 0) {
          setRoles(data.seeker.roles);
        } else if (data.seeker.resume) {
          await fetchSuggestions(data.seeker.resume, data.seeker.experienceLevel || "Fresher");
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  async function practiseRole(roleName: string) {
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetRole: roleName, currentStage: 5 }),
    });
    router.push("/app/interview");
  }

  if (loading) {
    return (
      <AppShell>
        <LoadingIndicator
          title="Matching Top 5 Best-Fit Roles"
          description="Analyzing your resume skills, experience level, and project history to match the highest-probability job roles for you."
          steps={[
            "Reading resume skills, education, and credentials",
            "Screening Indian entry-level and growth role requirements",
            "Calculating match percentage and missing skill gaps",
          ]}
          currentStepIndex={1}
        />
      </AppShell>
    );
  }

  if (!resume) {
    return (
      <AppShell>
        <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
          <h1 className="font-heading text-[22px] font-bold">Build your resume first</h1>
          <p className="text-[15px] text-[#4B5563]">
            Role suggestions are matched strictly from your real story and resume.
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
            <h1 className="font-heading text-[26px] font-bold text-[#111827]">
              5 Best-Fit Roles for You
            </h1>
            <p className="text-[15px] text-[#4B5563]">
              Matched from your resume skills, education, and experience level ({expLevel}).
            </p>
          </div>
          <button
            type="button"
            disabled={generating}
            onClick={() => fetchSuggestions(resume, expLevel)}
            className="min-h-[44px] px-4 rounded-xl border border-[#E2E0D8] bg-white hover:bg-[#F3F1EC] text-[14px] font-semibold inline-flex items-center gap-2 self-start"
          >
            <RefreshCw className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{generating ? "Updating..." : "Refresh matches"}</span>
          </button>
        </header>

        {generating && (
          <LoadingIndicator
            title="Recalculating Best-Fit Roles"
            description="Re-evaluating your resume profile against updated job market criteria and recalculating match percentages..."
          />
        )}

        <div className="space-y-4">
          {roles.map((r, idx) => (
            <article
              key={idx}
              className="bg-white border border-[#E2E0D8] rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-heading text-[19px] font-bold text-[#111827]">
                    <Briefcase className="w-4 h-4 text-[#1E293B]" strokeWidth={1.75} aria-hidden="true" />
                    {r.role}
                  </span>
                  <span className="text-[13px] font-bold px-2.5 py-0.5 rounded-xl bg-[#ECFDF5] text-[#15803D] border border-[#15803D]/30">
                    {r.matchPct}% match
                  </span>
                </div>
                <p className="text-[15px] text-[#111827]">
                  <strong>Why it fits:</strong> {r.whyItFits}
                </p>
                <p className="text-[14px] text-[#4B5563]">
                  <strong>What is missing:</strong> {r.missing}
                </p>
              </div>

              <button
                type="button"
                onClick={() => practiseRole(r.role)}
                className="min-h-[48px] px-5 rounded-xl bg-[#1E293B] hover:bg-[#0F172A] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Practise this role</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
