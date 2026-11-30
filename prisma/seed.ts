import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const seekerPass = await bcrypt.hash("DemoSeeker@2026", 10);
  const orgPass = await bcrypt.hash("DemoOrg@2026", 10);

  // 1. Demo Organisation Account
  const orgUser = await prisma.user.upsert({
    where: { email: "org@jobvoice.demo" },
    update: {},
    create: {
      name: "Meera Nair (Placement Head)",
      email: "org@jobvoice.demo",
      passwordHash: orgPass,
      role: "ORG_ADMIN",
      plan: "ORG",
    },
  });

  const org = await prisma.organisation.upsert({
    where: { userId: orgUser.id },
    update: {},
    create: {
      userId: orgUser.id,
      name: "Deccan Career & Skill Institute",
    },
  });

  const group = await prisma.group.upsert({
    where: { inviteCode: "DECCAN-2026" },
    update: {},
    create: {
      organisationId: org.id,
      name: "Graduates & Career Switchers Cohort A",
      inviteCode: "DECCAN-2026",
    },
  });

  // 2. Demo Job Seeker Account
  const demoUser = await prisma.user.upsert({
    where: { email: "seeker@jobvoice.demo" },
    update: {},
    create: {
      name: "Ananya Reddy",
      email: "seeker@jobvoice.demo",
      passwordHash: seekerPass,
      role: "SEEKER",
      plan: "FREE",
    },
  });

  const existingSeeker = await prisma.seekerProfile.findUnique({
    where: { userId: demoUser.id },
  });

  if (!existingSeeker) {
    const seeker = await prisma.seekerProfile.create({
      data: {
        userId: demoUser.id,
        groupId: group.id,
        language: "te",
        targetRole: "Customer Operations Associate",
        experienceLevel: "Fresher",
        consentGiven: true,
        currentStage: 7,
        confirmedStoryJson: JSON.stringify([
          {
            role: "assistant",
            text: "Tell me about your education, projects, or work you have done so far.",
          },
          {
            role: "student",
            text: "I completed my B.Com last year and helped manage billing and customer queries at my uncle's hardware store using Excel.",
          },
          {
            role: "assistant",
            text: "What tools did you use, and what is one result you are proud of?",
          },
          {
            role: "student",
            text: "I used Microsoft Excel and Tally to track 400 daily inventory items and reduced billing errors during festival rush.",
          },
        ]),
        resumeJson: JSON.stringify({
          fullName: "Ananya Reddy",
          headline: "Customer Operations & Billing Associate",
          location: "Hyderabad, India",
          summary:
            "B.Com graduate with hands-on retail billing, inventory tracking, and customer query resolution experience using Excel and Tally.",
          education: "B.Com (Computers), Osmania University, 2025",
          experience: [
            {
              title: "Billing & Operations Assistant",
              org: "Sri Venkateswara Hardware",
              duration: "8 months",
              bullets: [
                "Tracked 400+ daily inventory SKUs in Microsoft Excel and Tally.",
                "Resolved customer order and invoice queries in Telugu and English.",
              ],
            },
          ],
          skills: ["Microsoft Excel", "Tally Prime", "Customer Support", "Invoice Reconciliation"],
          achievement:
            "Standardised daily stock sheet that cut billing mismatch errors during peak season.",
        }),
        resumeTemplate: "classic",
        publicToken: "ananya-reddy-demo",
        publicEnabled: true,
        rolesJson: JSON.stringify([
          {
            role: "Customer Operations Associate",
            matchPct: 88,
            whyItFits: "Matches your Excel billing, Tally, and bilingual customer handling.",
            missing: "Basic CRM ticket logging workflow",
          },
          {
            role: "Accounts & Billing Executive",
            matchPct: 84,
            whyItFits: "B.Com degree plus 8 months of Tally and invoice reconciliation.",
            missing: "GST return filing practice",
          },
          {
            role: "Back Office Coordinator",
            matchPct: 81,
            whyItFits: "Strong daily inventory tracking and spreadsheet accuracy.",
            missing: "Email escalation templates",
          },
          {
            role: "Retail Store Operations Trainee",
            matchPct: 77,
            whyItFits: "Direct floor experience handling peak-season customer rush.",
            missing: "POS shift closing checklist",
          },
          {
            role: "Data Entry & MIS Analyst",
            matchPct: 73,
            whyItFits: "Comfort with 400+ row stock sheets and structured reporting.",
            missing: "VLOOKUP and Pivot Table speed",
          },
        ]),
        fluencyReportJson: JSON.stringify({
          overallScore: 19,
          paceWpm: 118,
          fillerCount: 3,
          grammarScore: 4,
          vocabularyScore: 4,
          clarityScore: 4,
          examples: [
            {
              spoken: "Actually I was um handling the billing work daily.",
              issue: "Filler words ('actually', 'um') and passive phrasing.",
              better: "I handled daily customer billing and stock updates.",
            },
          ],
        }),
        planJson: JSON.stringify({
          topFixes: [
            "Replace vague phrases like 'helped with work' with exact numbers (400+ items).",
            "Pause for half a second instead of saying 'um' or 'actually' in interviews.",
            "Practise explaining one customer conflict you resolved in 3 short sentences.",
          ],
          days: [
            { day: 1, task: "Read your 3-line career summary aloud twice without fillers.", done: true },
            { day: 2, task: "Practise answering 'Tell me about yourself' in 45 seconds.", done: true },
            { day: 3, task: "Review 5 Excel & Tally terms you used in your store work.", done: true },
            { day: 4, task: "Record a 30-second answer on handling an angry customer.", done: false },
            { day: 5, task: "Update your resume achievement with exact monthly volume.", done: false },
            { day: 6, task: "Take one timed 5-question mock interview.", done: false },
            { day: 7, task: "Retake the English fluency test and compare your score.", done: false },
          ],
        }),
        firstInterviewScore: 3.0,
        latestInterviewScore: 4.1,
        jobReadyScore: 79,
      },
    });

    await prisma.interviewSession.create({
      data: {
        seekerId: seeker.id,
        targetRole: "Customer Operations Associate",
        isFirst: true,
        averageScore: 3.0,
        qaJson: JSON.stringify([
          {
            question: "How do you handle a customer who says their invoice amount is wrong?",
            answer: "I check the bill in Tally and explain politely.",
            clarity: 3,
            confidence: 3,
            content: 3,
            strongerAnswer:
              "I first listen calmly, open the Tally invoice to verify item quantities, and fix or explain the difference within two minutes.",
          },
        ]),
      },
    });
  }

  // 3. Seed 11 more group members (total 12 in cohort) with realistic scores
  const cohortSeeds = [
    { name: "Karthik Rao", email: "karthik@jobvoice.demo", role: "Junior QA Tester", stage: 7, first: 2.8, latest: 4.3, score: 84, lang: "te" },
    { name: "Sneha Kulkarni", email: "sneha@jobvoice.demo", role: "HR Coordinator", stage: 7, first: 3.2, latest: 4.4, score: 86, lang: "mr" },
    { name: "Arjun Verma", email: "arjun@jobvoice.demo", role: "Sales Executive", stage: 6, first: 2.5, latest: 3.7, score: 71, lang: "hi" },
    { name: "Divya Krishnan", email: "divya@jobvoice.demo", role: "MIS Analyst", stage: 5, first: 2.9, latest: 3.5, score: 66, lang: "ta" },
    { name: "Mohammed Tariq", email: "tariq@jobvoice.demo", role: "Support Specialist", stage: 7, first: 3.1, latest: 4.0, score: 78, lang: "hi" },
    { name: "Pooja Sharma", email: "pooja@jobvoice.demo", role: "Content Associate", stage: 4, first: null, latest: null, score: 42, lang: "hi" },
    { name: "Vikram Patel", email: "vikram@jobvoice.demo", role: "Operations Trainee", stage: 6, first: 2.6, latest: 3.6, score: 68, lang: "hi" },
    { name: "Lakshmi Devi", email: "lakshmi@jobvoice.demo", role: "Accounts Assistant", stage: 7, first: 2.7, latest: 3.9, score: 76, lang: "te" },
    { name: "Rohan Das", email: "rohan@jobvoice.demo", role: "Frontend Intern", stage: 5, first: 3.0, latest: 3.4, score: 62, lang: "bn" },
    { name: "Neha Gowda", email: "neha@jobvoice.demo", role: "Retail Supervisor", stage: 3, first: null, latest: null, score: 25, lang: "kn" },
    { name: "Suresh Babu", email: "suresh@jobvoice.demo", role: "Field Technician", stage: 6, first: 2.4, latest: 3.8, score: 70, lang: "te" },
  ];

  for (const m of cohortSeeds) {
    const u = await prisma.user.upsert({
      where: { email: m.email },
      update: {},
      create: {
        name: m.name,
        email: m.email,
        passwordHash: seekerPass,
        role: "SEEKER",
        plan: "FREE",
      },
    });
    const exists = await prisma.seekerProfile.findUnique({ where: { userId: u.id } });
    if (!exists) {
      await prisma.seekerProfile.create({
        data: {
          userId: u.id,
          groupId: group.id,
          language: m.lang,
          targetRole: m.role,
          experienceLevel: "Fresher",
          consentGiven: true,
          currentStage: m.stage,
          firstInterviewScore: m.first,
          latestInterviewScore: m.latest,
          jobReadyScore: m.score,
        },
      });
    }
  }

  console.log("Seeded JobVoice demo organisation (org@jobvoice.demo), cohort (DECCAN-2026), and 12 members.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
