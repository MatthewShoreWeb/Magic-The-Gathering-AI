import 'dotenv/config';
import express from 'express';
import multer from "multer";
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const port = 3000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/upload-file', (req, res) => {

});

app.post('/deck-advice', async (req, res) => {
  const rawPrompt = req.body?.prompt;
  const prompt = typeof rawPrompt === 'string' ? rawPrompt.trim() : '';

  if (!prompt) {
    return res.status(400).json({ error: 'Missing prompt' });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: 'You are a Magic: The Gathering deck-building assistant.',
      },
    });

    res.json({ advice: response.text ?? '' });
  } catch (err) {
    console.error('Gemini API error:', err);
    res.status(500).json({ error: 'Server error calling LLM' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`)
})