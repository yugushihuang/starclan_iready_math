import { CAT_COMPANIONS, SKILL_LIST } from '../data/companions';
import {
  MathQuestion,
  MockTestResult,
  PlayerProgress,
  SkillId,
  SkillProgress,
} from '../types';

const STORAGE_KEY = 'starclan_math_progress_v1';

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
  };
}

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const defaults = createDefaultProgress();
    const validCatIds = new Set(CAT_COMPANIONS.map((c) => c.id));
    const resolvedCatId =
      parsed.activeCatId && validCatIds.has(parsed.activeCatId)
        ? parsed.activeCatId
        : 'brightheart';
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
  // Require at least 3 recent tries to reach 100% mastery so 1 lucky guess doesn't fake mastery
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
    // Prioritize skills that were attempted and missed, then untouched skills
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
  const prevSkill = prev.skills[question.skillId];
  const nextHistory = [...prevSkill.recentHistory, isCorrect].slice(-8);

  const nextStreak = isCorrect ? prev.streak + 1 : 0;
  const nextStars = prev.stars + (isCorrect ? starBonus : 0);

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

export function recordMockResult(
  prev: PlayerProgress,
  result: MockTestResult,
): PlayerProgress {
  return {
    ...prev,
    mockHistory: [result, ...prev.mockHistory].slice(0, 10),
  };
}

export function getActiveCat(progress: PlayerProgress) {
  return (
    CAT_COMPANIONS.find((c) => c.id === progress.activeCatId) ?? CAT_COMPANIONS[0]
  );
}
