import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function csvCell(val: string | number | null | undefined): string {
  const str = val == null ? "" : String(val);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const org = await prisma.organisation.findUnique({ where: { userId } });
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

  const header = [
    "Name",
    "Email",
    "Group",
    "Invite Code",
    "Target Role",
    "Stage (1-7)",
    "Job-Ready Score (0-100)",
    "First Interview (1-5)",
    "Latest Interview (1-5)",
  ].join(",");

  const rows = members.map((m) =>
    [
      csvCell(m.user.name),
      csvCell(m.user.email),
      csvCell(m.group?.name || "-"),
      csvCell(m.group?.inviteCode || "-"),
      csvCell(m.targetRole || "-"),
      csvCell(m.currentStage),
      csvCell(m.jobReadyScore),
      csvCell(m.firstInterviewScore ?? "-"),
      csvCell(m.latestInterviewScore ?? "-"),
    ].join(",")
  );

  return new NextResponse([header, ...rows].join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="jobvoice-cohort-report.csv"',
    },
  });
}
