"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Briefcase,
  CalendarCheck,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Mic,
  Settings,
  Volume2,
  WifiOff,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/story", label: "Story", icon: Mic },
  { href: "/app/resume", label: "Resume", icon: FileText },
  { href: "/app/roles", label: "Roles", icon: Briefcase },
  { href: "/app/interview", label: "Interview", icon: MessageSquare },
  { href: "/app/fluency", label: "Fluency", icon: Volume2 },
  { href: "/app/plan", label: "7-Day Plan", icon: CalendarCheck },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    setOffline(!navigator.onLine);
    const onOff = () => setOffline(true);
    const onOn = () => setOffline(false);
    window.addEventListener("offline", onOff);
    window.addEventListener("online", onOn);
    return () => {
      window.removeEventListener("offline", onOff);
      window.removeEventListener("online", onOn);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white/95 backdrop-blur-md border-r border-slate-200/80 justify-between p-5 shadow-[0_4px_24px_rgba(15,23,42,0.03)]">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3 px-2 py-1">
            <span className="w-9 h-9 rounded-2xl bg-slate-900 text-white shadow-sm flex items-center justify-center">
              <Mic className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="font-heading text-[18px] font-bold text-slate-900 tracking-tight">JobVoice</span>
          </Link>

          <nav aria-label="Job seeker navigation" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-[44px] px-3.5 rounded-2xl flex items-center gap-3 text-[14px] font-semibold transition-all ${
                    active
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/15"
                      : "text-slate-600 hover:bg-slate-100/70 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={active ? 2 : 1.75} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-2">
          <p className="text-[11px] text-slate-400 px-2 font-medium">
            AI feedback is guidance, not a job guarantee.
          </p>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full min-h-[42px] px-3.5 rounded-2xl text-slate-600 hover:bg-rose-50 hover:text-rose-700 text-[13px] font-semibold flex items-center gap-2.5 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 pb-20 lg:pb-10">
        {offline && (
          <div
            role="status"
            aria-live="polite"
            className="bg-amber-50 border-b border-amber-200 text-amber-800 px-4 py-2 text-[14px] font-semibold flex items-center justify-center gap-2"
          >
            <WifiOff className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>You are offline. Voice and AI features will resume when connected.</span>
          </div>
        )}

        {/* Mobile Top Bar */}
        <header className="lg:hidden bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 h-14 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <Link href="/app" className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <Mic className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="font-heading text-[17px] font-bold text-slate-900">JobVoice</span>
          </Link>
          <Link
            href="/app/settings"
            aria-label="Settings"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-600 rounded-xl hover:bg-slate-100"
          >
            <Settings className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">{children}</main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 rounded-t-3xl shadow-[0_-8px_24px_rgba(15,23,42,0.06)] grid grid-cols-5 px-1 py-1"
      >
        {[
          NAV_ITEMS[0]!,
          NAV_ITEMS[1]!,
          NAV_ITEMS[2]!,
          NAV_ITEMS[4]!,
          NAV_ITEMS[6]!,
        ].map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`min-h-[56px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                active ? "text-[#B45309]" : "text-[#4B5563]"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
