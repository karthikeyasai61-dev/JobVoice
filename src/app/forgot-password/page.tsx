"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/PublicNavbar";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"request" | "reset" | "done">("request");
  const [token, setToken] = useState("");
  const [devCode, setDevCode] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", email }),
      });
      const data = (await res.json()) as { devResetCode?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Could not process request.");
        return;
      }
      if (data.devResetCode) setDevCode(data.devResetCode);
      setStep("reset");
    } finally {
      setLoading(false);
    }
  }

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", token, newPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not reset password.");
        return;
      }
      setStep("done");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <PublicNavbar />
      <main className="max-w-md mx-auto px-4 py-10">
        <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-8 space-y-5">
          <h1 className="font-heading text-[24px] font-bold text-[#111827]">Reset your password</h1>

          {error && (
            <div role="alert" className="bg-[#FEF2F2] border border-[#B91C1C] text-[#B91C1C] rounded-xl p-3 text-[14px]">
              {error}
            </div>
          )}

          {step === "request" && (
            <form onSubmit={handleRequest} className="space-y-4">
              <div>
                <label htmlFor="reset-email" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
                  Account Email
                </label>
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#CBD5E1] text-[16px]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[48px] rounded-xl bg-[#1E293B] text-white font-semibold"
              >
                {loading ? "Sending..." : "Get reset code"}
              </button>
            </form>
          )}

          {step === "reset" && (
            <form onSubmit={handleReset} className="space-y-4">
              {devCode && (
                <div className="bg-[#FFFBEB] border border-[#D97706] rounded-xl p-3 text-[14px]">
                  Local dev reset code: <strong>{devCode}</strong>
                </div>
              )}
              <div>
                <label htmlFor="reset-code" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
                  Reset Code
                </label>
                <input
                  id="reset-code"
                  type="text"
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#CBD5E1] text-[16px] uppercase"
                />
              </div>
              <div>
                <label htmlFor="new-pass" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
                  New Password (8+ chars, 1 number)
                </label>
                <input
                  id="new-pass"
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#CBD5E1] text-[16px]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[48px] rounded-xl bg-[#1E293B] text-white font-semibold"
              >
                {loading ? "Updating..." : "Update password"}
              </button>
            </form>
          )}

          {step === "done" && (
            <div className="space-y-4">
              <p className="text-[15px] text-[#15803D] font-medium">
                Password updated successfully.
              </p>
              <Link
                href="/login"
                className="w-full min-h-[48px] rounded-xl bg-[#1E293B] text-white font-semibold flex items-center justify-center"
              >
                Go to Login
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
