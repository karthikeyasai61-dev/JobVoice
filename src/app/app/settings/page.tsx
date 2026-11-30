"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { SUPPORTED_LANGUAGES } from "@/lib/config";

export default function SettingsPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("FREE");
  const [language, setLanguage] = useState("te");
  const [targetRole, setTargetRole] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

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
        if (!data?.user) return;
        setName(data.user.name);
        setEmail(data.user.email);
        setPlan(data.user.plan);
        if (data.seeker) {
          setLanguage(data.seeker.language || "te");
          setTargetRole(data.seeker.targetRole || "");
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSavedMsg(null);
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, targetRole }),
    });
    setSavedMsg("Preferences updated.");
  }

  async function handlePlanToggle(nextPlan: "FREE" | "PRO") {
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subscriptionPlan: nextPlan }),
    });
    setPlan(nextPlan);
    setSavedMsg(nextPlan === "FREE" ? "Subscription cancelled. Switched to Free plan." : "Switched to Pro plan.");
  }

  async function handleDeleteAccount() {
    await fetch("/api/profile", { method: "DELETE" });
    await signOut({ callbackUrl: "/" });
  }

  if (loading) {
    return (
      <AppShell>
        <div className="h-64 bg-white border border-[#E2E0D8] rounded-2xl animate-pulse" />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="font-heading text-[26px] font-bold text-[#111827]">Profile &amp; Settings</h1>

        {savedMsg && (
          <div role="status" className="bg-[#ECFDF5] border border-[#15803D] text-[#15803D] rounded-xl p-3 text-[14px] font-medium">
            {savedMsg}
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4 text-[15px]">
            <div>
              <p className="text-[13px] font-semibold text-[#4B5563]">Name</p>
              <p className="font-semibold text-[#111827]">{name}</p>
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#4B5563]">Email</p>
              <p className="font-semibold text-[#111827]">{email}</p>
            </div>
          </div>

          <div>
            <label htmlFor="pref-lang" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
              Preferred Speaking Language
            </label>
            <select
              id="pref-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full min-h-[48px] px-3 rounded-xl border border-[#CBD5E1] bg-white text-[16px]"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label} ({l.nativeLabel})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pref-role" className="block text-[14px] font-semibold text-[#111827] mb-1.5">
              Target Role
            </label>
            <input
              id="pref-role"
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#CBD5E1] text-[16px]"
            />
          </div>

          <button
            type="submit"
            className="min-h-[48px] px-5 rounded-xl bg-[#1E293B] text-white font-semibold text-[15px]"
          >
            Save preferences
          </button>
        </form>

        {/* Subscription */}
        <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-3">
          <h2 className="font-heading text-[18px] font-bold text-[#111827]">Plan &amp; Billing</h2>
          <p className="text-[15px] text-[#4B5563]">
            Current plan: <strong className="text-[#111827]">{plan}</strong>. We never ask for
            money in exchange for a job.
          </p>
          {plan === "PRO" ? (
            <button
              type="button"
              onClick={() => handlePlanToggle("FREE")}
              className="min-h-[44px] px-4 rounded-xl border border-[#B91C1C] text-[#B91C1C] font-semibold text-[14px]"
            >
              One-click cancel (Switch to Free)
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handlePlanToggle("PRO")}
              className="min-h-[44px] px-4 rounded-xl border border-[#1E293B] text-[#1E293B] font-semibold text-[14px]"
            >
              Preview Pro plan
            </button>
          )}
        </section>

        {/* Delete My Data */}
        <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-3">
          <h2 className="font-heading text-[18px] font-bold text-[#B91C1C]">Delete My Data</h2>
          <p className="text-[14px] text-[#4B5563]">
            Permanently delete your account, transcripts, resumes, fluency reports, and interview
            history.
          </p>
          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="min-h-[48px] px-4 rounded-xl border border-[#B91C1C] text-[#B91C1C] font-semibold text-[14px] inline-flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Delete my data</span>
            </button>
          ) : (
            <div className="bg-[#FEF2F2] border border-[#B91C1C] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[14px] font-semibold text-[#B91C1C]">
                This cannot be undone. Confirm permanent deletion?
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleDeleteAccount}
                  className="min-h-[44px] px-4 rounded-xl bg-[#B91C1C] text-white font-semibold text-[14px]"
                >
                  Yes, delete everything
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="min-h-[44px] px-4 rounded-xl bg-white border border-[#CBD5E1] text-[#111827] font-semibold text-[14px]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
