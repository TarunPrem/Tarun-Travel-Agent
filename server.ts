import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client if API key is present
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }

  // API endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", hasAi: !!ai });
  });

  // Co-Pilot API for AI Concierge and Chaos Recovery
  app.post("/api/copilot", async (req, res) => {
    const { prompt, context, systemInstruction } = req.body;
    
    if (!apiKey || !ai) {
      // Graceful fallback response when operating without an API key
      return res.status(200).json({
        offline: true,
        text: `✈️ **WanderWise Co-Pilot Mode (Simulation Active)**\n\nTo activate live travel assistance and flight status checking, please configure your **GEMINI_API_KEY** in the Secrets panel.\n\n*Simulated recovery action plan:* WanderWise recommends logging a query at the gate desk immediately to receive automatic meal vouchers and accommodation list, and drafting an EU261 compensation claim directly from our **Chaos Recovery** dashboard.`
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction || "You are WanderWise, an elite, pro-active Travel Co-Pilot. You are expert in solving, mitigating, and recovering from flight cancellations, delays, lost luggage, and severe weather. Be highly helpful, concise, realistic, and action-oriented. Provide formatted Markdown guidance.",
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Co-Pilot integration error:", error);
      res.status(500).json({
        error: "Co-pilot query failed",
        text: "I encountered an error connecting to our travel flight systems. Please try again in a moment."
      });
    }
  });

  // Structured Recovery Plan Generator
  app.post("/api/structured-recovery", async (req, res) => {
    const { category, description, context } = req.body;

    if (!apiKey || !ai) {
      return res.json({ offline: true });
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Generate a ultra-detailed, hyper-realistic, action-oriented, legalistic travel recovery plan for:
- Disruption Category: ${category}
- Specific Issue: "${description}"
- Itinerary/Insurance Context: "${context || 'No specific context'}"`,
        config: {
          systemInstruction: "You are WanderWise, an elite, pro-active Travel Co-Pilot. You excel at resolving severe travel issues (flights, train missed, bad weather, scams, medical, lost wallet/luggage, scam suspected) with high-fidelity plans containing immediate steps, local contacts, specific estimated budgets/refundability, alternate activities, and timeline steps. Make the response professional and highly encouraging.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              immediateActions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    desc: { type: Type.STRING },
                    relativeTime: { type: Type.STRING },
                  },
                  required: ["title", "desc", "relativeTime"],
                },
              },
              emergencyContacts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    info: { type: Type.STRING },
                    type: { type: Type.STRING },
                  },
                  required: ["name", "info", "type"],
                },
              },
              budgetImpact: {
                type: Type.OBJECT,
                properties: {
                  items: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        expense: { type: Type.STRING },
                        cost: { type: Type.INTEGER },
                        isCovered: { type: Type.BOOLEAN },
                        notes: { type: Type.STRING },
                      },
                      required: ["expense", "cost", "isCovered", "notes"],
                    },
                  },
                  totalExpectedCost: { type: Type.INTEGER },
                  estimatedReimbursement: { type: Type.INTEGER },
                },
                required: ["items", "totalExpectedCost", "estimatedReimbursement"],
              },
              alternateActivities: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    desc: { type: Type.STRING },
                  },
                  required: ["title", "desc"],
                },
              },
              safetyRecommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hazard: { type: Type.STRING },
                    advice: { type: Type.STRING },
                  },
                  required: ["hazard", "advice"],
                },
              },
              timeline: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    time: { type: Type.STRING },
                    stage: { type: Type.STRING },
                    action: { type: Type.STRING },
                    iconType: { type: Type.STRING },
                  },
                  required: ["time", "stage", "action", "iconType"],
                },
              },
            },
            required: [
              "immediateActions",
              "emergencyContacts",
              "budgetImpact",
              "alternateActivities",
              "safetyRecommendations",
              "timeline"
            ],
          },
          temperature: 0.2,
        }
      });

      const planText = response.text || "{}";
      const planParsed = JSON.parse(planText);
      res.json({ offline: false, plan: planParsed });
    } catch (error: any) {
      console.error("Structured recovery integration error:", error);
      res.status(500).json({
        error: "Structured recovery generation failed",
        text: "I encountered an error connecting to our travel systems. Please try again."
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
