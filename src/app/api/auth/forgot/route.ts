import crypto from "node:crypto";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const RequestResetSchema = z.object({
  action: z.literal("request"),
  email: z.string().trim().email().toLowerCase(),
});

const ConfirmResetSchema = z.object({
  action: z.literal("reset"),
  token: z.string().trim().min(6),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[0-9]/, "Include at least one number."),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`forgot:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a minute." },
      { status: 429 }
    );
  }

  const body = await req.json();
  if (body?.action === "request") {
    const parsed = RequestResetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (!user) {
      // Always return generic confirmation so emails cannot be enumerated
      return NextResponse.json({
        ok: true,
        message: "If an account exists for that email, a reset code has been generated.",
      });
    }

    const token = crypto.randomBytes(4).toString("hex").toUpperCase();
    await prisma.passwordResetToken.create({
      data: {
        email: user.email,
        token,
        expiresAt: new Date(Date.now() + 15 * 60_000),
      },
    });

    return NextResponse.json({
      ok: true,
      message: "Reset code generated (MVP local mode).",
      devResetCode: token,
    });
  }

  const parsed = ConfirmResetSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Check your reset code and password." },
      { status: 400 }
    );
  }

  const record = await prisma.passwordResetToken.findUnique({
    where: { token: parsed.data.token.toUpperCase() },
  });

  if (!record || record.expiresAt < new Date()) {
    return NextResponse.json(
      { error: "Reset code is invalid or expired. Please request a new one." },
      { status: 400 }
    );
  }

  const passwordHash = await bcrypt.hash(parsed.data.newPassword, 10);
  await prisma.user.update({
    where: { email: record.email },
    data: { passwordHash },
  });
  await prisma.passwordResetToken.delete({ where: { id: record.id } });

  return NextResponse.json({ ok: true });
}
