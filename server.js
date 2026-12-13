
import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, tool } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        error: "Please enter a prompt.",
      });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: `You are the ${tool || "AI Assistant"} inside AI NEXUS. Give helpful, clear answers.`,
      input: prompt,
    });

    res.json({
      result: response.output_text,
    });
  } catch (error) {
    console.error("AI error:", error.message);

    res.status(500).json({
      error: "AI request failed. Please check your API setup.",
    });
  }
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`AI NEXUS server running on http://localhost:${PORT}`);
});
