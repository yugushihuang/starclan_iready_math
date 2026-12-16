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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D8E0D5]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-medium text-[#4A6154]">
            {SKILL_LIST.length} Animated Video Lessons · Matched to Full i-Ready Diagnostic
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#162B20]">
            Concept Cartoons & Paired Practice
          </h1>
          <p className="text-sm sm:text-base text-[#4A6154] leading-relaxed">
            Watch the short animated story first to see how the math works, then
            solve 5 paired questions—or skip straight to practice anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartSprint}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#162B20] hover:bg-[#1F6F4A] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-end"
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
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
              className="bg-white border border-[#D8E0D5] rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4A6154]">
                  <span>
                    {lesson.lessonNum} · {durationSec}s cartoon ·{' '}
                    {stat.correct}/{stat.attempted} correct
                  </span>
                  {isMastered ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#059669]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mastered
                    </span>
                  ) : watched ? (
                    <span className="font-semibold text-[#1F6F4A]">
                      Video Watched
                    </span>
                  ) : (
                    <span className="font-math font-semibold text-[#162B20] tabular-nums">
                      {mastery}% mastery
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#D8E0D5] bg-[#EEF2EC] shrink-0">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold text-[#162B20] leading-snug">
                      {skill.index} {lesson.titleEn}
                    </h2>
                    <p className="text-xs text-[#4A6154] mt-1">
                      {lesson.subtitleEn}
                    </p>
                  </div>
                </div>

                <div className="w-full h-2 bg-[#EEF2EC] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isMastered ? 'bg-[#059669]' : 'bg-[#1F6F4A]'
                    }`}
                    style={{
                      width: `${Math.max(mastery, stat.attempted > 0 ? 6 : 0)}%`,
                    }}
                  />
                </div>

                <div className="bg-[#FAFBF9] border border-[#E6ECE3] rounded-xl p-3.5 space-y-1">
                  <div className="text-xs font-semibold text-[#92400E]">
                    Secret trick taught in this cartoon
                  </div>
                  <p className="font-math text-xs sm:text-sm font-semibold text-[#162B20] leading-relaxed">
                    {lesson.formulaRuleEn}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onStartLesson(skill.id, 'video')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1F6F4A] hover:bg-[#175538] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Video & Practice
                </button>
                <button
                  type="button"
                  onClick={() => onStartLesson(skill.id, 'practice')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#162B20] bg-[#EEF2EC] hover:bg-[#E2E9DF] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <SkipForward className="w-4 h-4" />
                  Skip → Practice
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
