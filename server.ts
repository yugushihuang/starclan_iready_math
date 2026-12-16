import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_VOICES = new Set(['Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir']);

// Dedicated v1beta client required for Gemini 3.8 TTS speechMetadata/speechConfig
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Persistent disk + bounded memory WAV cache so repeated plays never consume API quota
const DISK_CACHE_DIR = path.resolve(__dirname, '.tts-cache');
try {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
} catch {
  // Ignore disk cache creation failure in read-only environments
}

const ttsCache = new Map<string, Buffer>();
const MAX_CACHE_ENTRIES = 160;
let quotaBlockedUntil = 0;

function cacheSet(key: string, value: Buffer) {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

function getDiskCachePath(cacheKey: string): string {
  const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
  return path.join(DISK_CACHE_DIR, `${hash}.wav`);
}

function readCachedWav(cacheKey: string): Buffer | null {
  const mem = ttsCache.get(cacheKey);
  if (mem) return mem;
  try {
    const diskPath = getDiskCachePath(cacheKey);
    if (fs.existsSync(diskPath)) {
      const buf = fs.readFileSync(diskPath);
      if (buf.length > 44) {
        cacheSet(cacheKey, buf);
        return buf;
      }
    }
  } catch {
    // Ignore disk read failure
  }
  return null;
}

function writeCachedWav(cacheKey: string, buf: Buffer) {
  cacheSet(cacheKey, buf);
  try {
    fs.writeFileSync(getDiskCachePath(cacheKey), buf);
  } catch {
    // Ignore disk write failure
  }
}

function normalizeForSpeech(input: string): string {
  return input
    .replace(/\bi-Ready\b/gi, 'eye ready')
    .replace(/(\d+)\s*×\s*(\d+)/g, '$1 times $2')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/−/g, ' minus ')
    .replace(/→/g, ', so ')
    .replace(/(\d+)\s*°\s*F\b/gi, '$1 degrees Fahrenheit')
    .replace(/(\d+)\s*°/g, '$1 degrees')
    .replace(/(\d+)\s*¢/g, '$1 cents')
    .replace(/\+(\d+)/g, 'plus $1')
    .replace(/\s*=\s*\?/g, ' equals question mark')
    .replace(/(\d+)\s*=\s*(\d+)/g, '$1 equals $2')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('Quota exceeded') ||
    msg.includes('quota')
  );
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      if (!rawText || rawText.length > 700) {
        res.status(400).json({ error: 'Text must be between 1 and 700 characters.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
          quotaExceeded: true,
        });
        return;
      }

      const spokenText = normalizeForSpeech(rawText);

      const requestedVoice =
        typeof req.body?.voice === 'string' && ALLOWED_VOICES.has(req.body.voice)
          ? req.body.voice
          : 'Zephyr';

      const style =
        typeof req.body?.style === 'string' && req.body.style.trim().length > 0
          ? req.body.style.trim().slice(0, 180)
          : 'Warm, cheerful, upbeat American English children’s teacher speaking clearly and naturally to a 7-year-old girl.';

      const cacheKey = `${requestedVoice}::${style}::${spokenText}`;
      const cached = readCachedWav(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(cached);
        return;
      }

      // If daily quota was recently hit, immediately inform client without stalling
      if (Date.now() < quotaBlockedUntil) {
        res.status(429).json({
          error: 'Daily Gemini TTS quota reached.',
          quotaExceeded: true,
        });
        return;
      }

      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: spokenText,
                speechMetadata: { style },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: requestedVoice },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({ error: 'TTS model returned empty audio data.' });
        return;
      }

      const wavBuffer = Buffer.from(base64Audio, 'base64');
      writeCachedWav(cacheKey, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(wavBuffer);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'TTS generation failed';
      if (isQuotaError(err)) {
        // Cool down for 10 minutes so client switches immediately with zero stall
        quotaBlockedUntil = Date.now() + 10 * 60 * 1000;
        console.warn('[TTS Quota] Gemini TTS daily quota reached; client using English voice fallback.');
        res.status(429).json({
          error: 'Gemini TTS quota limit reached.',
          quotaExceeded: true,
        });
        return;
      }
      console.error('[TTS Error]', message);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StarClan Math server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
