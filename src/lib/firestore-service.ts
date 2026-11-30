import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import type { FluencyReport, PlanData, ResumeData } from "@/lib/score";

export interface FirestoreUserDoc {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  role: "SEEKER" | "ORG_ADMIN" | string;
  plan: "FREE" | "PRO" | string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FirestoreSeekerDoc {
  userId: string;
  language: string;
  targetRole: string;
  experienceLevel: string;
  consentGiven: boolean;
  currentStage: number;
  story: Array<{ role: "student" | "assistant"; text: string; sectionTitle?: string }>;
  resume: Partial<ResumeData> | null;
  resumeTemplate: "classic" | "modern" | "compact";
  publicToken: string | null;
  publicEnabled: boolean;
  roles: Array<Record<string, unknown>>;
  fluencyReport: FluencyReport | null;
  plan: PlanData | null;
  firstInterviewScore: number | null;
  latestInterviewScore: number | null;
  jobReadyScore: number;
  groupName?: string | null;
  orgName?: string | null;
  updatedAt?: unknown;
}

export interface FirestoreInterviewDoc {
  id: string;
  userId: string;
  targetRole: string;
  jobDesc?: string;
  qa: unknown[];
  averageScore: number;
  completedAt: string;
}

/**
 * Get user by ID from Firestore
 */
export async function getUserFromFirestore(userId: string): Promise<FirestoreUserDoc | null> {
  try {
    const snap = await getDoc(doc(db, "users", userId));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as FirestoreUserDoc;
  } catch (err) {
    console.warn("Firestore getUser error:", err);
    return null;
  }
}

/**
 * Find user by email in Firestore
 */
export async function getUserByEmailFromFirestore(email: string): Promise<FirestoreUserDoc | null> {
  try {
    const normalized = email.trim().toLowerCase();
    const q = query(collection(db, "users"), where("email", "==", normalized), limit(1));
    const snaps = await getDocs(q);
    if (snaps.empty) return null;
    const d = snaps.docs[0]!;
    return { id: d.id, ...d.data() } as FirestoreUserDoc;
  } catch (err) {
    console.warn("Firestore getUserByEmail error:", err);
    return null;
  }
}

/**
 * Create or update user in Firestore
 */
export async function saveUserToFirestore(user: FirestoreUserDoc) {
  try {
    await setDoc(
      doc(db, "users", user.id),
      {
        ...user,
        email: user.email.trim().toLowerCase(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (err) {
    console.warn("Firestore saveUser error:", err);
    return { success: false, error: String(err) };
  }
}

/**
 * Delete user and seeker profile from Firestore
 */
export async function deleteUserFromFirestore(userId: string) {
  try {
    await deleteDoc(doc(db, "seekers", userId));
    await deleteDoc(doc(db, "users", userId));
    return { success: true };
  } catch (err) {
    console.warn("Firestore deleteUser error:", err);
    return { success: false, error: String(err) };
  }
}

/**
 * Read seeker profile from Firestore
 */
export async function getSeekerFromFirestore(userId: string): Promise<FirestoreSeekerDoc | null> {
  try {
    const snap = await getDoc(doc(db, "seekers", userId));
    if (!snap.exists()) return null;
    return snap.data() as FirestoreSeekerDoc;
  } catch (err) {
    console.warn("Firestore getSeeker error:", err);
    return null;
  }
}

/**
 * Create or update seeker profile in Firestore
 */
export async function saveSeekerToFirestore(
  userId: string,
  data: Partial<FirestoreSeekerDoc>
) {
  try {
    await setDoc(
      doc(db, "seekers", userId),
      {
        userId,
        ...data,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (err) {
    console.warn("Firestore saveSeeker error:", err);
    return { success: false, error: String(err) };
  }
}

/**
 * Find seeker by public resume token in Firestore
 */
export async function getSeekerByPublicTokenFromFirestore(token: string): Promise<FirestoreSeekerDoc | null> {
  try {
    const q = query(
      collection(db, "seekers"),
      where("publicToken", "==", token),
      where("publicEnabled", "==", true),
      limit(1)
    );
    const snaps = await getDocs(q);
    if (snaps.empty) return null;
    return snaps.docs[0]!.data() as FirestoreSeekerDoc;
  } catch (err) {
    console.warn("Firestore getSeekerByToken error:", err);
    return null;
  }
}

/**
 * Save mock interview session to Firestore
 */
export async function saveInterviewToFirestore(
  userId: string,
  interviewData: {
    targetRole: string;
    jobDesc?: string;
    qa: unknown[];
    averageScore: number;
  }
) {
  try {
    const interviewRef = doc(collection(db, "users", userId, "interviews"));
    const completedAt = new Date().toISOString();
    await setDoc(interviewRef, {
      id: interviewRef.id,
      userId,
      ...interviewData,
      completedAt,
      createdAt: serverTimestamp(),
    });
    return { success: true, id: interviewRef.id, completedAt };
  } catch (err) {
    console.warn("Firestore saveInterview error:", err);
    return { success: false, error: String(err) };
  }
}

/**
 * Get recent interviews for a user from Firestore
 */
export async function getInterviewsFromFirestore(userId: string): Promise<FirestoreInterviewDoc[]> {
  try {
    const q = query(
      collection(db, "users", userId, "interviews"),
      orderBy("completedAt", "desc"),
      limit(5)
    );
    const snaps = await getDocs(q);
    return snaps.docs.map((d) => ({ id: d.id, ...d.data() } as FirestoreInterviewDoc));
  } catch (err) {
    console.warn("Firestore getInterviews error:", err);
    return [];
  }
}

// Keep legacy export name for backward compatibility
export const saveProfileToFirestore = saveSeekerToFirestore;
export const getProfileFromFirestore = getSeekerFromFirestore;
