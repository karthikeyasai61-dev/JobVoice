import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import React from "react";
import { ResumePdfDocument } from "@/components/ResumePdfDocument";
import { authOptions } from "@/lib/auth";
import { getSeekerFromFirestore } from "@/lib/firestore-service";
import { prisma } from "@/lib/prisma";
import type { ResumeData } from "@/lib/score";

export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  let resume: ResumeData | null = null;
  const fsSeeker = await getSeekerFromFirestore(userId);
  if (fsSeeker?.resume) {
    resume = fsSeeker.resume as ResumeData;
  } else {
    try {
      const seeker = await prisma.seekerProfile.findUnique({ where: { userId } });
      if (seeker) {
        resume = JSON.parse(seeker.resumeJson) as ResumeData;
      }
    } catch {
      resume = null;
    }
  }

  if (!resume || !resume.fullName) {
    return NextResponse.json({ error: "No resume found yet." }, { status: 400 });
  }

  const buffer = await renderToBuffer(
    React.createElement(ResumePdfDocument, { resume }) as unknown as Parameters<
      typeof renderToBuffer
    >[0]
  );

  const safeName = resume.fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "resume";

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${safeName}-jobvoice-resume.pdf"`,
    },
  });
}
