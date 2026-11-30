import crypto from "node:crypto";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { saveProfileToFirestore } from "@/lib/firestore-service";
import {
  computeJobReadyBreakdown,
  type FluencyReport,
  type PlanData,
  type ResumeData,
} from "@/lib/score";

function safeJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      seeker: {
        include: {
          group: { include: { organisation: true } },
          interviews: { orderBy: { completedAt: "desc" }, take: 5 },
        },
      },
    },
  });

  if (!user) {
    return NextResponse.json({ error: "Account not found." }, { status: 404 });
  }

  const seeker = user.seeker;
  if (!seeker) {
    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, plan: user.plan }, seeker: null });
  }

  const resume = safeJson<Partial<ResumeData> | null>(seeker.resumeJson, null);
  const fluencyReport = safeJson<FluencyReport | null>(seeker.fluencyReportJson, null);
  const plan = safeJson<PlanData | null>(seeker.planJson, null);
  const roles = safeJson<Array<Record<string, unknown>>>(seeker.rolesJson, []);
  const story = safeJson<Array<{ role: "student" | "assistant"; text: string }>>(
    seeker.confirmedStoryJson,
    []
  );

  const breakdown = computeJobReadyBreakdown({
    resume: resume && Object.keys(resume).length > 0 ? resume : null,
    latestInterviewScore: seeker.latestInterviewScore,
    fluencyReport: fluencyReport && Object.keys(fluencyReport).length > 0 ? fluencyReport : null,
    plan: plan && Object.keys(plan).length > 0 ? plan : null,
  });

  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      plan: user.plan,
    },
    seeker: {
      id: seeker.id,
      language: seeker.language,
      targetRole: seeker.targetRole,
      experienceLevel: seeker.experienceLevel,
      consentGiven: seeker.consentGiven,
      currentStage: seeker.currentStage,
      story,
      resume: resume && Object.keys(resume).length > 0 ? resume : null,
      resumeTemplate: seeker.resumeTemplate,
      publicToken: seeker.publicToken,
      publicEnabled: seeker.publicEnabled,
      roles,
      fluencyReport: fluencyReport && Object.keys(fluencyReport).length > 0 ? fluencyReport : null,
      plan: plan && Object.keys(plan).length > 0 ? plan : null,
      firstInterviewScore: seeker.firstInterviewScore,
      latestInterviewScore: seeker.latestInterviewScore,
      jobReadyScore: breakdown.total,
      breakdown,
      groupName: seeker.group?.name ?? null,
      orgName: seeker.group?.organisation.name ?? null,
      interviews: seeker.interviews.map((iv) => ({
        id: iv.id,
        targetRole: iv.targetRole,
        averageScore: iv.averageScore,
        completedAt: iv.completedAt,
      })),
    },
  });
}

const PatchProfileSchema = z.object({
  language: z.string().optional(),
  targetRole: z.string().optional(),
  experienceLevel: z.string().optional(),
  currentStage: z.number().int().min(1).max(7).optional(),
  story: z.array(z.object({ role: z.enum(["student", "assistant"]), text: z.string() })).optional(),
  resume: z.record(z.unknown()).optional(),
  resumeTemplate: z.enum(["classic", "modern", "compact"]).optional(),
  publicEnabled: z.boolean().optional(),
  roles: z.array(z.record(z.unknown())).optional(),
  fluencyReport: z.record(z.unknown()).optional(),
  plan: z.record(z.unknown()).optional(),
  subscriptionPlan: z.enum(["FREE", "PRO"]).optional(),
});

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const body = await req.json();
  const parsed = PatchProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid profile update." }, { status: 400 });
  }

  const data = parsed.data;
  if (data.subscriptionPlan) {
    await prisma.user.update({
      where: { id: userId },
      data: { plan: data.subscriptionPlan },
    });
  }

  const existing = await prisma.seekerProfile.findUnique({ where: { userId } });
  if (!existing) {
    return NextResponse.json({ ok: true });
  }

  const nextResume = data.resume
    ? (data.resume as Partial<ResumeData>)
    : safeJson<Partial<ResumeData> | null>(existing.resumeJson, null);
  const nextFluency = data.fluencyReport
    ? (data.fluencyReport as FluencyReport)
    : safeJson<FluencyReport | null>(existing.fluencyReportJson, null);
  const nextPlan = data.plan
    ? (data.plan as PlanData)
    : safeJson<PlanData | null>(existing.planJson, null);

  const breakdown = computeJobReadyBreakdown({
    resume: nextResume && Object.keys(nextResume).length > 0 ? nextResume : null,
    latestInterviewScore: existing.latestInterviewScore,
    fluencyReport: nextFluency && Object.keys(nextFluency).length > 0 ? nextFluency : null,
    plan: nextPlan && Object.keys(nextPlan).length > 0 ? nextPlan : null,
  });

  let publicToken = existing.publicToken;
  if (data.publicEnabled === true && !publicToken) {
    publicToken = crypto.randomBytes(8).toString("hex");
  }

  const updated = await prisma.seekerProfile.update({
    where: { userId },
    data: {
      language: data.language ?? existing.language,
      targetRole: data.targetRole ?? existing.targetRole,
      experienceLevel: data.experienceLevel ?? existing.experienceLevel,
      currentStage:
        data.currentStage !== undefined
          ? Math.max(existing.currentStage, data.currentStage)
          : existing.currentStage,
      confirmedStoryJson: data.story ? JSON.stringify(data.story) : existing.confirmedStoryJson,
      resumeJson: data.resume ? JSON.stringify(data.resume) : existing.resumeJson,
      resumeTemplate: data.resumeTemplate ?? existing.resumeTemplate,
      publicEnabled: data.publicEnabled ?? existing.publicEnabled,
      publicToken,
      rolesJson: data.roles ? JSON.stringify(data.roles) : existing.rolesJson,
      fluencyReportJson: data.fluencyReport
        ? JSON.stringify(data.fluencyReport)
        : existing.fluencyReportJson,
      planJson: data.plan ? JSON.stringify(data.plan) : existing.planJson,
      jobReadyScore: breakdown.total,
    },
  });

  // Sync to Firebase Firestore
  saveProfileToFirestore(userId, {
    targetRole: data.targetRole ?? existing.targetRole,
    language: data.language ?? existing.language,
    jobReadyScore: breakdown.total,
  }).catch((e: Error) => console.warn("Firebase sync warning:", e.message));

  return NextResponse.json({
    ok: true,
    jobReadyScore: updated.jobReadyScore,
    breakdown,
    publicToken: updated.publicToken,
    publicEnabled: updated.publicEnabled,
  });
}

export async function DELETE() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  await prisma.user.delete({ where: { id: userId } });
  return NextResponse.json({ deleted: true });
}
