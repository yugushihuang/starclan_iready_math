import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Play, SkipForward } from 'lucide-react';
import {
  CAT_COMPANIONS,
  SKILL_CATEGORIES,
  SKILL_LIST,
} from '../data/companions';
import {
  CONCEPT_VIDEO_LESSONS,
  getLessonTotalSeconds,
} from '../data/videoLessons';
import { PlayerProgress, SkillCategory, SkillId } from '../types';
import { getSkillMasteryPct } from '../utils/storage';

interface SkillsViewProps {
  progress: PlayerProgress;
  onStartLesson: (skillId: SkillId, startStage?: 'video' | 'practice') => void;
  onStartSprint: () => void;
}

export function SkillsView({
  progress,
  onStartLesson,
  onStartSprint,
}: SkillsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILL_LIST
      : SKILL_LIST.filter((s) => s.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-[#DCE8CE]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs sm:text-sm font-bold text-[#15803D]">
            {SKILL_LIST.length} Animated Video Lessons · Matched to Full i-Ready
            Diagnostic
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#163022]">
            Brightheart’s Cartoon Lessons &amp; Practice
          </h1>
          <p className="text-sm sm:text-base text-[#446251] leading-relaxed font-medium">
            Watch the lively Warrior Cats cartoon first and pass the 1-tap
            Paw-Check to earn +2 Cat Treats, then unlock the 3-Paw Quest!
          </p>
        </div>

        <button
          type="button"
          onClick={onStartSprint}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#163022] hover:bg-[#15803D] border-b-4 border-[#0A1810] active:translate-y-0.5 active:border-b-2 rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-end"
        >
          Mix All Skills (Sprint)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Domain Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {SKILL_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredSkills.map((skill) => {
          const lesson = CONCEPT_VIDEO_LESSONS[skill.id];
          const mentor =
            CAT_COMPANIONS.find((c) => c.id === lesson.mentorCatId) ??
            CAT_COMPANIONS[0];
          const stat = progress.skills[skill.id];
          const mastery = getSkillMasteryPct(stat);
          const isMastered = mastery >= 80 && stat.attempted >= 3;
          const watched = progress.watchedLessons.includes(skill.id);
          const durationSec = getLessonTotalSeconds(lesson);

          return (
            <article
              key={skill.id}
              className="bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-6 shadow-[0_5px_0_0_#E3EDD9] flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#446251]">
                  <span>
                    {lesson.lessonNum} · {durationSec}s cartoon · {stat.correct}/
                    {stat.attempted} correct
                  </span>
                  {isMastered ? (
                    <span className="inline-flex items-center gap-1 text-[#15803D]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mastered
                    </span>
                  ) : watched ? (
                    <span className="text-[#15803D]">Cartoon Watched</span>
                  ) : (
                    <span className="font-math text-[#163022] tabular-nums">
                      {mastery}% mastery
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#E3EDD9] bg-[#EEF2EC] shrink-0">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold text-[#163022] leading-snug">
                      {skill.index} {lesson.titleEn}
                    </h2>
                    <p className="text-xs font-bold text-[#15803D] mt-0.5">
                      Hosted by {mentor.name}
                    </p>
                    <p className="text-xs sm:text-sm text-[#446251] mt-1 font-medium">
                      {lesson.subtitleEn}
                    </p>
                  </div>
                </div>

                <div className="w-full h-2.5 bg-[#EFEAD8] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isMastered ? 'bg-[#16A34A]' : 'bg-[#EA7B2A]'
                    }`}
                    style={{
                      width: `${Math.max(mastery, stat.attempted > 0 ? 8 : 0)}%`,
                    }}
                  />
                </div>

                <div className="bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-2xl p-3.5 space-y-1">
                  <div className="text-xs font-bold text-[#B45309]">
                    Secret trick taught in this cartoon
                  </div>
                  <p className="font-math text-xs sm:text-sm font-semibold text-[#163022] leading-relaxed">
                    {lesson.formulaRuleEn}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onStartLesson(skill.id, 'video')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] border-b-4 border-[#14532D] active:translate-y-0.5 active:border-b-2 rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {watched
                    ? 'Rewatch Cartoon'
                    : 'Watch Cartoon & Unlock (+2 Treats)'}
                </button>
                {watched && (
                  <button
                    type="button"
                    onClick={() => onStartLesson(skill.id, 'practice')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-bold text-[#163022] bg-[#FEF3C7] hover:bg-[#FDE68A] border-b-4 border-[#D97706] active:translate-y-0.5 active:border-b-2 rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <SkipForward className="w-4 h-4 text-[#B45309]" />
                    Practice Now
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
