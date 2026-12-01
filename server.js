
"use strict";

const express = require("express");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const API_KEY = process.env.GROQ_API_KEY;
const MODEL = process.env.GROQ_MODEL;

if (!API_KEY) {
  console.error("Missing GROQ_API_KEY environment variable.");
  process.exit(1);
}

if (!MODEL) {
  console.error("Missing GROQ_MODEL environment variable.");
  process.exit(1);
}

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

const WINDOW_MS = 60000;
const MAX_REQUESTS = 12;
const requestsByIp = new Map();

app.use("/api", (req, res, next) => {
  const now = Date.now();
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const current = requestsByIp.get(ip);

  if (!current || now - current.startedAt >= WINDOW_MS) {
    requestsByIp.set(ip, { startedAt: now, count: 1 });
    return next();
  }

  if (current.count >= MAX_REQUESTS) {
    return res.status(429).json({
      error: "Bahut saari requests. Thodi der baad dobara try karein."
    });
  }

  current.count += 1;
  next();
});

const allowedTypes = new Set([
  "story",
  "scenes",
  "dialogue",
  "videoPrompt"
]);

const allowedStyles = new Set([
  "family",
  "village",
  "school",
  "adventure"
]);

function cleanText(value, maxLength) {
  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

function buildPrompt(body) {
  const type = body.type;
  const topic = cleanText(body.topic, 300) || "mohalle ki chai ki dukaan";
  const style = allowedStyles.has(body.style) ? body.style : "family";
  const situation = cleanText(body.situation, 300) || topic;
  const story = cleanText(body.story, 8000);
  const scenes = cleanText(body.scenes, 8000);
  const dialogue = cleanText(body.dialogue, 4000);

  const sceneCount = [3, 5, 7].includes(Number(body.sceneCount))
    ? Number(body.sceneCount)
    : 5;

  const common = [
    "You create original, family-friendly Hindi/Hinglish comedy content.",
    "Permanent character Hari: a friendly green snake with big expressive eyes and a golden scarf.",
    "Keep Hari's appearance consistent. Do not claim to generate an actual video.",
    "Return only the requested content."
  ].join(" ");

  const requests = {
    story: `Write a short funny Hindi/Hinglish story about ${topic}. Style: ${style}. Give Hari a beginning, a funny mishap, a friendly resolution and a punchline.`,

    scenes: `Create exactly ${sceneCount} numbered connected scene prompts based on this story: ${story || topic}. Each scene must include Visual, Action and Camera. Include 9:16 framing and Hari's consistent appearance.`,

    dialogue: `Write a short funny Hindi/Hinglish dialogue about ${situation}. Include Hari and one friend with distinct voices and a punchline.`,

    videoPrompt: `Write one detailed 9:16 vertical video-generation prompt about ${topic}. ${story} ${scenes} ${dialogue} Include Hari's consistent appearance, actions, camera movement and lighting. No subtitles or on-screen text.`
  };

  return {
    instructions: common,
    input: requests[type]
  };
}

app.post("/api/generate", async (req, res) => {
  res.set("Cache-Control", "no-store");

  const body = req.body || {};

  if (!allowedTypes.has(body.type)) {
    return res.status(400).json({
      error: "Generation type supported nahi hai."
    });
  }

  try {
    const prompt = buildPrompt(body);

    const apiResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            {
              role: "system",
              content: prompt.instructions
            },
            {
              role: "user",
              content: prompt.input
            }
          ],
          max_tokens: 1200
        }),
        signal: AbortSignal.timeout(60000)
      }
    );

    const data = await apiResponse.json().catch(() => ({}));

    if (!apiResponse.ok) {
      console.error(
        "Groq API error:",
        apiResponse.status,
        data.error?.message || "Unknown error"
      );

      return res.status(502).json({
        error: "AI service se response nahi mila. Render Logs check karein."
      });
    }

    const content = data.choices?.[0]?.message?.content;

    const text = typeof content === "string"
      ? content.trim()
      : "";

    if (!text) {
      console.error("AI provider returned no text output.");

      return res.status(502).json({
        error: "AI service ne text response nahi diya."
      });
    }

    return res.json({ text });

  } catch (error) {
    console.error("AI generation error:", error.message);

    return res.status(502).json({
      error: "AI request fail hui. Thodi der baad dobara try karein."
    });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`SayedXStudio running on port ${PORT}`);
});
