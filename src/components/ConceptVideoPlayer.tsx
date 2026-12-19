import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  SkipForward,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Lock,
  CheckCircle2,
  Gift,
} from 'lucide-react';
import { CAT_COMPANIONS } from '../data/companions';
import {
  CONCEPT_VIDEO_LESSONS,
  ConceptVideoLesson,
  getLessonTotalSeconds,
} from '../data/videoLessons';
import {
  PAW_CHECK_STATIC_AUDIO,
  SCENE_STATIC_AUDIO,
} from '../data/staticAudioMap';
import { SkillId } from '../types';
import {
  CartoonVoicePreset,
  getCartoonVoicePreset,
  playCorrectSound,
  playSceneChime,
  playTryAgainSound,
  playVictorySound,
  prefetchNarration,
  setCartoonVoicePreset,
  speakNarration,
  stopSpeaking,
  unlockAudio,
} from '../utils/audio';
import { KidMathCartoonStage } from './KidMathCartoons';
import { ForestCartoonBackdrop } from './CartoonCatActors';

const CARTOON_VOICE_OPTIONS: Array<{ id: CartoonVoicePreset; label: string }> = [
  { id: 'auto', label: 'Cat Cast' },
  { id: 'kitty', label: 'Sweet Kitty' },
  { id: 'fairy', label: 'Fairy Voice' },
  { id: 'buddy', label: 'Funny Pal' },
];

interface ConceptVideoPlayerProps {
  skillId: SkillId;
  hasWatched: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onVideoFinished: () => void;
  onSkipToPractice: () => void;
}

export function ConceptVideoPlayer({
  skillId,
  hasWatched,
  soundEnabled,
  onToggleSound,
  onVideoFinished,
  onSkipToPractice,
}: ConceptVideoPlayerProps) {
  const lesson: ConceptVideoLesson = CONCEPT_VIDEO_LESSONS[skillId];
  const mentorCat =
    CAT_COMPANIONS.find((c) => c.id === lesson.mentorCatId) ?? CAT_COMPANIONS[0];
  const totalSec = getLessonTotalSeconds(lesson);

  const [isPlaying, setIsPlaying] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [maxUnlockedSceneIdx, setMaxUnlockedSceneIdx] = useState(
    hasWatched ? lesson.scenes.length - 1 : 0,
  );
  const [sceneElapsed, setSceneElapsed] = useState(0);
  const [sceneDurationSec, setSceneDurationSec] = useState(
    lesson.scenes[0]?.durationSec ?? 10,
  );
  const [hasFinished, setHasFinished] = useState(false);
  const [pawCheckPassed, setPawCheckPassed] = useState(false);
  const [pawCheckWrongIdx, setPawCheckWrongIdx] = useState<number | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [voiceLoading, setVoiceLoading] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [voicePreset, setVoicePresetState] = useState<CartoonVoicePreset>(() =>
    getCartoonVoicePreset(),
  );
  const [playNonce, setPlayNonce] = useState(0);

  const voiceDoneRef = useRef<boolean>(false);
  const voiceDoneElapsedRef = useRef<number | null>(null);
  const currentScene = lesson.scenes[sceneIdx];

  const canSkipFreely = hasWatched || pawCheckPassed;

  const prevScenesSec = lesson.scenes
    .slice(0, sceneIdx)
    .reduce((sum, s) => sum + s.durationSec, 0);
  const scaledCurrentSec =
    (Math.min(sceneElapsed, sceneDurationSec) / Math.max(1, sceneDurationSec)) *
    currentScene.durationSec;
  const overallElapsed = Math.min(totalSec, prevScenesSec + scaledCurrentSec);
  const overallPct = Math.round((overallElapsed / Math.max(1, totalSec)) * 100);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  // Reset ONLY when switching to a different lesson (never when toggling mute/unmute)
  useEffect(() => {
    stopSpeaking();
    setSceneIdx(0);
    setMaxUnlockedSceneIdx(hasWatched ? lesson.scenes.length - 1 : 0);
    setSceneElapsed(0);
    setSceneDurationSec(lesson.scenes[0]?.durationSec ?? 10);
    setHasFinished(false);
    setPawCheckPassed(false);
    setPawCheckWrongIdx(null);
    setIsPlaying(true);
    setAutoplayBlocked(false);
    setVoiceLoading(false);
    setVoiceActive(false);
    voiceDoneRef.current = false;
    voiceDoneElapsedRef.current = null;
    setPlayNonce((n) => n + 1);
  }, [skillId, lesson.scenes, hasWatched]);

  // Read Paw-Check question aloud cheerfully when the final scene finishes
  useEffect(() => {
    if (!hasFinished || pawCheckPassed || !soundEnabled) return;
    const t = window.setTimeout(() => {
      void speakNarration(
        `Quick Paw-Check! ${lesson.pawCheck.questionEn}`,
        'en',
        1.0,
        {},
        {
          catId: lesson.mentorCatId,
          mode: 'cartoon',
          staticAudioUrl: PAW_CHECK_STATIC_AUDIO[skillId]?.q,
        },
      );
    }, 300);
    return () => window.clearTimeout(t);
  }, [hasFinished, pawCheckPassed, soundEnabled, lesson.pawCheck.questionEn, lesson.mentorCatId, skillId]);

  // Single authoritative narration effect — zero double-triggers or race conditions
  useEffect(() => {
    if (!isPlaying || hasFinished) {
      stopSpeaking();
      setVoiceLoading(false);
      setVoiceActive(false);
      return;
    }

    if (!soundEnabled) {
      stopSpeaking();
      setVoiceLoading(false);
      setVoiceActive(false);
      setSceneDurationSec(currentScene.durationSec);
      voiceDoneRef.current = true;
      voiceDoneElapsedRef.current = null;
      return;
    }

    let cancelled = false;
    let prefetchTimer: number | null = null;
    voiceDoneRef.current = false;
    voiceDoneElapsedRef.current = null;
    setVoiceLoading(true);
    setVoiceActive(false);
    setSceneDurationSec(currentScene.durationSec);

    playSceneChime(true);

    void speakNarration(
      currentScene.narrationEn,
      'en',
      0.98,
      {
        onStart: (actualDuration) => {
          if (cancelled) return;
          setAutoplayBlocked(false);
          setVoiceLoading(false);
          setVoiceActive(true);
          if (actualDuration && Number.isFinite(actualDuration) && actualDuration > 1) {
            setSceneDurationSec(Math.max(4.5, actualDuration));
          }
          // Prefetch the next scene static MP3 so transitions are zero-latency!
          const nextScene = lesson.scenes[sceneIdx + 1];
          if (nextScene) {
            prefetchTimer = window.setTimeout(() => {
              if (!cancelled) {
                prefetchNarration(nextScene.narrationEn, {
                  catId: lesson.mentorCatId,
                  mode: 'cartoon',
                  voicePreset,
                  staticAudioUrl: SCENE_STATIC_AUDIO[nextScene.id]?.[voicePreset],
                });
              }
            }, 600);
          }
        },
        onEnd: () => {
          if (cancelled) return;
          voiceDoneRef.current = true;
          setVoiceLoading(false);
          setVoiceActive(false);
        },
        onAutoplayBlocked: () => {
          if (cancelled) return;
          setAutoplayBlocked(true);
          setVoiceLoading(false);
          setVoiceActive(false);
          setIsPlaying(false);
        },
      },
      {
        catId: lesson.mentorCatId,
        mode: 'cartoon',
        voicePreset,
        staticAudioUrl: SCENE_STATIC_AUDIO[currentScene.id]?.[voicePreset],
      },
    );

    return () => {
      cancelled = true;
      if (prefetchTimer !== null) window.clearTimeout(prefetchTimer);
      stopSpeaking();
    };
  }, [
    isPlaying,
    hasFinished,
    skillId,
    sceneIdx,
    soundEnabled,
    voicePreset,
    playNonce,
    currentScene,
    lesson.scenes,
    lesson.mentorCatId,
  ]);

  // Smooth 100ms cartoon timeline synchronized to real audio duration
  useEffect(() => {
    if (!isPlaying || hasFinished) return;
    if (soundEnabled && voiceLoading) return;

    const advanceScene = () => {
      if (sceneIdx + 1 < lesson.scenes.length) {
        const nextIdx = sceneIdx + 1;
        setMaxUnlockedSceneIdx((m) => Math.max(m, nextIdx));
        setSceneIdx(nextIdx);
        return 0;
      }
      setMaxUnlockedSceneIdx(lesson.scenes.length - 1);
      setIsPlaying(false);
      setHasFinished(true);
      // If she already watched & passed before, mark watched immediately; otherwise wait for 1-tap Paw-Check!
      if (hasWatched) {
        onVideoFinished();
      }
      return sceneDurationSec;
    };

    const interval = window.setInterval(() => {
      setSceneElapsed((prev) => {
        const next = prev + 0.1;

        if (!soundEnabled) {
          if (next >= currentScene.durationSec) {
            return advanceScene();
          }
          return next;
        }

        // With voice enabled: wait for voice to finish + 0.55s gentle visual beat
        if (voiceDoneRef.current) {
          if (voiceDoneElapsedRef.current === null) {
            voiceDoneElapsedRef.current = next;
          }
          const beatElapsed = next - voiceDoneElapsedRef.current >= 0.55;
          const minVisualSeen = next >= Math.min(4.2, sceneDurationSec);
          if (beatElapsed && minVisualSeen) {
            return advanceScene();
          }
        }

        // Real un-clamped safety ceiling so the scene can never get stuck
        if (next >= sceneDurationSec + 5.5) {
          return advanceScene();
        }

        return next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [
    isPlaying,
    hasFinished,
    hasWatched,
    soundEnabled,
    voiceLoading,
    sceneIdx,
    sceneDurationSec,
    currentScene.durationSec,
    lesson.scenes.length,
    onVideoFinished,
  ]);

  const handleTapToUnlockSound = () => {
    unlockAudio();
    setAutoplayBlocked(false);
    setSceneElapsed(0);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const handleTogglePlay = () => {
    unlockAudio();
    if (hasFinished) {
      handleReplayAll();
      return;
    }
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
    } else {
      setAutoplayBlocked(false);
      setSceneElapsed(0);
      setIsPlaying(true);
      setPlayNonce((n) => n + 1);
    }
  };

  const handleReplayAll = () => {
    unlockAudio();
    stopSpeaking();
    voiceDoneRef.current = false;
    voiceDoneElapsedRef.current = null;
    setSceneIdx(0);
    setSceneElapsed(0);
    setHasFinished(false);
    setPawCheckWrongIdx(null);
    setAutoplayBlocked(false);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const handleReplayCurrentStep = () => {
    unlockAudio();
    stopSpeaking();
    voiceDoneRef.current = false;
    voiceDoneElapsedRef.current = null;
    setAutoplayBlocked(false);
    setHasFinished(false);
    setSceneElapsed(0);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const handleChangeVoicePreset = (nextPreset: CartoonVoicePreset) => {
    unlockAudio();
    setCartoonVoicePreset(nextPreset);
    setVoicePresetState(nextPreset);
    if (!hasFinished && soundEnabled) {
      stopSpeaking();
      voiceDoneRef.current = false;
      voiceDoneElapsedRef.current = null;
      setSceneElapsed(0);
      setIsPlaying(true);
      setPlayNonce((n) => n + 1);
    }
  };

  const handleJumpChapter = (idx: number) => {
    const allowedMax = canSkipFreely ? lesson.scenes.length - 1 : maxUnlockedSceneIdx;
    if (idx > allowedMax) return;
    unlockAudio();
    const clamped = Math.max(0, Math.min(lesson.scenes.length - 1, idx));
    stopSpeaking();
    voiceDoneRef.current = false;
    voiceDoneElapsedRef.current = null;
    setSceneIdx(clamped);
    setSceneElapsed(0);
    setHasFinished(false);
    setAutoplayBlocked(false);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const handleSelectPawCheck = (optionIdx: number) => {
    unlockAudio();
    if (optionIdx === lesson.pawCheck.correctIndex) {
      stopSpeaking();
      playVictorySound(soundEnabled);
      setPawCheckWrongIdx(null);
      setPawCheckPassed(true);
      onVideoFinished();
      if (soundEnabled) {
        void speakNarration(
          lesson.pawCheck.cheerEn,
          'en',
          1.0,
          {},
          {
            catId: lesson.mentorCatId,
            mode: 'cartoon',
            staticAudioUrl: PAW_CHECK_STATIC_AUDIO[skillId]?.cheer,
          },
        );
      }
    } else {
      playTryAgainSound(soundEnabled);
      setPawCheckWrongIdx(optionIdx);
      if (soundEnabled) {
        void speakNarration(
          lesson.pawCheck.hintEn,
          'en',
          1.0,
          {},
          {
            catId: lesson.mentorCatId,
            mode: 'cartoon',
            staticAudioUrl: PAW_CHECK_STATIC_AUDIO[skillId]?.hint,
          },
        );
      }
    }
  };

  const fmtTime = (sec: number) => {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  };

  const canClickNextStep =
    canSkipFreely || sceneIdx < maxUnlockedSceneIdx;

  return (
    <div className="space-y-4">
      {/* Storybook Animated Cinema Player */}
      <div className="rounded-2xl overflow-hidden bg-[#12261C] border border-[#1E3B2C] shadow-md">
        {/* Top Bar: Skip freely ONLY after she has watched & passed this lesson once */}
        <div className="px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-white/30 shrink-0 bg-[#1B3527]">
              <img
                src={mentorCat.image}
                alt={mentorCat.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold truncate">
                {lesson.lessonNum}: {lesson.titleEn}
              </div>
              <div className="text-[11px] text-[#A7F3D0] truncate">
                With {mentorCat.name} · {currentScene.chapterEn}
              </div>
            </div>
          </div>

          {canSkipFreely ? (
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                onSkipToPractice();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#162B20] bg-[#FBBF24] hover:bg-[#F59E0B] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SkipForward className="w-3.5 h-3.5" />
              Skip Video → Practice
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#FEF3C7] bg-white/10 border border-[#FBBF24]/40 rounded-lg whitespace-nowrap shrink-0">
              <Gift className="w-3.5 h-3.5 text-[#FBBF24]" />
              Story Clue {sceneIdx + 1}/4 · Watch to unlock +2 Treats!
            </div>
          )}
        </div>

        {/* Sunlit Warrior Cats Woodland Cartoon Canvas */}
        <div className="relative bg-[#EBF5E6] min-h-[385px] sm:min-h-[430px] flex flex-col justify-between overflow-hidden">
          <ForestCartoonBackdrop />

          {/* Animated Kid-Friendly Cartoon Stage with 3D Warrior Cats Inside */}
          <div className="relative flex-1 flex items-center justify-center py-2">
            <KidMathCartoonStage
              skillId={skillId}
              sceneIdx={sceneIdx}
              voiceActive={voiceActive}
            />
          </div>

          {/* Warrior Cat Mentor & Speech Bubble */}
          <div className="relative px-4 sm:px-6 pb-4 flex items-end gap-3.5">
            <motion.div
              animate={
                voiceActive
                  ? { y: [0, -5, 0], rotate: [0, -2, 2, 0] }
                  : { y: 0, rotate: 0 }
              }
              transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-[3px] border-[#1F6F4A] bg-[#EEF2EC] shadow-md shrink-0"
            >
              <img
                src={mentorCat.image}
                alt={mentorCat.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            <div className="flex-1 bg-white border-2 border-[#D8E0D5] text-[#162B20] rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#1F6F4A] mb-0.5">
                  {mentorCat.name} says:
                </div>
                <p className="text-sm sm:text-base font-semibold leading-snug">
                  “{currentScene.captionEn}”
                </p>
              </div>
              <button
                type="button"
                onClick={handleReplayCurrentStep}
                aria-label="Replay voice for this step"
                className={`w-10 h-10 rounded-full text-white flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                  voiceActive
                    ? 'bg-[#1F6F4A] ring-4 ring-[#1F6F4A]/25'
                    : voiceLoading
                      ? 'bg-[#D97706] animate-pulse'
                      : 'bg-[#162B20] hover:bg-[#1F6F4A]'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* One-Tap Audio Unlock Overlay if browser blocks initial autoplay */}
          {autoplayBlocked && !hasFinished && (
            <div className="absolute inset-0 bg-[#12261C]/75 flex items-center justify-center p-6 z-20">
              <button
                type="button"
                onClick={handleTapToUnlockSound}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-[#FBBF24] hover:bg-[#F59E0B] text-[#162B20] font-bold text-base sm:text-lg shadow-xl transition-transform active:scale-95 cursor-pointer"
              >
                <Volume2 className="w-6 h-6" />
                Tap to Play Cartoon with Voice
              </button>
            </div>
          )}

          {/* Video Complete -> Interactive 1-Tap PAW-CHECK Comprehension Gate! */}
          {hasFinished && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[#12261C]/88 flex items-center justify-center p-4 sm:p-6 z-10 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.92, y: 12 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white rounded-3xl p-5 sm:p-6 max-w-lg w-full text-center space-y-4 shadow-xl border-2 border-[#FDE68A]"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#16A34A] bg-[#EEF2EC] shrink-0">
                    <img
                      src={mentorCat.image}
                      alt={mentorCat.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="text-left">
                    <div className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                      <Sparkles className="w-3.5 h-3.5" />
                      {pawCheckPassed
                        ? '+1 Star & +2 Cat Treats Unlocked!'
                        : `${mentorCat.name}’s Quick Paw-Check!`}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#162B20] leading-snug">
                      {pawCheckPassed
                        ? 'You understood the trick!'
                        : 'Tap the right clue to unlock Practice + 2 Treats!'}
                    </h3>
                  </div>
                </div>

                {!pawCheckPassed ? (
                  <div className="space-y-3 text-left">
                    <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border-2 border-[#FDE68A] text-sm sm:text-base font-bold text-[#162B20] leading-snug">
                      {lesson.pawCheck.questionEn}
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {lesson.pawCheck.options.map((opt, idx) => {
                        const isWrong = pawCheckWrongIdx === idx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleSelectPawCheck(idx)}
                            className={`w-full text-left px-4 py-3 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer flex items-center justify-between gap-2 ${
                              isWrong
                                ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
                                : 'bg-[#FAFDF7] border-[#D7E6CA] hover:border-[#16A34A] hover:bg-[#ECFDF5] text-[#163022]'
                            }`}
                          >
                            <span>{opt}</span>
                            <ArrowRight className="w-4 h-4 opacity-50 shrink-0" />
                          </button>
                        );
                      })}
                    </div>

                    {pawCheckWrongIdx !== null && (
                      <div className="p-3 rounded-xl bg-[#FFF7ED] border border-[#FDBA74] text-xs sm:text-sm font-bold text-[#9A3412]">
                        {lesson.pawCheck.hintEn}
                      </div>
                    )}

                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={handleReplayAll}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#446251] hover:text-[#163022] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Watch Cartoon Again
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#86EFAC] text-sm font-bold text-[#065F46] flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                      <span>{lesson.pawCheck.cheerEn}</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleReplayAll}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold text-[#4A6154] bg-[#F7F8F5] hover:bg-[#EEF2EC] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Watch Again
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playCorrectSound(soundEnabled);
                          stopSpeaking();
                          onSkipToPractice();
                        }}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-white bg-[#16A34A] hover:bg-[#15803D] border-b-4 border-[#14532D] active:translate-y-0.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Start 3-Paw Quest (5 Questions)
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* Scrubber & Kid-Friendly Step Controls */}
        <div className="px-4 sm:px-5 py-3.5 space-y-3 bg-[#12261C] text-white">
          <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FBBF24] rounded-full transition-all duration-100"
              style={{ width: `${overallPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1F6F4A] hover:bg-[#18583A] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    {hasFinished ? 'Replay' : 'Play'}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReplayAll}
                aria-label="Restart cartoon"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  if (soundEnabled) stopSpeaking();
                  onToggleSound();
                }}
                aria-label={soundEnabled ? 'Mute voice' : 'Unmute voice'}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4 text-white/50" />
                )}
              </button>

              <span className="font-math text-xs text-white/75 tabular-nums pl-1">
                {fmtTime(overallElapsed)} / {fmtTime(totalSec)}
              </span>
            </div>

            {/* Fun Cartoon Voice Switcher so Jessica can pick her favorite animated voice! */}
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl flex-wrap">
              {CARTOON_VOICE_OPTIONS.map((opt) => {
                const active = voicePreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChangeVoicePreset(opt.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#FBBF24] text-[#162B20]'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={sceneIdx === 0}
                onClick={() => handleJumpChapter(sceneIdx - 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                type="button"
                disabled={!canClickNextStep}
                onClick={() => {
                  if (sceneIdx + 1 < lesson.scenes.length) {
                    handleJumpChapter(sceneIdx + 1);
                  } else if (canSkipFreely) {
                    stopSpeaking();
                    onVideoFinished();
                    onSkipToPractice();
                  }
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/15 hover:bg-white/25 disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                {sceneIdx + 1 < lesson.scenes.length
                  ? 'Next Step'
                  : 'Start Practice'}
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {lesson.scenes.map((sc, idx) => {
              const active = idx === sceneIdx && !hasFinished;
              const done = idx < sceneIdx || hasFinished;
              const unlocked = canSkipFreely || idx <= maxUnlockedSceneIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => handleJumpChapter(idx)}
                  className={`text-left px-3 py-2 rounded-lg text-xs transition-colors border truncate flex items-center justify-between gap-1.5 ${
                    active
                      ? 'bg-white/15 border-[#FBBF24] text-white font-semibold cursor-pointer'
                      : done
                        ? 'bg-white/5 border-white/15 text-[#A7F3D0] hover:bg-white/10 cursor-pointer'
                        : unlocked
                          ? 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10 cursor-pointer'
                          : 'bg-white/5 border-white/5 text-white/35 cursor-not-allowed'
                  }`}
                >
                  <span className="truncate">{sc.chapterEn}</span>
                  {!unlocked && <Lock className="w-3 h-3 shrink-0 opacity-60" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Golden Rule Summary Card */}
      <div className="bg-white border border-[#D8E0D5] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#92400E]">
            Golden Secret to Remember
          </div>
          <div className="font-math text-sm sm:text-base font-bold text-[#162B20]">
            {lesson.formulaRuleEn}
          </div>
        </div>

        {canSkipFreely ? (
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onSkipToPractice();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1F6F4A] hover:bg-[#175538] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            Go to 5 Practice Questions
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-[#92400E] bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-xl self-start sm:self-center">
            <Lock className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
            Watch all 4 story steps + Paw-Check to unlock Practice!
          </div>
        )}
      </div>
    </div>
  );
}
