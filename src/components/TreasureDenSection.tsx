import React, { useState } from 'react';
import {
  Award,
  Check,
  Crown,
  Gift,
  Lock,
  Sparkles,
  Star,
  Trees,
} from 'lucide-react';
import { CAT_COMPANIONS } from '../data/companions';
import {
  CAMP_THEMES,
  CAT_ACCESSORIES,
  CLAN_BADGES,
  getTreasureSummary,
} from '../data/unlockables';
import { CampThemeId, CatAccessoryId, PlayerProgress } from '../types';
import { playCorrectSound, playSelectSound } from '../utils/audio';

type TreasureTab = 'cats' | 'gear' | 'worlds' | 'badges';

interface TreasureDenSectionProps {
  progress: PlayerProgress;
  onSelectCat: (catId: string) => void;
  onSelectAccessory: (accessoryId: CatAccessoryId) => void;
  onSelectTheme: (themeId: CampThemeId) => void;
}

export function TreasureDenSection({
  progress,
  onSelectCat,
  onSelectAccessory,
  onSelectTheme,
}: TreasureDenSectionProps) {
  const [tab, setTab] = useState<TreasureTab>('cats');
  const summary = getTreasureSummary(progress);

  const tabs: Array<{
    id: TreasureTab;
    label: string;
    count: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'cats',
      label: 'Warrior Cats',
      count: `${summary.unlockedCats}/${CAT_COMPANIONS.length}`,
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      id: 'gear',
      label: 'Dress-Up Gear',
      count: `${summary.unlockedAccessories}/${CAT_ACCESSORIES.length - 1}`,
      icon: <Crown className="w-4 h-4" />,
    },
    {
      id: 'worlds',
      label: 'Camp Worlds',
      count: `${summary.unlockedThemes}/${CAMP_THEMES.length}`,
      icon: <Trees className="w-4 h-4" />,
    },
    {
      id: 'badges',
      label: 'Trophy Badges',
      count: `${summary.unlockedBadges}/${CLAN_BADGES.length}`,
      icon: <Award className="w-4 h-4" />,
    },
  ];

  return (
    <section className="space-y-5">
      {/* Header + Next Surprise Banner */}
      <div className="bg-[#FFFDF8] border-2 border-[#FDE68A] rounded-3xl p-5 sm:p-6 shadow-[0_5px_0_0_#FEF3C7] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#B45309]">
            <Gift className="w-4 h-4 text-[#D97706]" />
            <span>
              StarClan Treasure Den · {summary.totalUnlocked} of{' '}
              {summary.totalItems} Treasures Unlocked
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#163022]">
            Unlock 10 Real Warrior Cats, Live Dress-Up &amp; Magic Camp Worlds!
          </h2>
          <p className="text-sm text-[#446251] font-medium">
            {summary.nextSurprise ? (
              <>
                Next surprise in{' '}
                <strong className="text-[#B45309]">
                  {summary.nextSurprise.starsNeeded}{' '}
                  {summary.nextSurprise.starsNeeded === 1 ? 'star' : 'stars'}
                </strong>
                :{' '}
                <strong className="text-[#163022]">
                  {summary.nextSurprise.name}
                </strong>{' '}
                ({summary.nextSurprise.kind})!
              </>
            ) : (
              'Amazing, Jessica! You unlocked every single star treasure in StarClan!'
            )}
          </p>
        </div>

        {/* 4 Interactive Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playSelectSound(progress.soundEnabled);
                  setTab(t.id);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#163022] text-white border-b-2 border-[#0A1810]'
                    : 'bg-white border-2 border-[#D7E6CA] text-[#446251] hover:text-[#163022] hover:border-[#F59E0B]'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
                <span
                  className={`font-math tabular-nums ${
                    active ? 'text-[#FDE047]' : 'text-[#567361]'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 10 REAL WARRIOR CATS */}
      {tab === 'cats' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CAT_COMPANIONS.map((cat) => {
            const unlocked = progress.stars >= cat.unlockStars;
            const isSelected = progress.activeCatId === cat.id;
            const remaining = Math.max(0, cat.unlockStars - progress.stars);

            return (
              <button
                key={cat.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  playCorrectSound(progress.soundEnabled);
                  onSelectCat(cat.id);
                }}
                className={`text-left bg-[#FFFDF8] rounded-3xl border-2 p-3.5 transition-all flex flex-col gap-3 ${
                  isSelected
                    ? 'border-[#16A34A] ring-4 ring-[#BBF7D0] shadow-[0_5px_0_0_#BBF7D0]'
                    : unlocked
                      ? 'border-[#D7E6CA] hover:border-[#F59E0B] hover:-translate-y-1 shadow-[0_4px_0_0_#E3EDD9] cursor-pointer'
                      : 'border-[#E5EBE2] opacity-85 cursor-not-allowed'
                }`}
              >
                <div className="aspect-square w-full rounded-2xl overflow-hidden bg-[#EEF2EC] relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover object-center ${
                      unlocked ? '' : 'grayscale opacity-50'
                    }`}
                  />
                  {!unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#163022]/35">
                      <span className="w-10 h-10 rounded-full bg-white/95 text-[#163022] flex items-center justify-center shadow-sm">
                        <Lock className="w-4 h-4" />
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display font-bold text-base text-[#163022] truncate">
                        {cat.name}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                      )}
                    </div>
                    <div className="text-xs font-semibold text-[#567361] truncate mt-0.5">
                      {cat.clanTitle}
                    </div>
                  </div>

                  <div className="text-xs font-bold pt-2 border-t border-[#E6F0DA] tabular-nums">
                    {isSelected ? (
                      <span className="text-[#15803D]">Active Hero</span>
                    ) : unlocked ? (
                      <span className="text-[#446251]">Choose {cat.name}</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#B45309]">
                        <Star className="w-3 h-3 fill-[#F59E0B] text-[#D97706]" />
                        {remaining} more {remaining === 1 ? 'star' : 'stars'}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* TAB 2: LIVE DRESS-UP GEAR FOR BRIGHTHEART & FRIENDS */}
      {tab === 'gear' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAT_ACCESSORIES.map((item) => {
            const unlocked = progress.stars >= item.unlockStars;
            const isEquipped = progress.equippedAccessory === item.id;
            const remaining = Math.max(0, item.unlockStars - progress.stars);

            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  playCorrectSound(progress.soundEnabled);
                  onSelectAccessory(item.id);
                }}
                className={`text-left bg-[#FFFDF8] rounded-3xl border-2 p-4 transition-all flex items-center gap-4 ${
                  isEquipped
                    ? 'border-[#16A34A] ring-4 ring-[#BBF7D0] shadow-[0_5px_0_0_#BBF7D0]'
                    : unlocked
                      ? 'border-[#D7E6CA] hover:border-[#F59E0B] hover:-translate-y-0.5 shadow-[0_4px_0_0_#E3EDD9] cursor-pointer'
                      : 'border-[#E5EBE2] opacity-85 cursor-not-allowed'
                }`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 border-white shadow-xs relative"
                  style={{ backgroundColor: item.swatchBg }}
                >
                  <Crown
                    className="w-7 h-7"
                    style={{ color: unlocked ? item.swatchAccent : '#94A3B8' }}
                  />
                  {!unlocked && (
                    <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#163022] text-white flex items-center justify-center">
                      <Lock className="w-3 h-3" />
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-base text-[#163022] truncate">
                      {item.name}
                    </span>
                    {isEquipped && (
                      <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#446251] font-medium leading-snug">
                    {item.description}
                  </p>
                  <div className="text-xs font-bold pt-1 tabular-nums">
                    {isEquipped ? (
                      <span className="text-[#15803D]">
                        Wearing Now (look up at Hero!)
                      </span>
                    ) : unlocked ? (
                      <span className="text-[#0284C7]">Tap to wear live</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#B45309]">
                        <Star className="w-3 h-3 fill-[#F59E0B] text-[#D97706]" />
                        Unlock in {remaining}{' '}
                        {remaining === 1 ? 'star' : 'stars'} ({item.unlockStars}★)
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* TAB 3: UNLOCKABLE MAGIC CAMP WORLDS */}
      {tab === 'worlds' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAMP_THEMES.map((theme) => {
            const unlocked = progress.stars >= theme.unlockStars;
            const isSelected = progress.activeThemeId === theme.id;
            const remaining = Math.max(0, theme.unlockStars - progress.stars);

            return (
              <button
                key={theme.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  playCorrectSound(progress.soundEnabled);
                  onSelectTheme(theme.id);
                }}
                className={`text-left bg-[#FFFDF8] rounded-3xl border-2 overflow-hidden transition-all flex flex-col ${
                  isSelected
                    ? 'border-[#16A34A] ring-4 ring-[#BBF7D0] shadow-[0_5px_0_0_#BBF7D0]'
                    : unlocked
                      ? 'border-[#D7E6CA] hover:border-[#F59E0B] hover:-translate-y-0.5 shadow-[0_4px_0_0_#E3EDD9] cursor-pointer'
                      : 'border-[#E5EBE2] opacity-85 cursor-not-allowed'
                }`}
              >
                <div
                  className="h-24 w-full relative flex items-center justify-center"
                  style={{ background: theme.previewGradient }}
                >
                  {!unlocked && (
                    <span className="w-10 h-10 rounded-full bg-white/95 text-[#163022] flex items-center justify-center shadow-sm">
                      <Lock className="w-4 h-4" />
                    </span>
                  )}
                  {isSelected && (
                    <span className="px-3 py-1 rounded-full bg-white/95 text-xs font-bold text-[#15803D] shadow-xs">
                      Active Camp World
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-display font-bold text-base text-[#163022]">
                      {theme.name}
                    </div>
                    <p className="text-xs text-[#446251] font-medium mt-0.5">
                      {theme.subtitle}
                    </p>
                  </div>

                  <div className="text-xs font-bold pt-2 border-t border-[#E6F0DA] tabular-nums">
                    {isSelected ? (
                      <span className="text-[#15803D]">
                        Lighting up your Camp now
                      </span>
                    ) : unlocked ? (
                      <span className="text-[#0284C7]">
                        Tap to transform Camp Clearing
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#B45309]">
                        <Star className="w-3 h-3 fill-[#F59E0B] text-[#D97706]" />
                        {remaining} more {remaining === 1 ? 'star' : 'stars'} (
                        {theme.unlockStars}★)
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* TAB 4: ACHIEVEMENT TROPHY BADGES */}
      {tab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CLAN_BADGES.map((badge) => {
            const state = badge.check(progress);
            const pct = Math.round((state.current / Math.max(1, state.target)) * 100);

            return (
              <div
                key={badge.id}
                className={`bg-[#FFFDF8] rounded-3xl border-2 p-4 flex flex-col justify-between gap-3 ${
                  state.unlocked
                    ? 'border-[#F59E0B] shadow-[0_5px_0_0_#FEF3C7]'
                    : 'border-[#E5EBE2] opacity-90'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: state.unlocked ? badge.bgTint : '#F1F5F9',
                    }}
                  >
                    <Award
                      className="w-6 h-6"
                      style={{
                        color: state.unlocked ? badge.accentColor : '#94A3B8',
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-base text-[#163022] leading-snug">
                      {badge.name}
                    </div>
                    <p className="text-xs text-[#446251] font-medium mt-0.5">
                      {badge.requirementText}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                    <span
                      className={
                        state.unlocked ? 'text-[#15803D]' : 'text-[#567361]'
                      }
                    >
                      {state.unlocked ? 'Earned!' : 'In Progress'}
                    </span>
                    <span className="font-math text-[#163022]">
                      {state.current} / {state.target}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#EFEAD8] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.max(state.current > 0 ? 10 : 0, pct)}%`,
                        backgroundColor: state.unlocked
                          ? '#16A34A'
                          : badge.accentColor,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
