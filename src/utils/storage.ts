import { CAT_COMPANIONS, SKILL_LIST } from '../data/companions';
import {
  CAT_CARE_ACTIONS,
  DAILY_QUEST_DEFS,
  STARCLAN_STICKERS,
  getAvailableChests,
} from '../data/unlockables';
import {
  DailyQuestState,
  MathQuestion,
  MockTestResult,
  PlayerProgress,
  SkillId,
  SkillProgress,
} from '../types';

const STORAGE_KEY = 'starclan_math_progress_v1';

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createFreshDailyQuests(dateKey = getTodayKey()): DailyQuestState {
  return {
    dateKey,
    answeredToday: 0,
    bestStreakToday: 0,
    cartoonsToday: 0,
    claimedIds: [],
  };
}

function createEmptySkills(): Record<SkillId, SkillProgress> {
  return {
    multi_equation: { attempted: 0, correct: 0, recentHistory: [] },
    mult_pattern: { attempted: 0, correct: 0, recentHistory: [] },
    two_step_save: { attempted: 0, correct: 0, recentHistory: [] },
    two_step_pack: { attempted: 0, correct: 0, recentHistory: [] },
    remainder_share: { attempted: 0, correct: 0, recentHistory: [] },
    fraction_whole: { attempted: 0, correct: 0, recentHistory: [] },
    estimate_round: { attempted: 0, correct: 0, recentHistory: [] },
    fraction_advanced: { attempted: 0, correct: 0, recentHistory: [] },
    geometry_shapes: { attempted: 0, correct: 0, recentHistory: [] },
    line_plots: { attempted: 0, correct: 0, recentHistory: [] },
    measurement_units: { attempted: 0, correct: 0, recentHistory: [] },
    money_change: { attempted: 0, correct: 0, recentHistory: [] },
  };
}

export function createDefaultProgress(): PlayerProgress {
  const today = getTodayKey();
  return {
    stars: 0,
    streak: 0,
    bestStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    activeCatId: 'brightheart',
    equippedAccessory: 'none',
    activeThemeId: 'thunder_clearing',
    storyMode: 'warrior',
    langMode: 'en',
    videoVoiceLang: 'en',
    soundEnabled: true,
    watchedLessons: [],
    skills: createEmptySkills(),
    mistakes: [],
    mockHistory: [],
    sprintsCompleted: 0,
    treats: 3, // Welcome picnic basket so Jessica can feed Brightheart right away!
    totalTreatsFed: 0,
    catBondPoints: { brightheart: 10 },
    chestsOpened: 0,
    collectedStickers: [],
    dailyQuests: createFreshDailyQuests(today),
    visitDates: [today],
    masteredTimesFacts: [],
    closestJumpWins: 0,
  };
}

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const today = getTodayKey();
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const defaults = createDefaultProgress();
    const validCatIds = new Set(CAT_COMPANIONS.map((c) => c.id));
    const resolvedCatId =
      parsed.activeCatId && validCatIds.has(parsed.activeCatId)
        ? parsed.activeCatId
        : 'brightheart';

    // Keep today's daily quests or reset cleanly on a new calendar day
    const dailyQuests: DailyQuestState =
      parsed.dailyQuests && parsed.dailyQuests.dateKey === today
        ? {
            dateKey: today,
            answeredToday: Number(parsed.dailyQuests.answeredToday) || 0,
            bestStreakToday: Number(parsed.dailyQuests.bestStreakToday) || 0,
            cartoonsToday: Number(parsed.dailyQuests.cartoonsToday) || 0,
            claimedIds: Array.isArray(parsed.dailyQuests.claimedIds)
              ? parsed.dailyQuests.claimedIds
              : [],
          }
        : createFreshDailyQuests(today);

    // Record today's visit date for the 7-day Campfire Visit Streak
    const existingDates = Array.isArray(parsed.visitDates)
      ? parsed.visitDates.filter((d) => typeof d === 'string')
      : [];
    const visitDates = existingDates.includes(today)
      ? existingDates.slice(-30)
      : [...existingDates, today].slice(-30);

    // If upgrading an existing player who already earned stars, gift welcome treats for their hard work!
    const migratedTreats =
      typeof parsed.treats === 'number'
        ? parsed.treats
        : Math.max(3, Math.floor((parsed.totalCorrect ?? 0) / 2) + 3);

    return {
      ...defaults,
      ...parsed,
      activeCatId: resolvedCatId,
      equippedAccessory: parsed.equippedAccessory ?? 'none',
      activeThemeId: parsed.activeThemeId ?? 'thunder_clearing',
      langMode: 'en',
      videoVoiceLang: 'en',
      watchedLessons: Array.isArray(parsed.watchedLessons)
        ? parsed.watchedLessons
        : [],
      skills: {
        ...defaults.skills,
        ...(parsed.skills ?? {}),
      },
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes.slice(0, 24) : [],
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory.slice(0, 12) : [],
      treats: migratedTreats,
      totalTreatsFed: typeof parsed.totalTreatsFed === 'number' ? parsed.totalTreatsFed : 0,
      catBondPoints:
        parsed.catBondPoints && typeof parsed.catBondPoints === 'object'
          ? parsed.catBondPoints
          : { brightheart: 10 },
      chestsOpened: typeof parsed.chestsOpened === 'number' ? parsed.chestsOpened : 0,
      collectedStickers: Array.isArray(parsed.collectedStickers)
        ? parsed.collectedStickers
        : [],
      dailyQuests,
      visitDates,
      masteredTimesFacts: Array.isArray(parsed.masteredTimesFacts)
        ? parsed.masteredTimesFacts.filter((f) => typeof f === 'string')
        : [],
      closestJumpWins:
        typeof parsed.closestJumpWins === 'number' ? parsed.closestJumpWins : 0,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSkillMasteryPct(skill: SkillProgress): number {
  if (skill.recentHistory.length === 0) return 0;
  const recentCorrect = skill.recentHistory.filter(Boolean).length;
  const denominator = Math.max(3, skill.recentHistory.length);
  return Math.round((recentCorrect / denominator) * 100);
}

export function getOverallReadinessPct(progress: PlayerProgress): number {
  const sum = SKILL_LIST.reduce(
    (acc, s) => acc + getSkillMasteryPct(progress.skills[s.id]),
    0,
  );
  return Math.round(sum / SKILL_LIST.length);
}

export function getWeakestSkill(progress: PlayerProgress): SkillId {
  let weakest: SkillId = SKILL_LIST[0].id;
  let lowestScore = Infinity;

  for (const s of SKILL_LIST) {
    const stat = progress.skills[s.id];
    const mastery = getSkillMasteryPct(stat);
    const priorityScore = stat.attempted > 0 ? mastery : mastery + 5;
    if (priorityScore < lowestScore) {
      lowestScore = priorityScore;
      weakest = s.id;
    }
  }
  return weakest;
}

export function recordQuestionAttempt(
  prev: PlayerProgress,
  question: MathQuestion,
  isCorrect: boolean,
  starBonus: number,
  trapNote?: { en: string; zh: string },
): PlayerProgress {
  const today = getTodayKey();
  const baseDaily =
    prev.dailyQuests.dateKey === today
      ? prev.dailyQuests
      : createFreshDailyQuests(today);

  const prevSkill = prev.skills[question.skillId];
  const nextHistory = [...prevSkill.recentHistory, isCorrect].slice(-8);

  const nextStreak = isCorrect ? prev.streak + 1 : 0;
  const nextStars = prev.stars + (isCorrect ? starBonus : 0);
  // Every correct answer drops 1 yummy Woodland Treat + bonus bond for active cat!
  const nextTreats = prev.treats + (isCorrect ? 1 : 0);
  const nextCatBond = isCorrect
    ? {
        ...prev.catBondPoints,
        [prev.activeCatId]: (prev.catBondPoints[prev.activeCatId] ?? 0) + 2,
      }
    : prev.catBondPoints;

  // Update mistakes notebook: remove if fixed, or add/refresh if missed
  let nextMistakes = prev.mistakes;
  if (isCorrect) {
    nextMistakes = prev.mistakes.filter((m) => m.id !== question.id);
  } else {
    const existingIdx = prev.mistakes.findIndex((m) => m.id === question.id);
    const entry = {
      id: question.id,
      skillId: question.skillId,
      timestamp: Date.now(),
      prompt: question.prompt,
      trapNoteEn: trapNote?.en || question.explanation.en,
      trapNoteZh: trapNote?.zh || question.explanation.zh,
      question,
    };
    if (existingIdx >= 0) {
      nextMistakes = [...prev.mistakes];
      nextMistakes[existingIdx] = entry;
    } else {
      nextMistakes = [entry, ...prev.mistakes].slice(0, 18);
    }
  }

  return {
    ...prev,
    stars: nextStars,
    streak: nextStreak,
    bestStreak: Math.max(prev.bestStreak, nextStreak),
    totalAnswered: prev.totalAnswered + 1,
    totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
    treats: nextTreats,
    catBondPoints: nextCatBond,
    dailyQuests: {
      ...baseDaily,
      answeredToday: baseDaily.answeredToday + (isCorrect ? 1 : 0),
      bestStreakToday: Math.max(baseDaily.bestStreakToday, nextStreak),
    },
    skills: {
      ...prev.skills,
      [question.skillId]: {
        attempted: prevSkill.attempted + 1,
        correct: prevSkill.correct + (isCorrect ? 1 : 0),
        recentHistory: nextHistory,
      },
    },
    mistakes: nextMistakes,
  };
}

export function recordCartoonWatched(
  prev: PlayerProgress,
  skillId: SkillId,
): PlayerProgress {
  const today = getTodayKey();
  const baseDaily =
    prev.dailyQuests.dateKey === today
      ? prev.dailyQuests
      : createFreshDailyQuests(today);
  const alreadyWatched = prev.watchedLessons.includes(skillId);
  return {
    ...prev,
    stars: alreadyWatched ? prev.stars : prev.stars + 1,
    treats: alreadyWatched ? prev.treats : prev.treats + 2,
    watchedLessons: alreadyWatched
      ? prev.watchedLessons
      : [...prev.watchedLessons, skillId],
    dailyQuests: {
      ...baseDaily,
      cartoonsToday: baseDaily.cartoonsToday + 1,
    },
  };
}

export function awardThreeQuestionBonus(prev: PlayerProgress): PlayerProgress {
  return {
    ...prev,
    stars: prev.stars + 2,
    treats: prev.treats + 3,
    catBondPoints: {
      ...prev.catBondPoints,
      [prev.activeCatId]: (prev.catBondPoints[prev.activeCatId] ?? 0) + 5,
    },
  };
}

export function claimDailyQuestReward(
  prev: PlayerProgress,
  questId: string,
): PlayerProgress {
  const quest = DAILY_QUEST_DEFS.find((q) => q.id === questId);
  if (!quest) return prev;
  if (prev.dailyQuests.claimedIds.includes(questId)) return prev;
  const { current, target } = quest.getProgress(prev);
  if (current < target) return prev;

  return {
    ...prev,
    stars: prev.stars + quest.rewardStars,
    treats: prev.treats + quest.rewardTreats,
    dailyQuests: {
      ...prev.dailyQuests,
      claimedIds: [...prev.dailyQuests.claimedIds, questId],
    },
  };
}

export function applyCatCareAction(
  prev: PlayerProgress,
  catId: string,
  actionId: string,
): PlayerProgress {
  const action = CAT_CARE_ACTIONS.find((a) => a.id === actionId);
  if (!action) return prev;
  if (prev.treats < action.treatCost) return prev;

  return {
    ...prev,
    treats: prev.treats - action.treatCost,
    totalTreatsFed: prev.totalTreatsFed + action.treatCost,
    catBondPoints: {
      ...prev.catBondPoints,
      [catId]: (prev.catBondPoints[catId] ?? 0) + action.bondGain,
    },
  };
}

export function openStarClanChest(prev: PlayerProgress): {
  nextProgress: PlayerProgress;
  wonStickerId: string | null;
  bonusTreats: number;
} {
  if (getAvailableChests(prev) <= 0) {
    return { nextProgress: prev, wonStickerId: null, bonusTreats: 0 };
  }

  const uncollected = STARCLAN_STICKERS.filter(
    (s) => !prev.collectedStickers.includes(s.id),
  );
  const bonusTreats = 3;

  if (uncollected.length > 0) {
    const picked = uncollected[Math.floor(Math.random() * uncollected.length)];
    return {
      nextProgress: {
        ...prev,
        chestsOpened: prev.chestsOpened + 1,
        treats: prev.treats + bonusTreats,
        collectedStickers: [...prev.collectedStickers, picked.id],
      },
      wonStickerId: picked.id,
      bonusTreats,
    };
  }

  // If all 18 stickers are collected, award a giant treat feast!
  return {
    nextProgress: {
      ...prev,
      chestsOpened: prev.chestsOpened + 1,
      treats: prev.treats + 6,
    },
    wonStickerId: null,
    bonusTreats: 6,
  };
}

export function recordMockResult(
  prev: PlayerProgress,
  result: MockTestResult,
): PlayerProgress {
  return {
    ...prev,
    treats: prev.treats + 4,
    mockHistory: [result, ...prev.mockHistory].slice(0, 10),
  };
}

export function recordTimesFactMastered(
  prev: PlayerProgress,
  a: number,
  b: number,
  awardStar: boolean,
): PlayerProgress {
  const key = `${a}x${b}`;
  const revKey = `${b}x${a}`;
  const set = new Set(prev.masteredTimesFacts);
  const isNew = !set.has(key);
  set.add(key);
  set.add(revKey);

  return {
    ...prev,
    stars: prev.stars + (awardStar ? 1 : 0),
    treats: prev.treats + (isNew || awardStar ? 1 : 0),
    catBondPoints: {
      ...prev.catBondPoints,
      [prev.activeCatId]: (prev.catBondPoints[prev.activeCatId] ?? 0) + 1,
    },
    masteredTimesFacts: Array.from(set),
  };
}

export function recordClosestJumpWin(prev: PlayerProgress): PlayerProgress {
  return {
    ...prev,
    stars: prev.stars + 1,
    treats: prev.treats + 1,
    closestJumpWins: prev.closestJumpWins + 1,
    catBondPoints: {
      ...prev.catBondPoints,
      [prev.activeCatId]: (prev.catBondPoints[prev.activeCatId] ?? 0) + 2,
    },
  };
}

export function getActiveCat(progress: PlayerProgress) {
  return (
    CAT_COMPANIONS.find((c) => c.id === progress.activeCatId) ?? CAT_COMPANIONS[0]
  );
}
