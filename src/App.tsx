import React, { useEffect, useState } from 'react';
import { SKILL_LIST } from './data/companions';
import {
  buildAdaptiveSprint,
  buildMockExam,
} from './engine/questionGenerator';
import {
  AppTab,
  MathQuestion,
  MockTestResult,
  PlayerProgress,
  SessionMode,
  SkillId,
  StoryMode,
} from './types';
import {
  createDefaultProgress,
  getActiveCat,
  getWeakestSkill,
  loadProgress,
  recordMockResult,
  recordQuestionAttempt,
  saveProgress,
} from './utils/storage';
import { stopSpeaking, unlockAudio } from './utils/audio';
import { CampView } from './components/CampView';
import { SkillsView } from './components/SkillsView';
import { ProgressView } from './components/ProgressView';
import { PracticeSession } from './components/PracticeSession';
import { LessonFlow } from './components/LessonFlow';

type ActiveExperience =
  | {
      type: 'lesson';
      key: number;
      skillId: SkillId;
      initialStage: 'video' | 'practice';
    }
  | {
      type: 'session';
      key: number;
      mode: SessionMode;
      title: string;
      questions: MathQuestion[];
    };

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<AppTab>('camp');
  const [experience, setExperience] = useState<ActiveExperience | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const startLesson = (
    skillId: SkillId,
    initialStage: 'video' | 'practice' = 'video',
  ) => {
    unlockAudio();
    stopSpeaking();
    setExperience({
      type: 'lesson',
      key: Date.now(),
      skillId,
      initialStage,
    });
  };

  const startNextRecommendedLesson = () => {
    unlockAudio();
    const nextUnwatched = SKILL_LIST.find(
      (s) => !progress.watchedLessons.includes(s.id),
    );
    const targetSkill = nextUnwatched
      ? nextUnwatched.id
      : getWeakestSkill(progress);
    startLesson(targetSkill, 'video');
  };

  const startDailySprint = () => {
    unlockAudio();
    stopSpeaking();
    const questions = buildAdaptiveSprint(progress);
    setExperience({
      type: 'session',
      key: Date.now(),
      mode: 'sprint',
      title: 'Daily Clan Sprint',
      questions,
    });
  };

  const startMockTest = () => {
    unlockAudio();
    stopSpeaking();
    const questions = buildMockExam();
    setExperience({
      type: 'session',
      key: Date.now(),
      mode: 'mock',
      title: 'i-Ready Mock Test',
      questions,
    });
  };

  const startMistakeFixer = () => {
    unlockAudio();
    stopSpeaking();
    if (progress.mistakes.length === 0) {
      startDailySprint();
      return;
    }
    const questions = progress.mistakes.slice(0, 8).map((m) => m.question);
    setExperience({
      type: 'session',
      key: Date.now(),
      mode: 'mistakes',
      title: 'Trap Notebook Review',
      questions,
    });
  };

  const handleMarkWatched = (skillId: SkillId) => {
    setProgress((prev) => {
      if (prev.watchedLessons.includes(skillId)) return prev;
      return {
        ...prev,
        stars: prev.stars + 1,
        watchedLessons: [...prev.watchedLessons, skillId],
      };
    });
  };

  const handleReplaySession = () => {
    if (!experience || experience.type !== 'session') return;
    if (experience.mode === 'sprint') startDailySprint();
    else if (experience.mode === 'mock') startMockTest();
    else startMistakeFixer();
  };

  const handleRecordAttempt = (
    question: MathQuestion,
    isCorrect: boolean,
    starBonus: number,
    trapNote?: { en: string; zh: string },
  ) => {
    setProgress((prev) =>
      recordQuestionAttempt(prev, question, isCorrect, starBonus, trapNote),
    );
  };

  const handleCompleteMock = (result: MockTestResult) => {
    setProgress((prev) => recordMockResult(prev, result));
  };

  const handleSprintFinished = () => {
    setProgress((prev) => ({
      ...prev,
      sprintsCompleted: prev.sprintsCompleted + 1,
    }));
  };

  const handleSelectCat = (catId: string) => {
    setProgress((prev) => ({ ...prev, activeCatId: catId }));
  };

  const handleChangeStoryMode = (storyMode: StoryMode) => {
    setProgress((prev) => ({ ...prev, storyMode }));
  };

  const handleToggleSound = () => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleResetProgress = () => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
    saveProgress(fresh);
  };

  const handleNavClick = (tab: AppTab) => {
    stopSpeaking();
    setExperience(null);
    if (tab === 'mock') {
      startMockTest();
      return;
    }
    setActiveTab(tab);
  };

  const activeCat = getActiveCat(progress);

  const navItems: Array<{ id: AppTab; label: string }> = [
    { id: 'camp', label: 'Camp' },
    { id: 'lessons', label: 'Lessons' },
    { id: 'mock', label: 'Mock Test' },
    { id: 'progress', label: 'Progress' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162B20]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="bg-white border-b border-[#D8E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('camp')}
            className="font-display text-xl font-bold tracking-tight text-[#162B20] whitespace-nowrap shrink-0 cursor-pointer"
          >
            StarClan Math
          </button>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A6154]"
          >
            {navItems.map((item) => {
              const isActive =
                (experience?.type === 'session' &&
                  experience.mode === 'mock' &&
                  item.id === 'mock') ||
                (experience?.type === 'lesson' && item.id === 'lessons') ||
                (!experience && activeTab === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#1F6F4A] text-[#162B20] font-semibold'
                      : 'border-transparent hover:text-[#162B20] hover:border-[#C2CEC6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={startNextRecommendedLesson}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#1F6F4A] hover:bg-[#175538] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Next Lesson
          </button>
        </div>

        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#EEF2EC] px-4 py-2 flex items-center justify-around gap-2 text-xs font-medium text-[#4A6154]"
        >
          {navItems.map((item) => {
            const isActive =
              (experience?.type === 'session' &&
                experience.mode === 'mock' &&
                item.id === 'mock') ||
              (experience?.type === 'lesson' && item.id === 'lessons') ||
              (!experience && activeTab === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-2 py-1 rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#1F6F4A] font-bold underline underline-offset-4'
                    : 'hover:text-[#162B20]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1">
        {experience?.type === 'lesson' ? (
          <LessonFlow
            key={experience.key}
            skillId={experience.skillId}
            initialStage={experience.initialStage}
            activeCat={activeCat}
            storyMode={progress.storyMode}
            soundEnabled={progress.soundEnabled}
            stars={progress.stars}
            streak={progress.streak}
            hasWatched={progress.watchedLessons.includes(experience.skillId)}
            onToggleSound={handleToggleSound}
            onMarkWatched={handleMarkWatched}
            onRecordAttempt={handleRecordAttempt}
            onSelectAnotherLesson={(s) => startLesson(s, 'video')}
            onExit={() => {
              stopSpeaking();
              setExperience(null);
              setActiveTab('lessons');
            }}
          />
        ) : experience?.type === 'session' ? (
          <PracticeSession
            key={experience.key}
            mode={experience.mode}
            title={experience.title}
            initialQuestions={experience.questions}
            activeCat={activeCat}
            langMode="en"
            storyMode={progress.storyMode}
            soundEnabled={progress.soundEnabled}
            stars={progress.stars}
            streak={progress.streak}
            onRecordAttempt={handleRecordAttempt}
            onCompleteMock={handleCompleteMock}
            onSprintFinished={handleSprintFinished}
            onExit={() => {
              stopSpeaking();
              setExperience(null);
              setActiveTab('camp');
            }}
            onStartSkillDrill={(s) => startLesson(s, 'video')}
            onPlayAgain={handleReplaySession}
          />
        ) : activeTab === 'camp' ? (
          <CampView
            progress={progress}
            onStartLesson={startLesson}
            onStartSprint={startDailySprint}
            onStartMock={startMockTest}
            onStartMistakes={startMistakeFixer}
            onSelectCat={handleSelectCat}
            onChangeStoryMode={handleChangeStoryMode}
            onToggleSound={handleToggleSound}
          />
        ) : activeTab === 'lessons' ? (
          <SkillsView
            progress={progress}
            onStartLesson={startLesson}
            onStartSprint={startDailySprint}
          />
        ) : (
          <ProgressView
            progress={progress}
            onStartSkill={(s) => startLesson(s, 'video')}
            onStartMistakes={startMistakeFixer}
            onStartMock={startMockTest}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>
    </div>
  );
}
