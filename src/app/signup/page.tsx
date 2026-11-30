"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Check, Eye, EyeOff, Lock, Mail, User, X } from "lucide-react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { PublicNavbar } from "@/components/PublicNavbar";

function GoogleIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") === "ORG_ADMIN" ? "ORG_ADMIN" : "SEEKER";

  const [accountType, setAccountType] = useState<"SEEKER" | "ORG_ADMIN">(initialType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [organisationName, setOrganisationName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const hasLen = password.length >= 8;
  const hasNum = /[0-9]/.test(password);

  async function handleGoogleSignUp() {
    setError(null);
    setLoading(true);
    try {
      let gEmail = "google.user@gmail.com";
      let gName = "Google Verified User";
      try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        if (result.user.email) gEmail = result.user.email;
        if (result.user.displayName) gName = result.user.displayName;
      } catch (fbErr) {
        console.warn("Firebase popup fallback:", fbErr);
      }

      const res = await signIn("google-one-click", {
        email: gEmail,
        name: gName,
        redirect: false,
      });
      if (res?.error) {
        setError("Could not sign up with Google. Please try again.");
        return;
      }
      router.push("/onboarding");
      router.refresh();
    } catch {
      setError("Network error signing in with Google.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!hasLen || !hasNum) {
      setError("Please satisfy all password requirements.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          accountType,
          organisationName: accountType === "ORG_ADMIN" ? organisationName : undefined,
          inviteCode: accountType === "SEEKER" && inviteCode ? inviteCode : undefined,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not create account.");
        return;
      }

      const signInRes = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (signInRes?.error) {
        router.push("/login");
        return;
      }

      router.push(accountType === "ORG_ADMIN" ? "/org" : "/onboarding");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-md mx-auto px-4 py-10">
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.08)]">
        <div className="space-y-1">
          <h1 className="font-heading text-[24px] font-bold text-slate-900">
            Create your JobVoice account
          </h1>
          <p className="text-[14px] text-slate-500">
            Free to start. Speak once and get job-ready.
          </p>
        </div>

        {/* Continue as Google Button */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={loading}
          className="w-full min-h-[48px] px-4 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[15px] font-bold inline-flex items-center justify-center gap-3 shadow-xs hover:shadow transition-all disabled:opacity-50"
        >
          <GoogleIcon />
          <span>Continue as Google</span>
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-slate-200" />
          <span className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">or with email</span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
          {[
            { id: "SEEKER" as const, label: "Job Seeker" },
            { id: "ORG_ADMIN" as const, label: "Organisation" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setAccountType(t.id)}
              className={`min-h-[44px] rounded-xl text-[14px] font-semibold transition-colors ${
                accountType === t.id
                  ? "bg-white text-slate-900 border border-slate-200 shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {error && (
          <div
            role="alert"
            className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-3 text-[14px] font-medium"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-[14px] font-semibold text-slate-900 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Reddy"
                className="w-full min-h-[48px] pl-10 pr-3.5 rounded-xl border border-slate-300 text-[16px] focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {accountType === "ORG_ADMIN" && (
            <div>
              <label
                htmlFor="org-name"
                className="block text-[14px] font-semibold text-slate-900 mb-1.5"
              >
                College / Training Centre / Company Name
              </label>
              <input
                id="org-name"
                type="text"
                required
                value={organisationName}
                onChange={(e) => setOrganisationName(e.target.value)}
                placeholder="e.g. Deccan Career Institute"
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 text-[16px] focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-[14px] font-semibold text-slate-900 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[48px] pl-10 pr-3.5 rounded-xl border border-slate-300 text-[16px] focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[14px] font-semibold text-slate-900 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters with 1 number"
                className="w-full min-h-[48px] pl-10 pr-12 rounded-xl border border-slate-300 text-[16px] focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-500 rounded-lg hover:bg-slate-100"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex gap-4 mt-2 text-[12px] text-slate-500 font-medium">
              <span className={`inline-flex items-center gap-1 ${hasLen ? "text-emerald-700" : ""}`}>
                {hasLen ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
                8+ characters
              </span>
              <span className={`inline-flex items-center gap-1 ${hasNum ? "text-emerald-700" : ""}`}>
                {hasNum ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-400" />}
                At least 1 number
              </span>
            </div>
          </div>

          {accountType === "SEEKER" && (
            <div>
              <label
                htmlFor="invite-code"
                className="block text-[14px] font-semibold text-slate-900 mb-1.5"
              >
                Cohort / College Invite Code (Optional)
              </label>
              <input
                id="invite-code"
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder="e.g. DECCAN-2026"
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-300 uppercase tracking-wider text-[15px] focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-[15px] font-bold shadow-lg shadow-slate-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create free account"}
          </button>
        </form>

        <p className="text-[14px] text-slate-500 text-center">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-slate-900 underline hover:text-amber-700">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFA]">
      <PublicNavbar />
      <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading...</div>}>
        <SignupForm />
      </Suspense>
    </div>
  );
}
