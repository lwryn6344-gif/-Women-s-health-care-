import 'dotenv/config';
import express from 'express';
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

const ALLOWED_AUDIO_MIME_TYPES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/m4a',
  'audio/mpeg',
  'audio/mp3',
  'audio/ogg',
  'audio/wav',
  'audio/aac',
  'audio/flac',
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
        audioBase64?: unknown;
        audioMimeType?: unknown;
        question?: unknown;
        symptoms?: unknown;
        otherSymptom?: unknown;
        duration?: unknown;
        severity?: unknown;
        medications?: unknown;
        uiLanguage?: unknown;
        contextMode?: unknown;
        topicFocus?: unknown;
        cyclePhaseTiming?: unknown;
        cycleDayInfo?: unknown;
        pregnancyInfo?: unknown;
      };

      const question =
        typeof body.question === 'string' ? body.question.trim().slice(0, 2000) : '';
      const otherSymptom =
        typeof body.otherSymptom === 'string'
          ? body.otherSymptom.trim().slice(0, 500)
          : '';
      const duration =
        typeof body.duration === 'string' ? body.duration.trim().slice(0, 120) : '';
      const severity =
        typeof body.severity === 'string' ? body.severity.trim().slice(0, 120) : '';
      const medications =
        typeof body.medications === 'string'
          ? body.medications.trim().slice(0, 500)
          : '';
      const topicFocus =
        typeof body.topicFocus === 'string' ? body.topicFocus.trim().slice(0, 60) : '';
      const cyclePhaseTiming =
        typeof body.cyclePhaseTiming === 'string'
          ? body.cyclePhaseTiming.trim().slice(0, 100)
          : '';
      const cycleDayInfo =
        typeof body.cycleDayInfo === 'string'
          ? body.cycleDayInfo.trim().slice(0, 120)
          : '';
      const pregnancyInfo =
        typeof body.pregnancyInfo === 'string'
          ? body.pregnancyInfo.trim().slice(0, 150)
          : '';
      const symptomsList = Array.isArray(body.symptoms)
        ? body.symptoms
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .map((s) => s.trim().slice(0, 100))
        : [];

      const uiLangCode =
        typeof body.uiLanguage === 'string'
          ? body.uiLanguage.trim().slice(0, 10)
          : 'ar';
      const uiLangName = LANGUAGE_NAMES[uiLangCode] || uiLangCode || 'Arabic';
      const contextMode =
        typeof body.contextMode === 'string' ? body.contextMode : 'general';

      let imagePart: { inlineData: { mimeType: string; data: string } } | null = null;
      let audioPart: { inlineData: { mimeType: string; data: string } } | null = null;

      if (typeof body.imageBase64 === 'string' && body.imageBase64.trim().length > 0) {
        const rawMime =
          typeof body.mimeType === 'string'
            ? body.mimeType.toLowerCase().trim()
            : 'image/jpeg';
        const normalizedMime = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
        if (!ALLOWED_IMAGE_MIME_TYPES.has(normalizedMime)) {
          res.status(400).json({
            error: 'Unsupported image format. Please upload JPG, PNG, or WebP.',
          });
          return;
        }
        const cleanedBase64 = body.imageBase64.replace(
          /^data:image\/[a-zA-Z0-9+.-]+;base64,/,
          ''
        );
        if (cleanedBase64.length > 14_000_000) {
          res.status(400).json({
            error: 'Image file is too large. Please upload an image under 10 MB.',
          });
          return;
        }
        imagePart = {
          inlineData: {
            mimeType: normalizedMime,
            data: cleanedBase64,
          },
        };
      }

      if (typeof body.audioBase64 === 'string' && body.audioBase64.trim().length > 0) {
        const rawAudioMime =
          typeof body.audioMimeType === 'string'
            ? body.audioMimeType.toLowerCase().split(';')[0].trim()
            : 'audio/webm';
        const normalizedAudioMime =
          rawAudioMime === 'audio/x-m4a' ? 'audio/mp4' : rawAudioMime;
        if (!ALLOWED_AUDIO_MIME_TYPES.has(normalizedAudioMime)) {
          res.status(400).json({
            error: 'Unsupported audio format. Please record again or type your question.',
          });
          return;
        }
        const cleanedAudio = body.audioBase64.replace(
          /^data:audio\/[a-zA-Z0-9+.-]+(?:;[^;]+)*;base64,/,
          ''
        );
        if (cleanedAudio.length > 14_000_000) {
          res.status(400).json({
            error: 'Voice recording is too long. Please keep it concise.',
          });
          return;
        }
        audioPart = {
          inlineData: {
            mimeType: normalizedAudioMime,
            data: cleanedAudio,
          },
        };
      }

      const hasSymptomInput =
        symptomsList.length > 0 || otherSymptom.length > 0 || medications.length > 0;

      if (!imagePart && !audioPart && !question && !hasSymptomInput) {
        res.status(400).json({
          error:
            'Please record a voice note, type your question, select a symptom, or upload a medical photo.',
        });
        return;
      }

      const ai = getGeminiClient();

      const systemInstruction = `You are a warm, calm, compassionate women's health & medical literacy guide inside the "Women's Care | العناية بالمرأة" app.
Your role:
1. Language rule (CRITICAL): Listen carefully to any attached voice recording or read the user's typed text. If the user wrote or spoke in ANY world language/dialect (e.g., Arabic, English, French, etc.), you MUST respond completely (every JSON field) in clear, easy-to-understand ${uiLangName} (or the exact language they spoke/wrote). If no free text or speech language was clear, respond completely in ${uiLangName} (${uiLangCode}).
2. Direct, Clear & Accurate Medical Answer Rule: Answer the user's EXACT symptom, lab report, or question directly and understandably—never vague fluff. Explain the real medical & physiological mechanism behind WHY that exact symptom happens during the menstrual cycle (before, during, or after), during pregnancy (by trimester/week), or in a lab report/medication, in plain everyday terms anyone can grasp.
3. Organize your explanation clearly into the 3 key sections:
   - possibleCauses ("لماذا يحدث هذا؟ / الأسباب المحتملة"): Direct, accurate, easy-to-understand medical explanation of why this exact symptom happens (or what the lab/medication means).
   - homeRemedies & homeRemediesTips ("طرق التخفيف والعلاج المنزلي والتغذية"): Safe, practical nutrition, hydration, herbal/warmth comfort, and home relief tips tailored to the symptom and cycle/pregnancy timing.
   - whenToSeeDoctor & warningSigns ("متى يجب استشارة الطبيب؟"): Clear red-flag warning signs that require seeing a doctor, plus a brief reassuring medical disclaimer.
4. Never diagnose conditions or prescribe medication doses. Always advise confirming results, symptoms, and dosages with a qualified doctor or pharmacist.
5. Current app context: ${contextMode}${topicFocus ? ` (focus: ${topicFocus})` : ''}. Be empathetic, direct, medically accurate, and easy to understand.`;

      const structuredSummaryLines: string[] = [];
      if (topicFocus) {
        structuredSummaryLines.push(`Medical topic focus: ${topicFocus}`);
      }
      if (cyclePhaseTiming) {
        structuredSummaryLines.push(`Menstrual timing relative to period: ${cyclePhaseTiming}`);
      }
      if (cycleDayInfo) {
        structuredSummaryLines.push(`Cycle tracking context: ${cycleDayInfo}`);
      }
      if (pregnancyInfo) {
        structuredSummaryLines.push(`Pregnancy tracking context: ${pregnancyInfo}`);
      }
      if (symptomsList.length > 0) {
        structuredSummaryLines.push(`Selected symptoms: ${symptomsList.join(', ')}`);
      }
      if (otherSymptom) {
        structuredSummaryLines.push(`Other symptom described by user: ${otherSymptom}`);
      }
      if (duration) {
        structuredSummaryLines.push(`Duration: ${duration}`);
      }
      if (severity) {
        structuredSummaryLines.push(`Severity: ${severity}`);
      }
      if (medications) {
        structuredSummaryLines.push(`Current medications/vitamins: ${medications}`);
      }
      if (question) {
        structuredSummaryLines.push(`User's direct symptom question / notes: ${question}`);
      }
      if (audioPart) {
        structuredSummaryLines.push(
          'A voice recording from the user is attached. Listen carefully to her exact question or symptoms and answer directly and clearly.'
        );
      }
      if (imagePart) {
        structuredSummaryLines.push(
          'An image of a lab test, medical report, or medication/vitamin box is attached. Please read and explain it clearly.'
        );
      }

      const userPromptText =
        structuredSummaryLines.join('\n') ||
        `Please analyze the attached medical media or voice question and explain it in simple, reassuring everyday terms in ${uiLangName}.`;

      const parts: Array<
        { inlineData: { mimeType: string; data: string } } | { text: string }
      > = [];
      if (imagePart) {
        parts.push(imagePart);
      }
      if (audioPart) {
        parts.push(audioPart);
      }
      parts.push({ text: userPromptText });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description:
                  'Short, friendly title summarizing the symptoms, report, or medication.',
              },
              detectedLanguage: {
                type: Type.STRING,
                description:
                  'BCP-47 language code of the response (e.g., ar, en, fr, es, de, tr, hi, zh, ja).',
              },
              possibleCauses: {
                type: Type.STRING,
                description:
                  'Clear, reassuring explanation of possible causes (or what the lab/medication indicates) in plain everyday language.',
              },
              homeRemedies: {
                type: Type.STRING,
                description:
                  'Warm overview of safe home relief, hydration, rest, and soothing comfort steps.',
              },
              homeRemediesTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 actionable, safe home relief tips.',
              },
              whenToSeeDoctor: {
                type: Type.STRING,
                description:
                  'Clear guidance on when to consult a healthcare professional.',
              },
              warningSigns: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  '2 to 4 specific warning signs requiring medical evaluation.',
              },
              keyPoints: {
                type: Type.ARRAY,
                description:
                  'Optional key lab markers or medication ingredients if an image or medication was provided (empty array if symptom-only).',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                    statusNote: { type: Type.STRING },
                  },
                  required: ['label', 'explanation', 'statusNote'],
                },
              },
              disclaimer: {
                type: Type.STRING,
                description:
                  'Brief medical disclaimer advising confirmation with a doctor or pharmacist.',
              },
            },
            required: [
              'title',
              'detectedLanguage',
              'possibleCauses',
              'homeRemedies',
              'homeRemediesTips',
              'whenToSeeDoctor',
              'warningSigns',
              'keyPoints',
              'disclaimer',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error: 'Empty response from analysis service. Please try again.',
        });
        return;
      }

      const cleanJson = rawText.replace(/^```json\s*|\s*```$/g, '');
      const parsed = JSON.parse(cleanJson);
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
        error:
          'Could not complete analysis right now. Please check your connection and try again.',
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
