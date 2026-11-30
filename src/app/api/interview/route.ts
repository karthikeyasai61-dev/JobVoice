import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  computeJobReadyBreakdown,
  type FluencyReport,
  type PlanData,
  type ResumeData,
} from "@/lib/score";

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

function safeJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const seeker = await prisma.seekerProfile.findUnique({ where: { userId } });
  if (!seeker) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  const body = await req.json();
  const parsed = SaveInterviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid interview submission." }, { status: 400 });
  }

  const avg =
    parsed.data.qa.reduce(
      (sum, item) => sum + (item.clarity + item.confidence + item.content) / 3,
      0
    ) / parsed.data.qa.length;
  const averageScore = Number(avg.toFixed(2));
  const isFirst = seeker.firstInterviewScore === null;

  await prisma.interviewSession.create({
    data: {
      seekerId: seeker.id,
      targetRole: parsed.data.targetRole,
      jobDesc: parsed.data.jobDesc || "",
      isFirst,
      qaJson: JSON.stringify(parsed.data.qa),
      averageScore,
    },
  });

  const resume = safeJson<Partial<ResumeData> | null>(seeker.resumeJson, null);
  const fluency = safeJson<FluencyReport | null>(seeker.fluencyReportJson, null);
  const plan = safeJson<PlanData | null>(seeker.planJson, null);

  const breakdown = computeJobReadyBreakdown({
    resume,
    latestInterviewScore: averageScore,
    fluencyReport: fluency,
    plan,
  });

  await prisma.seekerProfile.update({
    where: { id: seeker.id },
    data: {
      targetRole: parsed.data.targetRole,
      firstInterviewScore: isFirst ? averageScore : seeker.firstInterviewScore,
      latestInterviewScore: averageScore,
      jobReadyScore: breakdown.total,
      currentStage: Math.max(seeker.currentStage, 6),
    },
  });

  return NextResponse.json({
    averageScore,
    isFirst,
    jobReadyScore: breakdown.total,
  });
}
