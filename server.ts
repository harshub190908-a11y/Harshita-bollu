import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please add it in Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function parseJsonResponse<T>(rawText: string | undefined, fallbackMsg: string): T {
  if (!rawText) {
    throw new Error(fallbackMsg);
  }
  return JSON.parse(rawText.trim()) as T;
}

function handleApiError(res: Response, error: unknown) {
  console.error("CareerOS API Error:", error);
  const message =
    error instanceof Error ? error.message : "Unexpected server error.";
  const status = message.includes("GEMINI_API_KEY") ? 503 : 500;
  res.status(status).json({ error: message });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Block 1: Discover Career & Stream Assessment
  app.post("/api/career/discover", async (req: Request, res: Response) => {
    try {
      const {
        studentStage,
        interests,
        favoriteSubjects,
        workStyle,
        constraints,
        freeformNote,
      } = req.body ?? {};

      if (!studentStage) {
        res.status(400).json({ error: "studentStage is required." });
        return;
      }

      const ai = getGeminiClient();
      const prompt = `You are CompassOS, an empathetic, deeply practical personal AI career companion for students (especially Indian students navigating Class 10 stream selection, Class 12/Intermediate degrees & exams, and college skills/internships, as well as global career tracks).

Analyze this student profile and provide clear, honest, actionable career discovery guidance:
- Current Stage: ${studentStage}
- Interests & Curiosities: ${Array.isArray(interests) ? interests.join(", ") : interests || "Exploring"}
- Favorite Subjects: ${Array.isArray(favoriteSubjects) ? favoriteSubjects.join(", ") : favoriteSubjects || "Not specified"}
- Preferred Work Style: ${workStyle || "Balanced"}
- Constraints / Context: ${constraints || "None specified"}
- Student's own words: "${freeformNote || "I want clarity on where to start and what path fits me best."}"

Guidelines:
- If the student is in Class 10 or Class 12, explicitly address stream choices (e.g. MPC, BiPC, Commerce + Maths, Humanities + Design/Tech, Polytechnic/Diploma) and concrete foundational degrees/exams without overwhelming jargon.
- If the student is in college, focus on concrete engineering/product/research tracks, specialization choices, and real job roles.
- Recommend 3 distinct, realistic pathways ordered by best fit. Include concrete core skills and real entry steps.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description:
                  "A warm, 2-3 sentence synthesis of the student's aptitude and why these directions suit them.",
              },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    streamOrDegree: { type: Type.STRING },
                    horizon: { type: Type.STRING },
                    whyItFits: { type: Type.STRING },
                    coreSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    entryExamsOrSteps: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    emergingOutlook: { type: Type.STRING },
                  },
                  required: [
                    "title",
                    "streamOrDegree",
                    "horizon",
                    "whyItFits",
                    "coreSkills",
                    "entryExamsOrSteps",
                    "emergingOutlook",
                  ],
                },
              },
              immediateNextStep: {
                type: Type.STRING,
                description: "One concrete step the student can complete this week.",
              },
            },
            required: ["summary", "recommendations", "immediateNextStep"],
          },
        },
      });

      const data = parseJsonResponse(
        response.text,
        "Model returned an empty career discovery response."
      );
      res.json(data);
    } catch (error) {
      handleApiError(res, error);
    }
  });

  // Block 2: Generate Personalized Multi-Horizon Career Roadmap
  app.post("/api/career/roadmap", async (req: Request, res: Response) => {
    try {
      const { studentStage, targetCareer, streamOrMajor, currentSkills, weeklyHours } =
        req.body ?? {};

      if (!targetCareer) {
        res.status(400).json({ error: "targetCareer is required." });
        return;
      }

      const ai = getGeminiClient();
      const prompt = `You are CompassOS, designing a stage-appropriate, step-by-step career roadmap.
Student Stage: ${studentStage || "College student"}
Stream / Major: ${streamOrMajor || "General"}
Target Career Goal: ${targetCareer}
Current Skills: ${Array.isArray(currentSkills) ? currentSkills.join(", ") : "Beginner"}
Available Weekly Study/Build Hours: ${weeklyHours || 10} hours/week

Create 6 to 8 concrete, non-generic milestones split across three horizons:
- "now" (Next 30 Days: immediate foundations)
- "semester" (3-6 Months: skill depth & first portfolio proof)
- "launch" (6-12+ Months: hackathons, internships, or next academic transition)

Also provide 2 realistic alternative pathways that reuse the same strengths.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              milestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phase: {
                      type: Type.STRING,
                      description: "Must be one of: now, semester, launch",
                    },
                    title: { type: Type.STRING },
                    category: {
                      type: Type.STRING,
                      description:
                        "Must be one of: learning, project, opportunity, identity",
                    },
                    estHours: { type: Type.INTEGER },
                    resourceHint: { type: Type.STRING },
                    outcome: { type: Type.STRING },
                  },
                  required: [
                    "phase",
                    "title",
                    "category",
                    "estHours",
                    "resourceHint",
                    "outcome",
                  ],
                },
              },
              alternativePathways: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    whyConsider: { type: Type.STRING },
                    overlapSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: ["title", "whyConsider", "overlapSkills"],
                },
              },
            },
            required: ["milestones", "alternativePathways"],
          },
        },
      });

      const data = parseJsonResponse(
        response.text,
        "Model returned an empty roadmap response."
      );
      res.json(data);
    } catch (error) {
      handleApiError(res, error);
    }
  });

  // Block 3 & 4: AI-Assisted Project Blueprint Generator
  app.post("/api/career/project-blueprint", async (req: Request, res: Response) => {
    try {
      const { studentStage, targetCareer, currentSkills, projectTopic, difficulty } =
        req.body ?? {};

      const ai = getGeminiClient();
      const prompt = `Design a realistic, portfolio-worthy student project blueprint.
Student Stage: ${studentStage || "Student"}
Target Career: ${targetCareer || "Software & AI"}
Current Skills: ${Array.isArray(currentSkills) ? currentSkills.join(", ") : "Foundational"}
Requested Topic / Interest: ${projectTopic || "Real-world problem solving"}
Difficulty Tier: ${difficulty || "Starter"}

Rules:
- Keep scope achievable for a student (not an enterprise ERP).
- Give 4 concrete build steps, realistic tech stack, a crisp GitHub repository slug/idea, and one strong impact-oriented resume bullet they can claim after shipping it.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              problemStatement: { type: Type.STRING },
              techStack: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              architectureSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              githubRepoHint: { type: Type.STRING },
              resumeBullet: { type: Type.STRING },
            },
            required: [
              "title",
              "difficulty",
              "problemStatement",
              "techStack",
              "architectureSteps",
              "githubRepoHint",
              "resumeBullet",
            ],
          },
        },
      });

      const data = parseJsonResponse(
        response.text,
        "Model returned an empty project blueprint."
      );
      res.json(data);
    } catch (error) {
      handleApiError(res, error);
    }
  });

  // Block 5 & 7: Opportunity Eligibility & Readiness Analysis
  app.post("/api/career/match-opportunity", async (req: Request, res: Response) => {
    try {
      const { profile, skills, projects, opportunity } = req.body ?? {};
      if (!opportunity) {
        res.status(400).json({ error: "opportunity is required." });
        return;
      }

      const ai = getGeminiClient();
      const prompt = `Evaluate this student's readiness for a specific opportunity. Be honest, encouraging, and concrete.
Student Profile: ${JSON.stringify(profile)}
Student Skills: ${JSON.stringify(skills)}
Student Projects: ${JSON.stringify(projects)}
Target Opportunity: ${JSON.stringify(opportunity)}

Return:
- eligibilityVerdict: "Eligible Now", "Stretch Goal", or "Needs Foundation"
- strengthsMatched: 2-3 specific matches from their profile/skills/projects
- missingGaps: 1-3 concrete gaps to close
- prepPlan7Days: 3 actionable steps for the next 7 days
- tailoredPitch: A crisp 2-sentence introduction or application note tailored to this opportunity.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              eligibilityVerdict: { type: Type.STRING },
              strengthsMatched: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              missingGaps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              prepPlan7Days: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              tailoredPitch: { type: Type.STRING },
            },
            required: [
              "eligibilityVerdict",
              "strengthsMatched",
              "missingGaps",
              "prepPlan7Days",
              "tailoredPitch",
            ],
          },
        },
      });

      const data = parseJsonResponse(
        response.text,
        "Model returned an empty readiness analysis."
      );
      res.json(data);
    } catch (error) {
      handleApiError(res, error);
    }
  });

  // Block 8: Personal AI Career Agent (Connects Profile + Roadmap + Skills + Projects + Opportunities)
  app.post("/api/career/agent-plan", async (req: Request, res: Response) => {
    try {
      const { profile, milestones, skills, projects, opportunities, prompt: userPrompt } =
        req.body ?? {};

      const ai = getGeminiClient();
      const fullPrompt = `You are the student's Personal AI Career Agent inside CompassOS (Block 8: Make everything connected).
You have live visibility into the student's entire Career OS state:
- Student Profile: ${JSON.stringify(profile)}
- Roadmap Milestones: ${JSON.stringify(milestones)}
- Skills Inventory: ${JSON.stringify(skills)}
- Projects Portfolio: ${JSON.stringify(projects)}
- Tracked Opportunities: ${JSON.stringify(opportunities)}

Student's question or goal update: "${userPrompt || "Build my personalized weekly action plan based on my current progress and stage."}"

Respond as a sharp, grounded mentor who connects the dots across their learning, projects, and upcoming opportunities:
1. agentReply: Direct, practical answer referencing specific items from their profile/skills/projects/deadlines (3-5 crisp sentences, zero fluff).
2. proactiveNudge: One high-leverage observation they haven't asked for yet (e.g. a skill gap blocking an upcoming hackathon, or a milestone ready to check off).
3. weeklyPlan: 4 concrete tasks sized to their ${profile?.weeklyHours || 10}h/week budget, tagged to "Learn", "Build", "Apply", or "Explore".`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: fullPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              agentReply: { type: Type.STRING },
              proactiveNudge: { type: Type.STRING },
              weeklyPlan: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    block: {
                      type: Type.STRING,
                      description: "Must be one of: Learn, Build, Apply, Explore",
                    },
                    duration: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ["title", "block", "duration", "reason"],
                },
              },
            },
            required: ["agentReply", "proactiveNudge", "weeklyPlan"],
          },
        },
      });

      const data = parseJsonResponse(
        response.text,
        "Model returned an empty career agent plan."
      );
      res.json(data);
    } catch (error) {
      handleApiError(res, error);
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build artifacts not found.");
      }
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CompassOS server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start CompassOS server:", err);
  process.exit(1);
});
