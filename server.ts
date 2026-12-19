import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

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
const ALLOWED_PRESETS = new Set(['auto', 'kitty', 'fairy', 'buddy']);

interface NeuralCartoonProfile {
  edgeVoice: string;
  pitch: string;
  rate: string;
  geminiVoice: string;
  geminiStyle: string;
}

// Unlimited, super-expressive neural kid & cartoon character voices!
// Uses real child voices (en-US-AnaNeural, en-GB-MaisieNeural) + cheerful animated character voices
// with native Safari-friendly MP3 output and ZERO 10/day Free-Tier quota limits.
const PRESET_PROFILES: Record<string, NeuralCartoonProfile> = {
  kitty: {
    edgeVoice: 'en-US-AnaNeural',
    pitch: '+6Hz',
    rate: '+3%',
    geminiVoice: 'Zephyr',
    geminiStyle:
      'Adorable, sparkling young animated cartoon kitty heroine chatting happily with a 7-year-old best friend.',
  },
  fairy: {
    edgeVoice: 'en-GB-MaisieNeural',
    pitch: '+4Hz',
    rate: '+1%',
    geminiVoice: 'Kore',
    geminiStyle:
      'Magical, sweet, bubbly fairytale princess-cat voice with cheerful musical sparkle for a 7-year-old girl.',
  },
  buddy: {
    edgeVoice: 'en-US-GuyNeural',
    pitch: '+20Hz',
    rate: '+6%',
    geminiVoice: 'Puck',
    geminiStyle:
      'Super fun, bouncy, goofy Pixar cartoon adventure buddy cheering enthusiastically for a 7-year-old.',
  },
};

const CAT_PROFILES: Record<string, NeuralCartoonProfile> = {
  brightheart: {
    edgeVoice: 'en-US-AnaNeural',
    pitch: '+6Hz',
    rate: '+3%',
    geminiVoice: 'Zephyr',
    geminiStyle: 'Adorable, sparkling sweet young animated cartoon kitty heroine.',
  },
  cloudtail: {
    edgeVoice: 'en-US-GuyNeural',
    pitch: '+22Hz',
    rate: '+6%',
    geminiVoice: 'Puck',
    geminiStyle: 'Fluffy, bouncy, super-cheerful young cartoon kitty buddy.',
  },
  firestar: {
    edgeVoice: 'en-US-AndrewNeural',
    pitch: '+18Hz',
    rate: '+5%',
    geminiVoice: 'Puck',
    geminiStyle: 'Energetic, heroic, super-fun young cartoon adventure cat.',
  },
  graystripe: {
    edgeVoice: 'en-US-GuyNeural',
    pitch: '+16Hz',
    rate: '+4%',
    geminiVoice: 'Puck',
    geminiStyle: 'Funny, goofy, lovable Pixar cartoon best-friend cat.',
  },
  sandstorm: {
    edgeVoice: 'en-US-JennyNeural',
    pitch: '+14Hz',
    rate: '+5%',
    geminiVoice: 'Kore',
    geminiStyle: 'Peppy, sunny, bright young cartoon adventurer.',
  },
  silverstream: {
    edgeVoice: 'en-GB-MaisieNeural',
    pitch: '+5Hz',
    rate: '+1%',
    geminiVoice: 'Zephyr',
    geminiStyle: 'Magical, bubbly, sweet animated fairytale princess-cat.',
  },
  leafpool: {
    edgeVoice: 'en-GB-MaisieNeural',
    pitch: '+2Hz',
    rate: '+3%',
    geminiVoice: 'Kore',
    geminiStyle: 'Sweet, cheerful, bubbly animated woodland fairy-cat friend.',
  },
  squirrelflight: {
    edgeVoice: 'en-US-AnaNeural',
    pitch: '+10Hz',
    rate: '+7%',
    geminiVoice: 'Kore',
    geminiStyle: 'Spirited, peppy, super-bubbly young cartoon heroine.',
  },
  ravenpaw: {
    edgeVoice: 'en-US-ChristopherNeural',
    pitch: '+20Hz',
    rate: '+4%',
    geminiVoice: 'Puck',
    geminiStyle: 'Cute, excited young cartoon scout kitty.',
  },
  bluestar: {
    edgeVoice: 'en-GB-LibbyNeural',
    pitch: '+6Hz',
    rate: '+0%',
    geminiVoice: 'Kore',
    geminiStyle: 'Enchanting, warm, sparkling Disney storybook queen-cat.',
  },
  jayfeather: {
    edgeVoice: 'en-US-AndrewNeural',
    pitch: '+14Hz',
    rate: '+3%',
    geminiVoice: 'Puck',
    geminiStyle: 'Clever, playful young animated cartoon cat detective.',
  },
  spottedleaf: {
    edgeVoice: 'en-GB-MaisieNeural',
    pitch: '+7Hz',
    rate: '+0%',
    geminiVoice: 'Zephyr',
    geminiStyle: 'Sweet, magical, shimmering fairytale star-cat.',
  },
  cinderpelt: {
    edgeVoice: 'en-US-AnaNeural',
    pitch: '+8Hz',
    rate: '+5%',
    geminiVoice: 'Kore',
    geminiStyle: 'Super bubbly, giggly, optimistic young cartoon best-friend cat.',
  },
  brambleclaw: {
    edgeVoice: 'en-US-GuyNeural',
    pitch: '+14Hz',
    rate: '+4%',
    geminiVoice: 'Puck',
    geminiStyle: 'Friendly, brave, cheerful cartoon adventure big-brother cat.',
  },
  hollyleaf: {
    edgeVoice: 'en-US-AriaNeural',
    pitch: '+14Hz',
    rate: '+5%',
    geminiVoice: 'Kore',
    geminiStyle: 'Bright, crisp, peppy young cartoon heroine.',
  },
  lionblaze: {
    edgeVoice: 'en-US-AndrewNeural',
    pitch: '+20Hz',
    rate: '+6%',
    geminiVoice: 'Puck',
    geminiStyle: 'Bold, joyful, bouncy golden cartoon champion cat.',
  },
  dovewing: {
    edgeVoice: 'en-US-AnaNeural',
    pitch: '+4Hz',
    rate: '+2%',
    geminiVoice: 'Zephyr',
    geminiStyle: 'Sweet, dreamy, bubbly young animated sister-cat.',
  },
  ivypool: {
    edgeVoice: 'en-US-JennyNeural',
    pitch: '+12Hz',
    rate: '+6%',
    geminiVoice: 'Kore',
    geminiStyle: 'Fearless, playful, peppy cartoon scout heroine.',
  },
  crowfeather: {
    edgeVoice: 'en-GB-RyanNeural',
    pitch: '+18Hz',
    rate: '+5%',
    geminiVoice: 'Puck',
    geminiStyle: 'Swift, cool, friendly animated WindClan cartoon cat.',
  },
  yellowfang: {
    edgeVoice: 'en-AU-NatashaNeural',
    pitch: '+6Hz',
    rate: '+2%',
    geminiVoice: 'Kore',
    geminiStyle: 'Playful, warmhearted, funny cartoon mentor cat.',
  },
  alderheart: {
    edgeVoice: 'en-US-ChristopherNeural',
    pitch: '+18Hz',
    rate: '+2%',
    geminiVoice: 'Puck',
    geminiStyle: 'Kind, gentle, cute young cartoon medicine-cat friend.',
  },
  tallstar: {
    edgeVoice: 'en-GB-RyanNeural',
    pitch: '+14Hz',
    rate: '+3%',
    geminiVoice: 'Puck',
    geminiStyle: 'Warm, cheerful, heroic animated storybook leader cat.',
  },
  mistystar: {
    edgeVoice: 'en-GB-MaisieNeural',
    pitch: '+3Hz',
    rate: '+2%',
    geminiVoice: 'Zephyr',
    geminiStyle: 'Graceful, sparkling, sweet animated RiverClan fairy-cat.',
  },
  crookedstar: {
    edgeVoice: 'en-US-GuyNeural',
    pitch: '+15Hz',
    rate: '+4%',
    geminiVoice: 'Puck',
    geminiStyle: 'Big-hearted, cheerful, playful cartoon hero cat.',
  },
};

// Lazily initialized Gemini v1beta client used strictly as secondary backup
let cachedAudioAi: GoogleGenAI | null = null;
function getAudioAi(): GoogleGenAI {
  if (!cachedAudioAi) {
    cachedAudioAi = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAudioAi;
}

interface CachedAudio {
  buffer: Buffer;
  contentType: 'audio/mpeg' | 'audio/wav';
}

// Persistent disk + bounded memory cache for instant zero-latency replay across all devices
const DISK_CACHE_DIR = path.resolve(__dirname, '.tts-cache');
try {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
} catch {
  // Ignore disk cache creation failure in read-only environments
}

const ttsCache = new Map<string, CachedAudio>();
const MAX_CACHE_ENTRIES = 320;
const inFlightRequests = new Map<string, Promise<CachedAudio | null>>();

let geminiCooldownUntil = 0;

function cacheSet(key: string, value: CachedAudio) {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

function getDiskCachePath(cacheKey: string, ext: 'mp3' | 'wav'): string {
  const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
  return path.join(DISK_CACHE_DIR, `${hash}.${ext}`);
}

function readCachedAudio(cacheKey: string): CachedAudio | null {
  const mem = ttsCache.get(cacheKey);
  if (mem) return mem;
  try {
    const mp3Path = getDiskCachePath(cacheKey, 'mp3');
    if (fs.existsSync(mp3Path)) {
      const buf = fs.readFileSync(mp3Path);
      if (buf.length > 512) {
        const entry: CachedAudio = { buffer: buf, contentType: 'audio/mpeg' };
        cacheSet(cacheKey, entry);
        return entry;
      }
    }
    const wavPath = getDiskCachePath(cacheKey, 'wav');
    if (fs.existsSync(wavPath)) {
      const buf = fs.readFileSync(wavPath);
      if (buf.length > 44 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
        const entry: CachedAudio = { buffer: buf, contentType: 'audio/wav' };
        cacheSet(cacheKey, entry);
        return entry;
      }
    }
  } catch {
    // Ignore disk read error
  }
  return null;
}

function writeCachedAudio(cacheKey: string, entry: CachedAudio) {
  cacheSet(cacheKey, entry);
  try {
    const ext = entry.contentType === 'audio/mpeg' ? 'mp3' : 'wav';
    fs.writeFileSync(getDiskCachePath(cacheKey, ext), entry.buffer);
  } catch {
    // Ignore disk write error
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

function escapeXmlForSsml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Primary engine: Unlimited neural cartoon/child voices streaming native Safari-friendly MP3!
 */
async function generateWithEdgeNeuralMp3(
  spokenText: string,
  profile: NeuralCartoonProfile,
): Promise<Buffer | null> {
  const tts = new MsEdgeTTS();
  try {
    await tts.setMetadata(
      profile.edgeVoice,
      OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3,
    );
    const { audioStream } = tts.toStream(escapeXmlForSsml(spokenText), {
      pitch: profile.pitch,
      rate: profile.rate,
    });

    const chunks: Buffer[] = [];
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Edge TTS timed out'));
      }, 9000);
      audioStream.on('data', (chunk: Buffer) => {
        chunks.push(chunk);
      });
      audioStream.on('end', () => {
        clearTimeout(timeout);
        resolve();
      });
      audioStream.on('error', (err: Error) => {
        clearTimeout(timeout);
        reject(err);
      });
    });

    const mp3Buf = Buffer.concat(chunks);
    return mp3Buf.length > 512 ? mp3Buf : null;
  } finally {
    try {
      tts.close();
    } catch {
      // Ignore close error
    }
  }
}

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

  if (!fmtChunk || !dataChunk) return wavBuf;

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
 * Secondary backup engine: Gemini 3.8 TTS Interactions API (used only if Edge Neural fails).
 */
async function generateWithGeminiBackupWav(
  spokenText: string,
  profile: NeuralCartoonProfile,
): Promise<Buffer | null> {
  if (!process.env.GEMINI_API_KEY || Date.now() < geminiCooldownUntil) {
    return null;
  }

  try {
    const interaction = await getAudioAi().interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: spokenText,
          annotations: [{ type: 'speech_metadata', style: profile.geminiStyle }],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ language: 'en-US', voice: profile.geminiVoice }],
      },
      store: false,
    });
    const data = interaction.output_audio?.data;
    if (!data) return null;
    const rawBuf = Buffer.from(data, 'base64');
    return rawBuf.length > 44 ? sanitizePcmWav(rawBuf) : null;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('429') || msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED')) {
      geminiCooldownUntil = Date.now() + 5 * 60 * 1000;
    }
    return null;
  }
}

async function resolveTtsAudio(
  rawText: string,
  catId: string,
  rawPreset: string,
): Promise<CachedAudio | null> {
  const spokenText = normalizeForSpeech(rawText);
  const voicePreset = ALLOWED_PRESETS.has(rawPreset) ? rawPreset : 'auto';
  const profile =
    (voicePreset !== 'auto' ? PRESET_PROFILES[voicePreset] : undefined) ??
    CAT_PROFILES[catId] ??
    PRESET_PROFILES.kitty;

  const cacheKey = `v5-mp3::${voicePreset}::${profile.edgeVoice}::${profile.pitch}::${profile.rate}::${spokenText}`;
  const cached = readCachedAudio(cacheKey);
  if (cached) return cached;

  let pending = inFlightRequests.get(cacheKey);
  if (!pending) {
    pending = (async (): Promise<CachedAudio | null> => {
      // 1. Primary: Unlimited Neural Kid/Cartoon MP3 (fast, zero daily cap, 100% Safari native)
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const mp3Buf = await generateWithEdgeNeuralMp3(spokenText, profile);
          if (mp3Buf) {
            const entry: CachedAudio = { buffer: mp3Buf, contentType: 'audio/mpeg' };
            writeCachedAudio(cacheKey, entry);
            return entry;
          }
        } catch (err) {
          console.warn(
            `[Edge TTS attempt ${attempt + 1}]`,
            err instanceof Error ? err.message : String(err),
          );
        }
      }

      // 2. Backup: Gemini 3.8 TTS WAV
      const wavBuf = await generateWithGeminiBackupWav(spokenText, profile);
      if (wavBuf) {
        const entry: CachedAudio = { buffer: wavBuf, contentType: 'audio/wav' };
        writeCachedAudio(cacheKey, entry);
        return entry;
      }

      return null;
    })().finally(() => {
      inFlightRequests.delete(cacheKey);
    });
    inFlightRequests.set(cacheKey, pending);
  }

  return pending;
}

function sendAudioResponse(res: express.Response, audio: CachedAudio) {
  res.setHeader('Content-Type', audio.contentType);
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Content-Length', String(audio.buffer.length));
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(audio.buffer);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // GET /api/tts lets Safari <audio src="/api/tts?..."> play native HTTP MP3 directly with zero Blob quirks!
  app.get('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.query.text === 'string' ? req.query.text.trim() : '';
      if (!rawText || rawText.length > 700) {
        res.status(400).json({ error: 'Text must be between 1 and 700 characters.' });
        return;
      }
      const catId = typeof req.query.catId === 'string' ? req.query.catId : '';
      const rawPreset = typeof req.query.voicePreset === 'string' ? req.query.voicePreset : 'auto';
      const audio = await resolveTtsAudio(rawText, catId, rawPreset);
      if (!audio) {
        res.status(503).json({ error: 'TTS temporarily unavailable' });
        return;
      }
      sendAudioResponse(res, audio);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'TTS generation failed';
      console.error('[TTS GET Error]', message);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      if (!rawText || rawText.length > 700) {
        res.status(400).json({ error: 'Text must be between 1 and 700 characters.' });
        return;
      }
      const catId = typeof req.body?.catId === 'string' ? req.body.catId : '';
      const rawPreset = typeof req.body?.voicePreset === 'string' ? req.body.voicePreset : 'auto';
      const audio = await resolveTtsAudio(rawText, catId, rawPreset);
      if (!audio) {
        res.status(503).json({ error: 'TTS temporarily unavailable' });
        return;
      }
      sendAudioResponse(res, audio);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'TTS generation failed';
      console.error('[TTS POST Error]', message);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    app.use(
      '/assets',
      express.static(path.resolve(__dirname, 'public/assets'), {
        maxAge: '1d',
        acceptRanges: true,
      }),
    );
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
