import React, { useState } from 'react';
import {
  Play,
  SkipForward,
  Volume2,
  VolumeX,
  Star,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Trophy,
  Film,
} from 'lucide-react';
import {
  APP_LOGO_IMAGE,
  CAT_COMPANIONS,
  HERO_CLEARING_IMAGE,
  SKILL_CATEGORIES,
  SKILL_LIST,
  getClanRank,
} from '../data/companions';
import { getActiveCampTheme } from '../data/unlockables';
import {
  CONCEPT_VIDEO_LESSONS,
  getLessonTotalSeconds,
} from '../data/videoLessons';
import {
  CampThemeId,
  CatAccessoryId,
  PlayerProgress,
  SkillCategory,
  SkillId,
  StoryMode,
} from '../types';
import {
  getActiveCat,
  getOverallReadinessPct,
  getSkillMasteryPct,
  getWeakestSkill,
} from '../utils/storage';
import { LivingWarriorCat } from './LivingWarriorCat';
import { TreasureDenSection } from './TreasureDenSection';
import { DailyQuestsBanner } from './DailyQuestsBanner';

interface CampViewProps {
  progress: PlayerProgress;
  onStartLesson: (skillId: SkillId, startStage?: 'video' | 'practice') => void;
  onStartSprint: () => void;
  onStartMock: () => void;
  onStartMistakes: () => void;
  onOpenCatTricks: () => void;
  onSelectCat: (catId: string) => void;
  onSelectAccessory: (accessoryId: CatAccessoryId) => void;
  onSelectTheme: (themeId: CampThemeId) => void;
  onClaimDailyQuest: (questId: string) => void;
  onCatCare: (catId: string, actionId: string) => void;
  onOpenChest: () => { wonStickerId: string | null; bonusTreats: number };
  onChangeStoryMode: (mode: StoryMode) => void;
  onToggleSound: () => void;
}

const CATEGORY_ACCENT: Record<
  Exclude<SkillCategory, 'all'>,
  { bg: string; border: string; bar: string }
> = {
  operations: {
    bg: 'bg-[#FFFBF0]',
    border: 'border-[#F3DFB2]',
    bar: 'bg-[#EA7B2A]',
  },
  fractions: {
    bg: 'bg-[#F0F9FF]',
    border: 'border-[#BAE6FD]',
    bar: 'bg-[#0284C7]',
  },
  geometry: {
    bg: 'bg-[#FAF5FF]',
    border: 'border-[#E9D5FF]',
    bar: 'bg-[#9333EA]',
  },
  data: {
    bg: 'bg-[#F0FDF4]',
    border: 'border-[#BBF7D0]',
    bar: 'bg-[#16A34A]',
  },
  measurement: {
    bg: 'bg-[#FFF7ED]',
    border: 'border-[#FED7AA]',
    bar: 'bg-[#D97706]',
  },
};

export function CampView({
  progress,
  onStartLesson,
  onStartSprint,
  onStartMock,
  onStartMistakes,
  onOpenCatTricks,
  onSelectCat,
  onSelectAccessory,
  onSelectTheme,
  onClaimDailyQuest,
  onCatCare,
  onOpenChest,
  onChangeStoryMode,
  onToggleSound,
}: CampViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');
  const activeCat = getActiveCat(progress);
  const activeTheme = getActiveCampTheme(progress.activeThemeId);
  const rankInfo = getClanRank(progress.stars);
  const readinessPct = getOverallReadinessPct(progress);

  const nextUnwatched = SKILL_LIST.find(
    (s) => !progress.watchedLessons.includes(s.id),
  );
  const recommendedSkillId: SkillId = nextUnwatched
    ? nextUnwatched.id
    : getWeakestSkill(progress);
  const recommendedLesson = CONCEPT_VIDEO_LESSONS[recommendedSkillId];
  const recommendedSec = getLessonTotalSeconds(recommendedLesson);

  const masteredCount = SKILL_LIST.filter(
    (s) => getSkillMasteryPct(progress.skills[s.id]) >= 80,
  ).length;

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILL_LIST
      : SKILL_LIST.filter((s) => s.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-10">
      {/* PLAYFUL STORYBOOK HERO 2-COLUMN SPLIT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#E3EDD9] flex flex-col justify-between gap-6">
          <div className="space-y-4">
            {/* Jessica & Brightheart Crest Row */}
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden border-[3px] border-[#F59E0B] shadow-sm bg-[#FEF9C3] shrink-0">
                <img
                  src={APP_LOGO_IMAGE}
                  alt="Jessica and Brightheart emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-105"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-[#15803D]">
                  Jessica &amp; Brightheart’s Forest Camp
                </div>
                <div className="text-xs font-semibold text-[#567361]">
                  {rankInfo.current.titleEn} · {SKILL_LIST.length} Animated
                  Cartoons · Paired i-Ready Practice
                </div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#163022] leading-[1.12] tracking-tight">
              Watch Brightheart’s cartoons, then beat every i-Ready math trap!
            </h1>

            <p className="text-base text-[#446251] leading-relaxed max-w-xl font-medium">
              Watch each short Warrior Cats cartoon, answer Brightheart’s quick
              Paw-Check clue for +2 Cat Treats, then complete the 3-Paw Quest to
              feed and level up your Clan!
            </p>

            {/* Clan Rank Star Trail */}
            <div className="pt-1 max-w-md space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#446251] tabular-nums">
                <span>
                  Clan Rank:{' '}
                  <strong className="text-[#163022]">
                    {rankInfo.current.titleEn}
                  </strong>
                </span>
                <span className="text-[#B45309]">
                  {rankInfo.next
                    ? `${progress.stars} / ${rankInfo.next.minStars} stars to ${rankInfo.next.titleEn}`
                    : `${progress.stars} stars · Highest Rank`}
                </span>
              </div>
              <div className="w-full h-3.5 bg-[#EFEAD8] rounded-full overflow-hidden p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(8, rankInfo.progressPct)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartLesson(recommendedSkillId, 'video')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#16A34A] hover:bg-[#15803D] border-b-4 border-[#14532D] active:translate-y-0.5 active:border-b-2 rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch {recommendedLesson.lessonNum} &amp; Play
              </button>

              {progress.watchedLessons.includes(recommendedSkillId) && (
                <button
                  type="button"
                  onClick={() => onStartLesson(recommendedSkillId, 'practice')}
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-bold text-[#163022] bg-[#FEF3C7] hover:bg-[#FDE68A] border-b-4 border-[#D97706] active:translate-y-0.5 active:border-b-2 rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <SkipForward className="w-4 h-4 text-[#B45309]" />
                  Practice Now
                </button>
              )}

              <button
                type="button"
                onClick={onOpenCatTricks}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-bold text-[#78350F] bg-[#FFFBEB] hover:bg-[#FEF3C7] border-2 border-[#F59E0B] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                9×9 Cat Tricks
              </button>

              <button
                type="button"
                onClick={onStartMock}
                className="px-4 py-3.5 text-sm font-bold text-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] border-2 border-[#93C5FD] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Mock Test
              </button>

              {progress.mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={onStartMistakes}
                  className="px-4 py-3.5 text-sm font-bold text-[#9A3412] bg-[#FFEDD5] hover:bg-[#FED7AA] border-2 border-[#FDBA74] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Fix Mistakes ({progress.mistakes.length})
                </button>
              )}
            </div>

            <div className="pt-4 border-t-2 border-dashed border-[#E4EED8] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#446251]">
              <span>
                Next adventure:{' '}
                <strong className="text-[#163022]">
                  {recommendedLesson.lessonNum} · {recommendedLesson.titleEn}
                </strong>{' '}
                ({recommendedSec}s)
              </span>
              <button
                type="button"
                onClick={onStartSprint}
                className="font-bold text-[#15803D] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Or play 8-question mixed sprint →
              </button>
            </div>
          </div>
        </div>

        {/* Right Enchanted Brightheart Clearing + Live Interactive Animated Cat + Active Camp World Theme! */}
        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border-2 border-[#C8DDB8] shadow-[0_6px_0_0_#D8E7CB] min-h-[380px] bg-[#1E3A2A]">
          <img
            src={HERO_CLEARING_IMAGE}
            alt="Brightheart in a sunlit Warrior Cats woodland clearing"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover object-[56%_36%] absolute inset-0"
          />
          <div
            className={`absolute inset-0 transition-all duration-500 ${activeTheme.heroOverlayClass}`}
            aria-hidden="true"
          />

          {/* Subtle Magical Camp Theme Sparkles */}
          <div className="absolute top-4 left-4 text-xs font-bold text-white/90 bg-[#0D2116]/45 backdrop-blur-xs px-3 py-1 rounded-full">
            {activeTheme.name}
          </div>

          <div className="relative h-full flex flex-col justify-end p-5 sm:p-6">
            <div className="flex items-end gap-3">
              {/* Live Animated, Tap-to-Pet Warrior Cat wearing Jessica's equipped Dress-Up Gear! */}
              <div className="shrink-0 -ml-2 -mb-2 flex flex-col items-center">
                <LivingWarriorCat
                  catId={activeCat.id}
                  pose="cheer"
                  facing="right"
                  size="md"
                  frameless
                  equippedAccessory={progress.equippedAccessory}
                />
                <span
                  className="text-[11px] font-bold -mt-1"
                  style={{ color: activeTheme.sparkleColor }}
                >
                  Tap {activeCat.name}!
                </span>
              </div>

              <div className="text-white min-w-0 flex-1 pb-1">
                <div className={`text-xs font-bold ${activeTheme.accentText}`}>
                  Active Hero · {activeCat.clanTitle}
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold leading-tight mt-0.5 text-[#FFFBEB]">
                  {activeCat.name}
                </div>
                <p className="text-xs sm:text-sm text-white/95 mt-1 line-clamp-3 leading-snug font-medium">
                  “{activeCat.greetingEn}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLAYFUL 4-COLUMN ADVENTURE SCOREBOARD STRIP */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FFFDF8] border-2 border-[#BAE6FD] rounded-3xl p-5 shadow-[0_4px_0_0_#DBEAFE] flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
            <Film className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-bold text-[#446251]">
              Cartoons Watched
            </div>
            <div className="font-math text-2xl sm:text-3xl font-bold text-[#163022] tabular-nums">
              {progress.watchedLessons.length} / {SKILL_LIST.length}
            </div>
            <div className="text-xs text-[#567361]">Story lessons</div>
          </div>
        </div>

        <div className="bg-[#FFFDF8] border-2 border-[#BBF7D0] rounded-3xl p-5 shadow-[0_4px_0_0_#DCFCE7] flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-bold text-[#446251]">
              i-Ready Readiness
            </div>
            <div className="font-math text-2xl sm:text-3xl font-bold text-[#15803D] tabular-nums">
              {readinessPct}%
            </div>
            <div className="text-xs text-[#567361] tabular-nums">
              {masteredCount} of {SKILL_LIST.length} mastered
            </div>
          </div>
        </div>

        <div className="bg-[#FFFDF8] border-2 border-[#FDE68A] rounded-3xl p-5 shadow-[0_4px_0_0_#FEF3C7] flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 fill-[#F59E0B] text-[#D97706]" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-bold text-[#446251]">
              StarClan Stars
            </div>
            <div className="font-math text-2xl sm:text-3xl font-bold text-[#B45309] tabular-nums">
              {progress.stars}
            </div>
            <div className="text-xs text-[#567361] tabular-nums">
              Best streak: {progress.bestStreak}
            </div>
          </div>
        </div>

        <div className="bg-[#FFFDF8] border-2 border-[#E9D5FF] rounded-3xl p-5 shadow-[0_4px_0_0_#F3E8FF] flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#F3E8FF] text-[#7E22CE] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-bold text-[#446251]">
              Practice Accuracy
            </div>
            <div className="font-math text-2xl sm:text-3xl font-bold text-[#163022] tabular-nums">
              {progress.totalAnswered > 0
                ? `${Math.round((progress.totalCorrect / progress.totalAnswered) * 100)}%`
                : '—'}
            </div>
            <div className="text-xs text-[#567361] tabular-nums">
              {progress.totalCorrect} / {progress.totalAnswered} solved
            </div>
          </div>
        </div>
      </section>

      {/* TODAY'S DAILY CLAN QUESTS & CAMPFIRE STREAK */}
      <DailyQuestsBanner
        progress={progress}
        onClaimQuest={onClaimDailyQuest}
      />

      {/* 12 ANIMATED ADVENTURE LESSONS */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#163022]">
              {SKILL_LIST.length} Animated Math Adventures
            </h2>
            <p className="text-sm text-[#446251] mt-1 font-medium">
              Watch Brightheart and ThunderClan act out every single i-Ready
              topic, then try 5 paired questions!
            </p>
          </div>

          {/* Interactive Domain Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#163022] text-white border-b-2 border-[#0A1810]'
                      : 'bg-[#FFFDF8] border-2 border-[#D7E6CA] text-[#446251] hover:text-[#163022] hover:border-[#86EFAC]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => {
            const lesson = CONCEPT_VIDEO_LESSONS[skill.id];
            const mentor =
              CAT_COMPANIONS.find((c) => c.id === lesson.mentorCatId) ??
              CAT_COMPANIONS[0];
            const stat = progress.skills[skill.id];
            const mastery = getSkillMasteryPct(stat);
            const watched = progress.watchedLessons.includes(skill.id);
            const durationSec = getLessonTotalSeconds(lesson);
            const accent =
              CATEGORY_ACCENT[skill.category as Exclude<SkillCategory, 'all'>] ??
              CATEGORY_ACCENT.operations;

            return (
              <article
                key={skill.id}
                className={`${accent.bg} border-2 ${accent.border} rounded-3xl p-5 shadow-[0_5px_0_0_rgba(22,48,34,0.06)] hover:-translate-y-0.5 transition-transform flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#446251]">
                    <span>
                      {lesson.lessonNum} · {durationSec}s cartoon · 5 questions
                    </span>
                    {watched ? (
                      <span className="inline-flex items-center gap-1 text-[#15803D]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Watched
                      </span>
                    ) : (
                      <span className="font-math text-[#163022] tabular-nums">
                        {mastery}%
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-xs bg-[#EEF2EC] shrink-0">
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-[#163022] leading-snug">
                        {lesson.titleEn}
                      </h3>
                      <p className="text-xs font-bold text-[#567361] mt-0.5">
                        Hosted by {mentor.name}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#446251] leading-relaxed font-medium">
                    {lesson.subtitleEn}
                  </p>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[#446251] tabular-nums">
                      <span>Mastery</span>
                      <span>
                        {mastery}% ({stat.correct}/{stat.attempted})
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-white/90 rounded-full overflow-hidden border border-[#E4EED8]">
                      <div
                        className={`h-full rounded-full transition-all ${
                          mastery >= 80 ? 'bg-[#16A34A]' : accent.bar
                        }`}
                        style={{
                          width: `${Math.max(mastery, stat.attempted > 0 ? 8 : 0)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t-2 border-dashed border-[#E2ECD7]">
                  <button
                    type="button"
                    onClick={() => onStartLesson(skill.id, 'video')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-white bg-[#16A34A] hover:bg-[#15803D] border-b-[3px] border-[#14532D] active:translate-y-0.5 active:border-b rounded-2xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {watched ? 'Rewatch Cartoon' : 'Watch Cartoon & Unlock (+2 Treats)'}
                  </button>
                  {watched && (
                    <button
                      type="button"
                      onClick={() => onStartLesson(skill.id, 'practice')}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-bold text-[#163022] bg-white hover:bg-[#FEF3C7] border-2 border-[#D7E6CA] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <SkipForward className="w-3.5 h-3.5 text-[#D97706]" />
                      Practice
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PLAYFUL CAMP SETTINGS BAR */}
      <section className="flex flex-wrap items-center justify-between gap-4 py-4 px-5 bg-[#F1F7E9] border-2 border-[#D7E6CA] rounded-3xl">
        <div className="flex items-center gap-2 text-sm font-bold text-[#163022]">
          <BookOpen className="w-4 h-4 text-[#16A34A]" />
          <span>Camp Settings</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-white rounded-2xl border-2 border-[#D7E6CA]">
            <button
              type="button"
              onClick={() => onChangeStoryMode('warrior')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                progress.storyMode === 'warrior'
                  ? 'bg-[#163022] text-white'
                  : 'text-[#446251] hover:text-[#163022]'
              }`}
            >
              Warrior Cat Stories
            </button>
            <button
              type="button"
              onClick={() => onChangeStoryMode('classic')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                progress.storyMode === 'classic'
                  ? 'bg-[#163022] text-white'
                  : 'text-[#446251] hover:text-[#163022]'
              }`}
            >
              Classic i-Ready Wording
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#163022] bg-white border-2 border-[#D7E6CA] hover:bg-[#FEF9C3] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {progress.soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-[#16A34A]" />
                Voice &amp; Sound On
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-[#64748B]" />
                Muted
              </>
            )}
          </button>
        </div>
      </section>

      {/* STARCLAN PLAY & TREASURE DEN: CAT CARE, MYSTERY CHESTS, 24 CATS, 14 DRESS-UP GEAR, 10 WORLDS & 12 TROPHIES */}
      <TreasureDenSection
        progress={progress}
        onSelectCat={onSelectCat}
        onSelectAccessory={onSelectAccessory}
        onSelectTheme={onSelectTheme}
        onCatCare={onCatCare}
        onOpenChest={onOpenChest}
      />
    </div>
  );
}
