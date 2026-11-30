"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/AppShell";
import type { JobReadyBreakdown } from "@/lib/score";

interface ProfileResponse {
  user?: { name: string; role: string; plan: string };
  seeker?: {
    targetRole: string;
    consentGiven: boolean;
    currentStage: number;
    jobReadyScore: number;
    breakdown: JobReadyBreakdown;
    firstInterviewScore: number | null;
    latestInterviewScore: number | null;
    groupName: string | null;
    orgName: string | null;
  } | null;
}

const TIMELINE = [
  { stage: 1, label: "Onboarding & consent", href: "/onboarding" },
  { stage: 2, label: "Tell your story", href: "/app/story" },
  { stage: 3, label: "Build & check resume", href: "/app/resume" },
  { stage: 4, label: "Explore 5 best-fit roles", href: "/app/roles" },
  { stage: 5, label: "Mock interview", href: "/app/interview" },
  { stage: 6, label: "English fluency test", href: "/app/fluency" },
  { stage: 7, label: "7-day improvement plan", href: "/app/plan" },
];

export default function SeekerDashboardPage() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [data, setData] = useState<ProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/profile")
      .then(async (r) => {
        if (r.status === 401) {
          router.replace("/login");
          return null;
        }
        return r.json();
      })
      .then((json: ProfileResponse | null) => {
        if (!json) return;
        if (json.user?.role === "ORG_ADMIN") {
          router.replace("/org");
          return;
        }
        if (json.seeker && !json.seeker.consentGiven) {
          router.replace("/onboarding");
          return;
        }
        setData(json);
      })
      .catch(() => setError("Could not load your dashboard. Please refresh."))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <AppShell>
        <div className="space-y-6 animate-pulse">
          <div className="h-8 w-56 bg-[#E2E0D8] rounded-xl" />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="h-56 bg-white border border-[#E2E0D8] rounded-2xl" />
            <div className="h-56 bg-white border border-[#E2E0D8] rounded-2xl" />
          </div>
          <div className="h-64 bg-white border border-[#E2E0D8] rounded-2xl" />
        </div>
      </AppShell>
    );
  }

  if (error || !data?.seeker || !data.user) {
    return (
      <AppShell>
        <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
          <p className="text-[16px] text-[#B91C1C] font-medium">
            {error || "Please complete onboarding first."}
          </p>
          <Link
            href="/onboarding"
            className="min-h-[48px] px-5 rounded-xl bg-[#1E293B] text-white font-semibold inline-flex items-center"
          >
            Go to Onboarding
          </Link>
        </div>
      </AppShell>
    );
  }

  const s = data.seeker;
  const nextStep = TIMELINE.find((t) => t.stage >= s.currentStage) ?? TIMELINE[1]!;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (s.jobReadyScore / 100) * circumference;

  const chartData = [
    { name: "Resume (/25)", score: s.breakdown.resumeQuality, max: 25 },
    { name: "Interview (/35)", score: s.breakdown.interviewAverage, max: 35 },
    { name: "Fluency (/25)", score: s.breakdown.englishFluency, max: 25 },
    { name: "7-Day Plan (/15)", score: s.breakdown.planProgress, max: 15 },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="font-heading text-[26px] font-bold text-[#111827]">
              Welcome back, {data.user.name}
            </h1>
            <p className="text-[15px] text-[#4B5563]">
              Target role: <strong className="text-[#111827]">{s.targetRole || "Not set"}</strong>
              {s.orgName ? ` • ${s.orgName} (${s.groupName})` : ""}
            </p>
          </div>
          <span className="self-start sm:self-center text-[13px] font-semibold px-3 py-1 rounded-xl bg-[#F3F1EC] border border-[#E2E0D8] text-[#111827]">
            Plan: {data.user.plan}
          </span>
        </header>

        {/* Score Ring + Next Step */}
        <div className="grid md:grid-cols-12 gap-6">
          <section className="md:col-span-6 bg-white border border-slate-200/80 rounded-3xl p-7 space-y-5 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)]">
            <h2 className="font-heading text-[19px] font-bold text-slate-900">Job-Ready Score</h2>
            <div className="flex items-center gap-6">
              <div className="relative w-32 h-32 shrink-0">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={shouldReduceMotion ? { strokeDashoffset } : { strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-heading text-[30px] font-extrabold text-slate-900 leading-none">
                    {s.jobReadyScore}
                  </span>
                  <span className="text-[12px] text-slate-500 font-medium mt-0.5">out of 100</span>
                </div>
              </div>

              <div className="text-[13px] sm:text-[14px] space-y-2 text-slate-600">
                <p className="font-bold text-slate-900">Formula (25 + 35 + 25 + 15):</p>
                <p>Resume quality: <strong className="text-slate-900">{s.breakdown.resumeQuality}/25</strong></p>
                <p>Interview average: <strong className="text-slate-900">{s.breakdown.interviewAverage}/35</strong></p>
                <p>English fluency: <strong className="text-slate-900">{s.breakdown.englishFluency}/25</strong></p>
                <p>Plan progress: <strong className="text-slate-900">{s.breakdown.planProgress}/15</strong></p>
              </div>
            </div>
          </section>

          <section className="md:col-span-6 bg-gradient-to-br from-amber-50/40 via-white to-white border border-amber-200/70 rounded-3xl p-7 flex flex-col justify-between space-y-5 shadow-[0_14px_38px_-6px_rgba(217,119,6,0.1)]">
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 border border-amber-300/50 px-3 py-1 rounded-full inline-block shadow-xs">
                Recommended next step
              </p>
              <h2 className="font-heading text-[24px] font-extrabold text-slate-900">
                {nextStep.label}
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                {s.firstInterviewScore !== null
                  ? `Interview progress: First ${s.firstInterviewScore.toFixed(1)}/5 → Latest ${(
                      s.latestInterviewScore ?? s.firstInterviewScore
                    ).toFixed(1)}/5.`
                  : "Complete each step to unlock your full Job-Ready Score and 7-day plan."}
              </p>
            </div>
            <Link
              href={nextStep.href}
              className="min-h-[48px] px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 shadow-lg shadow-slate-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-colors duration-150"
            >
              <span>Continue: {nextStep.label}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </section>
        </div>

        {/* Chart + Timeline */}
        <div className="grid md:grid-cols-12 gap-6">
          <section className="md:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-7 space-y-4 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)]">
            <h2 className="font-heading text-[19px] font-bold text-slate-900">
              Readiness Breakdown
            </h2>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#0F172A" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="md:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-7 space-y-4 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)]">
            <h2 className="font-heading text-[19px] font-bold text-slate-900">Your Journey</h2>
            <ol className="space-y-2">
              {TIMELINE.map((item) => {
                const done = s.currentStage > item.stage;
                const current = s.currentStage === item.stage;
                return (
                  <li key={item.stage}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 p-3 rounded-2xl text-[14px] transition-colors duration-150 ${
                        current
                          ? "bg-amber-50 border border-amber-300 font-bold text-amber-950 shadow-xs"
                          : "hover:bg-slate-50 text-slate-600 font-medium"
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
