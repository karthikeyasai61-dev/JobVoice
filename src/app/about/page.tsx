import { PublicFooter } from "@/components/PublicFooter";
import { PublicNavbar } from "@/components/PublicNavbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <PublicNavbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <h1 className="font-heading text-[32px] font-bold text-[#111827]">About JobVoice</h1>
        <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-4 text-[16px] text-[#4B5563] leading-relaxed">
          <p>
            JobVoice was built to remove typing and English fluency barriers for freshers,
            graduates, and career switchers across India. Instead of starting with a blank resume
            form, candidates speak once in their comfortable language and receive structured,
            honest career tools.
          </p>
          <p>
            Colleges, training centres, and hiring teams use JobVoice to measure cohort readiness
            transparently without storing candidate audio.
          </p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
