import React, { useEffect, useState } from 'react';
import {
  Volume2,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  X,
  RotateCcw,
  Star,
  Award,
  PawPrint,
  Gift,
} from 'lucide-react';
import { CAT_COMPANIONS, SKILL_MAP } from '../data/companions';
import { generateQuestionForSkill } from '../engine/questionGenerator';
import {
  CatCompanion,
  LangMode,
  MathQuestion,
  MockTestResult,
  SessionMode,
  SkillId,
  StoryMode,
} from '../types';
import {
  playCorrectSound,
  playSelectSound,
  playTryAgainSound,
  playVictorySound,
  prefetchNarration,
  speakText,
  stopSpeaking,
} from '../utils/audio';
import {
  InteractiveNumberLine,
  QuestionVisualStage,
  StackedFraction,
} from './MathVisuals';
import {
  ChoiceVisualRenderer,
  DropdownSentenceWidget,
  KeypadInputWidget,
} from './ExtraMathVisuals';

interface PracticeSessionProps {
  mode: SessionMode;
  title: string;
  initialQuestions: MathQuestion[];
  activeCat: CatCompanion;
  langMode: LangMode;
  storyMode: StoryMode;
  soundEnabled: boolean;
  stars: number;
  streak: number;
  embedded?: boolean;
  minQuestionsGoal?: number;
  exitRequestNonce?: number;
  onAnsweredCountChange?: (count: number) => void;
  onMinGoalReached?: () => void;
  onRewatchVideo?: () => void;
  onRecordAttempt: (
    question: MathQuestion,
    isCorrect: boolean,
    starBonus: number,
    trapNote?: { en: string; zh: string },
  ) => void;
  onCompleteMock?: (result: MockTestResult) => void;
  onSprintFinished?: () => void;
  onExit: () => void;
  onStartSkillDrill: (skillId: SkillId) => void;
  onPlayAgain: () => void;
}

interface AnswerLogEntry {
  question: MathQuestion;
  isCorrect: boolean;
  userAnswerLabel: string;
  trapNote?: { en: string; zh: string };
}

export function PracticeSession({
  mode,
  title,
  initialQuestions,
  activeCat,
  langMode,
  storyMode,
  soundEnabled,
  stars,
  streak,
  embedded = false,
  minQuestionsGoal = 0,
  exitRequestNonce = 0,
  onAnsweredCountChange,
  onMinGoalReached,
  onRewatchVideo,
  onRecordAttempt,
  onCompleteMock,
  onSprintFinished,
  onExit,
  onStartSkillDrill,
  onPlayAgain,
}: PracticeSessionProps) {
  const isMock = mode === 'mock';
  const [questions, setQuestions] = useState<MathQuestion[]>(initialQuestions);
  const [currentIdx, setCurrentIdx] = useState(0);

  // Selection states
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [selectedNumerator, setSelectedNumerator] = useState<number | null>(null);
  const [keypadValue, setKeypadValue] = useState<string>('');
  const [dropdownValues, setDropdownValues] = useState<Record<string, string>>({});

  // Practice-mode feedback & hints
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [attemptsOnCurrent, setAttemptsOnCurrent] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [feedbackBanner, setFeedbackBanner] = useState<{
    kind: 'correct' | 'trap' | 'revealed';
    en: string;
    zh: string;
  } | null>(null);

  // Session summary tracking
  const [answersLog, setAnswersLog] = useState<AnswerLogEntry[]>([]);
  const [sessionStarsEarned, setSessionStarsEarned] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [catLine, setCatLine] = useState(activeCat.greetingEn);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [minGoalCelebrated, setMinGoalCelebrated] = useState(false);
  const [showStayNudge, setShowStayNudge] = useState(false);

  const currentQuestion = questions[currentIdx];

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    onAnsweredCountChange?.(answersLog.length);
    if (
      minQuestionsGoal > 0 &&
      !minGoalCelebrated &&
      answersLog.length >= minQuestionsGoal
    ) {
      setMinGoalCelebrated(true);
      playVictorySound(soundEnabled);
      onMinGoalReached?.();
    }
  }, [
    answersLog.length,
    minQuestionsGoal,
    minGoalCelebrated,
    soundEnabled,
    onAnsweredCountChange,
    onMinGoalReached,
  ]);

  useEffect(() => {
    if (exitRequestNonce <= 0) return;
    if (minQuestionsGoal > 0 && !isComplete && answersLog.length < minQuestionsGoal) {
      setShowStayNudge(true);
    } else {
      stopSpeaking();
      onExit();
    }
  }, [exitRequestNonce]);

  const handleRequestExit = () => {
    if (minQuestionsGoal > 0 && !isComplete && answersLog.length < minQuestionsGoal) {
      setShowStayNudge(true);
      return;
    }
    stopSpeaking();
    onExit();
  };

  useEffect(() => {
    setSpeakingId(null);
    if (currentQuestion?.readAloudPrompt) {
      prefetchNarration(currentQuestion.readAloudPrompt, {
        catId: activeCat.id,
        mode: 'question',
      });
    }
  }, [currentQuestion, activeCat.id]);

  const handleSpeak = (targetId: string, text: string) => {
    if (speakingId === targetId) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(targetId);
    speakText(
      text,
      {
        onEnd: () => {
          setSpeakingId((curr) => (curr === targetId ? null : curr));
        },
        onAutoplayBlocked: () => {
          setSpeakingId((curr) => (curr === targetId ? null : curr));
        },
      },
      { catId: activeCat.id, mode: 'question' },
    );
  };

  const resetForQuestion = (nextIdx: number) => {
    stopSpeaking();
    setSpeakingId(null);
    setCurrentIdx(nextIdx);
    setSelectedChoiceId(null);
    setSelectedNumerator(null);
    setKeypadValue('');
    setDropdownValues({});
    setChecked(false);
    setIsCorrect(false);
    setAttemptsOnCurrent(0);
    setHintLevel(0);
    setFeedbackBanner(null);
    setCatLine(activeCat.greetingEn);
  };

  const hasSelection = (() => {
    if (!currentQuestion) return false;
    if (currentQuestion.inputType === 'number_line') {
      return selectedNumerator !== null;
    }
    if (currentQuestion.inputType === 'keypad') {
      return keypadValue.trim().length > 0;
    }
    if (currentQuestion.inputType === 'dropdown_sentence' && currentQuestion.dropdowns) {
      const selectSegs = currentQuestion.dropdowns.segments.filter(
        (s) => s.kind === 'select',
      );
      return selectSegs.every(
        (s) => s.kind === 'select' && (dropdownValues[s.id] ?? '').length > 0,
      );
    }
    return selectedChoiceId !== null;
  })();

  const evaluateSelection = (): {
    correct: boolean;
    userLabel: string;
    trapNote?: { en: string; zh: string };
  } => {
    if (currentQuestion.inputType === 'number_line' && currentQuestion.numberLine) {
      const nl = currentQuestion.numberLine;
      const picked = selectedNumerator ?? -1;
      const correct = picked === nl.targetNumerator;
      const userLabel = picked === 0 ? '0' : `${picked}/${nl.denominator}`;
      let trapNote: { en: string; zh: string } | undefined;
      if (!correct) {
        if (picked === nl.targetWhole) {
          trapNote = currentQuestion.trapFeedback.numerator_is_whole;
        } else if (picked > 0 && picked % nl.denominator === 0) {
          const pickedWhole = picked / nl.denominator;
          trapNote = {
            en: `Good eye—${picked}/${nl.denominator} is a whole number, but it equals ${pickedWhole}. We are looking for ${nl.targetWhole} (${nl.targetNumerator}/${nl.denominator})!`,
            zh: '',
          };
        } else {
          trapNote = currentQuestion.trapFeedback.default;
        }
      }
      return { correct, userLabel, trapNote };
    }

    if (currentQuestion.inputType === 'keypad' && currentQuestion.keypad) {
      const clean = keypadValue.trim();
      const correct = clean === currentQuestion.keypad.correctAnswer;
      const trapNote = !correct
        ? currentQuestion.trapFeedback[clean] ||
          currentQuestion.trapFeedback.default ||
          currentQuestion.explanation
        : undefined;
      return { correct, userLabel: clean || '(empty)', trapNote };
    }

    if (currentQuestion.inputType === 'dropdown_sentence' && currentQuestion.dropdowns) {
      const selectSegs = currentQuestion.dropdowns.segments.filter(
        (s): s is Extract<typeof s, { kind: 'select' }> => s.kind === 'select',
      );
      const correct = selectSegs.every((s) => dropdownValues[s.id] === s.correctValue);
      const userLabel = selectSegs.map((s) => dropdownValues[s.id] || '?').join(' / ');
      const trapNote = !correct
        ? currentQuestion.trapFeedback.default || currentQuestion.explanation
        : undefined;
      return { correct, userLabel, trapNote };
    }

    const choice = currentQuestion.choices?.find((c) => c.id === selectedChoiceId);
    const correct = selectedChoiceId === currentQuestion.correctChoiceId;
    const trapNote =
      !correct && selectedChoiceId
        ? currentQuestion.trapFeedback[selectedChoiceId] || currentQuestion.explanation
        : undefined;
    return {
      correct,
      userLabel: choice?.label ?? '',
      trapNote,
    };
  };

  const finishSession = (finalLog: AnswerLogEntry[]) => {
    stopSpeaking();
    playVictorySound(soundEnabled);
    setIsComplete(true);

    if (isMock && onCompleteMock) {
      const bySkill = {} as Record<SkillId, { correct: number; total: number }>;
      (Object.keys(SKILL_MAP) as SkillId[]).forEach((k) => {
        bySkill[k] = { correct: 0, total: 0 };
      });
      finalLog.forEach((entry) => {
        const s = entry.question.skillId;
        bySkill[s].total += 1;
        if (entry.isCorrect) bySkill[s].correct += 1;
      });
      const score = finalLog.filter((e) => e.isCorrect).length;
      onCompleteMock({
        id: `mock_${Date.now()}`,
        timestamp: Date.now(),
        score,
        total: finalLog.length,
        percentage: Math.round((score / Math.max(1, finalLog.length)) * 100),
        bySkill,
      });
    } else if (mode === 'sprint' && onSprintFinished) {
      onSprintFinished();
    }
  };

  const handleSubmit = () => {
    if (!hasSelection || !currentQuestion) return;

    const { correct, userLabel, trapNote } = evaluateSelection();

    // Mock Test mode: authentic i-Ready flow—no mid-test hints, record and advance immediately!
    if (isMock) {
      playSelectSound(soundEnabled);
      onRecordAttempt(currentQuestion, correct, correct ? 2 : 0, trapNote);
      if (correct) setSessionStarsEarned((s) => s + 2);
      const nextLog: AnswerLogEntry[] = [
        ...answersLog,
        { question: currentQuestion, isCorrect: correct, userAnswerLabel: userLabel, trapNote },
      ];
      setAnswersLog(nextLog);
      if (currentIdx + 1 >= questions.length) {
        finishSession(nextLog);
      } else {
        resetForQuestion(currentIdx + 1);
      }
      return;
    }

    // Practice / Sprint / Mistake mode: trap-aware coaching!
    if (correct) {
      playCorrectSound(soundEnabled);
      const earned = attemptsOnCurrent === 0 ? 2 : 1;
      setSessionStarsEarned((s) => s + earned);
      setChecked(true);
      setIsCorrect(true);
      setFeedbackBanner({
        kind: 'correct',
        en: currentQuestion.explanation.en,
        zh: currentQuestion.explanation.zh,
      });
      setCatLine(
        activeCat.cheerEn[Math.floor(Math.random() * activeCat.cheerEn.length)],
      );
      onRecordAttempt(currentQuestion, true, earned);
      setAnswersLog((prev) => [
        ...prev,
        { question: currentQuestion, isCorrect: true, userAnswerLabel: userLabel },
      ]);
      return;
    }

    // Incorrect answer in practice mode: give 1 guided retry with trap diagnosis + visual hint!
    playTryAgainSound(soundEnabled);
    const nextAttemptCount = attemptsOnCurrent + 1;
    setAttemptsOnCurrent(nextAttemptCount);

    if (nextAttemptCount === 1) {
      // First miss: show trap diagnosis & reveal first hint, let her try again!
      setHintLevel((h) => Math.max(h, 1));
      setFeedbackBanner({
        kind: 'trap',
        en: trapNote?.en || currentQuestion.explanation.en,
        zh: trapNote?.zh || currentQuestion.explanation.zh,
      });
      setCatLine(
        activeCat.nudgeEn[Math.floor(Math.random() * activeCat.nudgeEn.length)],
      );
      // Clear selection so she can tap the improved answer cleanly
      setSelectedChoiceId(null);
      setSelectedNumerator(null);
      setKeypadValue('');
      return;
    }

    // Second miss: show full visual solution & queue a twin question at the end of a sprint/skill drill so she masters it!
    setChecked(true);
    setIsCorrect(false);
    setHintLevel(currentQuestion.hints.length);
    setFeedbackBanner({
      kind: 'revealed',
      en: currentQuestion.explanation.en,
      zh: currentQuestion.explanation.zh,
    });
    setCatLine('Look at the visual steps—let’s remember this trick for next time!');
    onRecordAttempt(currentQuestion, false, 0, trapNote);
    setAnswersLog((prev) => [
      ...prev,
      { question: currentQuestion, isCorrect: false, userAnswerLabel: userLabel, trapNote },
    ]);

    // Queue 1 twin reinforcement problem (cap total at initial + 2 so sprints stay short and joyful!)
    if ((mode === 'sprint' || mode === 'skill') && questions.length < initialQuestions.length + 2) {
      const twin = generateQuestionForSkill(
        currentQuestion.skillId,
        storyMode,
        currentQuestion.inputType === 'number_line' ? 'number_line' : 'choice',
      );
      setQuestions((prev) => [...prev, twin]);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      finishSession(answersLog);
    } else {
      resetForQuestion(currentIdx + 1);
    }
  };

  const handleRevealNextHint = () => {
    if (!currentQuestion) return;
    playSelectSound(soundEnabled);
    setHintLevel((h) => Math.min(currentQuestion.hints.length, h + 1));
  };

  // ---------- SESSION COMPLETE SUMMARY VIEW ----------
  if (isComplete) {
    const correctCount = answersLog.filter((a) => a.isCorrect).length;
    const pct = Math.round((correctCount / Math.max(1, answersLog.length)) * 100);
    const missedEntries = answersLog.filter((a) => !a.isCorrect);

    // Check if a new cat is newly unlocked or close
    const nextLockedCat = CAT_COMPANIONS.find((c) => c.unlockStars > stars);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="bg-white border border-[#D8E0D5] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 pb-6 border-b border-[#EEF2EC]">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border border-[#D8E0D5] shrink-0 bg-[#EEF2EC]">
              <img
                src={activeCat.image}
                alt={activeCat.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-[#4A6154] mb-1">
                {isMock ? 'i-Ready Mock Test Complete' : `${title} Complete`}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#162B20]">
                {pct >= 85
                  ? `StarClan Victory, ${activeCat.name} cheers for you!`
                  : pct >= 60
                    ? `Strong patrol! You’re getting faster every round.`
                    : `Great practice! Spotting those traps makes you stronger.`}
              </h2>
            </div>
          </div>

          {/* 3 Clean Metrics (Zero Pills) */}
          <div className="grid grid-cols-3 gap-4 py-6 border-b border-[#EEF2EC]">
            <div>
              <div className="text-xs text-[#4A6154]">Score</div>
              <div className="font-math text-2xl sm:text-3xl font-bold text-[#162B20] tabular-nums mt-1">
                {pct}%
              </div>
              <div className="text-xs text-[#4A6154] tabular-nums">
                {correctCount} / {answersLog.length} correct
              </div>
            </div>
            <div>
              <div className="text-xs text-[#4A6154]">Stars Earned</div>
              <div className="font-math text-2xl sm:text-3xl font-bold text-[#D97706] tabular-nums mt-1 flex items-center gap-1.5">
                <Star className="w-6 h-6 fill-[#F59E0B] text-[#D97706]" />+
                {sessionStarsEarned}
              </div>
              <div className="text-xs text-[#4A6154] tabular-nums">
                Total: {stars} stars
              </div>
            </div>
            <div>
              <div className="text-xs text-[#4A6154]">Next Companion</div>
              <div className="text-lg sm:text-xl font-bold text-[#1F6F4A] mt-1 truncate">
                {nextLockedCat ? nextLockedCat.name : 'All Unlocked!'}
              </div>
              <div className="text-xs text-[#4A6154] tabular-nums">
                {nextLockedCat
                  ? `${Math.max(0, nextLockedCat.unlockStars - stars)} more stars`
                  : 'Full Clan assembled'}
              </div>
            </div>
          </div>

          {/* Missed Questions Review (High-Value Fast Boost!) */}
          {missedEntries.length > 0 ? (
            <div className="py-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#162B20]">
                    Traps to Review ({missedEntries.length})
                  </h3>
                </div>
              </div>

              <div className="divide-y divide-[#EEF2EC] border border-[#D8E0D5] rounded-xl overflow-hidden">
                {missedEntries.map((entry, i) => {
                  const meta = SKILL_MAP[entry.question.skillId];
                  return (
                    <div
                      key={`${entry.question.id}_${i}`}
                      className="p-4 bg-[#FAFBF9] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="text-xs text-[#4A6154]">
                          {meta.titleEn} · Your answer:{' '}
                          <span className="font-math font-semibold text-[#DC2626]">
                            {entry.userAnswerLabel}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#162B20]">
                          {entry.question.prompt}
                        </p>
                        <p className="text-xs text-[#1F6F4A] font-medium">
                          {entry.trapNote?.en || entry.question.explanation.en}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onStartSkillDrill(entry.question.skillId)}
                        className="px-3.5 py-2 text-xs font-semibold text-[#1F6F4A] bg-white border border-[#D8E0D5] hover:bg-[#EEF6F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        Practice Skill
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="py-6 flex items-center gap-3 text-[#059669]">
              <Award className="w-6 h-6 shrink-0" />
              <div className="text-sm font-semibold">
                Flawless run! Every single i-Ready trap cleared without a scratch.
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EEF2EC]">
            <button
              type="button"
              onClick={onExit}
              className="px-4 py-2.5 text-sm font-semibold text-[#4A6154] bg-[#F7F8F5] hover:bg-[#EEF2EC] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Back to Camp
            </button>
            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1F6F4A] hover:bg-[#175538] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);
  const skillMeta = SKILL_MAP[currentQuestion.skillId];
  const showVisualHintOverlay = !isMock && (hintLevel >= 1 || checked);

  // ---------- AUTHENTIC i-READY MOCK TEST LAYOUT ----------
  if (isMock) {
    return (
      <div className="min-h-[calc(100vh-65px)] bg-[#1D5BBF] flex flex-col">
        {/* Authentic i-Ready Top Progress Strip */}
        <div className="bg-[#F3F4F6] border-b border-black/10 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="text-xs font-bold tracking-wider text-[#1E293B] whitespace-nowrap shrink-0">
            MATH · MOCK TEST
          </div>
          <div className="flex-1 max-w-xl flex items-center gap-3">
            <div className="flex-1 h-3.5 rounded-full bg-white border border-slate-300 overflow-hidden">
              <div
                className="h-full bg-[#F59E0B] rounded-full transition-transform duration-300 origin-left"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-math text-xs font-semibold text-slate-700 tabular-nums whitespace-nowrap shrink-0">
              {progressPct}%
            </span>
          </div>
          <button
            type="button"
            onClick={onExit}
            aria-label="Exit Mock Test"
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Centered Authentic i-Ready Card */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8">
          <div className="w-full max-w-4xl space-y-5">
            {/* White Prompt Card with Speaker Icon */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-[#F1F5F9] px-5 sm:px-7 py-5 flex items-start gap-4 border-b border-slate-200/80">
                <button
                  type="button"
                  onClick={() => handleSpeak('prompt', currentQuestion.readAloudPrompt)}
                  aria-label="Read question aloud"
                  className={`w-10 h-10 rounded-full text-white flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                    speakingId === 'prompt'
                      ? 'bg-[#2563EB] ring-4 ring-[#2563EB]/30 animate-pulse'
                      : 'bg-[#1E293B] hover:bg-[#0F172A]'
                  }`}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-lg sm:text-xl font-medium text-[#1E293B] leading-relaxed">
                    {currentQuestion.prompt}
                  </p>
                </div>
              </div>

              {/* Visual / Interactive Widget inside Mock Card */}
              {((currentQuestion.visual &&
                currentQuestion.visual.kind !== 'save_bar' &&
                currentQuestion.visual.kind !== 'box_equation' &&
                currentQuestion.visual.kind !== 'fraction_groups' &&
                currentQuestion.visual.kind !== 'rounding_bar') ||
                currentQuestion.inputType === 'number_line' ||
                currentQuestion.inputType === 'keypad' ||
                currentQuestion.inputType === 'dropdown_sentence') && (
                <div className="p-5 sm:p-7 bg-white flex flex-col items-center gap-5">
                  {currentQuestion.visual &&
                    currentQuestion.visual.kind !== 'save_bar' &&
                    currentQuestion.visual.kind !== 'box_equation' &&
                    currentQuestion.visual.kind !== 'fraction_groups' &&
                    currentQuestion.visual.kind !== 'rounding_bar' && (
                      <QuestionVisualStage
                        visual={currentQuestion.visual}
                        showHintOverlay={false}
                        isMockMode
                      />
                    )}
                  {currentQuestion.inputType === 'number_line' &&
                    currentQuestion.numberLine && (
                      <InteractiveNumberLine
                        config={currentQuestion.numberLine}
                        selectedNumerator={selectedNumerator}
                        onSelect={(n) => {
                          playSelectSound(soundEnabled);
                          setSelectedNumerator(n);
                        }}
                        isMockMode
                      />
                    )}
                  {currentQuestion.inputType === 'keypad' &&
                    currentQuestion.keypad && (
                      <KeypadInputWidget
                        config={currentQuestion.keypad}
                        value={keypadValue}
                        onChange={(next) => {
                          playSelectSound(soundEnabled);
                          setKeypadValue(next);
                        }}
                      />
                    )}
                  {currentQuestion.inputType === 'dropdown_sentence' &&
                    currentQuestion.dropdowns && (
                      <div className="w-full">
                        <DropdownSentenceWidget
                          config={currentQuestion.dropdowns}
                          values={dropdownValues}
                          onChange={(id, val) => {
                            playSelectSound(soundEnabled);
                            setDropdownValues((prev) => ({ ...prev, [id]: val }));
                          }}
                          onClearAll={() => setDropdownValues({})}
                        />
                      </div>
                    )}
                </div>
              )}
            </div>

            {/* Multiple Choice Row/Grid */}
            {currentQuestion.inputType === 'multiple_choice' &&
              currentQuestion.choices && (
                <div
                  className={`grid gap-3.5 ${
                    currentQuestion.choiceLayout === 'grid-2'
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-2 sm:grid-cols-4'
                  }`}
                >
                  {currentQuestion.choices.map((choice) => {
                    const active = selectedChoiceId === choice.id;
                    return (
                      <div
                        key={choice.id}
                        className={`flex items-start gap-3 p-4 rounded-xl bg-white transition-all border-2 ${
                          active
                            ? 'border-[#F59E0B] ring-4 ring-[#F59E0B]/30'
                            : 'border-transparent hover:border-white/70'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSpeak(`choice_${choice.id}`, choice.readAloud);
                          }}
                          aria-label={`Read option ${choice.label}`}
                          className={`w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                            speakingId === `choice_${choice.id}`
                              ? 'bg-[#2563EB] ring-4 ring-[#2563EB]/30 animate-pulse'
                              : 'bg-[#1E293B] hover:bg-[#0F172A]'
                          }`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playSelectSound(soundEnabled);
                            setSelectedChoiceId(choice.id);
                          }}
                          className="flex-1 text-left cursor-pointer min-h-[44px] flex flex-col justify-center"
                        >
                          {choice.choiceVisual ? (
                            <ChoiceVisualRenderer visual={choice.choiceVisual} />
                          ) : choice.fraction ? (
                            <StackedFraction
                              fraction={choice.fraction}
                              size="lg"
                              className="text-[#1E293B]"
                            />
                          ) : (
                            <>
                              <span className="font-math text-base sm:text-lg font-semibold text-[#1E293B]">
                                {choice.label}
                              </span>
                              {choice.secondaryLabel && (
                                <span className="text-sm text-slate-700 mt-1 leading-snug">
                                  {choice.secondaryLabel}
                                </span>
                              )}
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

            {/* Bottom-Right i-Ready Done Button */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-white/80 font-medium tabular-nums">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <button
                type="button"
                disabled={!hasSelection}
                onClick={handleSubmit}
                className="px-7 py-3 rounded-xl text-base font-bold text-[#1E293B] bg-[#FBBF24] hover:bg-[#F59E0B] disabled:bg-white/25 disabled:text-white/60 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------- WARRIOR CAT TWO-ZONE PRACTICE & SPRINT LAYOUT ----------
  return (
    <div className={embedded ? 'space-y-6' : 'max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8'}>
      {/* Compact Session Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#D8E0D5]">
        <div className="flex items-center gap-3 min-w-0">
          {!embedded && (
            <button
              type="button"
              onClick={handleRequestExit}
              className="px-3 py-1.5 text-xs font-semibold text-[#4A6154] bg-white border border-[#D8E0D5] hover:bg-[#EEF2EC] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Exit
            </button>
          )}
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#162B20] truncate">
              {title}
            </div>
            <div className="text-xs text-[#4A6154] truncate">
              {skillMeta.titleEn} · Question {currentIdx + 1} of {questions.length}
            </div>
          </div>
        </div>

        {/* Clean Progress Bar + Streak/Stars Metadata (Unboxed) */}
        <div className="flex items-center gap-5">
          <div className="w-32 sm:w-44 h-2.5 bg-[#E4EAE1] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1F6F4A] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="text-xs font-medium text-[#4A6154] tabular-nums whitespace-nowrap shrink-0">
            <span className="text-[#D97706] font-bold">{stars} stars</span> ·{' '}
            <span>Streak {streak}</span>
          </div>
        </div>
      </div>

      {/* Playful 3-Paw Treat Quest Tracker (Motivates completing >= 3 questions!) */}
      {minQuestionsGoal > 0 && (
        <div
          className={`mb-5 rounded-2xl border-2 px-4 py-3 flex flex-wrap items-center justify-between gap-3 transition-colors ${
            answersLog.length >= minQuestionsGoal
              ? 'bg-[#ECFDF5] border-[#86EFAC]'
              : 'bg-[#FFFBEB] border-[#FDE68A]'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              {Array.from({ length: minQuestionsGoal }, (_, i) => {
                const earned = i < answersLog.length;
                return (
                  <span
                    key={i}
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                      earned
                        ? 'bg-[#F59E0B] border-[#B45309] text-white scale-105 shadow-xs'
                        : 'bg-white border-[#FDE68A] text-[#D97706]/40'
                    }`}
                  >
                    <PawPrint className="w-4 h-4 fill-current" />
                  </span>
                );
              })}
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#163022] leading-snug">
              {answersLog.length >= minQuestionsGoal ? (
                <span className="text-[#065F46]">
                  3-Paw Treat Quest Complete! +3 Bonus Cat Treats &amp; +2 Stars unlocked — finish the last bonus questions for even more!
                </span>
              ) : (
                <span>
                  3-Paw Treat Quest: Solve{' '}
                  <strong className="text-[#B45309]">
                    {minQuestionsGoal - answersLog.length} more{' '}
                    {minQuestionsGoal - answersLog.length === 1
                      ? 'question'
                      : 'questions'}
                  </strong>{' '}
                  to pop open +3 Bonus Cat Treats for {activeCat.name}!
                </span>
              )}
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#FDE68A] text-xs font-extrabold text-[#B45309] shrink-0">
            <Gift className="w-3.5 h-3.5" />
            {Math.min(answersLog.length, minQuestionsGoal)} / {minQuestionsGoal} Paws
          </div>
        </div>
      )}

      {/* Warm Brightheart Stay-a-Bit Modal when trying to leave before 3 questions */}
      {showStayNudge && (
        <div className="fixed inset-0 z-50 bg-[#12261C]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#FDE68A] rounded-3xl p-6 max-w-md w-full text-center space-y-4 shadow-2xl">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-[3px] border-[#F59E0B] mx-auto bg-[#EEF2EC]">
              <img
                src={activeCat.image}
                alt={activeCat.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-extrabold text-[#B45309]">
                {activeCat.name}’s Treat Chest is almost open!
              </div>
              <h3 className="font-display text-2xl font-bold text-[#163022]">
                Just {Math.max(1, minQuestionsGoal - answersLog.length)} more{' '}
                {minQuestionsGoal - answersLog.length === 1
                  ? 'question'
                  : 'questions'}!
              </h3>
              <p className="text-sm text-[#446251] font-medium">
                Finish {minQuestionsGoal} quick questions to grab{' '}
                <strong className="text-[#163022]">+3 Yummy Cat Treats</strong>{' '}
                and <strong className="text-[#B45309]">+2 Bonus Stars</strong>{' '}
                for {activeCat.name}!
              </p>
            </div>
            <div className="flex flex-col items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowStayNudge(false)}
                className="w-full py-3.5 px-5 text-base font-bold text-white bg-[#16A34A] hover:bg-[#15803D] border-b-4 border-[#14532D] active:translate-y-0.5 rounded-2xl transition-all cursor-pointer"
              >
                Finish My 3-Paw Quest!
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowStayNudge(false);
                  stopSpeaking();
                  onExit();
                }}
                className="text-xs font-semibold text-[#64748B] hover:text-[#163022] py-1 cursor-pointer"
              >
                Leave for now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Two-Zone Educational Sandbox: 70% Stage / 30% Companion & Hint Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT / PRIMARY STAGE (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-[#D8E0D5] rounded-2xl p-5 sm:p-7 space-y-6">
          {/* Prompt Header with Real i-Ready Speaker Button */}
          <div className="flex items-start gap-4">
            <button
              type="button"
              onClick={() => handleSpeak('prompt', currentQuestion.readAloudPrompt)}
              aria-label="Read question aloud"
              className={`w-11 h-11 rounded-full text-white flex items-center justify-center shrink-0 transition-all cursor-pointer mt-0.5 ${
                speakingId === 'prompt'
                  ? 'bg-[#1F6F4A] ring-4 ring-[#1F6F4A]/30 animate-pulse'
                  : 'bg-[#162B20] hover:bg-[#1F6F4A]'
              }`}
            >
              <Volume2 className="w-5 h-5" />
            </button>
            <div className="space-y-1.5 flex-1 min-w-0">
              <p className="text-lg sm:text-xl font-semibold text-[#162B20] leading-relaxed">
                {currentQuestion.prompt}
              </p>
            </div>
          </div>

          {/* Interactive Visual Stage */}
          {currentQuestion.visual && (
            <QuestionVisualStage
              visual={currentQuestion.visual}
              showHintOverlay={showVisualHintOverlay}
              isMockMode={false}
            />
          )}

          {currentQuestion.inputType === 'number_line' &&
            currentQuestion.numberLine && (
              <InteractiveNumberLine
                config={currentQuestion.numberLine}
                selectedNumerator={selectedNumerator}
                onSelect={(n) => {
                  playSelectSound(soundEnabled);
                  setSelectedNumerator(n);
                }}
                disabled={checked}
                showWholeHops={showVisualHintOverlay}
                revealed={checked}
              />
            )}

          {currentQuestion.inputType === 'keypad' && currentQuestion.keypad && (
            <KeypadInputWidget
              config={currentQuestion.keypad}
              value={keypadValue}
              onChange={(next) => {
                playSelectSound(soundEnabled);
                setKeypadValue(next);
              }}
              disabled={checked}
              revealed={checked}
            />
          )}

          {currentQuestion.inputType === 'dropdown_sentence' &&
            currentQuestion.dropdowns && (
              <DropdownSentenceWidget
                config={currentQuestion.dropdowns}
                values={dropdownValues}
                onChange={(id, val) => {
                  playSelectSound(soundEnabled);
                  setDropdownValues((prev) => ({ ...prev, [id]: val }));
                }}
                onClearAll={() => setDropdownValues({})}
                disabled={checked}
                revealed={checked}
              />
            )}

          {/* Answer Choices */}
          {currentQuestion.inputType === 'multiple_choice' &&
            currentQuestion.choices && (
              <div
                className={`grid gap-3.5 ${
                  currentQuestion.choiceLayout === 'grid-2'
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {currentQuestion.choices.map((choice) => {
                  const isSelected = selectedChoiceId === choice.id;
                  const isRightChoice =
                    checked && choice.id === currentQuestion.correctChoiceId;
                  const isWrongPick =
                    checked &&
                    isSelected &&
                    choice.id !== currentQuestion.correctChoiceId;

                  let borderStyle =
                    'border-[#D8E0D5] bg-[#FAFBF9] hover:border-[#1F6F4A] hover:bg-white';
                  if (isRightChoice) {
                    borderStyle = 'border-[#059669] bg-[#ECFDF5]';
                  } else if (isWrongPick) {
                    borderStyle = 'border-[#DC2626] bg-[#FEF2F2]';
                  } else if (isSelected) {
                    borderStyle =
                      'border-[#1F6F4A] bg-[#EEF6F0] ring-2 ring-[#1F6F4A]/20';
                  }

                  return (
                    <div
                      key={choice.id}
                      className={`flex items-start gap-2.5 p-3.5 rounded-xl border-2 transition-all duration-150 ${borderStyle}`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSpeak(`choice_${choice.id}`, choice.readAloud);
                        }}
                        aria-label={`Read option ${choice.label}`}
                        className={`w-8 h-8 rounded-full text-white flex items-center justify-center shrink-0 transition-all cursor-pointer mt-0.5 ${
                          speakingId === `choice_${choice.id}`
                            ? 'bg-[#1F6F4A] ring-4 ring-[#1F6F4A]/30 animate-pulse'
                            : 'bg-[#162B20] hover:bg-[#1F6F4A]'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={checked}
                        onClick={() => {
                          playSelectSound(soundEnabled);
                          setSelectedChoiceId(choice.id);
                        }}
                        className="flex-1 text-left min-h-[44px] flex flex-col justify-center cursor-pointer disabled:cursor-default"
                      >
                        {choice.choiceVisual ? (
                          <ChoiceVisualRenderer visual={choice.choiceVisual} />
                        ) : choice.fraction ? (
                          <StackedFraction
                            fraction={choice.fraction}
                            size="lg"
                            className="text-[#162B20]"
                          />
                        ) : (
                          <>
                            <span className="font-math text-base sm:text-lg font-bold text-[#162B20]">
                              {choice.label}
                            </span>
                            {choice.secondaryLabel && (
                              <span className="text-sm text-[#33463B] mt-1 leading-snug">
                                {choice.secondaryLabel}
                              </span>
                            )}
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

          {/* Dual-Coded Feedback Banner (Icon + Explicit State Label + Explanation) */}
          {feedbackBanner && (
            <div
              className={`rounded-xl p-4 border flex items-start gap-3 ${
                feedbackBanner.kind === 'correct'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                  : feedbackBanner.kind === 'trap'
                    ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
              }`}
            >
              {feedbackBanner.kind === 'correct' ? (
                <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
              ) : (
                <AlertCircle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    feedbackBanner.kind === 'trap'
                      ? 'text-[#D97706]'
                      : 'text-[#DC2626]'
                  }`}
                />
              )}
              <div className="space-y-1 text-sm">
                <div className="font-bold">
                  {feedbackBanner.kind === 'correct'
                    ? 'Correct!'
                    : feedbackBanner.kind === 'trap'
                      ? 'Watch that i-Ready trap — try one more time!'
                      : 'Here is how to solve it:'}
                </div>
                <p className="leading-relaxed">{feedbackBanner.en}</p>
              </div>
            </div>
          )}

          {/* Primary Action Footer */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleRevealNextHint}
              disabled={checked || hintLevel >= currentQuestion.hints.length}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] hover:bg-[#FEF3C7] disabled:opacity-45 rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <Lightbulb className="w-4 h-4" />
              {hintLevel === 0
                ? 'Show Hint'
                : hintLevel < currentQuestion.hints.length
                  ? `Next Hint (${hintLevel}/${currentQuestion.hints.length})`
                  : 'All Hints Shown'}
            </button>

            {!checked ? (
              <button
                type="button"
                disabled={!hasSelection}
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#1F6F4A] hover:bg-[#175538] disabled:bg-[#C2CEC6] rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#162B20] hover:bg-[#1F6F4A] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {currentIdx + 1 >= questions.length
                  ? 'See Results'
                  : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT / COMPANION & STEP-BY-STEP HINT DECK (4 cols) */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Active Warrior Cat Mentor Card */}
          <div className="bg-white border border-[#D8E0D5] rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#D8E0D5] bg-[#EEF2EC] shrink-0">
                <img
                  src={activeCat.image}
                  alt={activeCat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-[#162B20] text-base truncate">
                  {activeCat.name}
                </div>
                <div className="text-xs text-[#4A6154] truncate">
                  {activeCat.clanTitle}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#283B30] leading-relaxed bg-[#F7F8F5] rounded-xl p-3.5">
              “{catLine}”
            </p>
            {onRewatchVideo && (
              <button
                type="button"
                onClick={onRewatchVideo}
                className="w-full py-2 px-3 text-xs font-semibold text-[#1F6F4A] bg-[#EEF6F0] hover:bg-[#DCF0E2] rounded-xl transition-colors cursor-pointer text-center"
              >
                Rewatch Concept Video
              </button>
            )}
          </div>

          {/* Progressive Hint Steps Deck */}
          <div className="bg-white border border-[#D8E0D5] rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#162B20]">
                Strategy Steps
              </h3>
              <span className="text-xs text-[#4A6154] tabular-nums">
                {hintLevel} / {currentQuestion.hints.length}
              </span>
            </div>

            {hintLevel === 0 ? (
              <p className="text-xs text-[#4A6154] leading-relaxed">
                Try solving on your own first! If a step looks tricky, tap{' '}
                <strong className="text-[#162B20]">Show Hint</strong> to reveal
                visual clues one step at a time.
              </p>
            ) : (
              <ol className="space-y-2.5">
                {currentQuestion.hints.slice(0, hintLevel).map((h, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-[#162B20] bg-[#FAFBF9] border border-[#E6ECE3] rounded-xl p-3 space-y-1"
                  >
                    <p className="leading-relaxed font-medium">{h.en}</p>
                  </li>
                ))}
              </ol>
            )}

            {/* Key Exam Trap Reminder */}
            <div className="pt-3 border-t border-[#EEF2EC]">
              <div className="text-xs font-semibold text-[#92400E] mb-1">
                i-Ready Secret Rule
              </div>
              <p className="text-xs text-[#4A6154] leading-relaxed">
                {skillMeta.trapTipEn}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
