import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveServerPort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && args[i + 1]) {
      const parsed = Number(args[i + 1]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    } else if (args[i].startsWith('--port=')) {
      const parsed = Number(args[i].slice('--port='.length));
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  return Number(process.env.PORT) || 3000;
}

const PORT = resolveServerPort();
const ALLOWED_VOICES = new Set(['Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir']);
const ALLOWED_PRESETS = new Set(['auto', 'kitty', 'fairy', 'buddy']);

// Playful, sparkling Pixar / Disney animated cartoon character voices crafted specifically for a 7-year-old girl!
const PRESET_VOICE_PROFILES: Record<string, { voice: string; style: string }> = {
  kitty: {
    voice: 'Zephyr',
    style:
      'Adorable, sparkling, high-spirited young animated cartoon kitty heroine from a Pixar kids movie! Sweet bright youthful pitch, playful musical intonation, warm giggling charm, and super fun storytelling energy for a 7-year-old girl—never adult, flat, or textbook-like.',
  },
  fairy: {
    voice: 'Kore',
    style:
      'Magical, sweet, bubbly Disney fairytale princess-cat voice! Cheerful musical sparkle, warm enchanted wonder, clear kid-friendly rhythm, and joyful animated excitement—never monotone or formal.',
  },
  buddy: {
    voice: 'Puck',
    style:
      'Super fun, bouncy, goofy Pixar cartoon adventure buddy! Lively expressive animated voice acting, playful comic surprise, bright smiling energy, and joyful cheering for a 7-year-old best friend.',
  },
};

const CAT_VOICE_PROFILES: Record<string, { voice: string; style: string }> = {
  brightheart: {
    voice: 'Zephyr',
    style:
      'Adorable, sparkling, sweet young animated cartoon kitty heroine from a Pixar movie chatting with her 7-year-old best friend Jessica! Bright youthful pitch, musical cheerful melody, playful giggling charm, and cozy storybook warmth—never stiff, adult, or announcer-like.',
  },
  cloudtail: {
    voice: 'Puck',
    style:
      'Fluffy, bouncy, super-cheerful young cartoon kitty buddy from a kids animated movie! Playful humor, bright sparkling excitement, and expressive cartoon energy.',
  },
  firestar: {
    voice: 'Puck',
    style:
      'Energetic, heroic, super-fun young cartoon adventure cat from a Pixar animated movie! Bouncy expressive intonation, bright smiling sparkle, playful comic timing, and joyful cheering for a 7-year-old.',
  },
  jayfeather: {
    voice: 'Puck',
    style:
      'Clever, playful young animated cartoon cat detective sharing secret magical clues with a 7-year-old! Lively curious intonation and charming storybook rhythm.',
  },
  silverstream: {
    voice: 'Zephyr',
    style:
      'Magical, bubbly, sweet animated fairytale princess-cat from a Disney cartoon! Sparkling melodic youthful voice, dreamy gentle wonder, and cheerful warmth for a 7-year-old girl.',
  },
  squirrelflight: {
    voice: 'Kore',
    style:
      'Spirited, peppy, super-bubbly young cartoon heroine bouncing with joyful Pixar-movie energy! Bright musical voice and playful animated excitement.',
  },
  leafpool: {
    voice: 'Kore',
    style:
      'Sweet, cheerful, bubbly animated woodland fairy-cat friend from a kids cartoon! Clear musical youthful tone, cozy playful humor, and warm smiling storytelling.',
  },
  graystripe: {
    voice: 'Puck',
    style:
      'Funny, goofy, lovable Pixar cartoon best-friend cat sharing exciting secret clues! Playful animated reactions, bouncy cheerful rhythm, and warm comic giggles.',
  },
  bluestar: {
    voice: 'Kore',
    style:
      'Enchanting, warm, sparkling Disney storybook queen-cat telling magical StarClan tales to a 7-year-old! Melodic gentle animated warmth—never stiff.',
  },
  sandstorm: {
    voice: 'Kore',
    style:
      'Peppy, sunny, bright young cartoon adventurer from an animated kids movie! Upbeat musical melody, cheerful high-energy encouragement, and sparkling charm.',
  },
  ravenpaw: {
    voice: 'Puck',
    style:
      'Cute, shy-but-excited young cartoon scout kitty sharing neat secret discoveries with a 7-year-old! Sweet expressive animated tone.',
  },
  spottedleaf: {
    voice: 'Zephyr',
    style:
      'Sweet, magical, shimmering fairytale star-cat voice from an animated movie! Soft musical youthful sparkle and gentle loving warmth.',
  },
  cinderpelt: {
    voice: 'Kore',
    style:
      'Super bubbly, giggly, optimistic young cartoon best-friend cat cheering on a 7-year-old with lively Pixar animation energy!',
  },
  brambleclaw: {
    voice: 'Puck',
    style:
      'Friendly, brave, cheerful cartoon adventure big-brother cat guiding a 7-year-old with warm bouncy animated enthusiasm.',
  },
  hollyleaf: {
    voice: 'Kore',
    style:
      'Bright, crisp, peppy young cartoon heroine explaining fun math secrets with sparkling animated clarity and cheerful pride.',
  },
  lionblaze: {
    voice: 'Puck',
    style:
      'Bold, joyful, bouncy golden cartoon champion cat cheering excitedly for a 7-year-old best friend with bright animated energy!',
  },
  dovewing: {
    voice: 'Zephyr',
    style:
      'Sweet, dreamy, bubbly young animated sister-cat sharing sparkling meadow clues with musical fairytale warmth.',
  },
  ivypool: {
    voice: 'Kore',
    style:
      'Fearless, playful, peppy cartoon scout heroine helping a 7-year-old outsmart sneaky traps with bright upbeat animated flair!',
  },
  crowfeather: {
    voice: 'Puck',
    style:
      'Swift, cool, friendly animated WindClan cartoon cat sharing fast clever shortcuts with lively playful rhythm.',
  },
  yellowfang: {
    voice: 'Kore',
    style:
      'Playful, warmhearted, funny cartoon grandma-cat sharing cozy clever secrets with affectionate animated humor.',
  },
  alderheart: {
    voice: 'Puck',
    style:
      'Kind, gentle, cute young cartoon medicine-cat friend encouraging a 7-year-old with sweet smiling animated warmth.',
  },
  tallstar: {
    voice: 'Puck',
    style:
      'Warm, cheerful, heroic animated storybook leader cat sharing joyful WindClan adventures with clear musical cadence.',
  },
  mistystar: {
    voice: 'Zephyr',
    style:
      'Graceful, sparkling, sweet animated RiverClan fairy-cat chatting warmly with a 7-year-old in a bright storybook voice.',
  },
  crookedstar: {
    voice: 'Puck',
    style:
      'Big-hearted, cheerful, playful cartoon hero cat cheering joyfully for a 7-year-old friend with warm animated energy.',
  },
};

// Lazily initialized v1beta client for Gemini 3.8 TTS Interactions API so startup never fails if key is absent
let cachedAudioAi: GoogleGenAI | null = null;
function getAudioAi(): GoogleGenAI {
  if (!cachedAudioAi) {
    cachedAudioAi = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAudioAi;
}

// Persistent disk + bounded memory WAV cache so repeated plays are instantaneous and never burn quota
const DISK_CACHE_DIR = path.resolve(__dirname, '.tts-cache');
try {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
} catch {
  // Ignore disk cache creation failure in read-only environments
}

const ttsCache = new Map<string, Buffer>();
const MAX_CACHE_ENTRIES = 220;

// Short cooldown per TTS model (45s) so transient per-minute RPM spikes recover rapidly without trapping users in browser TTS
const modelCooldownUntil: Record<string, number> = {
  'gemini-3.8-flash-tts': 0,
  'gemini-3.8-flash-lite-tts': 0,
};

// In-flight deduplication + gentle upstream pacer so rapid scene+prefetch calls never burst-collide
const inFlightRequests = new Map<string, Promise<Buffer | null>>();
let paceTail: Promise<void> = Promise.resolve();
let lastUpstreamCallAt = 0;

function paceUpstreamCall(): Promise<void> {
  const next = paceTail.then(async () => {
    const gap = Date.now() - lastUpstreamCallAt;
    if (gap < 650) {
      await new Promise((r) => setTimeout(r, 650 - gap));
    }
    lastUpstreamCallAt = Date.now();
  });
  paceTail = next.catch(() => {});
  return next;
}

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
      if (buf.length > 44 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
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
 * Adds lively Pixar-cartoon expressive vocal cues supported by flagship gemini-3.8-flash-tts
 */
function enrichForCartoonActing(text: string): string {
  return text
    .replace(/\bYay!/g, '<laugh> Yay!')
    .replace(/\bPurr-fect!/gi, '<laugh> Purr-fect!')
    .replace(/\bWoohoo!/gi, '<laugh> Woohoo!')
    .replace(/\bUh oh!/gi, '<gasp> Uh oh!')
    .replace(/\bWhoa!/gi, '<gasp> Whoa!')
    .replace(/\bWatch out\b/g, '<gasp> Watch out')
    .replace(/\bPop!/g, '<gasp> Pop!');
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

/**
 * Strips non-standard trailing chunks (such as C2PA provenance metadata) from
 * Gemini TTS WAV output and rebuilds a clean canonical PCM RIFF/WAVE file
 * that plays reliably on Safari, iOS/iPadOS WebKit, and all desktop browsers.
 */
function sanitizePcmWav(wavBuf: Buffer): Buffer {
  if (
    wavBuf.length < 44 ||
    wavBuf.subarray(0, 4).toString('ascii') !== 'RIFF' ||
    wavBuf.subarray(8, 12).toString('ascii') !== 'WAVE'
  ) {
    return wavBuf;
  }

  let fmtChunk: Buffer | null = null;
  let dataChunk: Buffer | null = null;
  let offset = 12;

  while (offset + 8 <= wavBuf.length) {
    const id = wavBuf.subarray(offset, offset + 4).toString('ascii');
    const size = wavBuf.readUInt32LE(offset + 4);
    const bodyStart = offset + 8;
    const bodyEnd = Math.min(wavBuf.length, bodyStart + size);

    if (id === 'fmt ' && bodyEnd - bodyStart >= 16) {
      fmtChunk = wavBuf.subarray(bodyStart, bodyEnd);
    } else if (id === 'data' && bodyEnd > bodyStart) {
      dataChunk = wavBuf.subarray(bodyStart, bodyEnd);
    }

    offset = bodyStart + size + (size % 2);
  }

  if (!fmtChunk || !dataChunk) {
    return wavBuf;
  }

  const fmtPad = fmtChunk.length % 2;
  const dataPad = dataChunk.length % 2;
  const totalSize = 12 + 8 + fmtChunk.length + fmtPad + 8 + dataChunk.length + dataPad;
  const out = Buffer.alloc(totalSize);

  let pos = 0;
  out.write('RIFF', pos, 'ascii');
  pos += 4;
  out.writeUInt32LE(totalSize - 8, pos);
  pos += 4;
  out.write('WAVE', pos, 'ascii');
  pos += 4;

  out.write('fmt ', pos, 'ascii');
  pos += 4;
  out.writeUInt32LE(fmtChunk.length, pos);
  pos += 4;
  fmtChunk.copy(out, pos);
  pos += fmtChunk.length + fmtPad;

  out.write('data', pos, 'ascii');
  pos += 4;
  out.writeUInt32LE(dataChunk.length, pos);
  pos += 4;
  dataChunk.copy(out, pos);

  return out;
}

/**
 * Generates a complete studio RIFF WAV file via the official Gemini 3.8 TTS Interactions API.
 */
async function generateWithInteractionsTts(
  model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts',
  spokenText: string,
  voiceName: string,
  style: string,
): Promise<Buffer | null> {
  await paceUpstreamCall();

  const finalText =
    model === 'gemini-3.8-flash-tts'
      ? enrichForCartoonActing(spokenText)
      : spokenText;

  const interaction = await getAudioAi().interactions.create({
    model,
    input: [
      {
        type: 'text',
        text: finalText,
        annotations: [
          {
            type: 'speech_metadata',
            style,
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [
        {
          language: 'en-US',
          voice: voiceName,
        },
      ],
    },
    store: false,
  });

  const audio = interaction.output_audio;
  if (!audio?.data) return null;
  const rawBuf = Buffer.from(audio.data, 'base64');
  if (rawBuf.length <= 44) return null;
  return sanitizePcmWav(rawBuf);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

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
      const rawPreset = typeof req.body?.voicePreset === 'string' ? req.body.voicePreset : 'auto';
      const voicePreset = ALLOWED_PRESETS.has(rawPreset) ? rawPreset : 'auto';

      const presetProfile = voicePreset !== 'auto' ? PRESET_VOICE_PROFILES[voicePreset] : undefined;
      const catProfile = CAT_VOICE_PROFILES[catId];
      const activeProfile = presetProfile ?? catProfile;

      const requestedVoice =
        typeof req.body?.voice === 'string' && ALLOWED_VOICES.has(req.body.voice)
          ? req.body.voice
          : activeProfile?.voice ?? 'Zephyr';

      const style =
        typeof req.body?.style === 'string' && req.body.style.trim().length > 0
          ? req.body.style.trim().slice(0, 260)
          : activeProfile?.style ??
            PRESET_VOICE_PROFILES.kitty.style;

      // v4 cache namespace stores Safari-sanitized canonical PCM WAVs without C2PA trailing chunks
      const cacheKey = `v4::${voicePreset}::${requestedVoice}::${catId || 'default'}::${spokenText}`;
      const cached = readCachedWav(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Accept-Ranges', 'bytes');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(cached);
        return;
      }

      let pending = inFlightRequests.get(cacheKey);
      let hitQuotaOnAll = false;
      let lastError = 'TTS generation failed';

      if (!pending) {
        pending = (async () => {
          const isCartoon = req.body?.mode === 'cartoon';
          const modelOrder: Array<'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts'> =
            isCartoon
              ? ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts']
              : ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'];

          const now = Date.now();
          let allSkippedOrQuota = true;

          for (const model of modelOrder) {
            if (now < (modelCooldownUntil[model] ?? 0)) {
              continue;
            }
            try {
              const buf = await generateWithInteractionsTts(
                model,
                spokenText,
                requestedVoice,
                style,
              );
              if (buf) {
                writeCachedWav(cacheKey, buf);
                return buf;
              }
            } catch (err) {
              lastError = err instanceof Error ? err.message : String(err);
              if (isQuotaError(err)) {
                modelCooldownUntil[model] = Date.now() + 45 * 1000;
                console.warn(`[TTS Quota] ${model} hit rate limit; trying fallback model.`);
                continue;
              }
              allSkippedOrQuota = false;
              console.error(`[TTS Error - ${model}]`, lastError);
            }
          }

          hitQuotaOnAll = allSkippedOrQuota;
          return null;
        })().finally(() => {
          inFlightRequests.delete(cacheKey);
        });
        inFlightRequests.set(cacheKey, pending);
      }

      const wavBuffer = await pending;

      if (!wavBuffer) {
        if (hitQuotaOnAll) {
          res.status(429).json({
            error: 'Gemini TTS rate limit reached briefly.',
            quotaExceeded: true,
          });
          return;
        }
        res.status(502).json({ error: lastError });
        return;
      }

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Accept-Ranges', 'bytes');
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
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : undefined,
        watch: hmrDisabled ? null : undefined,
      },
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
