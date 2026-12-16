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

// Distinct, super-natural cartoon friend personas per canonical Warrior Cat (never stiff or announcer-like)
const CAT_VOICE_PROFILES: Record<string, { voice: string; style: string }> = {
  brightheart: {
    voice: 'Zephyr',
    style:
      'Brave, gentle, super-warm cartoon best friend chatting happily with a 7-year-old girl named Jessica. Natural smiling human rhythm, cozy storytelling warmth, genuine encouragement and playful spark—never stiff, formal, or announcer-like.',
  },
  cloudtail: {
    voice: 'Puck',
    style:
      'Cheerful, fluffy, enthusiastic cartoon buddy cheering on his best friend Jessica. Warm natural human voice, playful humor and bright energy—never stiff or announcer-like.',
  },
  firestar: {
    voice: 'Puck',
    style:
      'Playful, lively, heroic cartoon buddy chatting casually with a 7-year-old best friend. Natural relaxed human rhythm, bright smile, genuine curiosity and excitement—never stiff, formal, or announcer-like.',
  },
  jayfeather: {
    voice: 'Charon',
    style:
      'Clever, calm, friendly older-brother storyteller sharing smart secret math clues with a 7-year-old. Warm conversational human cadence—never robotic.',
  },
  silverstream: {
    voice: 'Zephyr',
    style:
      'Gentle, bubbly, super-warm older sister telling a magical river story to a 7-year-old. Soft smiling human tone, relaxed conversational flow, affectionate and natural—never robotic or teacher-like.',
  },
  squirrelflight: {
    voice: 'Kore',
    style:
      'Spirited, upbeat, bubbly cartoon heroine bouncing with joyful energy while explaining fun math tricks to a 7-year-old. Expressive natural human voice—never stiff.',
  },
  leafpool: {
    voice: 'Kore',
    style:
      'Cozy, cheerful, warmhearted medicine-cat friend sharing fun woodland secrets with a 7-year-old. Relaxed everyday human cadence, natural warmth and gentle humor—never formal.',
  },
  graystripe: {
    voice: 'Puck',
    style:
      'Funny, warm, loyal cartoon explorer sharing exciting hidden clues with a 7-year-old. Expressive natural human inflection, lively pauses, warm and approachable—never monotone.',
  },
  bluestar: {
    voice: 'Kore',
    style:
      'Kind, regal, warm storybook mentor telling enchanting StarClan tales to a 7-year-old. Gentle encouraging human tone—never stiff or formal.',
  },
  sandstorm: {
    voice: 'Kore',
    style:
      'Bright, joyful, encouraging storybook heroine cheering on a 7-year-old friend. Warm authentic human energy, relaxed conversational melody—never stiff or scripted-sounding.',
  },
};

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

// Separate cooldown tracking per TTS model so we automatically failover across both quotas!
const modelCooldownUntil: Record<string, number> = {
  'gemini-3.8-flash-tts': 0,
  'gemini-3.8-flash-lite-tts': 0,
};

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

/**
 * Adds subtle natural human vocal warmth cues supported by flagship gemini-3.8-flash-tts
 */
function enrichForExpressiveTts(text: string): string {
  return text
    .replace(/\bYay!/g, '<laugh> Yay!')
    .replace(/\bUh oh!/g, '<gasp> Uh oh!')
    .replace(/\bWhoa!/g, '<gasp> Whoa!')
    .replace(/\bWatch out\b/g, '<breath> Watch out');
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

async function generateWithModel(
  model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts',
  spokenText: string,
  voiceName: string,
  style: string,
): Promise<Buffer | null> {
  const finalText =
    model === 'gemini-3.8-flash-tts'
      ? enrichForExpressiveTts(spokenText)
      : spokenText;

  const response = await ttsAi.models.generateContent({
    model,
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: finalText,
            speechMetadata: { style },
          },
        ],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) return null;
  return Buffer.from(base64Audio, 'base64');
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
      const catId = typeof req.body?.catId === 'string' ? req.body.catId : '';
      const catProfile = CAT_VOICE_PROFILES[catId];

      const requestedVoice =
        typeof req.body?.voice === 'string' && ALLOWED_VOICES.has(req.body.voice)
          ? req.body.voice
          : catProfile?.voice ?? 'Zephyr';

      const style =
        typeof req.body?.style === 'string' && req.body.style.trim().length > 0
          ? req.body.style.trim().slice(0, 220)
          : catProfile?.style ??
            'Playful, warm, relaxed human storybook friend chatting naturally with a 7-year-old girl—never stiff, formal, or robotic.';

      const cacheKey = `v2::${requestedVoice}::${catId || 'default'}::${spokenText}`;
      const cached = readCachedWav(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(cached);
        return;
      }

      // Prefer flagship expressive gemini-3.8-flash-tts for cartoon lessons,
      // and automatically failover to gemini-3.8-flash-lite-tts if one model hits daily quota!
      const isCartoon = req.body?.mode === 'cartoon';
      const modelOrder: Array<'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts'> =
        isCartoon
          ? ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts']
          : ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'];

      const now = Date.now();
      let wavBuffer: Buffer | null = null;
      let hitQuotaOnAll = true;
      let lastError = 'TTS generation failed';

      for (const model of modelOrder) {
        if (now < (modelCooldownUntil[model] ?? 0)) {
          continue;
        }
        try {
          wavBuffer = await generateWithModel(model, spokenText, requestedVoice, style);
          if (wavBuffer) {
            hitQuotaOnAll = false;
            break;
          }
        } catch (err) {
          lastError = err instanceof Error ? err.message : String(err);
          if (isQuotaError(err)) {
            modelCooldownUntil[model] = Date.now() + 10 * 60 * 1000;
            console.warn(`[TTS Quota] ${model} quota reached; trying fallback model.`);
            continue;
          }
          hitQuotaOnAll = false;
          console.error(`[TTS Error - ${model}]`, lastError);
        }
      }

      if (!wavBuffer) {
        if (hitQuotaOnAll) {
          res.status(429).json({
            error: 'Daily Gemini TTS quota reached.',
            quotaExceeded: true,
          });
          return;
        }
        res.status(502).json({ error: lastError });
        return;
      }

      writeCachedWav(cacheKey, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(wavBuffer);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'TTS generation failed';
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
