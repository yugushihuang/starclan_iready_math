import { CampThemeId, CatAccessoryId, PlayerProgress } from '../types';
import { CAT_COMPANIONS, SKILL_LIST } from './companions';
import { getSkillMasteryPct } from '../utils/storage';

export interface CatAccessoryItem {
  id: CatAccessoryId;
  name: string;
  description: string;
  unlockStars: number;
  swatchBg: string;
  swatchAccent: string;
}

export const CAT_ACCESSORIES: CatAccessoryItem[] = [
  {
    id: 'none',
    name: 'Classic Woodland',
    description: 'Each cat’s original Warrior Cats forest style',
    unlockStars: 0,
    swatchBg: '#EEF7E8',
    swatchAccent: '#16A34A',
  },
  {
    id: 'flower_crown',
    name: 'Starflower Crown',
    description: 'Sweet pink & white forest blossoms on top of her head',
    unlockStars: 1,
    swatchBg: '#FDF2F8',
    swatchAccent: '#EC4899',
  },
  {
    id: 'golden_star_halo',
    name: 'StarClan Star Halo',
    description: 'Spinning golden stars glowing above her ears',
    unlockStars: 2,
    swatchBg: '#FEFCE8',
    swatchAccent: '#EAB308',
  },
  {
    id: 'butterfly_buddy',
    name: 'Butterfly Buddy',
    description: 'A live fluttering woodland butterfly flying right beside her',
    unlockStars: 4,
    swatchBg: '#EFF6FF',
    swatchAccent: '#3B82F6',
  },
  {
    id: 'berry_scarf',
    name: 'Cozy Berry Scarf',
    description: 'Soft berry-pink forest scarf with a golden heart charm',
    unlockStars: 6,
    swatchBg: '#FFF1F2',
    swatchAccent: '#E11D48',
  },
  {
    id: 'crystal_tiara',
    name: 'Starlight Tiara',
    description: 'Sparkling sapphire & gold storybook princess crown',
    unlockStars: 9,
    swatchBg: '#EEF2FF',
    swatchAccent: '#4F46E5',
  },
  {
    id: 'firefly_aura',
    name: 'Firefly Magic Aura',
    description: 'Twinkling golden fireflies dancing all around your cat',
    unlockStars: 12,
    swatchBg: '#FFFBEB',
    swatchAccent: '#D97706',
  },
  {
    id: 'rainbow_cape',
    name: 'Clan Hero Cape',
    description: 'Flowing emerald-and-gold StarClan cape for fearless heroes',
    unlockStars: 18,
    swatchBg: '#ECFDF5',
    swatchAccent: '#059669',
  },
  {
    id: 'heart_wings',
    name: 'Starlight Fairy Wings',
    description: 'Magical shimmering wings that flutter softly behind her',
    unlockStars: 24,
    swatchBg: '#FAF5FF',
    swatchAccent: '#9333EA',
  },
];

export interface CampThemeItem {
  id: CampThemeId;
  name: string;
  subtitle: string;
  unlockStars: number;
  previewGradient: string;
  heroOverlayClass: string;
  sparkleColor: string;
  accentText: string;
}

export const CAMP_THEMES: CampThemeItem[] = [
  {
    id: 'thunder_clearing',
    name: 'ThunderClan Clearing',
    subtitle: 'Sunlit emerald ferns & warm golden forest rays',
    unlockStars: 0,
    previewGradient: 'linear-gradient(135deg, #166534 0%, #22C55E 55%, #FDE047 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#0D2116]/95 via-[#0D2116]/25 to-transparent',
    sparkleColor: '#FEF08A',
    accentText: 'text-[#BBF7D0]',
  },
  {
    id: 'starclan_silverpelt',
    name: 'StarClan Silverpelt',
    subtitle: 'Magical indigo twilight glowing with Silverpelt stars',
    unlockStars: 3,
    previewGradient: 'linear-gradient(135deg, #1E1B4B 0%, #4338CA 55%, #93C5FD 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#11123A]/95 via-[#312E81]/45 to-[#1E1B4B]/45',
    sparkleColor: '#BFDBFE',
    accentText: 'text-[#C7D2FE]',
  },
  {
    id: 'riverclan_stream',
    name: 'RiverClan Stream',
    subtitle: 'Sparkling turquoise river mist & silver stepping stones',
    unlockStars: 8,
    previewGradient: 'linear-gradient(135deg, #0E7490 0%, #06B6D4 55%, #A5F3FC 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#083344]/95 via-[#0E7490]/35 to-[#06B6D4]/20',
    sparkleColor: '#A5F3FC',
    accentText: 'text-[#A5F3FC]',
  },
  {
    id: 'highrock_sunset',
    name: 'Highrock Sunset',
    subtitle: 'Warm rosy-amber evening glow over ThunderClan camp',
    unlockStars: 14,
    previewGradient: 'linear-gradient(135deg, #9A3412 0%, #F97316 55%, #FDE68A 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#431407]/95 via-[#9A3412]/35 to-[#F97316]/20',
    sparkleColor: '#FDE68A',
    accentText: 'text-[#FED7AA]',
  },
  {
    id: 'blossom_meadow',
    name: 'Blossom Spring Meadow',
    subtitle: 'Soft rosy wildflower petals drifting in the breeze',
    unlockStars: 20,
    previewGradient: 'linear-gradient(135deg, #9D174D 0%, #EC4899 55%, #FBCFE8 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#4C0519]/92 via-[#9D174D]/35 to-[#F472B6]/20',
    sparkleColor: '#FBCFE8',
    accentText: 'text-[#FBCFE8]',
  },
  {
    id: 'moonpool_glow',
    name: 'Sacred Moonpool',
    subtitle: 'Luminous crystal waters where StarClan dreams shine',
    unlockStars: 28,
    previewGradient: 'linear-gradient(135deg, #115E59 0%, #2DD4BF 55%, #E0E7FF 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#042F2E]/95 via-[#0F766E]/40 to-[#38BDF8]/25',
    sparkleColor: '#99F6E4',
    accentText: 'text-[#99F6E4]',
  },
];

export interface ClanBadgeItem {
  id: string;
  name: string;
  requirementText: string;
  accentColor: string;
  bgTint: string;
  check: (p: PlayerProgress) => { unlocked: boolean; current: number; target: number };
}

export const CLAN_BADGES: ClanBadgeItem[] = [
  {
    id: 'first_cartoon',
    name: 'First Story Star',
    requirementText: 'Watch your 1st cartoon lesson',
    accentColor: '#0284C7',
    bgTint: '#E0F2FE',
    check: (p) => ({
      unlocked: p.watchedLessons.length >= 1,
      current: Math.min(p.watchedLessons.length, 1),
      target: 1,
    }),
  },
  {
    id: 'halfway_explorer',
    name: 'Cartoon Explorer',
    requirementText: 'Watch 6 animated math cartoons',
    accentColor: '#7C3AED',
    bgTint: '#F3E8FF',
    check: (p) => ({
      unlocked: p.watchedLessons.length >= 6,
      current: Math.min(p.watchedLessons.length, 6),
      target: 6,
    }),
  },
  {
    id: 'all_cartoons',
    name: 'Storybook Master',
    requirementText: 'Watch all 12 i-Ready cartoons',
    accentColor: '#D97706',
    bgTint: '#FEF3C7',
    check: (p) => ({
      unlocked: p.watchedLessons.length >= SKILL_LIST.length,
      current: Math.min(p.watchedLessons.length, SKILL_LIST.length),
      target: SKILL_LIST.length,
    }),
  },
  {
    id: 'streak_5',
    name: 'Bright Streak',
    requirementText: 'Solve 5 questions right in a row',
    accentColor: '#EA580C',
    bgTint: '#FFEDD5',
    check: (p) => ({
      unlocked: p.bestStreak >= 5,
      current: Math.min(p.bestStreak, 5),
      target: 5,
    }),
  },
  {
    id: 'streak_10',
    name: 'Unstoppable Leap',
    requirementText: 'Reach a 10-answer streak',
    accentColor: '#DB2777',
    bgTint: '#FCE7F3',
    check: (p) => ({
      unlocked: p.bestStreak >= 10,
      current: Math.min(p.bestStreak, 10),
      target: 10,
    }),
  },
  {
    id: 'skill_champ',
    name: 'Trap Buster',
    requirementText: 'Master 3 math skills at 80%+',
    accentColor: '#16A34A',
    bgTint: '#DCFCE7',
    check: (p) => {
      const count = SKILL_LIST.filter(
        (s) => getSkillMasteryPct(p.skills[s.id]) >= 80,
      ).length;
      return {
        unlocked: count >= 3,
        current: Math.min(count, 3),
        target: 3,
      };
    },
  },
  {
    id: 'mock_hero',
    name: 'Mock Test Hero',
    requirementText: 'Complete 1 full i-Ready Mock Test',
    accentColor: '#2563EB',
    bgTint: '#DBEAFE',
    check: (p) => ({
      unlocked: p.mockHistory.length >= 1,
      current: Math.min(p.mockHistory.length, 1),
      target: 1,
    }),
  },
  {
    id: 'starclan_legend',
    name: 'Brightheart’s Legend',
    requirementText: 'Collect 30 StarClan stars',
    accentColor: '#B45309',
    bgTint: '#FEF9C3',
    check: (p) => ({
      unlocked: p.stars >= 30,
      current: Math.min(p.stars, 30),
      target: 30,
    }),
  },
];

export function getActiveCampTheme(themeId: CampThemeId): CampThemeItem {
  return CAMP_THEMES.find((t) => t.id === themeId) ?? CAMP_THEMES[0];
}

export function getTreasureSummary(progress: PlayerProgress) {
  const unlockedCats = CAT_COMPANIONS.filter(
    (c) => progress.stars >= c.unlockStars,
  ).length;
  const unlockableAccessories = CAT_ACCESSORIES.filter((a) => a.unlockStars > 0);
  const unlockedAccessories = unlockableAccessories.filter(
    (a) => progress.stars >= a.unlockStars,
  ).length;
  const unlockedThemes = CAMP_THEMES.filter(
    (t) => progress.stars >= t.unlockStars,
  ).length;
  const unlockedBadges = CLAN_BADGES.filter((b) => b.check(progress).unlocked).length;

  const totalItems =
    CAT_COMPANIONS.length +
    unlockableAccessories.length +
    CAMP_THEMES.length +
    CLAN_BADGES.length;
  const totalUnlocked =
    unlockedCats + unlockedAccessories + unlockedThemes + unlockedBadges;

  // Find the very next star-based surprise waiting for Jessica
  const upcoming: Array<{ name: string; kind: string; starsNeeded: number }> = [];
  for (const c of CAT_COMPANIONS) {
    if (c.unlockStars > progress.stars) {
      upcoming.push({
        name: c.name,
        kind: 'Warrior Cat',
        starsNeeded: c.unlockStars - progress.stars,
      });
    }
  }
  for (const a of unlockableAccessories) {
    if (a.unlockStars > progress.stars) {
      upcoming.push({
        name: a.name,
        kind: 'Dress-Up Gear',
        starsNeeded: a.unlockStars - progress.stars,
      });
    }
  }
  for (const t of CAMP_THEMES) {
    if (t.unlockStars > progress.stars) {
      upcoming.push({
        name: t.name,
        kind: 'Camp World',
        starsNeeded: t.unlockStars - progress.stars,
      });
    }
  }
  upcoming.sort((a, b) => a.starsNeeded - b.starsNeeded);

  return {
    unlockedCats,
    unlockedAccessories,
    unlockedThemes,
    unlockedBadges,
    totalUnlocked,
    totalItems,
    nextSurprise: upcoming[0] ?? null,
  };
}
