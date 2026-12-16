import React, { useState } from 'react';
import { Play, PenTool, CheckCircle2, ArrowLeft } from 'lucide-react';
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
  onRecordAttempt,
  onSelectAnotherLesson,
  onExit,
}: LessonFlowProps) {
  const lesson = CONCEPT_VIDEO_LESSONS[skillId];

  const [stage, setStage] = useState<'video' | 'practice'>(initialStage);
  const [practiceKey, setPracticeKey] = useState<number>(() => Date.now());
  const [practiceQuestions, setPracticeQuestions] = useState<MathQuestion[]>(() =>
    buildSkillDrill(skillId, storyMode).slice(0, 5),
  );

  const handleGoToPractice = () => {
    stopSpeaking();
    setStage('practice');
  };

  const handleReplayPractice = () => {
    setPracticeQuestions(buildSkillDrill(skillId, storyMode).slice(0, 5));
    setPracticeKey(Date.now());
    setStage('practice');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Clean 2-Step Guided Lesson Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D8E0D5]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onExit();
            }}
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

        {/* 2-Step Switch: 1. Watch Video / 2. Practice Questions */}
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
            {hasWatched ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            1. Watch Video
          </button>
          <button
            type="button"
            onClick={handleGoToPractice}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              stage === 'practice'
                ? 'bg-white text-[#162B20] shadow-xs'
                : 'text-[#4A6154] hover:text-[#162B20]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            2. Practice (5)
          </button>
        </div>
      </div>

      {stage === 'video' ? (
        <ConceptVideoPlayer
          skillId={skillId}
          soundEnabled={soundEnabled}
          onToggleSound={onToggleSound}
          onVideoFinished={() => onMarkWatched(skillId)}
          onSkipToPractice={handleGoToPractice}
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
