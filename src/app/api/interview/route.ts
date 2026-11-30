import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import {
  getSeekerFromFirestore,
  saveInterviewToFirestore,
  saveSeekerToFirestore,
} from "@/lib/firestore-service";
import { prisma } from "@/lib/prisma";
import { computeJobReadyBreakdown } from "@/lib/score";

const SaveInterviewSchema = z.object({
  targetRole: z.string().min(1),
  jobDesc: z.string().optional(),
  qa: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
        clarity: z.number().min(1).max(5),
        confidence: z.number().min(1).max(5),
        content: z.number().min(1).max(5),
        feedback: z.string(),
        strongerAnswer: z.string(),
      })
    )
    .min(1),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const body = await req.json();
  const parsed = SaveInterviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid interview submission." }, { status: 400 });
  }

  const seeker = await getSeekerFromFirestore(userId);
  const avg =
    parsed.data.qa.reduce(
      (sum, item) => sum + (item.clarity + item.confidence + item.content) / 3,
      0
    ) / parsed.data.qa.length;
  const averageScore = Number(avg.toFixed(2));
  const isFirst = !seeker || seeker.firstInterviewScore === null || seeker.firstInterviewScore === undefined;

  await saveInterviewToFirestore(userId, {
    targetRole: parsed.data.targetRole,
    jobDesc: parsed.data.jobDesc || "",
    qa: parsed.data.qa,
    averageScore,
  });

  const breakdown = computeJobReadyBreakdown({
    resume: seeker?.resume ?? null,
    latestInterviewScore: averageScore,
    fluencyReport: seeker?.fluencyReport ?? null,
    plan: seeker?.plan ?? null,
  });

  await saveSeekerToFirestore(userId, {
    targetRole: parsed.data.targetRole,
    firstInterviewScore: isFirst ? averageScore : seeker?.firstInterviewScore ?? averageScore,
    latestInterviewScore: averageScore,
    jobReadyScore: breakdown.total,
    currentStage: Math.max(seeker?.currentStage ?? 1, 6),
  });

  try {
    const localSeeker = await prisma.seekerProfile.findUnique({ where: { userId } });
    if (localSeeker) {
      await prisma.interviewSession.create({
        data: {
          seekerId: localSeeker.id,
          targetRole: parsed.data.targetRole,
          jobDesc: parsed.data.jobDesc || "",
          isFirst,
          qaJson: JSON.stringify(parsed.data.qa),
          averageScore,
        },
      });
      await prisma.seekerProfile.update({
        where: { id: localSeeker.id },
        data: {
          targetRole: parsed.data.targetRole,
          firstInterviewScore: isFirst ? averageScore : localSeeker.firstInterviewScore,
          latestInterviewScore: averageScore,
          jobReadyScore: breakdown.total,
          currentStage: Math.max(localSeeker.currentStage, 6),
        },
      });
    }
  } catch {
    // Ignore SQLite errors on serverless
  }

  return NextResponse.json({
    averageScore,
    isFirst,
    jobReadyScore: breakdown.total,
  });
}
