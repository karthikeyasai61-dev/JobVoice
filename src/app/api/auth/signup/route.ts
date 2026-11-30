import crypto from "node:crypto";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getLaunchLangCode } from "@/lib/config";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  getUserByEmailFromFirestore,
  saveSeekerToFirestore,
  saveUserToFirestore,
} from "@/lib/firestore-service";

const SignupSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  email: z.string().trim().email("Enter a valid email address.").toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[0-9]/, "Password must include at least one number."),
  accountType: z.enum(["SEEKER", "ORG_ADMIN"]),
  organisationName: z.string().trim().optional(),
  inviteCode: z.string().trim().optional(),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`signup:${ip}`, 15, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many signup attempts. Please wait a minute." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = SignupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your details." },
        { status: 400 }
      );
    }

    const { name, email, password, accountType, organisationName, inviteCode } = parsed.data;

    // 1. Check Firebase Firestore first
    const existingFs = await getUserByEmailFromFirestore(email);
    if (existingFs) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please log in." },
        { status: 409 }
      );
    }

    if (accountType === "ORG_ADMIN" && (!organisationName || organisationName.length < 2)) {
      return NextResponse.json(
        { error: "Enter your organisation or institute name." },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userId = `user-${crypto.randomBytes(8).toString("hex")}`;

    // 2. Save user to Firebase Firestore
    await saveUserToFirestore({
      id: userId,
      name,
      email,
      passwordHash,
      role: accountType,
      plan: accountType === "ORG_ADMIN" ? "ORG" : "FREE",
    });

    if (accountType === "SEEKER") {
      await saveSeekerToFirestore(userId, {
        userId,
        language: getLaunchLangCode(),
        targetRole: "Customer Operations Associate",
        experienceLevel: "Fresher",
        consentGiven: false,
        currentStage: 1,
        story: [],
        resume: null,
        resumeTemplate: "classic",
        publicToken: null,
        publicEnabled: false,
        roles: [],
        fluencyReport: null,
        plan: null,
        firstInterviewScore: null,
        latestInterviewScore: null,
        jobReadyScore: 0,
      });
    }

    // 3. Optional local SQLite mirror (failsafe on Vercel read-only fs)
    try {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (!existing) {
        let groupId: string | null = null;
        if (accountType === "SEEKER" && inviteCode) {
          const group = await prisma.group.findUnique({
            where: { inviteCode: inviteCode.toUpperCase() },
          });
          if (group) groupId = group.id;
        }
        const user = await prisma.user.create({
          data: {
            id: userId,
            name,
            email,
            passwordHash,
            role: accountType,
            plan: accountType === "ORG_ADMIN" ? "ORG" : "FREE",
          },
        });
        if (accountType === "ORG_ADMIN") {
          const org = await prisma.organisation.create({
            data: { userId: user.id, name: organisationName! },
          });
          const code = `${organisationName!.slice(0, 4).toUpperCase().replace(/[^A-Z0-9]/g, "ORG")}-${Math.floor(1000 + Math.random() * 9000)}`;
          await prisma.group.create({
            data: { organisationId: org.id, name: "Cohort 1", inviteCode: code },
          });
        } else {
          await prisma.seekerProfile.create({
            data: { userId: user.id, groupId, language: getLaunchLangCode() },
          });
        }
      }
    } catch {
      // Ignore SQLite errors on serverless environments like Vercel
    }

    return NextResponse.json({ ok: true, role: accountType }, { status: 201 });
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ error: "Could not create account." }, { status: 500 });
  }
}
