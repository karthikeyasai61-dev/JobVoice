import React from "react";
import Link from "next/link";
import { Mic, ShieldAlert } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="bg-[#F3F1EC] border-t border-[#E2E0D8] text-[#4B5563]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="bg-[#FFFBEB] border border-[#D97706] rounded-2xl p-4 flex items-start gap-3 text-[#111827]">
          <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
          <p className="text-[14px] leading-relaxed">
            <strong>Candidate Protection:</strong> We never ask for money in exchange for a job.
            AI scores and feedback are practice guidance, not a job guarantee.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[14px]">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[#111827]">
              <span className="w-7 h-7 rounded-xl bg-[#1E293B] text-white flex items-center justify-center">
                <Mic className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="font-heading text-[16px] font-bold">JobVoice</span>
            </div>
            <p className="leading-relaxed">
              Speak once. Get job-ready. Built for freshers, graduates, career switchers, and
              placement teams across India.
            </p>
            <p className="text-[13px]">
              JobVoice Technologies, Banjara Hills, Hyderabad 500034, India
              <br />
              support@jobvoice.in
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-heading text-[14px] font-bold text-[#111827]">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/signup" className="hover:text-[#111827]">Create free account</Link></li>
              <li><Link href="/login" className="hover:text-[#111827]">Demo access</Link></li>
              <li><a href="#pricing" className="hover:text-[#111827]">Pricing &amp; plans</a></li>
              <li><a href="#organisations" className="hover:text-[#111827]">For organisations</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-heading text-[14px] font-bold text-[#111827]">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-[#111827]">About JobVoice</Link></li>
              <li><Link href="/contact" className="hover:text-[#111827]">Contact us</Link></li>
              <li><a href="#faq" className="hover:text-[#111827]">FAQ</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-heading text-[14px] font-bold text-[#111827]">Legal &amp; Privacy</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="hover:text-[#111827]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#111827]">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E2E0D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px]">
          <p>&copy; {new Date().getFullYear()} JobVoice. All rights reserved.</p>
          <p>Zero raw audio stored. Only transcripts you confirm are saved.</p>
        </div>
      </div>
    </footer>
  );
}
