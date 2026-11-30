import crypto from "node:crypto";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  deleteUserFromFirestore,
  getInterviewsFromFirestore,
  getSeekerFromFirestore,
  getUserFromFirestore,
  saveSeekerToFirestore,
  saveUserToFirestore,
} from "@/lib/firestore-service";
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
  const sessionUser = session?.user as { id?: string; name?: string; email?: string; role?: string; plan?: string } | undefined;
  const userId = sessionUser?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  // 1. Try Firebase Firestore first
  let fsUser = await getUserFromFirestore(userId);
  let fsSeeker = await getSeekerFromFirestore(userId);
  let fsInterviews = await getInterviewsFromFirestore(userId);

  // 2. Fallback to local Prisma SQLite if not yet in Firestore
  if (!fsUser || !fsSeeker) {
    try {
      const localUser = await prisma.user.findUnique({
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
      if (localUser) {
        if (!fsUser) {
          fsUser = {
            id: localUser.id,
            name: localUser.name,
            email: localUser.email,
            role: localUser.role,
            plan: localUser.plan,
          };
          await saveUserToFirestore(fsUser);
        }
        if (localUser.seeker && !fsSeeker) {
          const s = localUser.seeker;
          fsSeeker = {
            userId: localUser.id,
            language: s.language,
            targetRole: s.targetRole,
            experienceLevel: s.experienceLevel,
            consentGiven: s.consentGiven,
            currentStage: s.currentStage,
            story: safeJson(s.confirmedStoryJson, []),
            resume: safeJson(s.resumeJson, null),
            resumeTemplate: (s.resumeTemplate as "classic" | "modern" | "compact") || "classic",
            publicToken: s.publicToken,
            publicEnabled: s.publicEnabled,
            roles: safeJson(s.rolesJson, []),
            fluencyReport: safeJson(s.fluencyReportJson, null),
            plan: safeJson(s.planJson, null),
            firstInterviewScore: s.firstInterviewScore,
            latestInterviewScore: s.latestInterviewScore,
            jobReadyScore: s.jobReadyScore,
            groupName: s.group?.name ?? null,
            orgName: s.group?.organisation.name ?? null,
          };
          await saveSeekerToFirestore(localUser.id, fsSeeker);
        }
      }
    } catch {
      // Ignore Prisma read error on serverless
    }
  }

  // Ensure user object exists from session if needed
  const userObj = fsUser ?? {
    id: userId,
    name: sessionUser?.name || "Candidate",
    email: sessionUser?.email || "",
    role: sessionUser?.role || "SEEKER",
    plan: sessionUser?.plan || "FREE",
  };

  if (!fsSeeker) {
    return NextResponse.json({
      user: { id: userObj.id, name: userObj.name, email: userObj.email, role: userObj.role, plan: userObj.plan },
      seeker: null,
    });
  }

  const resume = fsSeeker.resume && Object.keys(fsSeeker.resume).length > 0 ? fsSeeker.resume : null;
  const fluencyReport = fsSeeker.fluencyReport && Object.keys(fsSeeker.fluencyReport).length > 0 ? fsSeeker.fluencyReport : null;
  const plan = fsSeeker.plan && Object.keys(fsSeeker.plan).length > 0 ? fsSeeker.plan : null;

  const breakdown = computeJobReadyBreakdown({
    resume,
    latestInterviewScore: fsSeeker.latestInterviewScore,
    fluencyReport,
    plan,
  });

  return NextResponse.json({
    user: {
      id: userObj.id,
      name: userObj.name,
      email: userObj.email,
      role: userObj.role,
      plan: userObj.plan,
    },
    seeker: {
      id: userId,
      language: fsSeeker.language || "te",
      targetRole: fsSeeker.targetRole || "Customer Operations Associate",
      experienceLevel: fsSeeker.experienceLevel || "Fresher",
      consentGiven: fsSeeker.consentGiven ?? true,
      currentStage: fsSeeker.currentStage || 1,
      story: fsSeeker.story || [],
      resume,
      resumeTemplate: fsSeeker.resumeTemplate || "classic",
      publicToken: fsSeeker.publicToken || null,
      publicEnabled: Boolean(fsSeeker.publicEnabled),
      roles: fsSeeker.roles || [],
      fluencyReport,
      plan,
      firstInterviewScore: fsSeeker.firstInterviewScore ?? null,
      latestInterviewScore: fsSeeker.latestInterviewScore ?? null,
      jobReadyScore: breakdown.total,
      breakdown,
      groupName: fsSeeker.groupName ?? null,
      orgName: fsSeeker.orgName ?? null,
      interviews: fsInterviews.map((iv) => ({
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
  story: z.array(z.object({ role: z.enum(["student", "assistant"]), text: z.string(), sectionTitle: z.string().optional() })).optional(),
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
    await saveUserToFirestore({
      id: userId,
      name: session?.user?.name || "Candidate",
      email: session?.user?.email || "",
      role: (session?.user as { role?: string })?.role || "SEEKER",
      plan: data.subscriptionPlan,
    });
  }

  const existing = await getSeekerFromFirestore(userId);

  const nextResume = data.resume
    ? (data.resume as Partial<ResumeData>)
    : existing?.resume ?? null;
  const nextFluency = data.fluencyReport
    ? (data.fluencyReport as FluencyReport)
    : existing?.fluencyReport ?? null;
  const nextPlan = data.plan
    ? (data.plan as PlanData)
    : existing?.plan ?? null;

  const breakdown = computeJobReadyBreakdown({
    resume: nextResume && Object.keys(nextResume).length > 0 ? nextResume : null,
    latestInterviewScore: existing?.latestInterviewScore ?? null,
    fluencyReport: nextFluency && Object.keys(nextFluency).length > 0 ? nextFluency : null,
    plan: nextPlan && Object.keys(nextPlan).length > 0 ? nextPlan : null,
  });

  let publicToken = existing?.publicToken ?? null;
  if (data.publicEnabled === true && !publicToken) {
    publicToken = crypto.randomBytes(8).toString("hex");
  }

  const nextSeeker = {
    userId,
    language: data.language ?? existing?.language ?? "te",
    targetRole: data.targetRole ?? existing?.targetRole ?? "Customer Operations Associate",
    experienceLevel: data.experienceLevel ?? existing?.experienceLevel ?? "Fresher",
    consentGiven: existing?.consentGiven ?? true,
    currentStage:
      data.currentStage !== undefined
        ? Math.max(existing?.currentStage ?? 1, data.currentStage)
        : existing?.currentStage ?? 1,
    story: data.story ?? existing?.story ?? [],
    resume: nextResume,
    resumeTemplate: data.resumeTemplate ?? existing?.resumeTemplate ?? "classic",
    publicEnabled: data.publicEnabled ?? existing?.publicEnabled ?? false,
    publicToken,
    roles: data.roles ?? existing?.roles ?? [],
    fluencyReport: nextFluency,
    plan: nextPlan,
    firstInterviewScore: existing?.firstInterviewScore ?? null,
    latestInterviewScore: existing?.latestInterviewScore ?? null,
    jobReadyScore: breakdown.total,
  };

  // Primary write to Firebase Firestore
  await saveSeekerToFirestore(userId, nextSeeker);

  // Optional local SQLite mirror
  try {
    const localSeeker = await prisma.seekerProfile.findUnique({ where: { userId } });
    if (localSeeker) {
      await prisma.seekerProfile.update({
        where: { userId },
        data: {
          language: nextSeeker.language,
          targetRole: nextSeeker.targetRole,
          experienceLevel: nextSeeker.experienceLevel,
          currentStage: nextSeeker.currentStage,
          confirmedStoryJson: JSON.stringify(nextSeeker.story),
          resumeJson: nextSeeker.resume ? JSON.stringify(nextSeeker.resume) : localSeeker.resumeJson,
          resumeTemplate: nextSeeker.resumeTemplate,
          publicEnabled: nextSeeker.publicEnabled,
          publicToken: nextSeeker.publicToken,
          rolesJson: JSON.stringify(nextSeeker.roles),
          fluencyReportJson: nextSeeker.fluencyReport ? JSON.stringify(nextSeeker.fluencyReport) : localSeeker.fluencyReportJson,
          planJson: nextSeeker.plan ? JSON.stringify(nextSeeker.plan) : localSeeker.planJson,
          jobReadyScore: breakdown.total,
        },
      });
    }
  } catch {
    // Ignore SQLite errors on serverless
  }

  return NextResponse.json({
    ok: true,
    jobReadyScore: nextSeeker.jobReadyScore,
    breakdown,
    publicToken: nextSeeker.publicToken,
    publicEnabled: nextSeeker.publicEnabled,
  });
}

export async function DELETE() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  await deleteUserFromFirestore(userId);
  try {
    await prisma.user.delete({ where: { id: userId } });
  } catch {
    // Ignore SQLite errors on serverless
  }
  return NextResponse.json({ deleted: true });
}
