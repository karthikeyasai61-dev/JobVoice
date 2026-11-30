"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckSquare, RefreshCw, Square } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import type { PlanData, ResumeData } from "@/lib/score";

export default function ImprovementPlanPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<PlanData | null>(null);
  const [targetRole, setTargetRole] = useState("");
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [latestScore, setLatestScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  async function generatePlan(role: string, resData: ResumeData, score: number | null) {
    setGenerating(true);
    try {
      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: "improvement_plan",
          targetRole: role,
          resume: resData,
          latestInterviewScore: score,
        }),
      });
      const data = (await res.json()) as PlanData;
      if (data.days) {
        setPlan(data);
        await fetch("/api/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan: data, currentStage: 7 }),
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
        setTargetRole(data.seeker.targetRole || "Target Role");
        setResume(data.seeker.resume);
        setLatestScore(data.seeker.latestInterviewScore ?? null);
        if (data.seeker.plan?.days) {
          setPlan(data.seeker.plan);
        } else if (data.seeker.resume) {
          await generatePlan(
            data.seeker.targetRole || "Target Role",
            data.seeker.resume,
            data.seeker.latestInterviewScore ?? null
          );
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  async function toggleDay(dayNum: number) {
    if (!plan?.days) return;
    const updated: PlanData = {
      ...plan,
      days: plan.days.map((d) => (d.day === dayNum ? { ...d, done: !d.done } : d)),
    };
    setPlan(updated);
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: updated }),
    });
  }

  if (loading) {
    return (
      <AppShell>
        <LoadingIndicator
          title="Building Your 7-Day Improvement Plan"
          description="Synthesizing interview results, fluency gaps, and role objectives into actionable daily habits..."
          steps={[
            "Identifying lowest-scoring interview and fluency dimensions",
            "Synthesizing 5-minute practical daily micro-actions",
            "Structuring 7-day milestone trajectory",
          ]}
          currentStepIndex={1}
        />
      </AppShell>
    );
  }

  const doneCount = plan?.days?.filter((d) => d.done).length ?? 0;

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-[26px] font-bold text-[#111827]">
              Personal 7-Day Improvement Plan
            </h1>
            <p className="text-[15px] text-[#4B5563]">
              5-minute daily tasks ({doneCount}/7 completed — worth up to 15 points in your score).
            </p>
          </div>
          {resume && (
            <button
              type="button"
              disabled={generating}
              onClick={() => generatePlan(targetRole, resume, latestScore)}
              className="min-h-[44px] px-4 rounded-xl border border-[#E2E0D8] bg-white text-[14px] font-semibold inline-flex items-center gap-1.5 self-start"
            >
              <RefreshCw className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{generating ? "Updating..." : "Regenerate plan"}</span>
            </button>
          )}
        </header>

        {generating && (
          <LoadingIndicator
            title="Recalculating 7-Day Plan"
            description="Gemini AI is updating your daily schedule based on your latest performance data..."
          />
        )}

        {plan?.topFixes && (
          <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-3">
            <h2 className="font-heading text-[18px] font-bold text-[#111827]">
              Top 3 Fixes for You
            </h2>
            <ol className="space-y-2 list-decimal pl-5 text-[15px] text-[#111827]">
              {plan.topFixes.map((fix, i) => (
                <li key={i}>{fix}</li>
              ))}
            </ol>
          </section>
        )}

        {plan?.days && (
          <section className="bg-white border border-[#E2E0D8] rounded-2xl divide-y divide-[#E2E0D8]">
            {plan.days.map((item) => (
              <button
                key={item.day}
                type="button"
                onClick={() => toggleDay(item.day)}
                className="w-full min-h-[56px] p-4 flex items-center gap-3 text-left hover:bg-[#FAF9F6]"
              >
                {item.done ? (
                  <CheckSquare className="w-5 h-5 text-[#15803D] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-[#4B5563] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                )}
                <div>
                  <span className="text-[12px] font-bold uppercase text-[#B45309] block">
                    Day {item.day} • 5 min
                  </span>
                  <span
                    className={`text-[15px] ${
                      item.done ? "line-through text-[#4B5563]" : "text-[#111827] font-medium"
                    }`}
                  >
                    {item.task}
                  </span>
                </div>
              </button>
            ))}
          </section>
        )}
      </div>
    </AppShell>
  );
}
