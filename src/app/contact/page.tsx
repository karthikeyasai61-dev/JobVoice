import { PublicFooter } from "@/components/PublicFooter";
import { PublicNavbar } from "@/components/PublicNavbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <PublicNavbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <h1 className="font-heading text-[32px] font-bold text-[#111827]">Contact Us</h1>
        <section className="bg-white border border-[#E2E0D8] rounded-2xl p-6 space-y-3 text-[15px] text-[#4B5563]">
          <p><strong className="text-[#111827]">Company:</strong> JobVoice Technologies</p>
          <p><strong className="text-[#111827]">Support &amp; Partnerships:</strong> support@jobvoice.in</p>
          <p><strong className="text-[#111827]">Office:</strong> Road No. 12, Banjara Hills, Hyderabad 500034, Telangana, India</p>
          <p><strong className="text-[#111827]">Hours:</strong> Monday to Saturday, 9:30 AM to 6:30 PM IST</p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
