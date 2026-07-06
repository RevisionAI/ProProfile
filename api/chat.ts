import { GoogleGenAI } from '@google/genai';
import { PROFILE_KNOWLEDGE } from '../src/assets/profileKnowledge.js';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server API key not configured' });
  }

  const message = req.body?.message;
  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Missing message' });
  }
  if (message.length > 4000) {
    return res.status(400).json({ error: 'Message too long' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${PROFILE_KNOWLEDGE}\n\nUser question: ${message}`,
    });
    return res.status(200).json({ reply: result.text });
  } catch (error) {
    console.error('Gemini API error:', error);
    return res.status(502).json({ error: 'Failed to generate response' });
  }
}
