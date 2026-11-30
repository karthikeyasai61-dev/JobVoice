import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { saveSeekerToFirestore } from "@/lib/firestore-service";
import { prisma } from "@/lib/prisma";

const OnboardingSchema = z.object({
  language: z.string().min(2).max(10),
  targetRole: z.string().trim().min(2, "Enter a target role.").max(80),
  experienceLevel: z.string().min(2).max(40),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy consent to continue." }),
  }),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please log in first." }, { status: 401 });
  }

  const body = await req.json();
  const parsed = OnboardingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please complete all fields." },
      { status: 400 }
    );
  }

  await saveSeekerToFirestore(userId, {
    userId,
    language: parsed.data.language,
    targetRole: parsed.data.targetRole,
    experienceLevel: parsed.data.experienceLevel,
    consentGiven: true,
    currentStage: 2,
  });

  try {
    await prisma.seekerProfile.upsert({
      where: { userId },
      update: {
        language: parsed.data.language,
        targetRole: parsed.data.targetRole,
        experienceLevel: parsed.data.experienceLevel,
        consentGiven: true,
        currentStage: 2,
      },
      create: {
        userId,
        language: parsed.data.language,
        targetRole: parsed.data.targetRole,
        experienceLevel: parsed.data.experienceLevel,
        consentGiven: true,
        currentStage: 2,
      },
    });
  } catch {
    // Ignore SQLite errors on serverless
  }

  return NextResponse.json({ ok: true });
}
