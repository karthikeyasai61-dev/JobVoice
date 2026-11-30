import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string; role?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const org = await prisma.organisation.findUnique({
    where: { userId },
    include: {
      groups: {
        orderBy: { createdAt: "desc" },
        include: {
          _count: { select: { members: true } },
        },
      },
    },
  });

  if (!org) {
    return NextResponse.json({ error: "Organisation access required." }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const groupIdFilter = searchParams.get("groupId") || undefined;

  const members = await prisma.seekerProfile.findMany({
    where: {
      group: { organisationId: org.id },
      ...(groupIdFilter ? { groupId: groupIdFilter } : {}),
    },
    include: {
      user: { select: { name: true, email: true } },
      group: { select: { name: true, inviteCode: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const totalMembers = members.length;
  const completedCount = members.filter((m) => m.currentStage >= 7).length;
  const avgJobReady =
    totalMembers > 0
      ? Math.round(members.reduce((sum, m) => sum + m.jobReadyScore, 0) / totalMembers)
      : 0;

  return NextResponse.json({
    organisation: { id: org.id, name: org.name },
    groups: org.groups.map((g) => ({
      id: g.id,
      name: g.name,
      inviteCode: g.inviteCode,
      memberCount: g._count.members,
    })),
    summary: {
      totalMembers,
      completedCount,
      completionRate: totalMembers > 0 ? Math.round((completedCount / totalMembers) * 100) : 0,
      avgJobReady,
    },
    members: members.map((m) => ({
      id: m.id,
      name: m.user.name,
      targetRole: m.targetRole || "Unassigned",
      groupName: m.group?.name || "",
      inviteCode: m.group?.inviteCode || "",
      currentStage: m.currentStage,
      jobReadyScore: m.jobReadyScore,
      firstInterviewScore: m.firstInterviewScore,
      latestInterviewScore: m.latestInterviewScore,
    })),
  });
}

const CreateGroupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  inviteCode: z
    .string()
    .trim()
    .min(3)
    .max(24)
    .regex(/^[A-Za-z0-9-]+$/, "Use letters, numbers, and hyphens only."),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const org = await prisma.organisation.findUnique({ where: { userId } });
  if (!org) {
    return NextResponse.json({ error: "Organisation access required." }, { status: 403 });
  }

  const body = await req.json();
  const parsed = CreateGroupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid group details." },
      { status: 400 }
    );
  }

  const inviteCode = parsed.data.inviteCode.toUpperCase();
  const exists = await prisma.group.findUnique({ where: { inviteCode } });
  if (exists) {
    return NextResponse.json(
      { error: "That invite code is already in use. Choose another." },
      { status: 409 }
    );
  }

  const group = await prisma.group.create({
    data: {
      organisationId: org.id,
      name: parsed.data.name,
      inviteCode,
    },
  });

  return NextResponse.json({ group }, { status: 201 });
}
