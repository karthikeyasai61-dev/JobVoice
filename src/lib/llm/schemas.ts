import { z } from "zod";

export const StoryTurnSchema = z.object({
  role: z.enum(["student", "assistant"]),
  text: z.string(),
});

export const StoryFollowupResponseSchema = z.object({
  done: z.boolean(),
  replyText: z.string().min(1),
});

export const ResumeDataSchema = z.object({
  fullName: z.string().min(1),
  headline: z.string().min(1),
  location: z.string().default("India"),
  summary: z.string().min(1),
  education: z.string().min(1),
  experience: z.array(
    z.object({
      title: z.string(),
      org: z.string(),
      duration: z.string(),
      bullets: z.array(z.string()),
    })
  ),
  skills: z.array(z.string()).min(1),
  achievement: z.string(),
});

export const VagueLineCheckResponseSchema = z.object({
  findings: z.array(
    z.object({
      original: z.string(),
      reason: z.string(),
      suggestedRewrite: z.string(),
    })
  ),
});

export const BestFitRolesResponseSchema = z.object({
  roles: z
    .array(
      z.object({
        role: z.string(),
        matchPct: z.number().int().min(40).max(99),
        whyItFits: z.string(),
        missing: z.string(),
      })
    )
    .length(5),
});

export const InterviewQuestionsResponseSchema = z.object({
  questions: z
    .array(
      z.object({
        question: z.string(),
        focus: z.string(),
      })
    )
    .length(5),
});

export const InterviewScoreResponseSchema = z.object({
  clarity: z.number().int().min(1).max(5),
  confidence: z.number().int().min(1).max(5),
  content: z.number().int().min(1).max(5),
  feedback: z.string(),
  corrections: z.array(z.string()).default([]),
  improvements: z.array(z.string()).default([]),
  strongerAnswer: z.string(),
});

export const FluencyReportResponseSchema = z.object({
  overallScore: z.number().int().min(0).max(25),
  paceWpm: z.number().int().min(30).max(250),
  fillerCount: z.number().int().min(0),
  grammarScore: z.number().int().min(1).max(5),
  vocabularyScore: z.number().int().min(1).max(5),
  clarityScore: z.number().int().min(1).max(5),
  accuracyPct: z.number().int().min(0).max(100).optional(),
  improvementTips: z.array(z.string()).default([]),
  examples: z
    .array(
      z.object({
        spoken: z.string(),
        issue: z.string(),
        better: z.string(),
      })
    )
    .min(1),
});

export const ImprovementPlanResponseSchema = z.object({
  topFixes: z.array(z.string()).length(3),
  days: z
    .array(
      z.object({
        day: z.number().int().min(1).max(7),
        task: z.string(),
        done: z.boolean().default(false),
      })
    )
    .length(7),
});

export const LlmRequestSchema = z.discriminatedUnion("task", [
  z.object({
    task: z.literal("story_followup"),
    name: z.string(),
    targetRole: z.string(),
    experienceLevel: z.string(),
    language: z.string(),
    turns: z.array(StoryTurnSchema),
    followupCount: z.number().int().min(0).max(5),
  }),
  z.object({
    task: z.literal("generate_resume"),
    name: z.string(),
    targetRole: z.string(),
    experienceLevel: z.string(),
    language: z.string(),
    turns: z.array(StoryTurnSchema),
  }),
  z.object({
    task: z.literal("vague_check"),
    resume: ResumeDataSchema,
    storyTurns: z.array(StoryTurnSchema),
  }),
  z.object({
    task: z.literal("best_fit_roles"),
    resume: ResumeDataSchema,
    experienceLevel: z.string(),
  }),
  z.object({
    task: z.literal("generate_interview"),
    targetRole: z.string(),
    experienceLevel: z.string(),
    resume: ResumeDataSchema,
    jobDesc: z.string().optional(),
  }),
  z.object({
    task: z.literal("score_interview"),
    targetRole: z.string(),
    question: z.string(),
    answer: z.string(),
    resume: ResumeDataSchema,
  }),
  z.object({
    task: z.literal("fluency_report"),
    promptsAndTranscripts: z.array(
      z.object({
        prompt: z.string(),
        spokenRaw: z.string(),
        durationSec: z.number(),
      })
    ),
  }),
  z.object({
    task: z.literal("improvement_plan"),
    targetRole: z.string(),
    resume: ResumeDataSchema,
    latestInterviewScore: z.number().nullable().optional(),
    fluencySummary: z.string().optional(),
  }),
]);
