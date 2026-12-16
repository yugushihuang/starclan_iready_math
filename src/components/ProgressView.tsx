import React, { useState } from 'react';
import { ArrowRight, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import { SKILL_LIST, SKILL_MAP } from '../data/companions';
import { PlayerProgress, SkillId } from '../types';
import {
  getOverallReadinessPct,
  getSkillMasteryPct,
  getWeakestSkill,
} from '../utils/storage';

interface ProgressViewProps {
  progress: PlayerProgress;
  onStartSkill: (skillId: SkillId) => void;
  onStartMistakes: () => void;
  onStartMock: () => void;
  onResetProgress: () => void;
}

export function ProgressView({
  progress,
  onStartSkill,
  onStartMistakes,
  onStartMock,
  onResetProgress,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const readiness = getOverallReadinessPct(progress);
  const weakestId = getWeakestSkill(progress);
  const weakestMeta = SKILL_MAP[weakestId];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#DCE8CE]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs sm:text-sm font-bold text-[#15803D]">
            Parent &amp; Student Report · Fast Score-Boost Tracker
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#163022]">
            Jessica’s i-Ready Readiness &amp; Trap Notebook
          </h1>
          <p className="text-sm sm:text-base text-[#446251] leading-relaxed font-medium">
            Short daily 10-minute cartoon lessons with Brightheart plus clearing
            the Trap Notebook is the fastest way to lock in high i-Ready scores
            across all {SKILL_LIST.length} exam topics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {progress.mistakes.length > 0 && (
            <button
              type="button"
              onClick={onStartMistakes}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] border-b-4 border-[#14532D] active:translate-y-0.5 active:border-b-2 rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Fix Mistakes ({progress.mistakes.length})
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onStartMock}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] border-2 border-[#93C5FD] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Take Mock Test
          </button>
        </div>
      </div>

      {/* 3-Column Fast Boost Summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#FFFDF8] border-2 border-[#BBF7D0] rounded-3xl p-6 shadow-[0_5px_0_0_#DCFCE7] space-y-2">
          <div className="text-xs font-bold text-[#446251]">Overall Readiness</div>
          <div className="font-math text-4xl font-bold text-[#15803D] tabular-nums">
            {readiness}%
          </div>
          <p className="text-xs sm:text-sm text-[#446251] leading-relaxed font-medium">
            Goal: reach <strong className="text-[#163022]">85%+</strong> across
            all {SKILL_LIST.length} skills before test day.
          </p>
        </div>

        <div className="bg-[#FFFDF8] border-2 border-[#FDE68A] rounded-3xl p-6 shadow-[0_5px_0_0_#FEF3C7] space-y-2">
          <div className="text-xs font-bold text-[#B45309]">Top Priority Skill</div>
          <div className="text-lg font-bold text-[#163022]">
            {weakestMeta.titleEn}
          </div>
          <p className="text-xs text-[#446251] leading-relaxed font-medium">
            {weakestMeta.trapTipEn}
          </p>
          <button
            type="button"
            onClick={() => onStartSkill(weakestId)}
            className="text-xs font-bold text-[#15803D] hover:underline pt-1 cursor-pointer"
          >
            Watch Cartoon &amp; Practice →
          </button>
        </div>

        <div className="bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-6 shadow-[0_5px_0_0_#E3EDD9] space-y-2">
          <div className="text-xs font-bold text-[#446251]">Recommended 5-Day Plan</div>
          <ul className="text-xs text-[#283B30] space-y-1.5 leading-relaxed font-medium">
            <li>
              <strong>Days 1–2:</strong> Operations, Rounding &amp; Leftovers (Lessons 01–06)
            </li>
            <li>
              <strong>Days 3–4:</strong> Fractions, Shapes, Line Plots &amp; Money (Lessons 07–12)
            </li>
            <li>
              <strong>Day 5:</strong> Clear Trap Notebook + 1 Full i-Ready Mock Test
            </li>
          </ul>
        </div>
      </section>

      {/* Skill Mastery Table */}
      <section className="bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl shadow-[0_5px_0_0_#E3EDD9] overflow-hidden">
        <div className="px-6 py-4 border-b-2 border-[#E6F0DA] flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#163022]">
            Mastery by i-Ready Skill
          </h2>
          <span className="text-xs text-[#4A6154] tabular-nums">
            {SKILL_LIST.length} diagnostic areas
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EEF2EC] text-xs font-semibold text-[#4A6154] bg-[#FAFBF9]">
                <th className="py-3 px-6">Skill</th>
                <th className="py-3 px-4">Solved</th>
                <th className="py-3 px-4">Mastery</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2EC] text-sm">
              {SKILL_LIST.map((s) => {
                const stat = progress.skills[s.id];
                const mastery = getSkillMasteryPct(stat);
                const statusLabel =
                  stat.attempted === 0
                    ? 'Not started'
                    : mastery >= 80 && stat.attempted >= 3
                      ? 'Ready'
                      : 'Needs practice';
                return (
                  <tr key={s.id} className="hover:bg-[#FAFBF9] transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="font-semibold text-[#162B20]">
                        {s.index} {s.titleEn}
                      </div>
                      <div className="text-xs text-[#4A6154]">{s.ireadyTag}</div>
                    </td>
                    <td className="py-3.5 px-4 font-math text-xs text-[#4A6154] tabular-nums whitespace-nowrap">
                      {stat.correct} / {stat.attempted}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-[#EEF2EC] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              mastery >= 80 ? 'bg-[#059669]' : 'bg-[#1F6F4A]'
                            }`}
                            style={{ width: `${mastery}%` }}
                          />
                        </div>
                        <span className="font-math text-xs font-semibold text-[#162B20] tabular-nums w-9">
                          {mastery}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-medium whitespace-nowrap">
                      {statusLabel === 'Ready' ? (
                        <span className="inline-flex items-center gap-1 text-[#059669]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Ready
                        </span>
                      ) : statusLabel === 'Needs practice' ? (
                        <span className="inline-flex items-center gap-1 text-[#B45309]">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Needs practice
                        </span>
                      ) : (
                        <span className="text-[#4A6154]">Not started</span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onStartSkill(s.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#1F6F4A] bg-[#EEF6F0] hover:bg-[#DCF0E2] rounded-lg transition-colors cursor-pointer"
                      >
                        Watch &amp; Practice
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Trap Notebook */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#162B20]">
              Trap Notebook ({progress.mistakes.length})
            </h2>
            <p className="text-xs text-[#4A6154] mt-0.5">
              Questions missed in practice or mock tests appear here until she solves them cleanly.
            </p>
          </div>
          {progress.mistakes.length > 0 && (
            <button
              type="button"
              onClick={onStartMistakes}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#162B20] hover:bg-[#1F6F4A] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Fix All Mistakes
            </button>
          )}
        </div>

        {progress.mistakes.length === 0 ? (
          <div className="bg-white border border-[#D8E0D5] rounded-2xl p-6 text-sm text-[#4A6154]">
            No traps waiting right now. Complete a lesson or Mock Test to
            track any tricky questions here.
          </div>
        ) : (
          <div className="bg-white border border-[#D8E0D5] rounded-2xl divide-y divide-[#EEF2EC] overflow-hidden">
            {progress.mistakes.map((m) => {
              const meta = SKILL_MAP[m.skillId];
              return (
                <div
                  key={m.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="text-xs text-[#4A6154]">{meta.titleEn}</div>
                    <p className="text-sm font-semibold text-[#162B20]">
                      {m.prompt}
                    </p>
                    <p className="text-xs text-[#92400E]">{m.trapNoteEn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartSkill(m.skillId)}
                    className="px-3.5 py-2 text-xs font-semibold text-[#1F6F4A] bg-[#EEF6F0] hover:bg-[#DCF0E2] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Practice Skill
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Mock Test History */}
      {progress.mockHistory.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#162B20]">
            Mock Test History
          </h2>
          <div className="bg-white border border-[#D8E0D5] rounded-2xl divide-y divide-[#EEF2EC]">
            {progress.mockHistory.map((res) => (
              <div
                key={res.id}
                className="px-6 py-4 flex items-center justify-between gap-4 text-sm"
              >
                <div className="text-[#4A6154] tabular-nums">
                  {new Date(res.timestamp).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
                <div className="font-math font-bold text-[#162B20] tabular-nums">
                  {res.percentage}% ({res.score}/{res.total})
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Safe Inline Reset Control */}
      <div className="pt-4 border-t border-[#D8E0D5] flex items-center justify-between gap-4">
        <span className="text-xs text-[#4A6154]">
          Progress is saved automatically on this device.
        </span>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A6154] hover:text-[#DC2626] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#DC2626]">
              Clear all stars &amp; history?
            </span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-3 py-1 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg cursor-pointer"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1 text-xs font-semibold text-[#4A6154] bg-[#EEF2EC] hover:bg-[#E2E9DF] rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
