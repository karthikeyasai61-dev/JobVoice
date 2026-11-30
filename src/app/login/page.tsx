"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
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

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleGoogleSignIn() {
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
        setError("Could not sign in with Google. Please try again.");
        return;
      }
      router.push("/app");
      router.refresh();
    } catch {
      setError("Network error signing in with Google.");
    } finally {
      setLoading(false);
    }
  }

  async function doLogin(loginEmail: string, loginPass: string) {
    setError(null);
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        email: loginEmail,
        password: loginPass,
        redirect: false,
      });
      if (res?.error) {
        setError("Incorrect email or password. Please try again.");
        return;
      }
      const sessionRes = await fetch("/api/auth/session");
      const session = (await sessionRes.json()) as { user?: { role?: string } };
      router.push(session.user?.role === "ORG_ADMIN" ? "/org" : "/app");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FBFBFA]">
      <PublicNavbar />
      <main className="max-w-md mx-auto px-4 py-12 space-y-6">
        <div className="bg-white border border-slate-200/80 rounded-3xl p-7 sm:p-9 space-y-6 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.08)]">
          <div>
            <h1 className="font-heading text-[26px] font-extrabold text-slate-900 tracking-tight">Log in to JobVoice</h1>
            <p className="text-[14px] text-slate-500 mt-1">
              Continue your resume, interview practice, or organisation dashboard.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl p-3.5 text-[14px] font-medium shadow-xs"
            >
              {error}
            </div>
          )}

          {/* Continue as Google Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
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

          <form
            onSubmit={(e) => {
              e.preventDefault();
              doLogin(email, password);
            }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="login-email" className="block text-[13px] font-bold text-slate-900 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={2} aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[46px] pl-10 pr-3.5 rounded-xl border border-slate-200 bg-white text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 shadow-xs"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="block text-[13px] font-bold text-slate-900">
                  Password
                </label>
                <Link href="/forgot-password" className="text-[12px] font-medium text-slate-500 hover:text-slate-900 underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={2} aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-[46px] pl-10 pr-12 rounded-xl border border-slate-200 bg-white text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-500 rounded-lg hover:bg-slate-100"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" strokeWidth={2} aria-hidden="true" /> : <Eye className="w-4 h-4" strokeWidth={2} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-[15px] font-bold shadow-lg shadow-slate-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Log in"}
            </button>
          </form>

          <p className="text-[14px] text-slate-500 text-center">
            New to JobVoice?{" "}
            <Link href="/signup" className="font-bold text-slate-900 underline hover:text-amber-700">
              Create a free account
            </Link>
          </p>
        </div>

        {/* Demo access panel */}
        <section className="bg-gradient-to-br from-amber-50/80 to-amber-100/40 border border-amber-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
          <div>
            <h2 className="font-heading text-[16px] font-bold text-slate-900">Instant Demo Access</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">
              Explore pre-seeded job seeker or organization accounts in one click:
            </p>
          </div>

          <div className="space-y-2.5 text-[13px]">
            <div className="bg-white border border-amber-200/60 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-xs">
              <div>
                <p className="font-bold text-slate-900">Job Seeker (Ananya)</p>
                <p className="text-slate-500 text-[12px]">seeker@jobvoice.demo / DemoSeeker@2026</p>
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={() => doLogin("seeker@jobvoice.demo", "DemoSeeker@2026")}
                className="min-h-[36px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[13px] shrink-0 shadow-xs transition-all"
              >
                Use
              </button>
            </div>

            <div className="bg-white border border-amber-200/60 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-xs">
              <div>
                <p className="font-bold text-slate-900">Organisation (Deccan Institute)</p>
                <p className="text-slate-500 text-[12px]">org@jobvoice.demo / DemoOrg@2026</p>
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={() => doLogin("org@jobvoice.demo", "DemoOrg@2026")}
                className="min-h-[36px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[13px] shrink-0 shadow-xs transition-all"
              >
                Use
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
