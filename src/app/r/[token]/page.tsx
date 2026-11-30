import { notFound } from "next/navigation";
import { getSeekerByPublicTokenFromFirestore } from "@/lib/firestore-service";
import { prisma } from "@/lib/prisma";
import type { ResumeData } from "@/lib/score";

export default async function PublicResumePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  let resume: ResumeData | null = null;
  let orgName: string | null = null;

  const fsSeeker = await getSeekerByPublicTokenFromFirestore(token);
  if (fsSeeker?.resume) {
    resume = fsSeeker.resume as ResumeData;
    orgName = fsSeeker.orgName ?? null;
  } else {
    try {
      const seeker = await prisma.seekerProfile.findUnique({
        where: { publicToken: token },
        include: { group: { include: { organisation: true } } },
      });
      if (!seeker || !seeker.publicEnabled) {
        notFound();
      }
      orgName = seeker.group?.organisation.name ?? null;
      resume = JSON.parse(seeker.resumeJson) as ResumeData;
    } catch {
      resume = null;
    }
  }

  if (!resume || !resume.fullName) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] py-10 px-4">
      <article className="max-w-2xl mx-auto bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-8 space-y-5">
        <header className="border-b border-[#E2E0D8] pb-4">
          {orgName && (
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#B45309] mb-1">
              {orgName}
            </p>
          )}
          <h1 className="font-heading text-[28px] font-bold text-[#111827]">{resume.fullName}</h1>
          <p className="text-[16px] text-[#4B5563]">
            {resume.headline} | {resume.location}
          </p>
        </header>

        <section>
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
            Summary
          </h2>
          <p className="text-[15px] text-[#111827]">{resume.summary}</p>
        </section>

        <section>
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
            Education
          </h2>
          <p className="text-[15px] text-[#111827]">{resume.education}</p>
        </section>

        <section>
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-2">
            Experience &amp; Projects
          </h2>
          <div className="space-y-3">
            {resume.experience.map((exp, i) => (
              <div key={i}>
                <p className="font-semibold text-[15px] text-[#111827]">
                  {exp.title} — {exp.org} ({exp.duration})
                </p>
                <ul className="list-disc pl-5 text-[15px] text-[#4B5563] space-y-1 mt-1">
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
            Skills
          </h2>
          <p className="text-[15px] text-[#111827]">{resume.skills.join(" • ")}</p>
        </section>

        {resume.achievement && (
          <section>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
              Key Achievement
            </h2>
            <p className="text-[15px] text-[#111827]">{resume.achievement}</p>
          </section>
        )}
      </article>
    </main>
  );
}
