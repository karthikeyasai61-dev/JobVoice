export interface ResumeExperience {
  title: string;
  org: string;
  duration: string;
  bullets: string[];
}

export interface ResumeData {
  fullName: string;
  headline: string;
  location: string;
  summary: string;
  education: string;
  experience: ResumeExperience[];
  skills: string[];
  achievement: string;
}

export interface FluencyReport {
  overallScore?: number; // 0-25
  paceWpm?: number;
  fillerCount?: number;
  grammarScore?: number; // 1-5
  vocabularyScore?: number; // 1-5
  clarityScore?: number; // 1-5
  accuracyPct?: number; // 0-100%
  targetPassage?: string;
  improvementTips?: string[];
  examples?: Array<{
    spoken: string;
    issue: string;
    better: string;
  }>;
}

export interface PlanData {
  topFixes?: string[];
  days?: Array<{
    day: number;
    task: string;
    done: boolean;
  }>;
}

export interface JobReadyBreakdown {
  resumeQuality: number; // 0-25
  interviewAverage: number; // 0-35
  englishFluency: number; // 0-25
  planProgress: number; // 0-15
  total: number; // 0-100
}

export function computeResumeQuality(resume: Partial<ResumeData> | null): number {
  if (!resume) return 0;
  let score = 0;
  if (resume.fullName?.trim()) score += 3;
  if (resume.headline?.trim()) score += 3;
  if (resume.summary?.trim() && resume.summary.trim().length >= 30) score += 5;
  if (resume.education?.trim()) score += 4;
  if (Array.isArray(resume.experience) && resume.experience.length > 0) score += 4;
  if (Array.isArray(resume.skills) && resume.skills.length >= 3) score += 3;
  if (resume.achievement?.trim()) score += 3;
  return Math.min(25, score);
}

export function computeInterviewComponent(latestAvg1to5: number | null | undefined): number {
  if (latestAvg1to5 == null || Number.isNaN(latestAvg1to5)) return 0;
  const clamped = Math.max(0, Math.min(5, latestAvg1to5));
  return Math.round((clamped / 5) * 35);
}

export function computeFluencyComponent(report: FluencyReport | null): number {
  if (!report) return 0;
  if (typeof report.overallScore === "number") {
    return Math.max(0, Math.min(25, Math.round(report.overallScore)));
  }
  const g = report.grammarScore ?? 0;
  const v = report.vocabularyScore ?? 0;
  const c = report.clarityScore ?? 0;
  if (g + v + c === 0) return 0;
  return Math.round(((g + v + c) / 15) * 25);
}

export function computePlanComponent(plan: PlanData | null): number {
  if (!plan?.days || plan.days.length === 0) return 0;
  const doneCount = plan.days.filter((d) => d.done).length;
  return Math.round((doneCount / plan.days.length) * 15);
}

export function computeJobReadyBreakdown(params: {
  resume: Partial<ResumeData> | null;
  latestInterviewScore: number | null | undefined;
  fluencyReport: FluencyReport | null;
  plan: PlanData | null;
}): JobReadyBreakdown {
  const resumeQuality = computeResumeQuality(params.resume);
  const interviewAverage = computeInterviewComponent(params.latestInterviewScore);
  const englishFluency = computeFluencyComponent(params.fluencyReport);
  const planProgress = computePlanComponent(params.plan);

  return {
    resumeQuality,
    interviewAverage,
    englishFluency,
    planProgress,
    total: resumeQuality + interviewAverage + englishFluency + planProgress,
  };
}
