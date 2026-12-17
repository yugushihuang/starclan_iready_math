import React from 'react';
import { CheckCircle2, Flame, Gift, Sparkles, Star } from 'lucide-react';
import { DAILY_QUEST_DEFS } from '../data/unlockables';
import { PlayerProgress } from '../types';
import { playCorrectSound } from '../utils/audio';

interface DailyQuestsBannerProps {
  progress: PlayerProgress;
  onClaimQuest: (questId: string) => void;
}

export function DailyQuestsBanner({
  progress,
  onClaimQuest,
}: DailyQuestsBannerProps) {
  const daysVisited = Math.max(1, progress.visitDates.length);

  return (
    <section className="bg-[#FFFDF8] border-2 border-[#BAE6FD] rounded-3xl p-5 sm:p-6 shadow-[0_5px_0_0_#E0F2FE] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0369A1]">
            <Sparkles className="w-4 h-4 text-[#0284C7]" />
            <span>Today’s Clan Quests · Fresh Bonus Stars &amp; Cat Treats</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#163022]">
            Complete Daily Missions for Extra Stars &amp; Yummy Treats!
          </h2>
        </div>

        <div className="inline-flex items-center gap-4 text-xs font-bold text-[#446251] tabular-nums shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFF7ED] border-2 border-[#FED7AA] text-[#C2410C]">
            <Flame className="w-4 h-4 fill-[#F97316] text-[#EA580C]" />
            {daysVisited} {daysVisited === 1 ? 'Day' : 'Days'} at Camp
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] text-[#047857]">
            <Gift className="w-4 h-4 text-[#059669]" />
            {progress.treats} Cat Treats
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {DAILY_QUEST_DEFS.map((quest) => {
          const { current, target } = quest.getProgress(progress);
          const pct = Math.min(100, Math.round((current / Math.max(1, target)) * 100));
          const isComplete = current >= target;
          const isClaimed = progress.dailyQuests.claimedIds.includes(quest.id);

          return (
            <div
              key={quest.id}
              className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 transition-all ${
                isClaimed
                  ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                  : isComplete
                    ? 'bg-[#FEFCE8] border-[#F59E0B] shadow-[0_4px_0_0_#FEF08A]'
                    : 'bg-white border-[#E2ECF2]'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base text-[#163022]">
                    {quest.title}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B45309] tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#D97706]" />
                    +{quest.rewardStars}★ · +{quest.rewardTreats} Treats
                  </span>
                </div>
                <p className="text-xs font-medium text-[#446251]">
                  {quest.subtitle}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#567361] tabular-nums">
                  <span>Progress</span>
                  <span>
                    {current} / {target}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-[#EFEAD8] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isComplete ? 'bg-[#16A34A]' : 'bg-[#0284C7]'
                    }`}
                    style={{ width: `${Math.max(current > 0 ? 10 : 0, pct)}%` }}
                  />
                </div>

                {isClaimed ? (
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] pt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Reward Claimed!
                  </div>
                ) : isComplete ? (
                  <button
                    type="button"
                    onClick={() => {
                      playCorrectSound(progress.soundEnabled);
                      onClaimQuest(quest.id);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] border-b-[3px] border-[#B45309] active:translate-y-0.5 text-white text-xs font-bold cursor-pointer transition-all"
                  >
                    Claim +{quest.rewardStars}★ &amp; +{quest.rewardTreats} Treats!
                  </button>
                ) : (
                  <div className="text-[11px] font-semibold text-[#64748B] pt-0.5">
                    Keep playing to unlock this bonus!
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
