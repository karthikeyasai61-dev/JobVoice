"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { Download, LogOut, Mic, Plus } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface GroupItem {
  id: string;
  name: string;
  inviteCode: string;
  memberCount: number;
}

interface MemberItem {
  id: string;
  name: string;
  targetRole: string;
  groupName: string;
  inviteCode: string;
  currentStage: number;
  jobReadyScore: number;
  firstInterviewScore: number | null;
  latestInterviewScore: number | null;
}

interface OrgData {
  organisation: { id: string; name: string };
  groups: GroupItem[];
  summary: {
    totalMembers: number;
    completedCount: number;
    completionRate: number;
    avgJobReady: number;
  };
  members: MemberItem[];
}

export default function OrganisationDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<OrgData | null>(null);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [newName, setNewName] = useState("");
  const [newCode, setNewCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const loadOrg = useCallback(
    async (groupId: string) => {
      const qs = groupId ? `?groupId=${encodeURIComponent(groupId)}` : "";
      const res = await fetch(`/api/org/groups${qs}`);
      if (res.status === 401) {
        router.replace("/login");
        return;
      }
      if (res.status === 403) {
        router.replace("/app");
        return;
      }
      if (res.ok) {
        setData((await res.json()) as OrgData);
      }
    },
    [router]
  );

  useEffect(() => {
    loadOrg(selectedGroupId);
  }, [selectedGroupId, loadOrg]);

  async function handleCreateGroup(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      const res = await fetch("/api/org/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, inviteCode: newCode }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error || "Could not create group.");
        return;
      }
      setNewName("");
      setNewCode("");
      await loadOrg(selectedGroupId);
    } finally {
      setCreating(false);
    }
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] p-6 max-w-6xl mx-auto space-y-6 animate-pulse">
        <div className="h-10 w-64 bg-[#E2E0D8] rounded-xl" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="h-24 bg-white border border-[#E2E0D8] rounded-2xl" />
          <div className="h-24 bg-white border border-[#E2E0D8] rounded-2xl" />
          <div className="h-24 bg-white border border-[#E2E0D8] rounded-2xl" />
          <div className="h-24 bg-white border border-[#E2E0D8] rounded-2xl" />
        </div>
      </div>
    );
  }

  const chartData = data.members
    .filter((m) => m.firstInterviewScore !== null)
    .slice(0, 8)
    .map((m) => ({
      name: m.name.split(" ")[0],
      First: m.firstInterviewScore ?? 0,
      Latest: m.latestInterviewScore ?? m.firstInterviewScore ?? 0,
    }));

  const exportHref = `/api/org/export${
    selectedGroupId ? `?groupId=${encodeURIComponent(selectedGroupId)}` : ""
  }`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <header className="bg-white border-b border-[#E2E0D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#1E293B] text-white flex items-center justify-center">
              <Mic className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="font-heading text-[18px] font-bold">JobVoice Org</span>
          </Link>

          <div className="flex items-center gap-2">
            <a
              href={exportHref}
              className="min-h-[44px] px-4 rounded-xl bg-[#1E293B] hover:bg-[#0F172A] text-white text-[14px] font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Export CSV</span>
            </a>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="min-h-[44px] px-3.5 rounded-xl border border-[#E2E0D8] bg-white text-[14px] font-semibold inline-flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wider text-[#B45309]">
            Organisation Dashboard
          </p>
          <h1 className="font-heading text-[28px] font-bold text-[#111827]">
            {data.organisation.name}
          </h1>
        </div>

        {/* Summary Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E2E0D8] rounded-2xl p-5">
            <p className="text-[13px] text-[#4B5563]">Total Members</p>
            <p className="font-heading text-[28px] font-extrabold text-[#111827]">
              {data.summary.totalMembers}
            </p>
          </div>
          <div className="bg-white border border-[#E2E0D8] rounded-2xl p-5">
            <p className="text-[13px] text-[#4B5563]">Completion Rate</p>
            <p className="font-heading text-[28px] font-extrabold text-[#15803D]">
              {data.summary.completionRate}%
            </p>
          </div>
          <div className="bg-white border border-[#E2E0D8] rounded-2xl p-5">
            <p className="text-[13px] text-[#4B5563]">Average Job-Ready</p>
            <p className="font-heading text-[28px] font-extrabold text-[#1E293B]">
              {data.summary.avgJobReady}/100
            </p>
          </div>
          <div className="bg-white border border-[#E2E0D8] rounded-2xl p-5">
            <p className="text-[13px] text-[#4B5563]">Active Groups</p>
            <p className="font-heading text-[28px] font-extrabold text-[#111827]">
              {data.groups.length}
            </p>
          </div>
        </section>

        {/* Groups + Create Group */}
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-[18px] font-bold">Groups &amp; Invite Codes</h2>
              {selectedGroupId && (
                <button
                  type="button"
                  onClick={() => setSelectedGroupId("")}
                  className="text-[13px] font-semibold text-[#1E293B] underline"
                >
                  Show all groups
                </button>
              )}
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {data.groups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGroupId(g.id === selectedGroupId ? "" : g.id)}
                  className={`p-4 rounded-2xl border text-left transition-colors ${
                    selectedGroupId === g.id
                      ? "bg-[#FFFBEB] border-[#D97706]"
                      : "bg-white border-[#E2E0D8] hover:bg-[#FAF9F6]"
                  }`}
                >
                  <p className="font-heading text-[16px] font-bold text-[#111827]">{g.name}</p>
                  <p className="text-[13px] text-[#4B5563] mt-1">
                    Invite Code: <strong className="text-[#111827]">{g.inviteCode}</strong> •{" "}
                    {g.memberCount} members
                  </p>
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleCreateGroup}
            className="lg:col-span-5 bg-white border border-[#E2E0D8] rounded-2xl p-5 space-y-3"
          >
            <h2 className="font-heading text-[16px] font-bold text-[#111827]">Create New Group</h2>
            {error && (
              <p className="text-[13px] text-[#B91C1C] font-medium">{error}</p>
            )}
            <div>
              <label htmlFor="grp-name" className="block text-[13px] font-semibold mb-1">
                Group Name
              </label>
              <input
                id="grp-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Final Year Batch B"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD5E1] text-[15px]"
              />
            </div>
            <div>
              <label htmlFor="grp-code" className="block text-[13px] font-semibold mb-1">
                Invite Code
              </label>
              <input
                id="grp-code"
                type="text"
                required
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="e.g. BATCH-B-2026"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD5E1] text-[15px] uppercase"
              />
            </div>
            <button
              type="submit"
              disabled={creating}
              className="min-h-[44px] px-4 rounded-xl bg-[#1E293B] text-white font-semibold text-[14px] inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{creating ? "Creating..." : "Create group"}</span>
            </button>
          </form>
        </section>

        {/* Chart: First vs Latest Interview */}
        {chartData.length > 0 && (
          <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-[18px] font-bold text-[#111827]">
              First vs Latest Interview Score (1 to 5)
            </h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E0D8" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#4B5563" }} />
                  <YAxis domain={[0, 5]} tick={{ fontSize: 12, fill: "#4B5563" }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="First" fill="#94A3B8" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Latest" fill="#D97706" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        {/* Member Table (Desktop) + Cards (Mobile) */}
        <section className="bg-white border border-[#E2E0D8] rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-[#E2E0D8]">
            <h2 className="font-heading text-[18px] font-bold text-[#111827]">
              Cohort Members (No candidate audio stored or shown)
            </h2>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-[#E2E0D8]">
            {data.members.map((m) => (
              <div key={m.id} className="p-4 space-y-1.5 text-[14px]">
                <div className="flex items-center justify-between">
                  <strong className="text-[16px] text-[#111827]">{m.name}</strong>
                  <span className="font-bold text-[#1E293B]">{m.jobReadyScore}/100</span>
                </div>
                <p className="text-[#4B5563]">{m.targetRole} • {m.inviteCode}</p>
                <p className="text-[#4B5563]">
                  Stage {m.currentStage}/7 • Interview:{" "}
                  {m.firstInterviewScore !== null
                    ? `${m.firstInterviewScore.toFixed(1)} -> ${(
                        m.latestInterviewScore ?? m.firstInterviewScore
                      ).toFixed(1)}`
                    : "Not taken"}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#E2E0D8] text-[#4B5563]">
                  <th className="p-3.5 font-semibold">Member</th>
                  <th className="p-3.5 font-semibold">Group</th>
                  <th className="p-3.5 font-semibold">Target Role</th>
                  <th className="p-3.5 font-semibold">Stage</th>
                  <th className="p-3.5 font-semibold">Job-Ready Score</th>
                  <th className="p-3.5 font-semibold">First vs Latest Interview</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E0D8]">
                {data.members.map((m) => (
                  <tr key={m.id}>
                    <td className="p-3.5 font-semibold text-[#111827]">{m.name}</td>
                    <td className="p-3.5 text-[#4B5563]">{m.inviteCode}</td>
                    <td className="p-3.5">{m.targetRole}</td>
                    <td className="p-3.5">Stage {m.currentStage}/7</td>
                    <td className="p-3.5 font-bold text-[#1E293B]">{m.jobReadyScore}/100</td>
                    <td className="p-3.5 text-[#4B5563]">
                      {m.firstInterviewScore !== null
                        ? `${m.firstInterviewScore.toFixed(1)} -> ${(
                            m.latestInterviewScore ?? m.firstInterviewScore
                          ).toFixed(1)} / 5`
                        : "Not taken"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
