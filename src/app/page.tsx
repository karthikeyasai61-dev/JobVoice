import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Globe,
  Mic,
  ShieldCheck,
  Users,
} from "lucide-react";
import { HeroMicToResume } from "@/components/HeroMicToResume";
import { FaqAccordion, ProductPreviewTabs } from "@/components/LandingInteractive";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNavbar } from "@/components/PublicNavbar";

const GAPS = [
  {
    gap: "Generic feedback",
    fix: "Every question and critique quotes your own words and resume, showing 'Your answer vs a stronger answer' built only from your real facts.",
  },
  {
    gap: "Same questions for every job",
    fix: "Interview questions adapt to your target role, experience level, resume gaps, and an optional pasted job description.",
  },
  {
    gap: "Typing and English barriers",
    fix: "Speak in your own language first. Review your transcript, correct it by voice or keyboard, and convert it to clean English.",
  },
  {
    gap: "Scores without a plan",
    fix: "Every Job-Ready Score pairs with your top 3 fixes and a 7-day plan of 5-minute daily tasks.",
  },
  {
    gap: "No visible progress",
    fix: "Track your First vs Latest interview scores and cohort readiness charts over time.",
  },
  {
    gap: "Weak, vague resumes",
    fix: "Automatic vague-line checker flags empty phrases and suggests concrete, honest rewrites.",
  },
  {
    gap: "Fake jobs and hidden charges",
    fix: "We never ask for money in exchange for a job. Free plan is genuinely useful, with transparent pricing and one-click cancel.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Speak in your language",
    desc: "Share your education, projects, or work experience by voice. AI asks short follow-ups to capture real details.",
  },
  {
    num: "02",
    title: "Build resume & pick roles",
    desc: "Choose from 3 clean templates, fix vague lines, download PDF, and see 5 best-fit roles with match percentages.",
  },
  {
    num: "03",
    title: "Practise interview & English",
    desc: "Take a role-specific voice mock interview and a raw spoken English fluency test.",
  },
  {
    num: "04",
    title: "Follow your 7-day plan",
    desc: "Get your transparent 0-100 Job-Ready Score, top 3 fixes, and 5-minute daily actions.",
  },
];

const LANGUAGES = [
  { native: "తెలుగు", name: "Telugu" },
  { native: "हिन्दी", name: "Hindi" },
  { native: "தமிழ்", name: "Tamil" },
  { native: "ಕನ್ನಡ", name: "Kannada" },
  { native: "मराठी", name: "Marathi" },
  { native: "বাংলা", name: "Bengali" },
  { native: "English", name: "English (India)" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFA] text-slate-900">
      <PublicNavbar />

      <main className="flex-1">
        {/* 1. HERO (Asymmetric 2-column) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50/90 border border-amber-200/70 px-4 py-1.5 rounded-full shadow-xs">
                <Mic className="w-3.5 h-3.5 text-amber-600" strokeWidth={2} aria-hidden="true" />
                Voice-first career readiness
              </p>

              <h1 className="font-heading text-[38px] sm:text-[50px] font-extrabold text-slate-900 leading-[1.1] tracking-tight">
                Speak once. Get job-ready.
              </h1>

              <p className="text-[18px] text-slate-600 leading-relaxed max-w-xl">
                Talk about your work or college projects in your own language. JobVoice builds an
                honest resume, matches best-fit roles, runs a role-specific voice mock interview,
                tests spoken English fluency, and gives you a 7-day plan.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/signup"
                  className="min-h-[48px] px-7 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-[16px] font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-slate-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  <span>Try it free</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </Link>
                <Link
                  href="/signup?type=ORG_ADMIN"
                  className="min-h-[48px] px-7 rounded-2xl bg-white border border-slate-200/80 hover:bg-slate-50 text-slate-800 text-[16px] font-semibold inline-flex items-center justify-center shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  For organisations
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-slate-500 pt-2">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" strokeWidth={2} aria-hidden="true" />
                  Zero raw audio stored
                </span>
                <Link href="/login" className="font-semibold text-slate-900 underline underline-offset-4 hover:text-amber-700 transition-colors">
                  Try instant demo account
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroMicToResume />
            </div>
          </div>
        </section>

        {/* 2. PROBLEM SECTION (Oversized stats with sourced citations) */}
        <section className="bg-slate-100/60 border-y border-slate-200/60 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
                Why voice-first preparation matters
              </p>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900">
                Millions of capable candidates get screened out before they can explain their skills
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200/70 rounded-3xl p-7 sm:p-9 space-y-4 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)] hover:shadow-xl transition-all">
                <p className="font-heading text-[48px] sm:text-[56px] font-extrabold text-slate-900 leading-none tracking-tight">
                  56.35%
                </p>
                <p className="text-[18px] font-bold text-slate-900">
                  Overall graduate employability in India
                </p>
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  Over four in ten graduates struggle to clear resume screening and structured
                  interviews despite having foundational training.
                </p>
                <p className="text-[13px] text-slate-400 pt-2 border-t border-slate-100 font-medium">
                  Source: India Skills Report 2026
                </p>
              </div>

              <div className="bg-white border border-slate-200/70 rounded-3xl p-7 sm:p-9 space-y-4 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)] hover:shadow-xl transition-all">
                <p className="font-heading text-[48px] sm:text-[56px] font-extrabold text-slate-900 leading-none tracking-tight">
                  11M of 63M
                </p>
                <p className="text-[18px] font-bold text-slate-900">
                  Graduates aged 20 to 29 unemployed in 2023
                </p>
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  Freshers, graduates, and career switchers from regional-medium backgrounds rarely
                  get personalised interview practice or honest resume feedback.
                </p>
                <p className="text-[13px] text-slate-400 pt-2 border-t border-slate-100 font-medium">
                  Source: State of Working India
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHY JOBVOICE IS DIFFERENT (7 Gaps Closed — structured table) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
              Why JobVoice is different
            </p>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900">
              Built to fix the seven gaps in existing job-prep tools
            </h2>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden divide-y divide-slate-100 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)]">
            {GAPS.map((row, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 grid md:grid-cols-12 gap-3 md:gap-6 items-start hover:bg-slate-50/50 transition-colors"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="text-[12px] font-bold text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-xl shadow-xs shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-[17px] font-bold text-slate-900">{row.gap}</h3>
                </div>
                <p className="md:col-span-8 text-[15px] text-slate-600 leading-relaxed">
                  {row.fix}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. HOW IT WORKS (4 steps) */}
        <section id="how-it-works" className="bg-slate-100/60 border-y border-slate-200/60 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
                How it works
              </p>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900">
                From one voice story to interview readiness in four steps
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS.map((s) => (
                <div
                  key={s.num}
                  className="bg-white border border-slate-200/70 rounded-3xl p-6 space-y-3.5 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.04)] hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  <p className="font-heading text-[28px] font-extrabold text-amber-600 leading-none">{s.num}</p>
                  <h3 className="font-heading text-[18px] font-bold text-slate-900">{s.title}</h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PRODUCT PREVIEW SCREENS */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
              Inside the product
            </p>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900">
              Every output quotes your real experience
            </h2>
          </div>

          <ProductPreviewTabs />
        </section>

        {/* 6. LANGUAGES BAND */}
        <section className="border-t border-slate-200/60 bg-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-lg">
              <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60 shadow-xs">
                <Globe className="w-4 h-4 text-amber-600" strokeWidth={2} aria-hidden="true" />
                Speak naturally
              </p>
              <h2 className="font-heading text-[26px] sm:text-[30px] font-extrabold text-slate-900">
                Start in your regional language, output in clean English
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {LANGUAGES.map((l) => (
                <div
                  key={l.name}
                  className="px-5 py-3 bg-slate-50/80 border border-slate-200/70 rounded-2xl shadow-sm hover:shadow-md hover:bg-white transition-all cursor-default"
                >
                  <span className="block font-bold text-[17px] text-slate-900">{l.native}</span>
                  <span className="block text-[12px] text-slate-500 font-medium">{l.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FOR ORGANISATIONS (Curved card with deep ink gradient) */}
        <section id="organisations" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white p-8 sm:p-12 shadow-2xl shadow-slate-950/25 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1 rounded-full shadow-xs">
                <Users className="w-4 h-4 text-amber-400" strokeWidth={2} aria-hidden="true" />
                For colleges, training centres &amp; employers
              </p>
              <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold leading-tight tracking-tight">
                Track every cohort&apos;s readiness without listening to a single audio file
              </h2>
              <p className="text-[16px] text-slate-300 leading-relaxed max-w-2xl">
                Create groups with instant invite codes, monitor stage completion, compare First vs
                Latest interview scores across candidates, and export CSV reports for placement
                drives.
              </p>
            </div>

            <div className="lg:col-span-5 bg-slate-800/80 border border-slate-700/70 rounded-3xl p-6 sm:p-7 space-y-5 shadow-inner">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-[18px] font-bold text-white">Organisation Dashboard</p>
                  <p className="text-[13px] text-slate-300">
                    Cohort analytics + invite codes + CSV export
                  </p>
                </div>
              </div>
              <Link
                href="/signup?type=ORG_ADMIN"
                className="w-full min-h-[48px] px-6 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 shadow-lg shadow-amber-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <span>Create organisation account</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 8. PRICING (Free, Pro, Organisation) */}
        <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[12px] font-bold uppercase tracking-wider text-amber-800">
              Transparent pricing
            </p>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900">
              Free to start. No hidden fees, no job-placement charges.
            </h2>
            <p className="text-[15px] text-slate-600">
              Monthly plans renew automatically and can be cancelled in one click from Settings. We
              never ask for money in exchange for a job.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-7 flex flex-col justify-between space-y-6 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)] hover:shadow-xl transition-all">
              <div className="space-y-3.5">
                <h3 className="font-heading text-[20px] font-bold text-slate-900">Free</h3>
                <p className="font-heading text-[34px] font-extrabold text-slate-900">
                  &#8377;0 <span className="text-[14px] font-medium text-slate-500">/ forever</span>
                </p>
                <p className="text-[14px] text-slate-600">
                  Genuinely useful for freshers and job seekers getting interview-ready.
                </p>
                <ul className="space-y-2.5 text-[14px] text-slate-700 pt-3 border-t border-slate-100 font-medium">
                  <li className="flex items-center gap-2">• 1 voice story &amp; 3 resume templates</li>
                  <li className="flex items-center gap-2">• PDF export &amp; vague-line checker</li>
                  <li className="flex items-center gap-2">• 5 best-fit role matches</li>
                  <li className="flex items-center gap-2">• 2 mock interviews + fluency test + 7-day plan</li>
                </ul>
              </div>
              <Link
                href="/signup"
                className="min-h-[48px] px-5 rounded-2xl border border-slate-300 text-slate-800 hover:bg-slate-50 font-bold text-[15px] flex items-center justify-center shadow-sm hover:shadow transition-all"
              >
                Start free
              </Link>
            </div>

            <div className="bg-gradient-to-b from-white to-amber-50/30 border-2 border-amber-500 rounded-3xl p-7 flex flex-col justify-between space-y-6 shadow-[0_18px_45px_-8px_rgba(217,119,6,0.15)] relative hover:shadow-2xl transition-all">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-[20px] font-bold text-slate-900">Pro</h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300 px-3 py-1 rounded-full shadow-xs">
                    Active seekers
                  </span>
                </div>
                <p className="font-heading text-[34px] font-extrabold text-slate-900">
                  &#8377;199 <span className="text-[14px] font-medium text-slate-500">/ month</span>
                </p>
                <p className="text-[14px] text-slate-600">
                  Renews monthly. One-click cancel anytime in Settings.
                </p>
                <ul className="space-y-2.5 text-[14px] text-slate-800 pt-3 border-t border-amber-200/60 font-medium">
                  <li className="flex items-center gap-2">• Everything in Free</li>
                  <li className="flex items-center gap-2">• Unlimited JD-tailored mock interviews</li>
                  <li className="flex items-center gap-2">• Unlimited English fluency re-tests</li>
                  <li className="flex items-center gap-2">• Public QR resume link &amp; version history</li>
                </ul>
              </div>
              <Link
                href="/signup"
                className="min-h-[48px] px-5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-[15px] flex items-center justify-center shadow-lg shadow-amber-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Try Pro free for 7 days
              </Link>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-3xl p-7 flex flex-col justify-between space-y-6 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.05)] hover:shadow-xl transition-all">
              <div className="space-y-3.5">
                <h3 className="font-heading text-[20px] font-bold text-slate-900">Organisation</h3>
                <p className="font-heading text-[34px] font-extrabold text-slate-900">
                  &#8377;4,999{" "}
                  <span className="text-[14px] font-medium text-slate-500">/ cohort / yr</span>
                </p>
                <p className="text-[14px] text-slate-600">
                  For colleges, training centres, and hiring teams up to 250 learners.
                </p>
                <ul className="space-y-2.5 text-[14px] text-slate-700 pt-3 border-t border-slate-100 font-medium">
                  <li className="flex items-center gap-2">• Group invite codes &amp; cohort dashboard</li>
                  <li className="flex items-center gap-2">• First vs Latest readiness analytics</li>
                  <li className="flex items-center gap-2">• CSV export &amp; completion tracking</li>
                  <li className="flex items-center gap-2">• Zero raw candidate audio stored</li>
                </ul>
              </div>
              <Link
                href="/signup?type=ORG_ADMIN"
                className="min-h-[48px] px-5 rounded-2xl border border-slate-300 text-slate-800 hover:bg-slate-50 font-bold text-[15px] flex items-center justify-center shadow-sm hover:shadow transition-all"
              >
                Set up organisation
              </Link>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8">
          <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900">
            Frequently asked questions
          </h2>
          <FaqAccordion />
        </section>

        {/* 10. FINAL CTA */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="bg-gradient-to-br from-white via-amber-50/25 to-white border border-amber-200/70 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_16px_40px_-8px_rgba(217,119,6,0.1),0_4px_20px_rgba(15,23,42,0.04)]">
            <div className="space-y-2.5 max-w-xl">
              <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold text-slate-900">
                Ready to hear how you sound in an interview?
              </h2>
              <p className="text-[16px] text-slate-600">
                Start in Telugu, Hindi, Tamil, or English. Your first resume, role match, and mock
                interview are free.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
              <Link
                href="/signup"
                className="min-h-[48px] px-7 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[16px] inline-flex items-center justify-center gap-2 shadow-lg shadow-slate-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <span>Try it free</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className="min-h-[48px] px-6 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-[16px] inline-flex items-center justify-center shadow-sm hover:shadow transition-all"
              >
                Demo access
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
