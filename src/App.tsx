import React, { useEffect, useState } from 'react';
import { APP_LOGO_IMAGE, SKILL_LIST } from './data/companions';
import {
  buildAdaptiveSprint,
  buildMockExam,
} from './engine/questionGenerator';
import {
  AppTab,
  CampThemeId,
  CatAccessoryId,
  MathQuestion,
  MockTestResult,
  PlayerProgress,
  SessionMode,
  SkillId,
  StoryMode,
} from './types';
import {
  applyCatCareAction,
  awardThreeQuestionBonus,
  claimDailyQuestReward,
  createDefaultProgress,
  getActiveCat,
  getWeakestSkill,
  loadProgress,
  openStarClanChest,
  recordCartoonWatched,
  recordClosestJumpWin,
  recordMockResult,
  recordQuestionAttempt,
  recordTimesFactMastered,
  saveProgress,
} from './utils/storage';
import { stopSpeaking, unlockAudio } from './utils/audio';
import { CampView } from './components/CampView';
import { SkillsView } from './components/SkillsView';
import { ProgressView } from './components/ProgressView';
import { PracticeSession } from './components/PracticeSession';
import { LessonFlow } from './components/LessonFlow';
import { CatTricksArena } from './components/CatTricksArena';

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
    const hasWatched = progress.watchedLessons.includes(skillId);
    setExperience({
      type: 'lesson',
      key: Date.now(),
      skillId,
      initialStage: hasWatched ? initialStage : 'video',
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
    setProgress((prev) => recordCartoonWatched(prev, skillId));
  };

  const handleThreeQuestionBonus = () => {
    setProgress((prev) => awardThreeQuestionBonus(prev));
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

  const handleSelectAccessory = (equippedAccessory: CatAccessoryId) => {
    setProgress((prev) => ({ ...prev, equippedAccessory }));
  };

  const handleSelectTheme = (activeThemeId: CampThemeId) => {
    setProgress((prev) => ({ ...prev, activeThemeId }));
  };

  const handleClaimDailyQuest = (questId: string) => {
    setProgress((prev) => claimDailyQuestReward(prev, questId));
  };

  const handleCatCare = (catId: string, actionId: string) => {
    setProgress((prev) => applyCatCareAction(prev, catId, actionId));
  };

  const handleOpenChest = () => {
    const result = openStarClanChest(progress);
    setProgress(result.nextProgress);
    return {
      wonStickerId: result.wonStickerId,
      bonusTreats: result.bonusTreats,
    };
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

  const handleMasterTimesFact = (a: number, b: number, awardStar: boolean) => {
    setProgress((prev) => recordTimesFactMastered(prev, a, b, awardStar));
  };

  const handleClosestJumpWin = () => {
    setProgress((prev) => recordClosestJumpWin(prev));
  };

  const activeCat = getActiveCat(progress);

  const navItems: Array<{ id: AppTab; label: string }> = [
    { id: 'camp', label: 'Camp' },
    { id: 'lessons', label: 'Lessons' },
    { id: 'tricks', label: 'Cat Tricks' },
    { id: 'mock', label: 'Mock Test' },
    { id: 'progress', label: 'Progress' },
  ];

  return (
    <div className="min-h-screen flex flex-col text-[#163022]">
      {/* Strict 3-Zone Playful Storybook Top Bar */}
      <header className="bg-[#FFFDF7]/95 backdrop-blur-xs border-b-2 border-[#DCE8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('camp')}
            className="inline-flex items-center gap-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#163022] whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#D97706] shadow-xs bg-[#FEF9C3] shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
              <img
                src={APP_LOGO_IMAGE}
                alt="Jessica and Brightheart StarClan Math logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-105"
              />
            </span>
            <span>StarClan Math</span>
          </button>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-base font-bold text-[#476654]"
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
                  className={`py-1.5 border-b-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#16A34A] text-[#163022]'
                      : 'border-transparent hover:text-[#163022] hover:border-[#B9D4AC]'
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
            className="px-5 py-2.5 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] border-b-4 border-[#14532D] active:translate-y-0.5 active:border-b-2 rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Next Lesson
          </button>
        </div>

        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E6F0DA] px-4 py-2 flex items-center justify-around gap-2 text-xs font-bold text-[#476654]"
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
                className={`px-2 py-1 rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#15803D] underline decoration-2 underline-offset-4'
                    : 'hover:text-[#163022]'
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
            onThreeQuestionBonus={handleThreeQuestionBonus}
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
            minQuestionsGoal={experience.mode === 'mock' ? 0 : 3}
            onMinGoalReached={handleThreeQuestionBonus}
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
            onOpenCatTricks={() => handleNavClick('tricks')}
            onSelectCat={handleSelectCat}
            onSelectAccessory={handleSelectAccessory}
            onSelectTheme={handleSelectTheme}
            onClaimDailyQuest={handleClaimDailyQuest}
            onCatCare={handleCatCare}
            onOpenChest={handleOpenChest}
            onChangeStoryMode={handleChangeStoryMode}
            onToggleSound={handleToggleSound}
          />
        ) : activeTab === 'lessons' ? (
          <SkillsView
            progress={progress}
            onStartLesson={startLesson}
            onStartSprint={startDailySprint}
          />
        ) : activeTab === 'tricks' ? (
          <CatTricksArena
            progress={progress}
            onMasterFact={handleMasterTimesFact}
            onClosestJumpWin={handleClosestJumpWin}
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
