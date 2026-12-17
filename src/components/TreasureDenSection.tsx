import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  Check,
  Crown,
  Gift,
  Heart,
  Lock,
  Sparkles,
  Star,
  Trees,
} from 'lucide-react';
import { CAT_COMPANIONS } from '../data/companions';
import {
  CAMP_THEMES,
  CAT_ACCESSORIES,
  CAT_CARE_ACTIONS,
  CLAN_BADGES,
  STARCLAN_STICKERS,
  STARS_PER_CHEST,
  getCatFriendshipLevel,
  getTreasureSummary,
} from '../data/unlockables';
import {
  CampThemeId,
  CatAccessoryId,
  PlayerProgress,
  WarriorClan,
} from '../types';
import { playCorrectSound, playSelectSound } from '../utils/audio';
import { LivingWarriorCat } from './LivingWarriorCat';

type TreasureTab = 'care' | 'chests' | 'cats' | 'gear' | 'worlds' | 'badges';
type ClanFilter = 'All' | WarriorClan;

interface TreasureDenSectionProps {
  progress: PlayerProgress;
  onSelectCat: (catId: string) => void;
  onSelectAccessory: (accessoryId: CatAccessoryId) => void;
  onSelectTheme: (themeId: CampThemeId) => void;
  onCatCare: (catId: string, actionId: string) => void;
  onOpenChest: () => { wonStickerId: string | null; bonusTreats: number };
}

const CLAN_FILTERS: ClanFilter[] = [
  'All',
  'ThunderClan',
  'RiverClan',
  'WindClan',
  'StarClan',
];

export function TreasureDenSection({
  progress,
  onSelectCat,
  onSelectAccessory,
  onSelectTheme,
  onCatCare,
  onOpenChest,
}: TreasureDenSectionProps) {
  const [tab, setTab] = useState<TreasureTab>('care');
  const [clanFilter, setClanFilter] = useState<ClanFilter>('All');
  const [careMessage, setCareMessage] = useState<string>('');
  const [careHeartBurst, setCareHeartBurst] = useState<number>(0);
  const [lastChestReward, setLastChestReward] = useState<{
    stickerId: string | null;
    bonusTreats: number;
    seq: number;
  } | null>(null);

  const summary = getTreasureSummary(progress);
  const activeCat =
    CAT_COMPANIONS.find((c) => c.id === progress.activeCatId) ??
    CAT_COMPANIONS[0];
  const activeBondPoints = progress.catBondPoints[activeCat.id] ?? 0;
  const activeBond = getCatFriendshipLevel(activeBondPoints);
  const unlockedCatsList = CAT_COMPANIONS.filter(
    (c) => progress.stars >= c.unlockStars,
  );

  const visibleCats =
    clanFilter === 'All'
      ? CAT_COMPANIONS
      : CAT_COMPANIONS.filter((c) => c.clan === clanFilter);

  const starsToNextChest =
    STARS_PER_CHEST - (progress.stars % STARS_PER_CHEST);

  const tabs: Array<{
    id: TreasureTab;
    label: string;
    count: string;
    icon: React.ReactNode;
    highlight?: boolean;
  }> = [
    {
      id: 'care',
      label: 'Cat Care',
      count: `${progress.treats} Treats`,
      icon: <Heart className="w-4 h-4" />,
    },
    {
      id: 'chests',
      label: 'Mystery Chests',
      count:
        summary.availableChests > 0
          ? `${summary.availableChests} Ready!`
          : `${summary.unlockedStickers}/${STARCLAN_STICKERS.length}`,
      icon: <Gift className="w-4 h-4" />,
      highlight: summary.availableChests > 0,
    },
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
      label: 'Trophies',
      count: `${summary.unlockedBadges}/${CLAN_BADGES.length}`,
      icon: <Award className="w-4 h-4" />,
    },
  ];

  const handleCareClick = (actionId: string) => {
    const action = CAT_CARE_ACTIONS.find((a) => a.id === actionId);
    if (!action || progress.treats < action.treatCost) return;
    playCorrectSound(progress.soundEnabled);
    onCatCare(activeCat.id, actionId);
    setCareMessage(action.reactionLine(activeCat.name));
    setCareHeartBurst((n) => n + 1);
  };

  const handleChestPop = () => {
    if (summary.availableChests <= 0) return;
    playCorrectSound(progress.soundEnabled);
    const res = onOpenChest();
    setLastChestReward({
      stickerId: res.wonStickerId,
      bonusTreats: res.bonusTreats,
      seq: Date.now(),
    });
  };

  const wonStickerObj = lastChestReward?.stickerId
    ? STARCLAN_STICKERS.find((s) => s.id === lastChestReward.stickerId) ?? null
    : null;

  return (
    <section className="space-y-5">
      {/* Header + Next Surprise Banner */}
      <div className="bg-[#FFFDF8] border-2 border-[#FDE68A] rounded-3xl p-5 sm:p-6 shadow-[0_5px_0_0_#FEF3C7] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#B45309]">
              <Gift className="w-4 h-4 text-[#D97706]" />
              <span>
                StarClan Play &amp; Treasure Den · {summary.totalUnlocked} of{' '}
                {summary.totalItems} Treasures Collected
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#163022]">
              Feed Your Cats, Pop Mystery Chests &amp; Collect 24 Warrior Cats!
            </h2>
            <p className="text-sm text-[#446251] font-medium">
              {summary.availableChests > 0 ? (
                <>
                  Whoa!! You have{' '}
                  <strong className="text-[#D97706]">
                    {summary.availableChests} Golden Mystery{' '}
                    {summary.availableChests === 1 ? 'Chest' : 'Chests'}
                  </strong>{' '}
                  ready to open right now!
                </>
              ) : summary.nextSurprise ? (
                <>
                  Next star unlock in{' '}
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
        </div>

        {/* 6 Interactive Reward & Play Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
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
                    : t.highlight
                      ? 'bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#92400E] hover:bg-[#FDE68A]'
                      : 'bg-white border-2 border-[#D7E6CA] text-[#446251] hover:text-[#163022] hover:border-[#F59E0B]'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
                <span
                  className={`font-math tabular-nums ${
                    active
                      ? 'text-[#FDE047]'
                      : t.highlight
                        ? 'text-[#B45309]'
                        : 'text-[#567361]'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: INTERACTIVE CAT CARE & FRIENDSHIP LEVELING */}
      {tab === 'care' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Stage: Active Cat + Live Friendship Hearts + Reaction Bubble */}
          <div className="lg:col-span-5 bg-[#FFFDF8] border-2 border-[#FECDD3] rounded-3xl p-6 shadow-[0_5px_0_0_#FFE4E6] flex flex-col items-center justify-between gap-4 text-center relative overflow-hidden">
            <div className="w-full flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1 text-[#BE123C]">
                <Heart className="w-4 h-4 fill-[#FB7185] text-[#E11D48]" />
                Friendship Lv.{activeBond.level} · {activeBond.title}
              </span>
              <span className="font-math text-[#047857] tabular-nums">
                {progress.treats} Treats Left
              </span>
            </div>

            <div className="relative py-2 flex flex-col items-center">
              <AnimatePresence>
                {careHeartBurst > 0 && (
                  <motion.div
                    key={careHeartBurst}
                    initial={{ opacity: 0, y: 12, scale: 0.6 }}
                    animate={{ opacity: [0, 1, 1, 0], y: -44, scale: [0.8, 1.25, 1] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.15 }}
                    className="absolute -top-2 z-30 pointer-events-none flex items-center gap-1.5 text-[#E11D48] font-display font-bold text-sm"
                  >
                    <Heart className="w-5 h-5 fill-[#FB7185]" />
                    <span>+Love!</span>
                    <Heart className="w-5 h-5 fill-[#F43F5E]" />
                  </motion.div>
                )}
              </AnimatePresence>

              <LivingWarriorCat
                catId={activeCat.id}
                pose={careHeartBurst > 0 ? 'cheer' : 'curious'}
                size="lg"
                equippedAccessory={progress.equippedAccessory}
              />

              <div className="font-display text-2xl font-bold text-[#163022] mt-2">
                {activeCat.name}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#446251] mt-1 min-h-[2.5rem] max-w-xs">
                {careMessage ||
                  `Feed ${activeCat.name} snacks or play Feather Chase to grow your Best Friends level!`}
              </p>
            </div>

            {/* Friendship Level Bar */}
            <div className="w-full space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#567361] tabular-nums">
                <span>Bond Heart Meter</span>
                <span>
                  {activeBond.nextPoints
                    ? `${activeBondPoints} / ${activeBond.nextPoints} pts`
                    : `${activeBondPoints} pts · MAX BESTIE!`}
                </span>
              </div>
              <div className="w-full h-3 bg-[#FFE4E6] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#FB7185] to-[#E11D48] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(8, activeBond.progressPct)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Panel: Treats & Play Buttons + Quick Switch Unlocked Cat */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CAT_CARE_ACTIONS.map((action) => {
                const canAfford = progress.treats >= action.treatCost;
                return (
                  <button
                    key={action.id}
                    type="button"
                    disabled={!canAfford}
                    onClick={() => handleCareClick(action.id)}
                    style={{
                      backgroundColor: canAfford ? action.bgTint : '#F8FAFC',
                      borderColor: canAfford ? action.borderTint : '#E2E8F0',
                    }}
                    className={`text-left rounded-3xl border-2 p-4 transition-all flex flex-col justify-between gap-2.5 ${
                      canAfford
                        ? 'hover:-translate-y-0.5 shadow-[0_4px_0_0_rgba(22,48,34,0.06)] cursor-pointer'
                        : 'opacity-65 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-display font-bold text-base text-[#163022]">
                          {action.name}
                        </div>
                        <p className="text-xs font-medium text-[#446251] mt-0.5">
                          {action.description}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-xl bg-white/90 text-xs font-bold text-[#E11D48] shrink-0 tabular-nums">
                        +{action.bondGain} ♥
                      </span>
                    </div>

                    <div className="text-xs font-bold pt-2 border-t border-black/5 flex items-center justify-between">
                      <span className="text-[#15803D]">
                        {action.treatCost === 0
                          ? 'Free Play Anytime!'
                          : `Costs ${action.treatCost} ${
                              action.treatCost === 1 ? 'Treat' : 'Treats'
                            }`}
                      </span>
                      <span className="text-[#163022]">
                        {canAfford ? `Give to ${activeCat.name} →` : 'Solve math for treats'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Cat Switcher so Jessica can feed ANY unlocked Warrior Cat */}
            <div className="bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-4 space-y-2.5">
              <div className="text-xs font-bold text-[#446251]">
                Switch which unlocked cat to care for ({unlockedCatsList.length} unlocked):
              </div>
              <div className="flex flex-wrap gap-2">
                {unlockedCatsList.map((cat) => {
                  const lvl = getCatFriendshipLevel(
                    progress.catBondPoints[cat.id] ?? 0,
                  );
                  const selected = cat.id === activeCat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        playSelectSound(progress.soundEnabled);
                        setCareMessage('');
                        onSelectCat(cat.id);
                      }}
                      className={`inline-flex items-center gap-2 pr-3 pl-1.5 py-1 rounded-2xl border-2 text-xs font-bold transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]'
                          : 'bg-white border-[#E2ECD7] text-[#446251] hover:border-[#F59E0B]'
                      }`}
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-7 h-7 rounded-xl object-cover"
                      />
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-[#E11D48] font-math">
                        Lv.{lvl.level}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GOLDEN STARCLAN MYSTERY CHESTS & 18-CARD STICKER ALBUM */}
      {tab === 'chests' && (
        <div className="space-y-5">
          {/* Interactive Mystery Chest Opener */}
          <div className="bg-gradient-to-br from-[#FFFBEB] via-[#FFFDF8] to-[#FEF3C7] border-2 border-[#F59E0B] rounded-3xl p-6 shadow-[0_6px_0_0_#FDE68A] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                <span>Earn 1 Golden Chest every {STARS_PER_CHEST} Stars!</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#163022]">
                {summary.availableChests > 0
                  ? `You have ${summary.availableChests} Mystery ${
                      summary.availableChests === 1 ? 'Chest' : 'Chests'
                    } Ready!`
                  : `${starsToNextChest} more ${
                      starsToNextChest === 1 ? 'star' : 'stars'
                    } for your next Mystery Chest!`}
              </h3>
              <p className="text-sm text-[#446251] font-medium">
                Pop open each Golden Chest to win a rare Warrior Cats Lore
                Sticker Card for your album PLUS bonus Cat Treats!
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  disabled={summary.availableChests <= 0}
                  whileHover={summary.availableChests > 0 ? { scale: 1.03 } : undefined}
                  whileTap={summary.availableChests > 0 ? { scale: 0.96 } : undefined}
                  onClick={handleChestPop}
                  className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold transition-all ${
                    summary.availableChests > 0
                      ? 'bg-[#F59E0B] hover:bg-[#D97706] border-b-4 border-[#B45309] text-white cursor-pointer shadow-sm'
                      : 'bg-[#E5E7EB] text-[#6B7280] cursor-not-allowed'
                  }`}
                >
                  <Gift className="w-5 h-5" />
                  {summary.availableChests > 0
                    ? `Pop Open Mystery Chest (${summary.availableChests} left)`
                    : 'Earn Stars to Unlock Chest'}
                </motion.button>

                <span className="text-xs font-bold text-[#567361] tabular-nums">
                  Sticker Album: {summary.unlockedStickers} /{' '}
                  {STARCLAN_STICKERS.length} collected
                </span>
              </div>
            </div>

            {/* Latest Chest Reveal Spotlight */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {lastChestReward ? (
                  <motion.div
                    key={lastChestReward.seq}
                    initial={{ scale: 0.7, opacity: 0, rotate: -6 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    className="w-full max-w-md bg-white border-[3px] border-[#F59E0B] rounded-3xl p-4 shadow-lg flex items-center gap-4"
                  >
                    {wonStickerObj ? (
                      <>
                        <img
                          src={
                            (
                              CAT_COMPANIONS.find(
                                (c) => c.id === wonStickerObj.catId,
                              ) ?? CAT_COMPANIONS[0]
                            ).image
                          }
                          alt={wonStickerObj.title}
                          className="w-20 h-20 rounded-2xl object-cover border-2 border-[#FDE68A] shrink-0"
                        />
                        <div className="min-w-0 space-y-1">
                          <div
                            className="text-[11px] font-extrabold uppercase tracking-wide"
                            style={{ color: wonStickerObj.badgeColor }}
                          >
                            NEW {wonStickerObj.rarity} Card +{' '}
                            {lastChestReward.bonusTreats} Treats!
                          </div>
                          <div className="font-display font-bold text-lg text-[#163022] leading-tight">
                            {wonStickerObj.title}
                          </div>
                          <p className="text-xs font-medium text-[#446251]">
                            {wonStickerObj.loreText}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="text-center w-full py-2">
                        <div className="font-display font-bold text-lg text-[#B45309]">
                          Mega Treat Feast! +{lastChestReward.bonusTreats} Cat Treats!
                        </div>
                        <p className="text-xs text-[#446251] mt-1">
                          You already collected all 18 Sticker Cards—enjoy bonus treats for your cats!
                        </p>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <div className="w-full max-w-md bg-white/80 border-2 border-dashed border-[#F59E0B] rounded-3xl p-5 text-center space-y-1">
                    <div className="font-display font-bold text-lg text-[#B45309]">
                      Golden StarClan Surprise Box
                    </div>
                    <p className="text-xs font-medium text-[#567361]">
                      Every chest pops open with a surprise Warrior Cats
                      Prophecy Sticker Card and +3 yummy Cat Treats!
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* 18-Card Warrior Cats Lore Sticker Album */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {STARCLAN_STICKERS.map((card) => {
              const collected = progress.collectedStickers.includes(card.id);
              const cat =
                CAT_COMPANIONS.find((c) => c.id === card.catId) ??
                CAT_COMPANIONS[0];

              return (
                <div
                  key={card.id}
                  style={
                    collected
                      ? {
                          backgroundColor: card.accentBg,
                          borderColor: card.accentBorder,
                        }
                      : undefined
                  }
                  className={`rounded-3xl border-2 p-3 flex flex-col justify-between gap-2 transition-all ${
                    collected
                      ? 'shadow-[0_4px_0_0_rgba(22,48,34,0.06)]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-80'
                  }`}
                >
                  <div className="aspect-square w-full rounded-2xl overflow-hidden bg-[#EEF2EC] relative">
                    <img
                      src={cat.image}
                      alt={collected ? card.title : 'Mystery sticker'}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        collected ? '' : 'grayscale blur-[2px] opacity-35'
                      }`}
                    />
                    {!collected && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-9 h-9 rounded-full bg-white/95 text-[#64748B] flex items-center justify-center shadow-xs font-display font-bold text-base">
                          ?
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <div
                      className="text-[10px] font-extrabold uppercase tracking-wide"
                      style={{ color: collected ? card.badgeColor : '#94A3B8' }}
                    >
                      {collected ? card.rarity : 'Mystery Card'}
                    </div>
                    <div className="font-display font-bold text-xs sm:text-sm text-[#163022] leading-snug">
                      {collected ? card.title : 'Open a Chest!'}
                    </div>
                    {collected && (
                      <p className="text-[11px] font-medium text-[#446251] leading-snug line-clamp-2">
                        {card.loreText}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: 24 REAL CANONICAL WARRIOR CATS */}
      {tab === 'cats' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {CLAN_FILTERS.map((clan) => {
              const active = clanFilter === clan;
              const count =
                clan === 'All'
                  ? CAT_COMPANIONS.length
                  : CAT_COMPANIONS.filter((c) => c.clan === clan).length;
              return (
                <button
                  key={clan}
                  type="button"
                  onClick={() => {
                    playSelectSound(progress.soundEnabled);
                    setClanFilter(clan);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#FFFDF8] border-2 border-[#D7E6CA] text-[#446251] hover:border-[#16A34A] hover:text-[#163022]'
                  }`}
                >
                  {clan === 'All' ? `All Clans (${count})` : `${clan} (${count})`}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {visibleCats.map((cat) => {
              const unlocked = progress.stars >= cat.unlockStars;
              const isSelected = progress.activeCatId === cat.id;
              const remaining = Math.max(0, cat.unlockStars - progress.stars);
              const bond = getCatFriendshipLevel(
                progress.catBondPoints[cat.id] ?? 0,
              );

              return (
                <button
                  key={cat.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    playCorrectSound(progress.soundEnabled);
                    onSelectCat(cat.id);
                  }}
                  className={`text-left bg-[#FFFDF8] rounded-3xl border-2 p-3 transition-all flex flex-col gap-2.5 ${
                    isSelected
                      ? 'border-[#16A34A] ring-4 ring-[#BBF7D0] shadow-[0_5px_0_0_#BBF7D0]'
                      : unlocked
                        ? 'border-[#D7E6CA] hover:border-[#F59E0B] hover:-translate-y-1 shadow-[0_4px_0_0_#E3EDD9] cursor-pointer'
                        : 'border-[#E5EBE2] opacity-90 cursor-not-allowed'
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
                        <span className="w-9 h-9 rounded-full bg-white/95 text-[#163022] flex items-center justify-center shadow-sm">
                          <Lock className="w-4 h-4" />
                        </span>
                      </div>
                    )}
                    {unlocked && (
                      <span className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-[#E11D48] shadow-xs">
                        ♥ Lv.{bond.level}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display font-bold text-sm sm:text-base text-[#163022] truncate">
                          {cat.name}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                        )}
                      </div>
                      <div className="text-[11px] font-semibold text-[#567361] truncate mt-0.5">
                        {cat.clanTitle}
                      </div>
                    </div>

                    <div className="text-[11px] font-bold pt-2 border-t border-[#E6F0DA] tabular-nums">
                      {isSelected ? (
                        <span className="text-[#15803D]">Active Hero</span>
                      ) : unlocked ? (
                        <span className="text-[#446251]">Choose {cat.name}</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#B45309]">
                          <Star className="w-3 h-3 fill-[#F59E0B] text-[#D97706]" />
                          {remaining} more ({cat.unlockStars}★)
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: 14 LIVE DRESS-UP GEAR ITEMS */}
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

      {/* TAB 5: 10 UNLOCKABLE MAGIC CAMP WORLDS */}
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

      {/* TAB 6: 12 ACHIEVEMENT TROPHY BADGES */}
      {tab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CLAN_BADGES.map((badge) => {
            const state = badge.check(progress);
            const pct = Math.round(
              (state.current / Math.max(1, state.target)) * 100,
            );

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
