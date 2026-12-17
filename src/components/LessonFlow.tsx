import React, { useState } from 'react';
import { Play, PenTool, CheckCircle2, ArrowLeft, Lock } from 'lucide-react';
import { CONCEPT_VIDEO_LESSONS } from '../data/videoLessons';
import { buildSkillDrill } from '../engine/questionGenerator';
import {
  CatCompanion,
  MathQuestion,
  SkillId,
  StoryMode,
} from '../types';
import { stopSpeaking } from '../utils/audio';
import { ConceptVideoPlayer } from './ConceptVideoPlayer';
import { PracticeSession } from './PracticeSession';

interface LessonFlowProps {
  skillId: SkillId;
  initialStage?: 'video' | 'practice';
  activeCat: CatCompanion;
  storyMode: StoryMode;
  soundEnabled: boolean;
  stars: number;
  streak: number;
  hasWatched: boolean;
  onToggleSound: () => void;
  onMarkWatched: (skillId: SkillId) => void;
  onThreeQuestionBonus: () => void;
  onRecordAttempt: (
    question: MathQuestion,
    isCorrect: boolean,
    starBonus: number,
    trapNote?: { en: string; zh: string },
  ) => void;
  onSelectAnotherLesson: (skillId: SkillId) => void;
  onExit: () => void;
}

export function LessonFlow({
  skillId,
  initialStage = 'video',
  activeCat,
  storyMode,
  soundEnabled,
  stars,
  streak,
  hasWatched,
  onToggleSound,
  onMarkWatched,
  onThreeQuestionBonus,
  onRecordAttempt,
  onSelectAnotherLesson,
  onExit,
}: LessonFlowProps) {
  const lesson = CONCEPT_VIDEO_LESSONS[skillId];

  const [localWatched, setLocalWatched] = useState(hasWatched);
  const canEnterPractice = hasWatched || localWatched;

  const [stage, setStage] = useState<'video' | 'practice'>(
    canEnterPractice ? initialStage : 'video',
  );
  const [practiceKey, setPracticeKey] = useState<number>(() => Date.now());
  const [practiceQuestions, setPracticeQuestions] = useState<MathQuestion[]>(() =>
    buildSkillDrill(skillId, storyMode).slice(0, 5),
  );
  const [practiceAnsweredCount, setPracticeAnsweredCount] = useState(0);
  const [exitRequestNonce, setExitRequestNonce] = useState(0);
  const [lockedNotice, setLockedNotice] = useState(false);

  const handleVideoFinished = () => {
    setLocalWatched(true);
    setLockedNotice(false);
    onMarkWatched(skillId);
  };

  const handleGoToPractice = () => {
    if (!canEnterPractice) {
      setLockedNotice(true);
      return;
    }
    stopSpeaking();
    setStage('practice');
  };

  const handleReplayPractice = () => {
    setPracticeQuestions(buildSkillDrill(skillId, storyMode).slice(0, 5));
    setPracticeAnsweredCount(0);
    setPracticeKey(Date.now());
    setStage('practice');
  };

  const handleBackClick = () => {
    if (stage === 'practice' && practiceAnsweredCount < 3) {
      setExitRequestNonce((n) => n + 1);
      return;
    }
    stopSpeaking();
    onExit();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Clean 2-Step Guided Lesson Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D8E0D5]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={handleBackClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#4A6154] bg-white border border-[#D8E0D5] hover:bg-[#EEF2EC] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Lessons
          </button>
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#162B20] truncate">
              {lesson.lessonNum}: {lesson.titleEn}
            </div>
          </div>
        </div>

        {/* 2-Step Switch: 1. Watch Video / 2. Practice Questions (Unlocked after Paw-Check!) */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1 p-1 bg-[#EEF2EC] rounded-xl border border-[#D8E0D5]">
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setStage('video');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                stage === 'video'
                  ? 'bg-white text-[#162B20] shadow-xs'
                  : 'text-[#4A6154] hover:text-[#162B20]'
              }`}
            >
              {canEnterPractice ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              1. Watch Cartoon
            </button>
            <button
              type="button"
              onClick={handleGoToPractice}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                !canEnterPractice
                  ? 'text-[#64748B]/75 cursor-not-allowed'
                  : stage === 'practice'
                    ? 'bg-white text-[#162B20] shadow-xs cursor-pointer'
                    : 'text-[#4A6154] hover:text-[#162B20] cursor-pointer'
              }`}
            >
              {canEnterPractice ? (
                <PenTool className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-[#D97706]" />
              )}
              2. 3-Paw Quest (5)
            </button>
          </div>
          {lockedNotice && !canEnterPractice && (
            <span className="text-[11px] font-bold text-[#B45309]">
              Watch the short cartoon &amp; answer the Paw-Check first to unlock Practice!
            </span>
          )}
        </div>
      </div>

      {stage === 'video' ? (
        <ConceptVideoPlayer
          skillId={skillId}
          hasWatched={canEnterPractice}
          soundEnabled={soundEnabled}
          onToggleSound={onToggleSound}
          onVideoFinished={handleVideoFinished}
          onSkipToPractice={() => {
            stopSpeaking();
            setStage('practice');
          }}
        />
      ) : (
        <PracticeSession
          key={practiceKey}
          mode="skill"
          title={`${lesson.lessonNum} · Paired Practice`}
          initialQuestions={practiceQuestions}
          activeCat={activeCat}
          langMode="en"
          storyMode={storyMode}
          soundEnabled={soundEnabled}
          stars={stars}
          streak={streak}
          embedded
          minQuestionsGoal={3}
          exitRequestNonce={exitRequestNonce}
          onAnsweredCountChange={setPracticeAnsweredCount}
          onMinGoalReached={onThreeQuestionBonus}
          onRewatchVideo={() => setStage('video')}
          onRecordAttempt={onRecordAttempt}
          onExit={onExit}
          onStartSkillDrill={(nextSkill) => onSelectAnotherLesson(nextSkill)}
          onPlayAgain={handleReplayPractice}
        />
      )}
    </div>
  );
}
