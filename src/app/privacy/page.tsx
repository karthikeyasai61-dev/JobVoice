import { PublicFooter } from "@/components/PublicFooter";
import { PublicNavbar } from "@/components/PublicNavbar";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <PublicNavbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <h1 className="font-heading text-[32px] font-bold text-[#111827]">Privacy Policy</h1>
        <p className="text-[16px] text-[#4B5563]">
          Last updated: November 2026. JobVoice collects only the information needed to help you
          build resumes, practise interviews, and track readiness.
        </p>
        <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-3 text-[15px] text-[#111827]">
          <h2 className="font-heading text-[18px] font-bold">1. No Raw Audio Stored</h2>
          <p className="text-[#4B5563]">
            Microphone audio is processed in-flight solely for speech-to-text transcription. JobVoice
            never writes raw audio files to disk or database storage. Only the written transcripts
            you review and confirm are saved.
          </p>
          <h2 className="font-heading text-[18px] font-bold pt-2">2. Organisation Visibility</h2>
          <p className="text-[#4B5563]">
            If you join via an organisation invite code, your coordinator sees your stage reached,
            Job-Ready Score, and interview averages. They never receive audio recordings.
          </p>
          <h2 className="font-heading text-[18px] font-bold pt-2">3. One-Click Deletion</h2>
          <p className="text-[#4B5563]">
            You can permanently delete your profile, transcripts, resumes, and interview history at
            any time from Settings.
          </p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
