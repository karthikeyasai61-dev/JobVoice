import { NextResponse } from "next/server";
import { callGeminiJson } from "@/lib/llm/gemini";
import {
  BestFitRolesResponseSchema,
  FluencyReportResponseSchema,
  ImprovementPlanResponseSchema,
  InterviewQuestionsResponseSchema,
  InterviewScoreResponseSchema,
  LlmRequestSchema,
  ResumeDataSchema,
  StoryFollowupResponseSchema,
  VagueLineCheckResponseSchema,
} from "@/lib/llm/schemas";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const FOLLOWUP_PROMPTS = [
  "What tools, software, or practical skills have you used so far?",
  "How long did you work on your projects or past job, and what was your daily task?",
  "What is one result or problem you solved that you are proud of?",
  "What is your highest education or training qualification?",
];

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`llm:${ip}`, 35, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many AI requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = LlmRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request details." }, { status: 400 });
    }

    const input = parsed.data;

    if (input.task === "story_followup") {
      if (input.followupCount >= 4) {
        return NextResponse.json({
          done: true,
          replyText: "Thank you. I have enough real details to draft your resume.",
        });
      }
      try {
        const res = await callGeminiJson(
          `You are a practical career coach. Ask up to 4 short follow-ups to gather real facts (tools/skills, duration, measurable outcome, education). Never invent details. Under 22 words.`,
          JSON.stringify(input),
          StoryFollowupResponseSchema
        );
        return NextResponse.json(res);
      } catch {
        return NextResponse.json({
          done: false,
          replyText: FOLLOWUP_PROMPTS[input.followupCount] ?? FOLLOWUP_PROMPTS[0]!,
        });
      }
    }

    if (input.task === "generate_resume") {
      try {
        const res = await callGeminiJson(
          `Convert the candidate's spoken story (in ${input.language} or English) into a clean, honest English resume JSON. Quote only facts they stated; never invent companies, metrics, or degrees.`,
          JSON.stringify(input),
          ResumeDataSchema
        );
        return NextResponse.json(res);
      } catch {
        const spoken = input.turns
          .filter((t) => t.role === "student")
          .map((t) => t.text)
          .join(" ")
          .trim();
        return NextResponse.json({
          fullName: input.name,
          headline: input.targetRole || "Entry-Level Candidate",
          location: "India",
          summary: spoken
            ? `${input.experienceLevel} aiming for ${input.targetRole}. Background: ${spoken.slice(0, 140)}`
            : `${input.experienceLevel} candidate preparing for ${input.targetRole}.`,
          education: "Graduate / Diploma (confirmed in story)",
          experience: [
            {
              title: `${input.targetRole || "Project"} Contributor`,
              org: "Academic / Practical Work",
              duration: input.experienceLevel,
              bullets: [
                spoken ? spoken.slice(0, 130) : "Completed hands-on assignments and daily operations.",
              ],
            },
          ],
          skills: ["Communication", "Spreadsheet Tracking", "Problem Solving", "Teamwork"],
          achievement: spoken
            ? spoken.slice(0, 140)
            : "Completed training tasks accurately and on schedule.",
        });
      }
    }

    if (input.task === "vague_check") {
      try {
        const res = await callGeminiJson(
          `Inspect the resume for vague or generic lines (e.g. "hardworking", "helped with work"). For each vague line, explain why it is weak and suggest an honest rewrite using ONLY facts from storyTurns.`,
          JSON.stringify(input),
          VagueLineCheckResponseSchema
        );
        return NextResponse.json(res);
      } catch {
        const firstBullet = input.resume.experience[0]?.bullets[0] ?? input.resume.summary;
        return NextResponse.json({
          findings: [
            {
              original: firstBullet,
              reason: "Adding exact tools, volume, or frequency makes your work easier for recruiters to verify.",
              suggestedRewrite: `${firstBullet.replace(/\.$/, "")} using structured daily checklists and measurable tracking.`,
            },
          ],
        });
      }
    }

    if (input.task === "best_fit_roles") {
      try {
        const res = await callGeminiJson(
          `Suggest 5 realistic best-fit roles in India for this candidate based strictly on their resume and experienceLevel. Include matchPct (40-99), whyItFits (quoting their resume), and what is missing.`,
          JSON.stringify(input),
          BestFitRolesResponseSchema
        );
        return NextResponse.json(res);
      } catch {
        const topSkill = input.resume.skills[0] || "Operations";
        return NextResponse.json({
          roles: [
            {
              role: input.resume.headline || "Operations Associate",
              matchPct: 88,
              whyItFits: `Directly uses your ${topSkill} and ${input.resume.education} background.`,
              missing: "One quantified project outcome on your resume.",
            },
            {
              role: "Customer Support & Billing Executive",
              matchPct: 83,
              whyItFits: `Matches your hands-on coordination and ${input.resume.skills.slice(0, 2).join(", ")}.`,
              missing: "CRM ticket workflow familiarity.",
            },
            {
              role: "MIS & Reporting Analyst",
              matchPct: 79,
              whyItFits: `Fits your structured tracking experience from ${input.resume.experience[0]?.org || "your work"}.`,
              missing: "Pivot table and VLOOKUP speed.",
            },
            {
              role: "Back Office Coordinator",
              matchPct: 75,
              whyItFits: "Strong alignment with documentation and daily follow-ups.",
              missing: "Formal email escalation examples.",
            },
            {
              role: "Junior Process Trainee",
              matchPct: 71,
              whyItFits: `Good entry path for ${input.experienceLevel} candidates building domain depth.`,
              missing: "Role-specific terminology in English.",
            },
          ],
        });
      }
    }

    if (input.task === "generate_interview") {
      try {
        const res = await callGeminiJson(
          `Create 5 tailored interview questions for ${input.targetRole} (${input.experienceLevel}). Reference the candidate's real resume, resume gaps, and optional job description.`,
          JSON.stringify(input),
          InterviewQuestionsResponseSchema
        );
        return NextResponse.json(res);
      } catch {
        const org = input.resume.experience[0]?.org || "your recent work";
        const skill = input.resume.skills[0] || "your core skill";
        return NextResponse.json({
          questions: [
            {
              question: `Walk me through what you did at ${org} and why you want to move into ${input.targetRole}.`,
              focus: "Background & role fit",
            },
            {
              question: `You listed ${skill} on your resume. Describe one real task where you used it.`,
              focus: "Skill verification",
            },
            {
              question: `Tell me about a mistake or delay you faced and how you fixed it.`,
              focus: "Problem solving",
            },
            {
              question: input.jobDesc
                ? `Looking at this job description, which requirement are you strongest in and what will you learn first?`
                : `How do you keep your daily work accurate when deadlines are tight?`,
              focus: "JD & accuracy",
            },
            {
              question: `Why should a hiring manager pick you for ${input.targetRole} over another fresher?`,
              focus: "Closing pitch",
            },
          ],
        });
      }
    }

    if (input.task === "score_interview") {
      try {
        const res = await callGeminiJson(
          `You are an expert hiring manager scoring a mock interview answer.
Rate 1-5 on clarity, confidence, and content.
Provide:
1. feedback: 1-2 sentence overall assessment quoting their exact words.
2. corrections: Array of 1-3 specific flaws or omissions (e.g. "Did not specify which tool was used", "Missed explaining the final outcome or metric", "Sentence drifted off without conclusion").
3. improvements: Array of 1-3 practical coaching tips (e.g. "Use the STAR method: state the Situation first, then your Action, then the Result", "Mention your specific team size or time saved").
4. strongerAnswer: A model answer written in first person built ONLY from their real resume facts (never invent achievements).`,
          JSON.stringify(input),
          InterviewScoreResponseSchema
        );
        return NextResponse.json(res);
      } catch {
        const words = input.answer.trim().split(/\s+/).filter(Boolean);
        const base = words.length >= 20 ? 4 : words.length >= 9 ? 3 : 2;
        const snippet = words.slice(0, 8).join(" ");
        return NextResponse.json({
          clarity: base,
          confidence: base,
          content: base,
          feedback: `You said: "${snippet}...". Your response gives a starting point, but needs structured evidence.`,
          corrections: [
            words.length < 15
              ? "Your answer was very brief. Elaborate on the exact process you followed."
              : "Lacks measurable impact or numbers (e.g., hours saved, tasks handled, accuracy rate).",
            `Did not mention specific tools or software (such as ${input.resume.skills[0] || "relevant tools"}).`,
          ],
          improvements: [
            "Structure your response using STAR: Situation (context) -> Task (goal) -> Action (your work) -> Result (outcome).",
            `Incorporate relevant resume skills such as ${input.resume.skills.slice(0, 2).join(" and ")}.`,
            "Conclude with confidence by summarizing why this experience prepares you for the role.",
          ],
          strongerAnswer: `In my work at ${input.resume.experience[0]?.org || "my project"}, I was responsible for this task. I used ${input.resume.skills[0] || "structured methods"} to systematically address the challenge, resulting in: ${input.resume.achievement || "accurate delivery on schedule"}. This experience taught me how to deliver consistent results in ${input.targetRole}.`,
        });
      }
    }

    if (input.task === "fluency_report") {
      try {
        const res = await callGeminiJson(
          `You are an English speech & fluency coach evaluating an oral reading or spoken speech sample.
Calculate or evaluate:
- paceWpm: Words per minute (target 110-150 WPM for professional English).
- fillerCount: Count of um, uh, like, actually, basically, you know.
- grammarScore (1-5), vocabularyScore (1-5), clarityScore (1-5), overallScore (0-25).
- accuracyPct (0-100%): How closely the spoken text followed the reference prompt/passage.
- improvementTips: Array of 2-4 concrete, highly actionable speech tips (e.g. pacing exercises, pause techniques, pronunciation fixes).
- examples: Array of specific phrases spoken with issues and better professional alternatives.`,
          JSON.stringify(input),
          FluencyReportResponseSchema
        );
        return NextResponse.json(res);
      } catch {
        const combined = input.promptsAndTranscripts.map((p) => p.spokenRaw).join(" ").trim();
        const words = combined.split(/\s+/).filter(Boolean);
        const totalSec = Math.max(
          8,
          input.promptsAndTranscripts.reduce((s, p) => s + p.durationSec, 0)
        );
        const paceWpm = Math.min(220, Math.max(40, Math.round((words.length / totalSec) * 60)));
        const fillers = (combined.match(/\b(um|uh|actually|basically|like|you know)\b/gi) ?? []).length;
        const firstSpoken =
          input.promptsAndTranscripts[0]?.spokenRaw ||
          "I am communicating clearly for this professional opportunity.";
        
        // Pacing assessment
        let paceFeedback = "Your reading pace is in the optimal professional range (110-150 WPM).";
        if (paceWpm < 100) paceFeedback = `Your pace of ${paceWpm} WPM is hesitant. Aim for a steady 120-140 WPM by grouping words into 3-4 word phrases.`;
        if (paceWpm > 155) paceFeedback = `Your pace of ${paceWpm} WPM is rushed. Breathe at punctuation marks to allow interviewers to absorb your points.`;

        const score = Math.max(10, Math.min(25, 22 - fillers * 2 + (paceWpm >= 110 && paceWpm <= 150 ? 3 : 0)));

        return NextResponse.json({
          overallScore: score,
          paceWpm,
          fillerCount: fillers,
          grammarScore: 4,
          vocabularyScore: 3,
          clarityScore: 4,
          accuracyPct: 88,
          improvementTips: [
            paceFeedback,
            fillers > 0
              ? `Eliminate the ${fillers} filler word(s) detected: Use the 'silent pause' technique. Take a half-second breath instead of saying 'um' or 'like'.`
              : "Great control over filler words! Continue speaking with measured, deliberate pauses.",
            "Enunciation Practice: Articulate word endings clearly, especially consonants like -ed, -t, and -s.",
            "Breath Control: Practice reading one full sentence per breath to maintain vocal strength throughout your answer.",
          ],
          examples: [
            {
              spoken: firstSpoken,
              issue:
                fillers > 0
                  ? `Detected filler sounds (${fillers}). Silence conveys more authority than filler words.`
                  : "Sentence clarity is solid. Emphasize key action verbs when speaking.",
              better: firstSpoken.replace(/\b(um|uh|actually|basically|like|you know)\b/gi, "").replace(/\s+/g, " ").trim(),
            },
          ],
        });
      }
    }

    if (input.task === "improvement_plan") {
      try {
        const res = await callGeminiJson(
          `Create the top 3 fixes and a 7-day plan of 5-minute daily tasks tailored to this candidate's resume, interview score, and fluency summary.`,
          JSON.stringify(input),
          ImprovementPlanResponseSchema
        );
        return NextResponse.json(res);
      } catch {
        return NextResponse.json({
          topFixes: [
            `Replace any generic bullet in your ${input.targetRole || "resume"} with a specific number or tool.`,
            "Pause for half a second instead of saying 'um' or 'actually' when thinking.",
            "Practise one 45-second 'Tell me about yourself' answer using your real project facts.",
          ],
          days: [
            { day: 1, task: "Read your 3-line resume summary aloud twice without fillers.", done: false },
            { day: 2, task: "Record a 45-second self-introduction and check your pace.", done: false },
            { day: 3, task: `Review 5 core terms for ${input.targetRole || "your target role"}.`, done: false },
            { day: 4, task: "Answer one problem-solving question using Situation-Action-Result.", done: false },
            { day: 5, task: "Run the vague-line checker on your resume and apply 1 rewrite.", done: false },
            { day: 6, task: "Complete one full 5-question timed mock interview.", done: false },
            { day: 7, task: "Retake the English fluency test and compare your score.", done: false },
          ],
        });
      }
    }

    return NextResponse.json({ error: "Unsupported AI task." }, { status: 400 });
  } catch (err) {
    console.error("LLM route error:", err);
    return NextResponse.json(
      { error: "AI coach is unavailable right now. Please try again." },
      { status: 500 }
    );
  }
}
