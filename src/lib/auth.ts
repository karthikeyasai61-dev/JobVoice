import crypto from "node:crypto";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import {
  getSeekerFromFirestore,
  getUserByEmailFromFirestore,
  saveSeekerToFirestore,
  saveUserToFirestore,
} from "./firestore-service";

const DEMO_ACCOUNTS: Record<
  string,
  { id: string; name: string; pass: string; role: "SEEKER" | "ORG_ADMIN"; plan: string }
> = {
  "seeker@jobvoice.demo": {
    id: "demo-seeker-ananya",
    name: "Ananya Reddy",
    pass: "DemoSeeker@2026",
    role: "SEEKER",
    plan: "FREE",
  },
  "org@jobvoice.demo": {
    id: "demo-org-deccan",
    name: "Deccan Career Institute",
    pass: "DemoOrg@2026",
    role: "ORG_ADMIN",
    plan: "ORG",
  },
};

const providers: NextAuthOptions["providers"] = [
  CredentialsProvider({
    id: "credentials",
    name: "Email & Password",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      const email = credentials?.email?.trim().toLowerCase();
      const password = credentials?.password ?? "";
      if (!email || !password) return null;

      // 1. Check Firebase Firestore first
      const fsUser = await getUserByEmailFromFirestore(email);
      if (fsUser && fsUser.passwordHash) {
        const valid = await bcrypt.compare(password, fsUser.passwordHash);
        if (valid) {
          return {
            id: fsUser.id,
            name: fsUser.name,
            email: fsUser.email,
            role: fsUser.role,
            plan: fsUser.plan,
          };
        }
      }

      // 2. Check Demo Accounts (works on Vercel even without SQLite)
      const demo = DEMO_ACCOUNTS[email];
      if (demo && password === demo.pass) {
        await saveUserToFirestore({
          id: demo.id,
          name: demo.name,
          email,
          role: demo.role,
          plan: demo.plan,
        });
        if (demo.role === "SEEKER") {
          const existingSeeker = await getSeekerFromFirestore(demo.id);
          if (!existingSeeker) {
            await saveSeekerToFirestore(demo.id, {
              userId: demo.id,
              language: "te",
              targetRole: "Customer Operations Associate",
              experienceLevel: "Fresher",
              consentGiven: true,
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
        }
        return {
          id: demo.id,
          name: demo.name,
          email,
          role: demo.role,
          plan: demo.plan,
        };
      }

      // 3. Fallback to local Prisma SQLite if available
      try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          plan: user.plan,
        };
      } catch {
        return null;
      }
    },
  }),
  CredentialsProvider({
    id: "google-one-click",
    name: "Google One-Click",
    credentials: {
      email: { label: "Email", type: "email" },
      name: { label: "Name", type: "text" },
    },
    async authorize(credentials) {
      const email = credentials?.email?.trim().toLowerCase() || "google.user@gmail.com";
      const name = credentials?.name?.trim() || "Google Verified User";

      // 1. Check Firestore first
      let fsUser = await getUserByEmailFromFirestore(email);
      if (!fsUser) {
        const newId = `google-${crypto.createHash("sha256").update(email).digest("hex").slice(0, 16)}`;
        fsUser = {
          id: newId,
          name,
          email,
          role: "SEEKER",
          plan: "FREE",
        };
        await saveUserToFirestore(fsUser);
        await saveSeekerToFirestore(newId, {
          userId: newId,
          language: "te",
          targetRole: "Customer Operations Associate",
          experienceLevel: "Fresher",
          consentGiven: true,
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

      // Optional local SQLite mirror (failsafe on Vercel)
      try {
        const existingLocal = await prisma.user.findUnique({ where: { email } });
        if (!existingLocal) {
          await prisma.user.create({
            data: {
              id: fsUser.id,
              name: fsUser.name,
              email: fsUser.email,
              passwordHash: await bcrypt.hash("google-auth-auto-" + Date.now(), 10),
              role: "SEEKER",
              plan: "FREE",
              seeker: {
                create: {
                  targetRole: "Customer Operations Associate",
                  language: "te",
                  experienceLevel: "Fresher",
                  currentStage: 1,
                },
              },
            },
          });
        }
      } catch {
        // Ignore on serverless read-only environments
      }

      return {
        id: fsUser.id,
        name: fsUser.name,
        email: fsUser.email,
        role: fsUser.role,
        plan: fsUser.plan,
      };
    },
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "SEEKER";
        token.plan = (user as { plan?: string }).plan ?? "FREE";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string;
        (session.user as { role?: string }).role = token.role as string;
        (session.user as { plan?: string }).plan = token.plan as string;
      }
      return session;
    },
  },
};
