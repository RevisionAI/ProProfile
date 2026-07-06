import { GoogleGenAI } from '@google/genai';

// Mints a short-lived ephemeral token so the browser can open a Live API
// voice session without ever seeing the real API key.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server API key not configured' });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { apiVersion: 'v1alpha' },
    });
    const token = await ai.authTokens.create({
      config: {
        uses: 1,
        expireTime: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        newSessionExpireTime: new Date(Date.now() + 2 * 60 * 1000).toISOString(),
      },
    });
    return res.status(200).json({ token: token.name });
  } catch (error) {
    console.error('Failed to create ephemeral token:', error);
    return res.status(502).json({ error: 'Failed to create voice session token' });
  }
}
