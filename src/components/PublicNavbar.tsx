"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Mic, X } from "lucide-react";

export function PublicNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-xl"
        >
          <span className="w-9 h-9 rounded-xl bg-slate-900 text-white shadow-sm flex items-center justify-center shrink-0">
            <Mic className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-heading text-[18px] font-bold text-slate-900 tracking-tight">
            JobVoice
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-[15px] font-medium text-slate-600">
          <a href="#how-it-works" className="hover:text-slate-900 transition-colors py-2">
            How it works
          </a>
          <a href="#organisations" className="hover:text-slate-900 transition-colors py-2">
            For organisations
          </a>
          <a href="#pricing" className="hover:text-slate-900 transition-colors py-2">
            Pricing
          </a>
          <a href="#faq" className="hover:text-slate-900 transition-colors py-2">
            FAQ
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="min-h-[42px] px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-[14px] font-semibold inline-flex items-center shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="min-h-[42px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[14px] font-semibold inline-flex items-center shadow-md shadow-slate-900/15 hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Try it free
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm"
        >
          {open ? (
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E2E0D8] bg-[#FAF9F6] px-4 py-4 space-y-2">
          <a
            href="#how-it-works"
            onClick={() => setOpen(false)}
            className="block min-h-[48px] py-3 text-[16px] font-medium text-[#111827] border-b border-[#E2E0D8]"
          >
            How it works
          </a>
          <a
            href="#organisations"
            onClick={() => setOpen(false)}
            className="block min-h-[48px] py-3 text-[16px] font-medium text-[#111827] border-b border-[#E2E0D8]"
          >
            For organisations
          </a>
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="block min-h-[48px] py-3 text-[16px] font-medium text-[#111827] border-b border-[#E2E0D8]"
          >
            Pricing
          </a>
          <a
            href="#faq"
            onClick={() => setOpen(false)}
            className="block min-h-[48px] py-3 text-[16px] font-medium text-[#111827]"
          >
            FAQ
          </a>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link
              href="/login"
              className="min-h-[48px] rounded-xl border border-[#E2E0D8] bg-white text-[#111827] text-[15px] font-semibold flex items-center justify-center"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="min-h-[48px] rounded-xl bg-[#1E293B] text-white text-[15px] font-semibold flex items-center justify-center"
            >
              Try it free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
