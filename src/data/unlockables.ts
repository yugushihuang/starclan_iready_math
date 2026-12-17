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
  {
    id: 'moon_crown',
    name: 'Silverpelt Moon Crown',
    description: 'Glowing crescent moon & silver starlight headband',
    unlockStars: 40,
    swatchBg: '#EFF6FF',
    swatchAccent: '#2563EB',
  },
  {
    id: 'rainbow_aura',
    name: 'Rainbow Sparkle Trail',
    description: 'Dancing pastel rainbow stars orbiting your cat',
    unlockStars: 58,
    swatchBg: '#FDF4FF',
    swatchAccent: '#D946EF',
  },
  {
    id: 'sunburst_halo',
    name: 'Sunhigh Golden Crown',
    description: 'Radiant golden sunbeams glowing like a Clan leader',
    unlockStars: 76,
    swatchBg: '#FEF3C7',
    swatchAccent: '#D97706',
  },
  {
    id: 'leaf_cape',
    name: 'ThunderClan Fern Cloak',
    description: 'Lush woven emerald-oak hero cloak with golden trim',
    unlockStars: 96,
    swatchBg: '#DCFCE7',
    swatchAccent: '#15803D',
  },
  {
    id: 'star_lanterns',
    name: 'Floating Star Lanterns',
    description: 'Warm magical Moonpool lanterns floating beside your cat',
    unlockStars: 120,
    swatchBg: '#FFF7ED',
    swatchAccent: '#EA580C',
  },
  {
    id: 'royal_wings',
    name: 'StarClan Royal Wings',
    description: 'Grand shimmering gold-and-sky StarClan guardian wings',
    unlockStars: 155,
    swatchBg: '#FEFCE8',
    swatchAccent: '#CA8A04',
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
  {
    id: 'windclan_moor',
    name: 'WindClan Heather Moor',
    subtitle: 'Breezy purple heather hills under crisp open skies',
    unlockStars: 45,
    previewGradient: 'linear-gradient(135deg, #5B21B6 0%, #A855F7 55%, #E9D5FF 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#2E1065]/92 via-[#6D28D9]/35 to-[#C084FC]/20',
    sparkleColor: '#E9D5FF',
    accentText: 'text-[#E9D5FF]',
  },
  {
    id: 'shadowclan_pines',
    name: 'ShadowClan Pine Mist',
    subtitle: 'Mysterious emerald pine needles & glowing forest fireflies',
    unlockStars: 68,
    previewGradient: 'linear-gradient(135deg, #064E3B 0%, #0F766E 55%, #6EE7B7 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#022C22]/95 via-[#065F46]/45 to-[#10B981]/20',
    sparkleColor: '#A7F3D0',
    accentText: 'text-[#A7F3D0]',
  },
  {
    id: 'fourtrees_gathering',
    name: 'Fourtrees Full Moon',
    subtitle: 'All four Clans united under the bright silver full moon',
    unlockStars: 92,
    previewGradient: 'linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #BAE6FD 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#0F172A]/95 via-[#1E3A8A]/40 to-[#60A5FA]/20',
    sparkleColor: '#E0F2FE',
    accentText: 'text-[#BAE6FD]',
  },
  {
    id: 'starclan_golden_skies',
    name: 'StarClan Golden Skies',
    subtitle: 'Radiant golden sunrise meadow of legendary Clan heroes',
    unlockStars: 145,
    previewGradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 50%, #FEF08A 100%)',
    heroOverlayClass:
      'bg-gradient-to-t from-[#451A03]/92 via-[#B45309]/35 to-[#FDE047]/25',
    sparkleColor: '#FEF9C3',
    accentText: 'text-[#FEF08A]',
  },
];

// =========================================================================
// 1. DAILY CLAN QUESTS (Fresh goals every single day!)
// =========================================================================
export interface DailyQuestDef {
  id: string;
  title: string;
  subtitle: string;
  rewardStars: number;
  rewardTreats: number;
  getProgress: (p: PlayerProgress) => { current: number; target: number };
}

export const DAILY_QUEST_DEFS: DailyQuestDef[] = [
  {
    id: 'daily_solve_5',
    title: 'Morning Patrol',
    subtitle: 'Solve 5 math questions today',
    rewardStars: 3,
    rewardTreats: 3,
    getProgress: (p) => ({
      current: Math.min(p.dailyQuests.answeredToday, 5),
      target: 5,
    }),
  },
  {
    id: 'daily_streak_4',
    title: 'Sharp Paw Streak',
    subtitle: 'Get 4 answers right in a row today',
    rewardStars: 3,
    rewardTreats: 3,
    getProgress: (p) => ({
      current: Math.min(p.dailyQuests.bestStreakToday, 4),
      target: 4,
    }),
  },
  {
    id: 'daily_story_or_10',
    title: 'StarClan Explorer',
    subtitle: 'Watch 1 cartoon OR solve 10 questions today',
    rewardStars: 4,
    rewardTreats: 4,
    getProgress: (p) =>
      p.dailyQuests.cartoonsToday >= 1
        ? { current: 1, target: 1 }
        : { current: Math.min(p.dailyQuests.answeredToday, 10), target: 10 },
  },
];

// =========================================================================
// 2. INTERACTIVE CAT CARE & FRIENDSHIP LEVELS
// =========================================================================
export interface CatCareAction {
  id: string;
  name: string;
  description: string;
  treatCost: number;
  bondGain: number;
  bgTint: string;
  borderTint: string;
  reactionLine: (catName: string) => string;
}

export const CAT_CARE_ACTIONS: CatCareAction[] = [
  {
    id: 'feather_play',
    name: 'Feather Chase',
    description: 'Playful pounce game together!',
    treatCost: 0,
    bondGain: 4,
    bgTint: '#EFF6FF',
    borderTint: '#93C5FD',
    reactionLine: (name) => `${name} leaps high and bats the feather with a happy purr!`,
  },
  {
    id: 'fresh_fish',
    name: 'River Fish Snack',
    description: 'Crispy RiverClan minnow treat',
    treatCost: 1,
    bondGain: 15,
    bgTint: '#ECFDF5',
    borderTint: '#6EE7B7',
    reactionLine: (name) => `Yum!! ${name} munches the shiny river fish happily!`,
  },
  {
    id: 'honey_berries',
    name: 'Golden Honey Berries',
    description: 'Sweet meadow berries drizzled in honey',
    treatCost: 2,
    bondGain: 35,
    bgTint: '#FEFCE8',
    borderTint: '#FCD34D',
    reactionLine: (name) => `${name}’s eyes sparkle—those honey berries are a favorite!`,
  },
  {
    id: 'starclan_feast',
    name: 'StarClan Catmint Feast',
    description: 'Legendary herb banquet for mega friendship!',
    treatCost: 3,
    bondGain: 60,
    bgTint: '#FAF5FF',
    borderTint: '#D8B4FE',
    reactionLine: (name) => `WHOA!! ${name} does a joyful backflip and purrs loudly for Jessica!`,
  },
];

export interface FriendshipLevelInfo {
  level: number;
  title: string;
  minPoints: number;
  nextPoints: number | null;
  progressPct: number;
}

const FRIENDSHIP_LEVELS = [
  { level: 1, title: 'New Friend', minPoints: 0 },
  { level: 2, title: 'Clan Buddy', minPoints: 30 },
  { level: 3, title: 'Bestie', minPoints: 80 },
  { level: 4, title: 'Heart Soulmate', minPoints: 160 },
  { level: 5, title: 'StarClan Legend', minPoints: 260 },
];

export function getCatFriendshipLevel(points: number): FriendshipLevelInfo {
  let idx = 0;
  for (let i = 0; i < FRIENDSHIP_LEVELS.length; i++) {
    if (points >= FRIENDSHIP_LEVELS[i].minPoints) idx = i;
  }
  const cur = FRIENDSHIP_LEVELS[idx];
  const next = idx < FRIENDSHIP_LEVELS.length - 1 ? FRIENDSHIP_LEVELS[idx + 1] : null;
  const progressPct = next
    ? Math.min(
        100,
        Math.round(((points - cur.minPoints) / (next.minPoints - cur.minPoints)) * 100),
      )
    : 100;
  return {
    level: cur.level,
    title: cur.title,
    minPoints: cur.minPoints,
    nextPoints: next ? next.minPoints : null,
    progressPct,
  };
}

// =========================================================================
// 3. GOLDEN STARCLAN MYSTERY CHESTS & 18 COLLECTIBLE STICKER CARDS
// =========================================================================
export const STARS_PER_CHEST = 10;

export interface StarClanStickerCard {
  id: string;
  title: string;
  loreText: string;
  rarity: 'Common' | 'Rare' | 'StarClan Foil';
  accentBg: string;
  accentBorder: string;
  badgeColor: string;
  catId: string;
}

export const STARCLAN_STICKERS: StarClanStickerCard[] = [
  {
    id: 'st_brightheart_smile',
    title: 'Brightheart’s Brave Smile',
    loreText: '“True beauty shines from a fearless, loving heart!”',
    rarity: 'StarClan Foil',
    accentBg: '#FFFBEB',
    accentBorder: '#F59E0B',
    badgeColor: '#B45309',
    catId: 'brightheart',
  },
  {
    id: 'st_cloudtail_snow',
    title: 'Cloudtail’s Snowball Leap',
    loreText: 'Brightheart’s fluffiest mate always brings giant cheers!',
    rarity: 'Common',
    accentBg: '#F0F9FF',
    accentBorder: '#38BDF8',
    badgeColor: '#0369A1',
    catId: 'cloudtail',
  },
  {
    id: 'st_fire_alone',
    title: 'Fire Alone Will Save Our Clan',
    loreText: 'The famous StarClan prophecy that welcomed Firestar home!',
    rarity: 'StarClan Foil',
    accentBg: '#FFF7ED',
    accentBorder: '#EA580C',
    badgeColor: '#C2410C',
    catId: 'firestar',
  },
  {
    id: 'st_graystripe_snack',
    title: 'Graystripe’s Sunny Nap',
    loreText: 'Loyal best friend with the fluffiest gray tail in ThunderClan!',
    rarity: 'Common',
    accentBg: '#F8FAFC',
    accentBorder: '#64748B',
    badgeColor: '#334155',
    catId: 'graystripe',
  },
  {
    id: 'st_ravenpaw_barn',
    title: 'Ravenpaw’s Peaceful Barn',
    loreText: 'Where swift paws and sharp eyes spot every secret clue.',
    rarity: 'Common',
    accentBg: '#FEFCE8',
    accentBorder: '#CA8A04',
    badgeColor: '#854D0E',
    catId: 'ravenpaw',
  },
  {
    id: 'st_sandstorm_sprint',
    title: 'Sandstorm’s Golden Dash',
    loreText: 'Faster than the wind across ThunderClan’s sunlit trails!',
    rarity: 'Common',
    accentBg: '#FFFBEB',
    accentBorder: '#FBBF24',
    badgeColor: '#B45309',
    catId: 'sandstorm',
  },
  {
    id: 'st_silverstream_river',
    title: 'Silverstream’s Stepping Stones',
    loreText: 'Graceful silver ripples sparkled everywhere she swam.',
    rarity: 'Rare',
    accentBg: '#ECFEFF',
    accentBorder: '#06B6D4',
    badgeColor: '#0E7490',
    catId: 'silverstream',
  },
  {
    id: 'st_spottedleaf_scent',
    title: 'Spottedleaf’s Sweet Starlight',
    loreText: 'A gentle scent of woodland blossoms means StarClan is near!',
    rarity: 'Rare',
    accentBg: '#FAF5FF',
    accentBorder: '#A855F7',
    badgeColor: '#7E22CE',
    catId: 'spottedleaf',
  },
  {
    id: 'st_cinderpelt_herbs',
    title: 'Cinderpelt’s Healing Den',
    loreText: 'Always ready with marigold leaves and the brightest laugh!',
    rarity: 'Common',
    accentBg: '#F0FDF4',
    accentBorder: '#22C55E',
    badgeColor: '#15803D',
    catId: 'cinderpelt',
  },
  {
    id: 'st_leafpool_moonpool',
    title: 'Leafpool’s Moonpool Discovery',
    loreText: 'She discovered the glowing crystal pool where StarClan speaks!',
    rarity: 'Rare',
    accentBg: '#ECFDF5',
    accentBorder: '#10B981',
    badgeColor: '#047857',
    catId: 'leafpool',
  },
  {
    id: 'st_squirrelflight_paw',
    title: 'Squirrelflight’s Lucky White Paw',
    loreText: 'One snowy front paw and a giant bushy tail full of energy!',
    rarity: 'Common',
    accentBg: '#FFF7ED',
    accentBorder: '#F97316',
    badgeColor: '#C2410C',
    catId: 'squirrelflight',
  },
  {
    id: 'st_jayfeather_stick',
    title: 'Jayfeather’s Ancient Stick',
    loreText: 'He doesn’t need eyes to solve the trickiest mysteries!',
    rarity: 'StarClan Foil',
    accentBg: '#EFF6FF',
    accentBorder: '#3B82F6',
    badgeColor: '#1D4ED8',
    catId: 'jayfeather',
  },
  {
    id: 'st_hollyleaf_code',
    title: 'Hollyleaf’s Warrior Code',
    loreText: 'Emerald eyes shining bright among winter holly berries.',
    rarity: 'Rare',
    accentBg: '#F0FDF4',
    accentBorder: '#16A34A',
    badgeColor: '#166534',
    catId: 'hollyleaf',
  },
  {
    id: 'st_lionblaze_roar',
    title: 'Lionblaze’s Golden Courage',
    loreText: 'Like a sunlit lion standing proud for his whole Clan!',
    rarity: 'Rare',
    accentBg: '#FEFCE8',
    accentBorder: '#EAB308',
    badgeColor: '#A16207',
    catId: 'lionblaze',
  },
  {
    id: 'st_dovewing_senses',
    title: 'Dovewing’s Far-Seeing Ears',
    loreText: 'She can hear a butterfly’s wings from across the lake!',
    rarity: 'Common',
    accentBg: '#FDF2F8',
    accentBorder: '#EC4899',
    badgeColor: '#BE185D',
    catId: 'dovewing',
  },
  {
    id: 'st_yellowfang_wisdom',
    title: 'Yellowfang’s Secret Wisdom',
    loreText: 'Grumpy whiskers on the outside, warmest heart on the inside!',
    rarity: 'Rare',
    accentBg: '#F3E8FF',
    accentBorder: '#9333EA',
    badgeColor: '#6B21A8',
    catId: 'yellowfang',
  },
  {
    id: 'st_tallstar_moor',
    title: 'Tallstar’s Endless Tail',
    loreText: 'Bounding across purple heather hills beneath the clouds!',
    rarity: 'Common',
    accentBg: '#EEF2FF',
    accentBorder: '#6366F1',
    badgeColor: '#4338CA',
    catId: 'tallstar',
  },
  {
    id: 'st_bluestar_silverpelt',
    title: 'Bluestar’s Silverpelt Crown',
    loreText: 'The legendary blue-gray leader watching proudly from StarClan.',
    rarity: 'StarClan Foil',
    accentBg: '#EEF2FF',
    accentBorder: '#4F46E5',
    badgeColor: '#3730A3',
    catId: 'bluestar',
  },
];

export function getAvailableChests(progress: PlayerProgress): number {
  const totalEarned = Math.floor(progress.stars / STARS_PER_CHEST);
  return Math.max(0, totalEarned - progress.chestsOpened);
}

// =========================================================================
// 4. ACHIEVEMENT TROPHY BADGES (12 Badges!)
// =========================================================================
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
    id: 'treat_chef',
    name: 'Clan Treat Chef',
    requirementText: 'Feed 10 yummy treats to your cats',
    accentColor: '#059669',
    bgTint: '#D1FAE5',
    check: (p) => ({
      unlocked: p.totalTreatsFed >= 10,
      current: Math.min(p.totalTreatsFed, 10),
      target: 10,
    }),
  },
  {
    id: 'best_friends',
    name: 'Best Friends Forever',
    requirementText: 'Raise any Warrior Cat to Level 3 Bestie',
    accentColor: '#E11D48',
    bgTint: '#FFE4E6',
    check: (p) => {
      const maxBond = Math.max(0, ...Object.values(p.catBondPoints));
      return {
        unlocked: maxBond >= 80,
        current: Math.min(maxBond, 80),
        target: 80,
      };
    },
  },
  {
    id: 'chest_hunter',
    name: 'Mystery Chest Hunter',
    requirementText: 'Open 3 Golden StarClan Chests',
    accentColor: '#CA8A04',
    bgTint: '#FEF9C3',
    check: (p) => ({
      unlocked: p.chestsOpened >= 3,
      current: Math.min(p.chestsOpened, 3),
      target: 3,
    }),
  },
  {
    id: 'starclan_legend',
    name: 'Brightheart’s Legend',
    requirementText: 'Collect 50 StarClan stars',
    accentColor: '#B45309',
    bgTint: '#FEF3C7',
    check: (p) => ({
      unlocked: p.stars >= 50,
      current: Math.min(p.stars, 50),
      target: 50,
    }),
  },
  {
    id: 'hundred_star_hero',
    name: '100-Star Clan Champion',
    requirementText: 'Collect 100 StarClan stars',
    accentColor: '#4F46E5',
    bgTint: '#E0E7FF',
    check: (p) => ({
      unlocked: p.stars >= 100,
      current: Math.min(p.stars, 100),
      target: 100,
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
  const unlockedStickers = progress.collectedStickers.length;

  const totalItems =
    CAT_COMPANIONS.length +
    unlockableAccessories.length +
    CAMP_THEMES.length +
    STARCLAN_STICKERS.length +
    CLAN_BADGES.length;
  const totalUnlocked =
    unlockedCats +
    unlockedAccessories +
    unlockedThemes +
    unlockedStickers +
    unlockedBadges;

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
    unlockedStickers,
    unlockedBadges,
    totalUnlocked,
    totalItems,
    availableChests: getAvailableChests(progress),
    nextSurprise: upcoming[0] ?? null,
  };
}
