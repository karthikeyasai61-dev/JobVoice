import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type { ResumeData } from "@/lib/llm/schemas";

export interface FirestoreUserProfile {
  uid: string;
  name: string;
  email: string;
  role?: string;
  plan?: string;
  language?: string;
  targetRole?: string;
  experienceLevel?: string;
  jobReadyScore?: number;
  updatedAt?: unknown;
}

/**
 * Save or update candidate profile in Firestore
 */
export async function saveProfileToFirestore(
  userId: string,
  data: Partial<FirestoreUserProfile>
) {
  try {
    const userRef = doc(db, "users", userId);
    await setDoc(
      userRef,
      {
        ...data,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (err) {
    console.error("Firestore saveProfile error:", err);
    return { success: false, error: String(err) };
  }
}

/**
 * Read candidate profile from Firestore
 */
export async function getProfileFromFirestore(userId: string) {
  try {
    const userRef = doc(db, "users", userId);
    const snap = await getDoc(userRef);
    if (!snap.exists()) return null;
    return snap.data() as FirestoreUserProfile;
  } catch (err) {
    console.error("Firestore getProfile error:", err);
    return null;
  }
}

/**
 * Save candidate resume to Firestore
 */
export async function saveResumeToFirestore(
  userId: string,
  resume: ResumeData
) {
  try {
    const resumeRef = doc(db, "users", userId, "resumes", "latest");
    await setDoc(
      resumeRef,
      {
        ...resume,
        savedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (err) {
    console.error("Firestore saveResume error:", err);
    return { success: false, error: String(err) };
  }
}

/**
 * Save mock interview session to Firestore
 */
export async function saveInterviewToFirestore(
  userId: string,
  interviewData: {
    targetRole: string;
    averageScore: number;
    results: unknown[];
  }
) {
  try {
    const interviewRef = doc(collection(db, "users", userId, "interviews"));
    await setDoc(interviewRef, {
      ...interviewData,
      createdAt: serverTimestamp(),
    });
    return { success: true, id: interviewRef.id };
  } catch (err) {
    console.error("Firestore saveInterview error:", err);
    return { success: false, error: String(err) };
  }
}
