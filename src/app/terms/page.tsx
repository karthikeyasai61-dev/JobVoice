import { PublicFooter } from "@/components/PublicFooter";
import { PublicNavbar } from "@/components/PublicNavbar";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <PublicNavbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <h1 className="font-heading text-[32px] font-bold text-[#111827]">Terms &amp; Conditions</h1>
        <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-3 text-[15px] text-[#111827]">
          <h2 className="font-heading text-[18px] font-bold">1. Guidance Only</h2>
          <p className="text-[#4B5563]">
            JobVoice provides AI-assisted resume structuring, interview practice, and spoken English
            coaching. Scores and suggestions are guidance and do not constitute a job guarantee.
          </p>
          <h2 className="font-heading text-[18px] font-bold pt-2">2. Zero Job-Placement Fees</h2>
          <p className="text-[#4B5563]">
            We never ask for money in exchange for a job or interview referral. Paid plans cover
            software coaching tools only, renew monthly, and can be cancelled in one click.
          </p>
          <h2 className="font-heading text-[18px] font-bold pt-2">3. Truthful Resumes</h2>
          <p className="text-[#4B5563]">
            Candidates are responsible for verifying that every line on their downloaded or shared
            resume accurately reflects their real qualifications and experience.
          </p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
