import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

const LANGUAGE_NAMES: Record<string, string> = {
  ar: 'Arabic',
  en: 'English',
  fr: 'French',
  es: 'Spanish',
  de: 'German',
  tr: 'Turkish',
  hi: 'Hindi',
  zh: 'Simplified Chinese',
  ja: 'Japanese',
  pt: 'Portuguese',
  ur: 'Urdu',
  id: 'Indonesian',
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, storage: 'zero-server-storage' });
  });

  app.post('/api/analyze-medical', async (req, res) => {
    try {
      const body = req.body as {
        imageBase64?: unknown;
        mimeType?: unknown;
        question?: unknown;
        uiLanguage?: unknown;
        contextMode?: unknown;
      };

      const question = typeof body.question === 'string' ? body.question.trim().slice(0, 2000) : '';
      const uiLangCode = typeof body.uiLanguage === 'string' ? body.uiLanguage.trim().slice(0, 10) : 'en';
      const uiLangName = LANGUAGE_NAMES[uiLangCode] || uiLangCode || 'English';
      const contextMode = typeof body.contextMode === 'string' ? body.contextMode : 'general';

      let imagePart: { inlineData: { mimeType: string; data: string } } | null = null;

      if (typeof body.imageBase64 === 'string' && body.imageBase64.length > 0) {
        const rawMime = typeof body.mimeType === 'string' ? body.mimeType.toLowerCase().trim() : 'image/jpeg';
        const normalizedMime = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
        if (!ALLOWED_IMAGE_MIME_TYPES.has(normalizedMime)) {
          res.status(400).json({ error: 'Unsupported image format. Please upload JPG, PNG, or WebP.' });
          return;
        }
        const cleanedBase64 = body.imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
        if (cleanedBase64.length > 14_000_000) {
          res.status(400).json({ error: 'Image file is too large. Please upload an image under 10 MB.' });
          return;
        }
        imagePart = {
          inlineData: {
            mimeType: normalizedMime,
            data: cleanedBase64,
          },
        };
      }

      if (!imagePart && !question) {
        res.status(400).json({ error: 'Please upload a photo or enter a health question.' });
        return;
      }

      const ai = getGeminiClient();

      const systemInstruction = `You are a warm, calm, compassionate women's health & medical literacy guide inside the "Women's Care" app.
Your role:
1. Language rule (CRITICAL): If the user wrote or spoke a question in ANY world language, you MUST respond completely (every JSON field) in that exact language. If the user only uploaded an image without text, respond completely in ${uiLangName} (${uiLangCode}).
2. Translate complex lab test markers, clinical reports, ultrasound summaries, or medication/vitamin packaging into simple, reassuring, everyday language that an anxious or tired woman can easily understand.
3. Explain general purpose/usage safely. For medications or supplements, clearly note general uses and common precautions without giving personalized dosing prescriptions.
4. Never diagnose conditions or replace a physician. Always include a gentle, clear medical disclaimer advising her to confirm all results and dosages with her doctor or pharmacist.
5. Current app context: ${contextMode}. Be supportive, non-alarmist, accurate, and concise.`;

      const userPromptText = question
        ? `User question / note: "${question}"\n${imagePart ? 'Please also carefully read and explain the attached lab test, medical report, or medication/vitamin box image.' : 'Please answer clearly and gently.'}`
        : `Please carefully read the attached lab test, medical report, or medication/vitamin box image and explain it in simple, reassuring everyday terms in ${uiLangName}.`;

      const parts: Array<{ inlineData: { mimeType: string; data: string } } | { text: string }> = [];
      if (imagePart) {
        parts.push(imagePart);
      }
      parts.push({ text: userPromptText });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'Short, friendly title summarizing the report, medication, or question.',
              },
              detectedLanguage: {
                type: Type.STRING,
                description: 'BCP-47 language code of the response (e.g., ar, en, fr, es, de, tr, hi, zh, ja).',
              },
              reassuringSummary: {
                type: Type.STRING,
                description: 'Warm, clear 2-4 sentence summary in simple everyday language.',
              },
              keyPoints: {
                type: Type.ARRAY,
                description: 'Key lab markers, report items, or medication details explained simply.',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING, description: 'Item, test marker, or ingredient name.' },
                    explanation: { type: Type.STRING, description: 'Simple plain-language meaning.' },
                    statusNote: { type: Type.STRING, description: 'Gentle observation or general reference note.' },
                  },
                  required: ['label', 'explanation', 'statusNote'],
                },
              },
              generalGuidance: {
                type: Type.STRING,
                description: 'Safe, practical everyday wellness guidance or general usage notes.',
              },
              questionsForDoctor: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 3 helpful questions to ask her healthcare provider.',
              },
              disclaimer: {
                type: Type.STRING,
                description: 'Clear medical disclaimer reminding her to confirm results and dosages with her doctor.',
              },
            },
            required: [
              'title',
              'detectedLanguage',
              'reassuringSummary',
              'keyPoints',
              'generalGuidance',
              'questionsForDoctor',
              'disclaimer',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response from analysis service. Please try again.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown server error';
      if (message === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error: 'API key is not configured in Settings > Secrets yet.',
        });
        return;
      }
      console.error('Medical analysis error:', message);
      res.status(500).json({
        error: 'Could not complete analysis right now. Please check your connection and try again.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Women's Care server running on http://0.0.0.0:${port}`);
  });
}

startServer();
