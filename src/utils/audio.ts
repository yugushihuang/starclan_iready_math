let audioCtx: AudioContext | null = null;
let activeSourceNode: AudioBufferSourceNode | null = null;
let sharedHtmlAudio: HTMLAudioElement | null = null;
let sharedHtmlAudioPrimed = false;
let activeHtmlAudioUrl: string | null = null;
let activePlayId = 0;
let chromeKeepAliveTimer: number | null = null;
let speechSafetyTimer: number | null = null;
let serverTtsCooldownUntil = 0;

// Tiny 1-sample silent PCM WAV data URI used once during a user tap to permanently unlock iOS Safari <audio>
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export type CartoonVoicePreset = 'auto' | 'kitty' | 'fairy' | 'buddy';
const VOICE_PRESET_KEY = 'starclan_cartoon_voice_preset_v1';

function readStoredVoicePreset(): CartoonVoicePreset {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(VOICE_PRESET_KEY);
    if (raw === 'auto' || raw === 'kitty' || raw === 'fairy' || raw === 'buddy') {
      return raw;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'auto';
}

let activeVoicePreset: CartoonVoicePreset = readStoredVoicePreset();

export function getCartoonVoicePreset(): CartoonVoicePreset {
  return activeVoicePreset;
}

export function setCartoonVoicePreset(preset: CartoonVoicePreset) {
  activeVoicePreset = preset;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(VOICE_PRESET_KEY, preset);
    } catch {
      // Ignore storage write errors
    }
  }
}

interface CachedRawAudio {
  buffer: ArrayBuffer;
  mimeType: string;
}

// In-memory raw MP3/WAV & decoded AudioBuffer caches for instant zero-latency replay
const rawAudioCache = new Map<string, CachedRawAudio>();
const decodedBufferCache = new Map<string, AudioBuffer>();
const inFlightFetches = new Map<string, Promise<CachedRawAudio | null>>();

// Cache detected English voices from Web Speech API
let cachedEnglishVoices: SpeechSynthesisVoice[] = [];
let preferredVoiceName: string | null = null;
let voicesInitialized = false;

const NOVELTY_VOICE_PATTERN =
  /albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|good news|grandma|grandpa|jester|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|deranged|hysterical|pipe organ|princess|espeak/i;

const PREFERRED_VOICE_PATTERNS = [
  /microsoft aria.*natural|microsoft jenny.*natural|microsoft ana.*natural/i,
  /google us english/i,
  /samantha.*enhanced|ava.*enhanced|allison.*enhanced|zoe.*enhanced/i,
  /^samantha\b|^ava\b|^allison\b|^nicky\b|^zoe\b/i,
  /aria|jenny|ana|michelle|emma|joanna|ivy|siri/i,
  /google uk english female|karen|moira|tessa|serena|martha|kate/i,
];

function scoreEnglishVoice(v: SpeechSynthesisVoice): number {
  const lang = (v.lang || '').toLowerCase();
  if (!lang.startsWith('en')) return -1000;
  if (NOVELTY_VOICE_PATTERN.test(v.name)) return -500;

  let score = 0;
  if (lang === 'en-us' || lang === 'en_us') score += 60;
  else if (lang === 'en-gb' || lang === 'en-ca' || lang === 'en-au') score += 35;
  else score += 15;

  for (let i = 0; i < PREFERRED_VOICE_PATTERNS.length; i++) {
    if (PREFERRED_VOICE_PATTERNS[i].test(v.name)) {
      score += 200 - i * 25;
      break;
    }
  }

  if (/natural|neural|online|enhanced|premium/i.test(v.name)) score += 45;
  if (v.localService === false && /google|microsoft/i.test(v.name)) score += 20;

  return score;
}

function refreshEnglishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices();
  if (!all || all.length === 0) return cachedEnglishVoices;

  const english = all
    .filter((v) => (v.lang || '').toLowerCase().startsWith('en'))
    .filter((v) => !NOVELTY_VOICE_PATTERN.test(v.name))
    .sort((a, b) => scoreEnglishVoice(b) - scoreEnglishVoice(a));

  cachedEnglishVoices =
    english.length > 0
      ? english
      : all.filter((v) => (v.lang || '').toLowerCase().startsWith('en'));

  return cachedEnglishVoices;
}

function initSpeechVoices() {
  if (voicesInitialized || typeof window === 'undefined') return;
  voicesInitialized = true;
  if ('speechSynthesis' in window) {
    refreshEnglishVoices();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        refreshEnglishVoices();
      });
    } catch {
      window.speechSynthesis.onvoiceschanged = () => {
        refreshEnglishVoices();
      };
    }
  }
  const handleGesture = () => {
    unlockAudio();
  };
  window.addEventListener('touchstart', handleGesture, { passive: true });
  window.addEventListener('touchend', handleGesture, { passive: true });
  window.addEventListener('pointerdown', handleGesture, { passive: true });
  window.addEventListener('click', handleGesture, { passive: true });
  window.addEventListener('keydown', handleGesture, { passive: true });
}

initSpeechVoices();

export function getAvailableEnglishVoices(): SpeechSynthesisVoice[] {
  return refreshEnglishVoices();
}

export function setPreferredEnglishVoice(voiceName: string | null) {
  preferredVoiceName = voiceName;
}

export function getPreferredEnglishVoiceName(): string | null {
  const list = refreshEnglishVoices();
  if (preferredVoiceName && list.some((v) => v.name === preferredVoiceName)) {
    return preferredVoiceName;
  }
  return list[0]?.name ?? null;
}

async function waitForEnglishVoice(): Promise<SpeechSynthesisVoice | null> {
  let list = refreshEnglishVoices();
  if (list.length === 0 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    await new Promise<void>((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        resolve();
      };
      const timer = window.setTimeout(done, 350);
      const check = () => {
        if (refreshEnglishVoices().length > 0) {
          window.clearTimeout(timer);
          done();
        }
      };
      window.speechSynthesis.addEventListener('voiceschanged', check, { once: true });
    });
    list = refreshEnglishVoices();
  }
  if (list.length === 0) return null;
  if (preferredVoiceName) {
    const picked = list.find((v) => v.name === preferredVoiceName);
    if (picked) return picked;
  }
  return list[0];
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

function getSharedHtmlAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedHtmlAudio) {
    const el = new Audio();
    el.preload = 'auto';
    // Prevent iOS Safari from hijacking playback into fullscreen player
    (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    el.setAttribute('playsinline', '');
    sharedHtmlAudio = el;
  }
  return sharedHtmlAudio;
}

export function unlockAudio() {
  initSpeechVoices();
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state !== 'running') {
      ctx.resume().catch(() => {});
    }
    // Synchronously start a 1-sample silent buffer inside the tap gesture — required by iOS/iPadOS Safari!
    try {
      const silent = ctx.createBuffer(1, 1, ctx.sampleRate || 44100);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Ignore unlock edge cases
    }
  }

  // Prime a single reusable <audio> element once inside the user tap so Safari allows async WAV playback later
  if (!sharedHtmlAudioPrimed) {
    const el = getSharedHtmlAudio();
    if (el && el.paused && !el.src) {
      sharedHtmlAudioPrimed = true;
      try {
        el.muted = true;
        el.src = SILENT_WAV_DATA_URI;
        const p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            el.pause();
            el.muted = false;
            el.currentTime = 0;
          }).catch(() => {
            sharedHtmlAudioPrimed = false;
            el.muted = false;
          });
        } else {
          el.muted = false;
        }
      } catch {
        sharedHtmlAudioPrimed = false;
      }
    }
  }
}

export function normalizeSpeechText(input: string): string {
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

function splitIntoSpeechChunks(text: string): string[] {
  const clean = normalizeSpeechText(text);
  if (!clean) return [];
  // Keep whole short/medium narrations intact for natural cadence; only split if long
  if (clean.length <= 240) return [clean];
  const rawSentences = clean.match(/[^.!?]+[.!?]*/g) ?? [clean];
  const chunks: string[] = [];
  let buf = '';
  for (const s of rawSentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if (!buf) {
      buf = trimmed;
    } else if (buf.length + trimmed.length + 1 <= 220) {
      buf = `${buf} ${trimmed}`;
    } else {
      chunks.push(buf);
      buf = trimmed;
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

function estimateSpeechSeconds(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2.2, Math.round((words / 2.4) * 10) / 10);
}

function playTone(
  freq: number,
  duration: number,
  startOffset = 0,
  volume = 0.08,
  type: OscillatorType = 'sine',
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSelectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.08, 0, 0.05, 'triangle');
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.16, 0, 0.08, 'sine');
  playTone(659.25, 0.18, 0.08, 0.08, 'sine');
  playTone(783.99, 0.22, 0.16, 0.08, 'sine');
  playTone(1046.5, 0.34, 0.24, 0.07, 'triangle');
}

export function playTryAgainSound(enabled: boolean) {
  if (!enabled) return;
  playTone(330, 0.14, 0, 0.06, 'sine');
  playTone(293.66, 0.2, 0.11, 0.05, 'sine');
}

export function playVictorySound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.28, idx * 0.09, 0.08, 'triangle');
  });
}

export function playSceneChime(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.12, 0, 0.035, 'sine');
  playTone(659.25, 0.16, 0.07, 0.035, 'sine');
}

function clearSpeechTimers() {
  if (chromeKeepAliveTimer !== null) {
    window.clearInterval(chromeKeepAliveTimer);
    chromeKeepAliveTimer = null;
  }
  if (speechSafetyTimer !== null) {
    window.clearTimeout(speechSafetyTimer);
    speechSafetyTimer = null;
  }
}

export function stopSpeaking() {
  activePlayId += 1;
  clearSpeechTimers();

  if (activeSourceNode) {
    try {
      activeSourceNode.onended = null;
      activeSourceNode.stop();
      activeSourceNode.disconnect();
    } catch {
      // Ignore already stopped source
    }
    activeSourceNode = null;
  }

  if (sharedHtmlAudio && sharedHtmlAudio.src !== SILENT_WAV_DATA_URI) {
    try {
      sharedHtmlAudio.onloadedmetadata = null;
      sharedHtmlAudio.onended = null;
      sharedHtmlAudio.onerror = null;
      sharedHtmlAudio.pause();
      sharedHtmlAudio.currentTime = 0;
    } catch {
      // Ignore already stopped HTML audio
    }
  }
  if (activeHtmlAudioUrl) {
    try {
      URL.revokeObjectURL(activeHtmlAudioUrl);
    } catch {
      // Ignore revoke error
    }
    activeHtmlAudioUrl = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore cancellation errors
    }
  }
}

export function isServerTtsAvailable(): boolean {
  return Date.now() >= serverTtsCooldownUntil;
}

export interface TtsVoiceOptions {
  catId?: string;
  mode?: 'cartoon' | 'question';
  voicePreset?: CartoonVoicePreset;
  staticAudioUrl?: string;
}

function buildTtsCacheKey(clean: string, options: TtsVoiceOptions): string {
  if (options.staticAudioUrl) {
    return `static::${options.staticAudioUrl}`;
  }
  const catId = options.catId ?? '';
  const mode = options.mode ?? 'question';
  const preset = options.voicePreset ?? activeVoicePreset;
  return `${preset}::${mode}::${catId}::${clean}`;
}

function isRiffWave(buf: ArrayBuffer): boolean {
  if (buf.byteLength < 44) return false;
  const view = new Uint8Array(buf, 0, 12);
  return (
    view[0] === 0x52 && // R
    view[1] === 0x49 && // I
    view[2] === 0x46 && // F
    view[3] === 0x46 && // F
    view[8] === 0x57 && // W
    view[9] === 0x41 && // A
    view[10] === 0x56 && // V
    view[11] === 0x45 // E
  );
}

function isValidMp3(buf: ArrayBuffer): boolean {
  if (buf.byteLength < 256) return false;
  const v = new Uint8Array(buf, 0, 4);
  // ID3 tag ("ID3") or MPEG frame sync (0xFF followed by 0xE0..0xFF)
  const hasId3 = v[0] === 0x49 && v[1] === 0x44 && v[2] === 0x33;
  const hasSync = v[0] === 0xff && (v[1] & 0xe0) === 0xe0;
  return hasId3 || hasSync;
}

function buildDirectTtsUrl(clean: string, options: TtsVoiceOptions = {}): string {
  const params = new URLSearchParams({
    text: clean,
    catId: options.catId ?? '',
    voicePreset: options.voicePreset ?? activeVoicePreset,
  });
  return `/api/tts?${params.toString()}`;
}

/**
 * Pure-JS PCM WAV -> Web Audio AudioBuffer decoder.
 * Completely bypasses Safari/iOS CoreAudio decodeAudioData quirks (trailing chunks, 24kHz headers, etc.).
 */
function decodePcmWavDirectly(
  ctx: AudioContext,
  arrayBuffer: ArrayBuffer,
): AudioBuffer | null {
  if (!isRiffWave(arrayBuffer)) return null;

  const dv = new DataView(arrayBuffer);
  let audioFormat = 0;
  let numChannels = 0;
  let sampleRate = 0;
  let bitsPerSample = 0;
  let dataOffset = -1;
  let dataSize = 0;

  let offset = 12;
  while (offset + 8 <= arrayBuffer.byteLength) {
    const id =
      String.fromCharCode(
        dv.getUint8(offset),
        dv.getUint8(offset + 1),
        dv.getUint8(offset + 2),
        dv.getUint8(offset + 3),
      );
    const chunkSize = dv.getUint32(offset + 4, true);
    const bodyStart = offset + 8;

    if (id === 'fmt ' && bodyStart + 16 <= arrayBuffer.byteLength) {
      audioFormat = dv.getUint16(bodyStart, true);
      numChannels = dv.getUint16(bodyStart + 2, true);
      sampleRate = dv.getUint32(bodyStart + 4, true);
      bitsPerSample = dv.getUint16(bodyStart + 14, true);
    } else if (id === 'data') {
      dataOffset = bodyStart;
      dataSize = Math.min(chunkSize, arrayBuffer.byteLength - bodyStart);
      break;
    }

    offset = bodyStart + chunkSize + (chunkSize % 2);
  }

  if (
    audioFormat !== 1 ||
    numChannels < 1 ||
    numChannels > 2 ||
    sampleRate < 8000 ||
    bitsPerSample !== 16 ||
    dataOffset < 0 ||
    dataSize < 4
  ) {
    return null;
  }

  const bytesPerFrame = numChannels * 2;
  const frameCount = Math.floor(dataSize / bytesPerFrame);
  if (frameCount <= 0) return null;

  const extractChannelFloat32 = (ch: number): Float32Array<ArrayBuffer> => {
    const samples = new Float32Array(new ArrayBuffer(frameCount * 4));
    for (let i = 0; i < frameCount; i++) {
      const bytePos = dataOffset + i * bytesPerFrame + ch * 2;
      samples[i] = dv.getInt16(bytePos, true) / 32768;
    }
    return samples;
  };

  try {
    const audioBuffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let ch = 0; ch < numChannels; ch++) {
      audioBuffer.copyToChannel(extractChannelFloat32(ch), ch);
    }
    return audioBuffer;
  } catch {
    // Fallback for any older WebKit build that rejects 24kHz buffers: linearly resample to ctx.sampleRate
    try {
      const targetRate = ctx.sampleRate || 44100;
      const targetFrames = Math.max(1, Math.round((frameCount * targetRate) / sampleRate));
      const audioBuffer = ctx.createBuffer(numChannels, targetFrames, targetRate);
      const ratio = (frameCount - 1) / Math.max(1, targetFrames - 1);
      for (let ch = 0; ch < numChannels; ch++) {
        const src = extractChannelFloat32(ch);
        const dst = audioBuffer.getChannelData(ch);
        for (let i = 0; i < targetFrames; i++) {
          const pos = i * ratio;
          const idx = Math.floor(pos);
          const frac = pos - idx;
          const s0 = src[idx] ?? 0;
          const s1 = src[Math.min(idx + 1, frameCount - 1)] ?? s0;
          dst[i] = s0 + (s1 - s0) * frac;
        }
      }
      return audioBuffer;
    } catch {
      return null;
    }
  }
}

async function fetchTtsRawAudio(
  text: string,
  options: TtsVoiceOptions = {},
): Promise<CachedRawAudio | null> {
  const clean = normalizeSpeechText(text);
  const key = buildTtsCacheKey(clean, options);
  const cachedRaw = rawAudioCache.get(key);
  if (cachedRaw) return cachedRaw;

  const existing = inFlightFetches.get(key);
  if (existing) return existing;

  // 1. Instant static bundled MP3 path (works 100% natively on Safari, Shared App URL, and offline!)
  if (options.staticAudioUrl) {
    const staticUrl = options.staticAudioUrl;
    const staticPromise = (async (): Promise<CachedRawAudio | null> => {
      try {
        const res = await fetch(staticUrl, { credentials: 'same-origin' });
        if (res.ok) {
          const buf = await res.arrayBuffer();
          if (buf && isValidMp3(buf)) {
            const entry: CachedRawAudio = { buffer: buf, mimeType: 'audio/mpeg' };
            rawAudioCache.set(key, entry);
            return entry;
          }
        }
      } catch {
        // Fall through to server /api/tts if static asset somehow unavailable
      } finally {
        inFlightFetches.delete(key);
      }
      return null;
    })();
    inFlightFetches.set(key, staticPromise);
    const staticRes = await staticPromise;
    if (staticRes) return staticRes;
  }

  if (!isServerTtsAvailable()) return null;

  const catId = options.catId ?? '';
  const mode = options.mode ?? 'question';
  const voicePreset = options.voicePreset ?? activeVoicePreset;

  const promise = (async (): Promise<CachedRawAudio | null> => {
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean, catId, mode, voicePreset }),
      });

      if (res.status === 429 || res.status === 503) {
        serverTtsCooldownUntil = Date.now() + 12 * 1000;
        return null;
      }

      if (!res.ok) return null;
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html') || contentType.includes('application/json')) {
        return null;
      }

      const arrayBuffer = await res.arrayBuffer();
      if (!arrayBuffer) return null;

      if (isValidMp3(arrayBuffer)) {
        const entry: CachedRawAudio = { buffer: arrayBuffer, mimeType: 'audio/mpeg' };
        rawAudioCache.set(key, entry);
        return entry;
      }
      if (isRiffWave(arrayBuffer)) {
        const entry: CachedRawAudio = { buffer: arrayBuffer, mimeType: 'audio/wav' };
        rawAudioCache.set(key, entry);
        return entry;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightFetches.delete(key);
    }
  })();

  inFlightFetches.set(key, promise);
  return promise;
}

async function getDecodedTtsBuffer(
  text: string,
  options: TtsVoiceOptions = {},
): Promise<{ decoded: AudioBuffer | null; raw: CachedRawAudio | null }> {
  const clean = normalizeSpeechText(text);
  const key = buildTtsCacheKey(clean, options);
  const cachedDecoded = decodedBufferCache.get(key);
  const cachedRaw = rawAudioCache.get(key) ?? null;
  if (cachedDecoded) return { decoded: cachedDecoded, raw: cachedRaw };

  const raw = await fetchTtsRawAudio(clean, options);
  if (!raw) return { decoded: null, raw: null };

  const ctx = getAudioContext();
  if (!ctx) return { decoded: null, raw };

  // 1. If WAV PCM, decode directly in JS (instant, zero WebKit WAV header bugs)
  if (raw.mimeType === 'audio/wav') {
    const directDecoded = decodePcmWavDirectly(ctx, raw.buffer);
    if (directDecoded) {
      decodedBufferCache.set(key, directDecoded);
      return { decoded: directDecoded, raw };
    }
  }

  // 2. Native MP3 (and any other format) decodes natively via Safari/Chrome hardware decoder!
  try {
    const decoded = await ctx.decodeAudioData(raw.buffer.slice(0));
    decodedBufferCache.set(key, decoded);
    return { decoded, raw };
  } catch {
    return { decoded: null, raw };
  }
}

export function prefetchNarration(text: string, options: TtsVoiceOptions = {}) {
  if (!text.trim()) return;
  if (!options.staticAudioUrl && !isServerTtsAvailable()) return;
  void getDecodedTtsBuffer(text, options);
}

async function speakWithEnglishVoiceEngine(
  text: string,
  playId: number,
  rate: number,
  cb: SpeakCallbacks,
  options: TtsVoiceOptions = {},
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    cb.onStart?.(estimateSpeechSeconds(text));
    cb.onEnd?.();
    return;
  }

  const chunks = splitIntoSpeechChunks(text);
  if (chunks.length === 0) {
    cb.onEnd?.();
    return;
  }

  const englishVoice = await waitForEnglishVoice();
  if (playId !== activePlayId) return;

  const preset = options.voicePreset ?? activeVoicePreset;
  const presetPitch =
    preset === 'kitty' ? 1.24 : preset === 'fairy' ? 1.15 : preset === 'buddy' ? 0.92 : 1.12;
  const presetRate =
    preset === 'kitty' ? 1.04 : preset === 'fairy' ? 0.97 : preset === 'buddy' ? 1.07 : rate;

  const synth = window.speechSynthesis;
  const estDuration = estimateSpeechSeconds(text);
  let startedNotified = false;
  let finishedNotified = false;

  const finishOnce = () => {
    if (finishedNotified || playId !== activePlayId) return;
    finishedNotified = true;
    clearSpeechTimers();
    cb.onEnd?.();
  };

  clearSpeechTimers();
  chromeKeepAliveTimer = window.setInterval(() => {
    if (playId !== activePlayId) {
      clearSpeechTimers();
      return;
    }
    if (synth.speaking && !synth.paused) {
      try {
        synth.pause();
        synth.resume();
      } catch {
        // Ignore resume errors
      }
    }
  }, 8500);

  speechSafetyTimer = window.setTimeout(
    () => finishOnce(),
    Math.max(8000, (estDuration + 5) * 1000),
  );

  const speakChunk = (idx: number) => {
    if (playId !== activePlayId) return;
    if (idx >= chunks.length) {
      finishOnce();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunks[idx]);
    utterance.lang = englishVoice?.lang || 'en-US';
    utterance.rate = Math.max(0.92, Math.min(1.12, presetRate));
    utterance.pitch = presetPitch;
    utterance.volume = 1.0;
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onstart = () => {
      if (playId !== activePlayId) return;
      if (!startedNotified) {
        startedNotified = true;
        cb.onStart?.(estDuration);
      }
    };

    utterance.onend = () => {
      if (playId !== activePlayId) return;
      speakChunk(idx + 1);
    };

    utterance.onerror = (ev) => {
      if (playId !== activePlayId) return;
      if (ev.error === 'canceled' || ev.error === 'interrupted') return;
      if (ev.error === 'not-allowed') {
        clearSpeechTimers();
        cb.onAutoplayBlocked?.();
        return;
      }
      speakChunk(idx + 1);
    };

    try {
      synth.speak(utterance);
    } catch {
      finishOnce();
    }
  };

  window.setTimeout(() => {
    if (playId === activePlayId && !startedNotified && !finishedNotified) {
      startedNotified = true;
      cb.onStart?.(estDuration);
    }
  }, 250);

  speakChunk(0);
}

export interface SpeakCallbacks {
  onStart?: (durationSec?: number) => void;
  onEnd?: () => void;
  onAutoplayBlocked?: () => void;
}

async function resumeAudioContextSafely(ctx: AudioContext): Promise<boolean> {
  if (ctx.state === 'running') return true;
  try {
    await Promise.race([
      ctx.resume(),
      new Promise<void>((resolve) => window.setTimeout(resolve, 350)),
    ]);
  } catch {
    // Ignore resume failure
  }
  return (ctx.state as string) === 'running';
}

export async function speakNarration(
  text: string,
  _lang: 'en' | 'zh' = 'en',
  rate = 0.98,
  callbacks?: (() => void) | SpeakCallbacks,
  options: TtsVoiceOptions = {},
) {
  const cb: SpeakCallbacks =
    typeof callbacks === 'function' ? { onEnd: callbacks } : callbacks ?? {};

  stopSpeaking();
  const playId = activePlayId;

  const clean = normalizeSpeechText(text);
  if (!clean) {
    cb.onEnd?.();
    return;
  }

  // Try expressive studio Gemini 3.8 cartoon WAV first
  const { decoded, raw } = await getDecodedTtsBuffer(clean, options);
  if (playId !== activePlayId) return;

  if (decoded) {
    const ctx = getAudioContext();
    if (ctx) {
      const running = await resumeAudioContextSafely(ctx);
      if (playId !== activePlayId) return;

      if (running) {
        const source = ctx.createBufferSource();
        source.buffer = decoded;
        source.connect(ctx.destination);
        activeSourceNode = source;

        source.onended = () => {
          if (activeSourceNode === source) {
            activeSourceNode = null;
          }
          if (playId === activePlayId) {
            cb.onEnd?.();
          }
        };

        source.start(0);
        cb.onStart?.(decoded.duration);
        return;
      }
    }
  }

  // Reliable reusable HTML5 <audio> path using static MP3 or direct HTTP MP3 stream (100% native on Safari/iPad/iPhone!)
  if (raw || options.staticAudioUrl) {
    const audioEl = getSharedHtmlAudio();
    if (audioEl) {
      try {
        let url: string;
        if (options.staticAudioUrl) {
          url = options.staticAudioUrl;
        } else if (clean.length <= 450) {
          url = buildDirectTtsUrl(clean, options);
        } else if (raw) {
          const blob = new Blob([raw.buffer], { type: raw.mimeType });
          url = URL.createObjectURL(blob);
          activeHtmlAudioUrl = url;
        } else {
          url = buildDirectTtsUrl(clean, options);
        }
        audioEl.muted = false;
        audioEl.src = url;
        audioEl.load();

        let notifiedStart = false;
        audioEl.onloadedmetadata = () => {
          if (playId !== activePlayId || notifiedStart) return;
          notifiedStart = true;
          const dur =
            Number.isFinite(audioEl.duration) && audioEl.duration > 0.5
              ? audioEl.duration
              : estimateSpeechSeconds(clean);
          cb.onStart?.(dur);
        };

        audioEl.onended = () => {
          if (activeHtmlAudioUrl === url) {
            URL.revokeObjectURL(url);
            activeHtmlAudioUrl = null;
          }
          if (playId === activePlayId) {
            cb.onEnd?.();
          }
        };

        audioEl.onerror = () => {
          if (playId === activePlayId) {
            if (cb.onAutoplayBlocked) {
              cb.onAutoplayBlocked();
            } else {
              void speakWithEnglishVoiceEngine(clean, playId, rate, cb, options);
            }
          }
        };

        await audioEl.play();
        if (playId !== activePlayId) return;
        if (!notifiedStart) {
          notifiedStart = true;
          const dur =
            Number.isFinite(audioEl.duration) && audioEl.duration > 0.5
              ? audioEl.duration
              : estimateSpeechSeconds(clean);
          cb.onStart?.(dur);
        }
        return;
      } catch (err) {
        if (playId !== activePlayId) return;
        const errName = err instanceof Error ? err.name : '';
        if (errName === 'NotAllowedError' || cb.onAutoplayBlocked) {
          // On Safari, if we HAVE the real cartoon audio and autoplay was blocked before a tap,
          // prompt 1 tap to unlock real studio audio instead of downgrading to system speech!
          cb.onAutoplayBlocked?.();
          return;
        }
      }
    }
  }

  // Only fall back to browser speechSynthesis when completely offline
  await speakWithEnglishVoiceEngine(clean, playId, rate, cb, options);
}

export function speakText(
  text: string,
  callbacks?: SpeakCallbacks,
  options: TtsVoiceOptions = { mode: 'question' },
) {
  unlockAudio();
  void speakNarration(text, 'en', 0.98, callbacks, options);
}
