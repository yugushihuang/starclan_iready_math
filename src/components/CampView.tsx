import React, { useState } from 'react';
import {
  Play,
  SkipForward,
  Volume2,
  VolumeX,
  Lock,
  Check,
  Star,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import {
  CAT_COMPANIONS,
  HERO_CLEARING_IMAGE,
  SKILL_CATEGORIES,
  SKILL_LIST,
  getClanRank,
} from '../data/companions';
import {
  CONCEPT_VIDEO_LESSONS,
  getLessonTotalSeconds,
} from '../data/videoLessons';
import { PlayerProgress, SkillCategory, SkillId, StoryMode } from '../types';
import {
  getActiveCat,
  getOverallReadinessPct,
  getSkillMasteryPct,
  getWeakestSkill,
} from '../utils/storage';

interface CampViewProps {
  progress: PlayerProgress;
  onStartLesson: (skillId: SkillId, startStage?: 'video' | 'practice') => void;
  onStartSprint: () => void;
  onStartMock: () => void;
  onStartMistakes: () => void;
  onSelectCat: (catId: string) => void;
  onChangeStoryMode: (mode: StoryMode) => void;
  onToggleSound: () => void;
}

export function CampView({
  progress,
  onStartLesson,
  onStartSprint,
  onStartMock,
  onStartMistakes,
  onSelectCat,
  onChangeStoryMode,
  onToggleSound,
}: CampViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');
  const activeCat = getActiveCat(progress);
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* HERO 2-COLUMN SPLIT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#D8E0D5] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-[#4A6154]">
              {rankInfo.current.titleEn} · {SKILL_LIST.length} Animated Math Lessons · Paired
              i-Ready Practice
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#162B20] leading-[1.14] tracking-tight">
              Watch a fun Warrior Cat animation, then beat every i-Ready trap
            </h1>

            <p className="text-base text-[#4A6154] leading-relaxed max-w-xl">
              Start each skill with a short, easy-to-follow animated story that
              shows how the math works—then solve 5 paired questions. Already
              know the trick? Tap Skip Video anytime!
            </p>

            {/* Clan Rank Progress Bar */}
            <div className="pt-1 max-w-md space-y-1.5">
              <div className="flex items-center justify-between text-xs font-medium text-[#4A6154] tabular-nums">
                <span>
                  Rank:{' '}
                  <strong className="text-[#162B20]">
                    {rankInfo.current.titleEn}
                  </strong>
                </span>
                <span>
                  {rankInfo.next
                    ? `${progress.stars} / ${rankInfo.next.minStars} stars to ${rankInfo.next.titleEn}`
                    : `${progress.stars} stars · Highest Rank`}
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#EEF2EC] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D97706] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(4, rankInfo.progressPct)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartLesson(recommendedSkillId, 'video')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1F6F4A] hover:bg-[#175538] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch {recommendedLesson.lessonNum} & Practice
              </button>

              <button
                type="button"
                onClick={() => onStartLesson(recommendedSkillId, 'practice')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#162B20] bg-[#EEF2EC] hover:bg-[#E2E9DF] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <SkipForward className="w-4 h-4" />
                Skip Video · Practice
              </button>

              <button
                type="button"
                onClick={onStartMock}
                className="px-4 py-3 text-sm font-semibold text-[#4A6154] bg-white border border-[#D8E0D5] hover:bg-[#FAFBF9] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Mock Test
              </button>

              {progress.mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={onStartMistakes}
                  className="px-4 py-3 text-sm font-semibold text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] hover:bg-[#FEF3C7] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Fix Mistakes ({progress.mistakes.length})
                </button>
              )}
            </div>

            <div className="pt-4 border-t border-[#EEF2EC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A6154]">
              <span>
                Up next:{' '}
                <strong className="text-[#162B20]">
                  {recommendedLesson.lessonNum} · {recommendedLesson.titleEn}
                </strong>{' '}
                ({recommendedSec}s cartoon)
              </span>
              <button
                type="button"
                onClick={onStartSprint}
                className="font-semibold text-[#1F6F4A] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Or run 8-question mixed sprint →
              </button>
            </div>
          </div>
        </div>

        {/* Right Woodland Clearing Visual + Active Companion Overlay */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#D8E0D5] min-h-[340px] bg-[#244332]">
          <img
            src={HERO_CLEARING_IMAGE}
            alt="Sunlit Warrior Cats forest clearing"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover object-[72%_45%] absolute inset-0"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0D1E15]/90 via-[#0D1E15]/30 to-transparent"
            aria-hidden="true"
          />

          <div className="relative h-full flex flex-col justify-end p-5 sm:p-6">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-white/85 shadow-md shrink-0 bg-[#1B3527]">
                <img
                  src={activeCat.image}
                  alt={activeCat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="text-white min-w-0 flex-1 pb-0.5">
                <div className="text-xs text-[#D1FAE5] font-medium">
                  Active Mentor · {activeCat.specialty}
                </div>
                <div className="font-display text-2xl font-bold leading-tight mt-0.5">
                  {activeCat.name}
                </div>
                <p className="text-xs sm:text-sm text-white/90 mt-1 line-clamp-2 leading-snug">
                  “{activeCat.greetingEn}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH 4-COLUMN KPI STRIP */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-[#D8E0D5] rounded-2xl p-5 sm:p-6">
        <div className="space-y-1">
          <div className="text-xs text-[#4A6154]">Videos Watched</div>
          <div className="font-math text-2xl sm:text-3xl font-bold text-[#162B20] tabular-nums">
            {progress.watchedLessons.length} / {SKILL_LIST.length}
          </div>
          <div className="text-xs text-[#4A6154]">Animated concept lessons</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-[#4A6154]">i-Ready Readiness</div>
          <div className="font-math text-2xl sm:text-3xl font-bold text-[#1F6F4A] tabular-nums">
            {readinessPct}%
          </div>
          <div className="text-xs text-[#4A6154] tabular-nums">
            {masteredCount} of {SKILL_LIST.length} skills mastered
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-[#4A6154]">Starlight Earned</div>
          <div className="font-math text-2xl sm:text-3xl font-bold text-[#162B20] tabular-nums flex items-center gap-1.5">
            <Star className="w-5 h-5 fill-[#F59E0B] text-[#D97706]" />
            {progress.stars}
          </div>
          <div className="text-xs text-[#4A6154] tabular-nums">
            Best streak: {progress.bestStreak}
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-[#4A6154]">Practice Accuracy</div>
          <div className="font-math text-2xl sm:text-3xl font-bold text-[#162B20] tabular-nums">
            {progress.totalAnswered > 0
              ? `${Math.round((progress.totalCorrect / progress.totalAnswered) * 100)}%`
              : '—'}
          </div>
          <div className="text-xs text-[#4A6154] tabular-nums">
            {progress.totalCorrect} / {progress.totalAnswered} solved
          </div>
        </div>
      </section>

      {/* 12 ANIMATED VIDEO LESSONS + PAIRED PRACTICE PATH */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#162B20]">
              {SKILL_LIST.length} Animated Concept Lessons
            </h2>
            <p className="text-sm text-[#4A6154] mt-0.5">
              Every single i-Ready exam topic—watch the 40-second cartoon, then
              practice 5 paired questions or skip straight to practice.
            </p>
          </div>

          {/* Clean Domain Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#162B20] text-white'
                      : 'bg-white border border-[#D8E0D5] text-[#4A6154] hover:text-[#162B20] hover:bg-[#EEF2EC]'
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

            return (
              <article
                key={skill.id}
                className="bg-white border border-[#D8E0D5] rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A6154]">
                    <span>
                      {lesson.lessonNum} · {durationSec}s cartoon · 5 questions
                    </span>
                    {watched ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#059669]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Watched
                      </span>
                    ) : (
                      <span className="font-math font-semibold text-[#162B20] tabular-nums">
                        {mastery}%
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#D8E0D5] bg-[#EEF2EC] shrink-0">
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#162B20] leading-snug">
                        {lesson.titleEn}
                      </h3>
                      <p className="text-xs text-[#4A6154] mt-0.5">
                        Hosted by {mentor.name}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#4A6154] leading-relaxed">
                    {lesson.subtitleEn}
                  </p>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-[#4A6154] tabular-nums">
                      <span>Mastery</span>
                      <span>
                        {mastery}% ({stat.correct}/{stat.attempted})
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#EEF2EC] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          mastery >= 80 ? 'bg-[#059669]' : 'bg-[#1F6F4A]'
                        }`}
                        style={{
                          width: `${Math.max(mastery, stat.attempted > 0 ? 6 : 0)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#EEF2EC]">
                  <button
                    type="button"
                    onClick={() => onStartLesson(skill.id, 'video')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1F6F4A] hover:bg-[#175538] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Watch Video
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartLesson(skill.id, 'practice')}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-[#162B20] bg-[#EEF2EC] hover:bg-[#E2E9DF] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    Skip → Practice
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CLEAN STUDY SETTINGS BAR */}
      <section className="flex flex-wrap items-center justify-between gap-4 py-4 px-5 bg-[#EEF2EC] rounded-2xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#162B20]">
          <BookOpen className="w-4 h-4 text-[#1F6F4A]" />
          <span>Study Settings</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-[#D8E0D5]">
            <button
              type="button"
              onClick={() => onChangeStoryMode('warrior')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                progress.storyMode === 'warrior'
                  ? 'bg-[#162B20] text-white'
                  : 'text-[#4A6154] hover:text-[#162B20]'
              }`}
            >
              Warrior Cat Stories
            </button>
            <button
              type="button"
              onClick={() => onChangeStoryMode('classic')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                progress.storyMode === 'classic'
                  ? 'bg-[#162B20] text-white'
                  : 'text-[#4A6154] hover:text-[#162B20]'
              }`}
            >
              Classic i-Ready Wording
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#162B20] bg-white border border-[#D8E0D5] hover:bg-[#FAFBF9] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {progress.soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#1F6F4A]" />
                Sound On
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#4A6154]" />
                Muted
              </>
            )}
          </button>
        </div>
      </section>

      {/* WARRIOR CAT COMPANIONS GALLERY */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-[#162B20]">
              Your Warrior Cat Companions
            </h2>
            <p className="text-sm text-[#4A6154] mt-0.5">
              Earn stars from lessons and practice to invite all 5 Clan mentors
              into your camp.
            </p>
          </div>
          <div className="text-xs text-[#4A6154] tabular-nums">
            {CAT_COMPANIONS.filter((c) => progress.stars >= c.unlockStars).length}{' '}
            of {CAT_COMPANIONS.length} unlocked
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CAT_COMPANIONS.map((cat) => {
            const unlocked = progress.stars >= cat.unlockStars;
            const isSelected = progress.activeCatId === cat.id;
            const remaining = Math.max(0, cat.unlockStars - progress.stars);

            return (
              <button
                key={cat.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectCat(cat.id)}
                className={`text-left bg-white rounded-2xl border p-3.5 transition-all flex flex-col gap-3 ${
                  isSelected
                    ? 'border-[#1F6F4A] ring-2 ring-[#1F6F4A]/20'
                    : unlocked
                      ? 'border-[#D8E0D5] hover:border-[#1F6F4A] cursor-pointer'
                      : 'border-[#E5EBE2] opacity-80 cursor-not-allowed'
                }`}
              >
                <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#EEF2EC] relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover object-center ${
                      unlocked ? '' : 'grayscale opacity-50'
                    }`}
                  />
                  {!unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#162B20]/30">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-[#162B20] flex items-center justify-center shadow-xs">
                        <Lock className="w-4 h-4" />
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-sm text-[#162B20] truncate">
                        {cat.name}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#1F6F4A] shrink-0" />
                      )}
                    </div>
                    <div className="text-xs text-[#4A6154] truncate mt-0.5">
                      {cat.specialty}
                    </div>
                  </div>

                  <div className="text-xs font-semibold pt-1.5 border-t border-[#EEF2EC] tabular-nums">
                    {isSelected ? (
                      <span className="text-[#1F6F4A]">Active Mentor</span>
                    ) : unlocked ? (
                      <span className="text-[#4A6154]">Select Mentor</span>
                    ) : (
                      <span className="text-[#B45309]">
                        {remaining} more {remaining === 1 ? 'star' : 'stars'}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
