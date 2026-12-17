import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  Sparkles,
  Star,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
  Waves,
  Fish,
  Grid3X3,
  Zap,
} from 'lucide-react';
import { CARTOON_CAT_CUTOUTS, CAT_COMPANIONS } from '../data/companions';
import {
  CLOSEST_JUMP_PUZZLES,
  ClosestJumpPuzzle,
  TABLE_CAT_GUIDES,
  TRICKY_BOSS_FACTS,
  getFactTrickBreakdown,
} from '../data/mathTricks';
import { PlayerProgress } from '../types';
import {
  playCorrectSound,
  playSelectSound,
  playTryAgainSound,
  playVictorySound,
  speakText,
  stopSpeaking,
  unlockAudio,
} from '../utils/audio';

type DojoTab = 'closest_jump' | 'times_grid' | 'cat_sprint';
type SprintFilter = 'bosses' | 'all' | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

interface CatTricksArenaProps {
  progress: PlayerProgress;
  onMasterFact: (a: number, b: number, awardStar: boolean) => void;
  onClosestJumpWin: () => void;
}

function getCatCompanion(catId: string) {
  return CAT_COMPANIONS.find((c) => c.id === catId) ?? CAT_COMPANIONS[0];
}

function getCatCutout(catId: string): string {
  return CARTOON_CAT_CUTOUTS[catId] ?? CARTOON_CAT_CUTOUTS.brightheart;
}

function buildSprintQuestion(filter: SprintFilter, excludeKey?: string) {
  let pool: Array<[number, number]> = [];
  if (filter === 'bosses') {
    pool = [...TRICKY_BOSS_FACTS];
  } else if (filter === 'all') {
    for (let a = 2; a <= 9; a++) {
      for (let b = 2; b <= 9; b++) {
        pool.push([a, b]);
      }
    }
  } else {
    for (let b = 2; b <= 9; b++) {
      pool.push([filter, b]);
    }
  }

  const filtered = excludeKey
    ? pool.filter(([a, b]) => `${a}x${b}` !== excludeKey)
    : pool;
  const pickPool = filtered.length > 0 ? filtered : pool;
  const [a, b] = pickPool[Math.floor(Math.random() * pickPool.length)];
  const answer = a * b;

  // Smart kid-realistic distractors (adjacent multiples & near misses)
  const candidateSet = new Set<number>([answer]);
  const distractors = [
    a * (b + 1),
    a * Math.max(1, b - 1),
    (a + 1) * b,
    Math.max(1, a - 1) * b,
    answer + a,
    Math.max(2, answer - a),
    answer + 2,
    Math.max(2, answer - 2),
  ];
  for (const d of distractors) {
    if (candidateSet.size >= 4) break;
    if (d > 0 && d <= 90 && d !== answer) {
      candidateSet.add(d);
    }
  }
  while (candidateSet.size < 4) {
    candidateSet.add(answer + candidateSet.size + 3);
  }

  const choices = Array.from(candidateSet).sort(() => Math.random() - 0.5);
  const mentorGuide =
    TABLE_CAT_GUIDES.find((g) => g.factor === a) ??
    TABLE_CAT_GUIDES.find((g) => g.factor === b) ??
    TABLE_CAT_GUIDES[3];

  return { a, b, answer, choices, mentorGuide };
}

export function CatTricksArena({
  progress,
  onMasterFact,
  onClosestJumpWin,
}: CatTricksArenaProps) {
  const [activeMode, setActiveMode] = useState<DojoTab>('closest_jump');

  // === MODE 1: CLOSEST STONE JUMP ("Why 6x7=42 near 47?") ===
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const puzzle: ClosestJumpPuzzle =
    CLOSEST_JUMP_PUZZLES[puzzleIdx % CLOSEST_JUMP_PUZZLES.length];
  const [currentFactor, setCurrentFactor] = useState(0);
  const [splashFactor, setSplashFactor] = useState<number | null>(null);
  const [jumpStage, setJumpStage] = useState<'hopping' | 'remainder' | 'won'>(
    'hopping',
  );
  const [wrongRemainderChoice, setWrongRemainderChoice] = useState<number | null>(
    null,
  );
  const [jumpMessage, setJumpMessage] = useState<string>(
    `Tap “Jump to ×5 (${puzzle.anchorProduct})” first — it’s Brightheart’s favorite shortcut!`,
  );

  // === MODE 2: 9x9 CAT GRID ===
  const [selectedA, setSelectedA] = useState(6);
  const [selectedB, setSelectedB] = useState(7);
  const [spotlightFactor, setSpotlightFactor] = useState<number | null>(6);

  // === MODE 3: CAT-POUNCE 9x9 SPRINT ===
  const [sprintFilter, setSprintFilter] = useState<SprintFilter>('bosses');
  const [sprintQ, setSprintQ] = useState(() => buildSprintQuestion('bosses'));
  const [sprintFeedback, setSprintFeedback] = useState<
    'idle' | 'correct' | 'wrong'
  >('idle');
  const [sprintWrongChoice, setSprintWrongChoice] = useState<number | null>(null);
  const [showSprintTrick, setShowSprintTrick] = useState(false);
  const [sprintCombo, setSprintCombo] = useState(0);
  const [sprintSessionWins, setSprintSessionWins] = useState(0);

  const masteredSet = useMemo(
    () => new Set(progress.masteredTimesFacts),
    [progress.masteredTimesFacts],
  );
  const totalUniqueFacts = 64; // 2x2 through 9x9
  const masteredCount = useMemo(() => {
    let count = 0;
    for (let a = 2; a <= 9; a++) {
      for (let b = 2; b <= 9; b++) {
        if (masteredSet.has(`${a}x${b}`)) count++;
      }
    }
    return count;
  }, [masteredSet]);

  const speakLine = (text: string, catId = 'brightheart') => {
    if (!progress.soundEnabled) return;
    unlockAudio();
    speakText(text, {}, { catId, mode: 'cartoon' });
  };

  // --- Mode 1 Handlers: Closest Stepping-Stone Jump ---
  const resetPuzzleState = (nextIdx: number) => {
    stopSpeaking();
    const nextPuzzle =
      CLOSEST_JUMP_PUZZLES[nextIdx % CLOSEST_JUMP_PUZZLES.length];
    setPuzzleIdx(nextIdx);
    setCurrentFactor(0);
    setSplashFactor(null);
    setJumpStage('hopping');
    setWrongRemainderChoice(null);
    setJumpMessage(
      `Start with the easy ×5 bridge (${nextPuzzle.divisor} × 5 = ${nextPuzzle.anchorProduct}), then hop by ${nextPuzzle.divisor}s without passing ${nextPuzzle.target}!`,
    );
  };

  const handleHopToFactor = (factor: number) => {
    if (jumpStage !== 'hopping') return;
    unlockAudio();
    const landingValue = puzzle.divisor * factor;

    if (landingValue > puzzle.target) {
      playTryAgainSound(progress.soundEnabled);
      setSplashFactor(factor);
      const msg = `SPLASH! ${puzzle.divisor} × ${factor} = ${landingValue} is TOO BIG (past ${puzzle.target})! Step back to ${puzzle.divisor} × ${puzzle.quotient} = ${puzzle.closestProduct}!`;
      setJumpMessage(msg);
      speakLine(
        `Whoa! Splash! ${puzzle.divisor} times ${factor} is ${landingValue}. That went past ${puzzle.target}! Step back to ${puzzle.closestProduct}!`,
        puzzle.catId,
      );
      return;
    }

    playSelectSound(progress.soundEnabled);
    setSplashFactor(null);
    setCurrentFactor(factor);

    if (factor === puzzle.quotient) {
      const msg = `Ooh! ${puzzle.divisor} × ${factor} = ${landingValue}! One more hop (${puzzle.overshootProduct}) would SPLASH past ${puzzle.target}! Tap “Lock In ${landingValue}” below!`;
      setJumpMessage(msg);
      speakLine(
        `Awesome hop! ${puzzle.divisor} times ${factor} equals ${landingValue}! One more jump would be ${puzzle.overshootProduct}, too big! Lock in ${landingValue}!`,
        puzzle.catId,
      );
    } else if (factor === 5) {
      const msg = `Nice ×5 shortcut! ${puzzle.divisor} × 5 = ${landingValue}! Now hop +${puzzle.divisor} closer to ${puzzle.target}!`;
      setJumpMessage(msg);
      speakLine(
        `Yay! Easy five anchor! ${puzzle.divisor} times 5 is ${landingValue}! Keep hopping by ${puzzle.divisor}s toward ${puzzle.target}!`,
        puzzle.catId,
      );
    } else {
      const msg = `${puzzle.divisor} × ${factor} = ${landingValue}! Can you hop +${puzzle.divisor} closer without passing ${puzzle.target}?`;
      setJumpMessage(msg);
    }
  };

  const handleLockClosestStone = () => {
    if (jumpStage !== 'hopping') return;
    unlockAudio();
    if (currentFactor === puzzle.quotient) {
      playCorrectSound(progress.soundEnabled);
      setSplashFactor(null);
      setJumpStage('remainder');
      const msg = `YES! ${puzzle.divisor} × ${puzzle.quotient} = ${puzzle.closestProduct} is the closest safe stone! Now find the leftover: ${puzzle.target} − ${puzzle.closestProduct} = ?`;
      setJumpMessage(msg);
      speakLine(
        `Purr-fect! ${puzzle.divisor} times ${puzzle.quotient} equals ${puzzle.closestProduct} is the closest safe stone! Now how many leftover steps from ${puzzle.closestProduct} to ${puzzle.target}?`,
        puzzle.catId,
      );
    } else if (currentFactor < puzzle.quotient) {
      playTryAgainSound(progress.soundEnabled);
      const nextVal = puzzle.divisor * (currentFactor + 1);
      const msg = `Wait—there is still room to hop closer! Try +${puzzle.divisor} to land on ${nextVal}!`;
      setJumpMessage(msg);
      speakLine(
        `Not quite the closest yet! We still have room to hop to ${nextVal}!`,
        puzzle.catId,
      );
    }
  };

  const remainderChoices = useMemo(() => {
    const set = new Set<number>([puzzle.remainder]);
    const candidates = [
      puzzle.quotient,
      puzzle.divisor,
      puzzle.remainder + 1,
      Math.max(1, puzzle.remainder - 1),
      puzzle.remainder + 2,
    ];
    for (const c of candidates) {
      if (set.size >= 4) break;
      if (c > 0 && c !== puzzle.remainder) set.add(c);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [puzzle]);

  const handlePickRemainder = (val: number) => {
    if (jumpStage !== 'remainder') return;
    unlockAudio();
    if (val === puzzle.remainder) {
      playVictorySound(progress.soundEnabled);
      setWrongRemainderChoice(null);
      setJumpStage('won');
      onClosestJumpWin();
      onMasterFact(puzzle.divisor, puzzle.quotient, false);
      const msg = `Meow-velous! ${puzzle.divisor} × ${puzzle.quotient} = ${puzzle.closestProduct}, and ${puzzle.target} − ${puzzle.closestProduct} = ${puzzle.remainder} left over! +1 Star & +1 Treat!`;
      setJumpMessage(msg);
      speakLine(
        `Woohoo! You cracked the river crossing! ${puzzle.divisor} times ${puzzle.quotient} is ${puzzle.closestProduct}, leaving ${puzzle.remainder} left over!`,
        puzzle.catId,
      );
    } else {
      playTryAgainSound(progress.soundEnabled);
      setWrongRemainderChoice(val);
      const msg =
        val === puzzle.quotient
          ? `Careful! ${puzzle.quotient} is the number of hops. Count from ${puzzle.closestProduct} up to ${puzzle.target}!`
          : `Count up on your paws from ${puzzle.closestProduct} to ${puzzle.target}: ${puzzle.target} − ${puzzle.closestProduct} = ?`;
      setJumpMessage(msg);
    }
  };

  // --- Mode 2 Helpers: 9x9 Cat Grid ---
  const selectedTrick = useMemo(
    () => getFactTrickBreakdown(selectedA, selectedB),
    [selectedA, selectedB],
  );
  const selectedGuide =
    TABLE_CAT_GUIDES.find((g) => g.factor === selectedA) ??
    TABLE_CAT_GUIDES.find((g) => g.factor === selectedB) ??
    TABLE_CAT_GUIDES[3];
  const selectedCatObj = getCatCompanion(selectedGuide.catId);

  // --- Mode 3 Handlers: Cat-Pounce Sprint ---
  const sprintTrick = useMemo(
    () => getFactTrickBreakdown(sprintQ.a, sprintQ.b),
    [sprintQ.a, sprintQ.b],
  );

  const handleSelectSprintFilter = (nextFilter: SprintFilter) => {
    stopSpeaking();
    playSelectSound(progress.soundEnabled);
    setSprintFilter(nextFilter);
    setSprintQ(buildSprintQuestion(nextFilter));
    setSprintFeedback('idle');
    setSprintWrongChoice(null);
    setShowSprintTrick(false);
  };

  const handleAnswerSprint = (choice: number) => {
    if (sprintFeedback === 'correct') return;
    unlockAudio();
    if (choice === sprintQ.answer) {
      const nextCombo = sprintCombo + 1;
      const nextWins = sprintSessionWins + 1;
      const earnStar = nextCombo % 3 === 0 || sprintFilter === 'bosses';
      setSprintFeedback('correct');
      setSprintWrongChoice(null);
      setSprintCombo(nextCombo);
      setSprintSessionWins(nextWins);
      onMasterFact(sprintQ.a, sprintQ.b, earnStar);

      if (earnStar) {
        playVictorySound(progress.soundEnabled);
      } else {
        playCorrectSound(progress.soundEnabled);
      }

      speakLine(
        nextCombo >= 3
          ? `Yay! ${sprintQ.a} times ${sprintQ.b} is ${sprintQ.answer}! ${nextCombo} in a row!`
          : `Purr-fect! ${sprintQ.a} times ${sprintQ.b} equals ${sprintQ.answer}!`,
        sprintQ.mentorGuide.catId,
      );

      window.setTimeout(() => {
        setSprintQ((prev) =>
          buildSprintQuestion(sprintFilter, `${prev.a}x${prev.b}`),
        );
        setSprintFeedback('idle');
        setSprintWrongChoice(null);
        setShowSprintTrick(false);
      }, 1350);
    } else {
      playTryAgainSound(progress.soundEnabled);
      setSprintFeedback('wrong');
      setSprintWrongChoice(choice);
      setSprintCombo(0);
      setShowSprintTrick(true);
      speakLine(sprintTrick.spokenTip, sprintQ.mentorGuide.catId);
    }
  };

  const puzzleCat = getCatCompanion(puzzle.catId);
  const stones = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-7">
      {/* Header & Mode Switcher */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs sm:text-sm font-bold text-[#15803D]">
            Warrior Cats 9×9 Dojo · Secret Tricks for 7-Year-Olds
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#163022] tracking-tight text-balance">
            Master the 9×9 Times Table &amp; Closest-Jump Tricks
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#567361] tabular-nums">
            <span>
              <strong className="text-[#163022]">{masteredCount}</strong> /{' '}
              {totalUniqueFacts} facts mastered
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="text-[#163022]">
                {progress.closestJumpWins}
              </strong>{' '}
              river crossings won
            </span>
            <span aria-hidden="true">·</span>
            <span>Earn Stars &amp; Cat Treats as you play</span>
          </div>
        </div>

        {/* Clean Segmented Mode Controls */}
        <div className="flex items-center gap-1.5 p-1.5 bg-[#EEF4E6] border border-[#D7E6CA] rounded-2xl self-start lg:self-end flex-wrap">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setActiveMode('closest_jump');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeMode === 'closest_jump'
                ? 'bg-white text-[#163022] shadow-xs'
                : 'text-[#476654] hover:text-[#163022]'
            }`}
          >
            <Waves className="w-4 h-4 text-[#0284C7]" />
            Closest Stone Jump
          </button>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setActiveMode('times_grid');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeMode === 'times_grid'
                ? 'bg-white text-[#163022] shadow-xs'
                : 'text-[#476654] hover:text-[#163022]'
            }`}
          >
            <Grid3X3 className="w-4 h-4 text-[#16A34A]" />
            9×9 Cat Grid
          </button>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setActiveMode('cat_sprint');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeMode === 'cat_sprint'
                ? 'bg-white text-[#163022] shadow-xs'
                : 'text-[#476654] hover:text-[#163022]'
            }`}
          >
            <Fish className="w-4 h-4 text-[#EA580C]" />
            Cat-Pounce 9×9
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MODE 1: CLOSEST STONE JUMP ("How do I find 6 × 7 = 42 near 47?")      */}
      {/* ===================================================================== */}
      {activeMode === 'closest_jump' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Interactive River Stage */}
          <div className="lg:col-span-8 bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#0369A1]">
                  Puzzle {(puzzleIdx % CLOSEST_JUMP_PUZZLES.length) + 1} of{' '}
                  {CLOSEST_JUMP_PUZZLES.length} · Division Remainder Super-Trick
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#163022]">
                  {puzzleCat.name} hops by {puzzle.divisor}s — land closest to{' '}
                  <span className="text-[#EA580C] tabular-nums">
                    {puzzle.target}
                  </span>{' '}
                  without going over!
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  speakLine(
                    `Let's find the closest ${puzzle.divisor}s number to ${puzzle.target}! Don't count from zero—jump straight to easy ${puzzle.divisor} times 5 equals ${puzzle.anchorProduct}, then hop by ${puzzle.divisor}s until you get right next to ${puzzle.target} without splashing past!`,
                    puzzle.catId,
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#065F46] text-xs font-bold border border-[#A7F3D0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Hear Trick
              </button>
            </div>

            {/* Sunlit Woodland River Stepping-Stones Visual */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#E0F2FE] via-[#BAE6FD] to-[#7DD3FC] border-2 border-[#93C5FD] p-4 sm:p-6">
              {/* Woodland Grass Bank Top */}
              <div className="flex items-center justify-between text-xs font-bold text-[#0C4A6E] mb-4">
                <span>Start Bank (0)</span>
                <span className="px-3 py-1 rounded-lg bg-[#FFFBEB] border border-[#F59E0B] text-[#92400E] tabular-nums">
                  Target Flag: {puzzle.target} {puzzle.itemName} (Do NOT pass{' '}
                  {puzzle.target}!)
                </span>
              </div>

              {/* Animated Warrior Cat Cutout leaping above the active stone */}
              <div className="relative h-28 sm:h-32 mb-2">
                <motion.div
                  animate={{
                    left: `${
                      currentFactor === 0
                        ? 2
                        : Math.min(86, ((currentFactor - 0.5) / 9) * 100 - 4)
                    }%`,
                    y: jumpStage === 'won' ? [0, -16, 0] : [0, -7, 0],
                  }}
                  transition={{
                    left: { type: 'spring', stiffness: 220, damping: 20 },
                    y: { repeat: Infinity, duration: jumpStage === 'won' ? 0.65 : 1.8 },
                  }}
                  className="absolute bottom-0 w-24 sm:w-28 h-28 sm:h-32 pointer-events-none select-none z-10"
                >
                  <img
                    src={getCatCutout(puzzle.catId)}
                    alt={puzzleCat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-[0_6px_8px_rgba(12,74,110,0.28)]"
                  />
                </motion.div>

                {/* Splash burst badge if she tries an overshoot stone */}
                <AnimatePresence>
                  {splashFactor !== null && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        left: `${Math.min(82, ((splashFactor - 0.5) / 9) * 100 - 5)}%`,
                      }}
                      className="absolute top-2 bg-[#FEE2E2] border-2 border-[#EF4444] text-[#991B1B] px-3 py-1 rounded-xl text-xs font-extrabold shadow-sm z-20 whitespace-nowrap"
                    >
                      SPLASH! {puzzle.divisor * splashFactor} &gt; {puzzle.target}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 9 Interactive Stepping Stones (×1 .. ×9) */}
              <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
                {stones.map((m) => {
                  const val = puzzle.divisor * m;
                  const isAnchor5 = m === 5;
                  const isOvershoot = val > puzzle.target;
                  const isCurrent = currentFactor === m;
                  const isWinningLocked =
                    jumpStage !== 'hopping' && m === puzzle.quotient;
                  const isSplashed = splashFactor === m;

                  return (
                    <button
                      key={m}
                      type="button"
                      disabled={jumpStage !== 'hopping'}
                      onClick={() => handleHopToFactor(m)}
                      className={`relative rounded-2xl p-2 sm:p-2.5 border-2 text-center transition-all tabular-nums cursor-pointer disabled:cursor-default ${
                        isWinningLocked
                          ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D] scale-105 shadow-md'
                          : isSplashed
                            ? 'bg-[#FEE2E2] border-[#EF4444] text-[#991B1B]'
                            : isCurrent
                              ? 'bg-[#FEF3C7] border-[#D97706] text-[#78350F] -translate-y-1 shadow-md'
                              : isAnchor5
                                ? 'bg-[#FFFBEB] border-[#F59E0B] text-[#92400E] hover:-translate-y-0.5'
                                : isOvershoot
                                  ? 'bg-[#E0F2FE]/80 border-[#38BDF8] text-[#0369A1] hover:bg-[#FEE2E2] hover:border-[#FCA5A5]'
                                  : 'bg-[#FFFDF8] border-[#CBD5E1] text-[#163022] hover:border-[#16A34A] hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="text-[10px] font-bold opacity-75">
                        ×{m}
                      </div>
                      <div className="font-math text-lg sm:text-xl font-extrabold leading-tight">
                        {val}
                      </div>
                      <div className="text-[10px] font-bold truncate mt-0.5">
                        {isWinningLocked
                          ? 'Best!'
                          : isAnchor5
                            ? 'Easy ×5'
                            : isOvershoot
                              ? 'Past!'
                              : `+${puzzle.divisor}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Controls Below the River */}
            <div className="space-y-4">
              {jumpStage === 'hopping' && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleHopToFactor(5)}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#78350F] border-b-4 border-[#D97706] active:translate-y-0.5 font-bold text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-[#D97706]" />
                    Jump to Easy ×5 ({puzzle.anchorProduct})
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleHopToFactor(Math.min(9, currentFactor + 1))
                    }
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#065F46] border-b-4 border-[#16A34A] active:translate-y-0.5 font-bold text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Hop +{puzzle.divisor} Stone →
                  </button>

                  <button
                    type="button"
                    disabled={currentFactor === 0}
                    onClick={handleLockClosestStone}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-40 text-white border-b-4 border-[#14532D] active:translate-y-0.5 font-bold text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ml-auto"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Lock In{' '}
                    {currentFactor > 0
                      ? `${puzzle.divisor} × ${currentFactor} = ${
                          puzzle.divisor * currentFactor
                        }`
                      : 'Stone'}
                  </button>
                </div>
              )}

              {jumpStage === 'remainder' && (
                <div className="p-4 rounded-2xl bg-[#FFFBEB] border-2 border-[#FDE68A] space-y-3">
                  <div className="text-sm sm:text-base font-bold text-[#163022] tabular-nums">
                    Step 2 (Bonus): You landed safely on{' '}
                    <span className="text-[#15803D]">
                      {puzzle.divisor} × {puzzle.quotient} ={' '}
                      {puzzle.closestProduct}
                    </span>
                    ! How many leftover steps to reach{' '}
                    <span className="text-[#EA580C]">{puzzle.target}</span>? (
                    {puzzle.target} − {puzzle.closestProduct} = ?)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {remainderChoices.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handlePickRemainder(num)}
                        className={`py-3 rounded-2xl font-math text-xl font-extrabold border-2 transition-all cursor-pointer tabular-nums ${
                          wrongRemainderChoice === num
                            ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
                            : 'bg-white border-[#D7E6CA] hover:border-[#16A34A] hover:bg-[#ECFDF5] text-[#163022]'
                        }`}
                      >
                        {num} left over
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {jumpStage === 'won' && (
                <div className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#86EFAC] flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="text-sm sm:text-base font-extrabold text-[#065F46] tabular-nums">
                      {puzzle.divisor} × {puzzle.quotient} ={' '}
                      {puzzle.closestProduct} → {puzzle.target} −{' '}
                      {puzzle.closestProduct} = {puzzle.remainder} left over!
                    </div>
                    <div className="text-xs font-bold text-[#15803D]">
                      Earned +1 Star &amp; +1 Cat Treat!
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => resetPuzzleState(puzzleIdx + 1)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white border-b-4 border-[#14532D] active:translate-y-0.5 font-bold text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Next River Puzzle
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Trick Coaching Deck */}
          <div className="lg:col-span-4 bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#16A34A] bg-[#EEF2EC] shrink-0">
                  <img
                    src={puzzleCat.image}
                    alt={puzzleCat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#15803D]">
                    {puzzleCat.name}’s Thinking Secret
                  </div>
                  <div className="font-display text-lg font-bold text-[#163022]">
                    The “Easy ×5 Bridge” Trick
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4F8EE] border border-[#D7E6CA] text-sm font-bold text-[#163022] leading-relaxed">
                “{jumpMessage}”
              </div>

              <div className="space-y-2.5 text-sm text-[#355242]">
                <div className="font-extrabold text-[#163022]">
                  Why 7-year-olds love this 3-step trick:
                </div>
                <ol className="space-y-2 list-decimal list-inside font-semibold">
                  <li>
                    Never start from 0! Jump straight to the easy{' '}
                    <strong className="text-[#B45309]">
                      ×5 bridge ({puzzle.divisor} × 5 = {puzzle.anchorProduct})
                    </strong>
                    .
                  </li>
                  <li>
                    Add <strong className="text-[#15803D]">+{puzzle.divisor}</strong>{' '}
                    one stone at a time until you get super close to{' '}
                    <strong className="text-[#EA580C]">{puzzle.target}</strong>.
                  </li>
                  <li>
                    Peek 1 stone ahead: if it goes past {puzzle.target},{' '}
                    <strong className="text-[#DC2626]">STOP!</strong> Stay on the
                    safe stone before the splash!
                  </li>
                </ol>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4EED8] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => resetPuzzleState(puzzleIdx)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#476654] hover:text-[#163022] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Stones
              </button>
              <button
                type="button"
                onClick={() => resetPuzzleState(puzzleIdx + 1)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] hover:underline cursor-pointer whitespace-nowrap"
              >
                Try Another Number →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* MODE 2: INTERACTIVE 9x9 CAT GRID + SECRET SHORTCUTS                   */}
      {/* ===================================================================== */}
      {activeMode === 'times_grid' && (
        <section className="space-y-5">
          {/* Row Mentor Selector Strip */}
          <div className="flex flex-wrap items-center gap-2">
            {TABLE_CAT_GUIDES.map((g) => {
              const cat = getCatCompanion(g.catId);
              const active = spotlightFactor === g.factor;
              return (
                <button
                  key={g.factor}
                  type="button"
                  onClick={() => {
                    playSelectSound(progress.soundEnabled);
                    setSpotlightFactor(g.factor);
                    setSelectedA(g.factor);
                    if (selectedB < 2) setSelectedB(7);
                  }}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#163022] text-white border-[#163022]'
                      : 'bg-[#FFFDF8] text-[#163022] border-[#D7E6CA] hover:border-[#16A34A]'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-white/60 shrink-0"
                  />
                  <span>
                    ×{g.factor} {g.catName}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Interactive 9x9 Cat Multiplication Table */}
            <div className="lg:col-span-7 bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-4 sm:p-5 overflow-x-auto">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="text-sm font-extrabold text-[#163022]">
                  Tap any square to see the Cat Trick!
                </div>
                <div className="text-xs font-semibold text-[#567361]">
                  Gold star = mastered in Cat-Pounce
                </div>
              </div>

              <div className="min-w-[460px]">
                <div className="grid grid-cols-10 gap-1 text-center tabular-nums">
                  <div className="h-9 flex items-center justify-center rounded-lg bg-[#163022] text-[#FBBF24] font-math font-extrabold text-sm">
                    ×
                  </div>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => (
                    <div
                      key={`col-${c}`}
                      className={`h-9 flex items-center justify-center rounded-lg font-math font-extrabold text-sm ${
                        selectedB === c
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-[#EEF4E6] text-[#163022]'
                      }`}
                    >
                      {c}
                    </div>
                  ))}

                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((r) => (
                    <React.Fragment key={`row-${r}`}>
                      <div
                        className={`h-10 flex items-center justify-center rounded-lg font-math font-extrabold text-sm ${
                          selectedA === r
                            ? 'bg-[#16A34A] text-white'
                            : 'bg-[#EEF4E6] text-[#163022]'
                        }`}
                      >
                        {r}
                      </div>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => {
                        const prod = r * c;
                        const isSelected = selectedA === r && selectedB === c;
                        const isCrosshair = selectedA === r || selectedB === c;
                        const isSpotlight = spotlightFactor === r;
                        const isMastered =
                          r >= 2 && c >= 2 && masteredSet.has(`${r}x${c}`);

                        return (
                          <button
                            key={`${r}x${c}`}
                            type="button"
                            onClick={() => {
                              playSelectSound(progress.soundEnabled);
                              setSelectedA(r);
                              setSelectedB(c);
                              if (r >= 2) setSpotlightFactor(r);
                            }}
                            className={`relative h-10 rounded-lg font-math text-sm font-bold transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#F59E0B] text-[#163022] border-[#B45309] scale-105 font-extrabold shadow-sm z-10'
                                : isCrosshair
                                  ? 'bg-[#DCFCE7] text-[#14532D] border-[#86EFAC]'
                                  : isSpotlight
                                    ? 'bg-[#FFFBEB] text-[#78350F] border-[#FDE68A]'
                                    : isMastered
                                      ? 'bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]'
                                      : 'bg-white text-[#355242] border-[#E4EED8] hover:border-[#16A34A]'
                            }`}
                          >
                            {prod}
                            {isMastered && !isSelected && (
                              <span
                                aria-label="Mastered"
                                className="absolute top-0.5 right-0.5 text-[9px] text-[#D97706] leading-none"
                              >
                                ★
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Selected Fact Breakdown + Visual Split Array + Mentor Cat */}
            <div className="lg:col-span-5 bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#F59E0B] bg-[#FEF9C3] shrink-0">
                    <img
                      src={selectedCatObj.image}
                      alt={selectedCatObj.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#15803D] truncate">
                      {selectedGuide.titleEn} · {selectedGuide.catName}
                    </div>
                    <div className="font-math text-3xl font-extrabold text-[#163022] tabular-nums">
                      {selectedA} × {selectedB} ={' '}
                      <span className="text-[#EA580C]">
                        {selectedTrick.product}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speakLine(
                      selectedTrick.memoryRhyme
                        ? `${selectedTrick.spokenTip} Remember the rhyme: ${selectedTrick.memoryRhyme}`
                        : selectedTrick.spokenTip,
                      selectedGuide.catId,
                    )
                  }
                  aria-label="Hear cat trick aloud"
                  className="w-11 h-11 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Live Visual Split-Color Paw Array (so 6×7 visibly shows 5 rows + 1 row, or 5 cols + 2 cols!) */}
              <div className="p-4 rounded-2xl bg-[#F4F8EE] border border-[#D7E6CA] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#446251]">
                  <span>
                    See {selectedA} rows of {selectedB} paw-berries:
                  </span>
                  {selectedA > 5 && (
                    <span className="text-[#B45309]">
                      Gold = easy ×5 · Green = extra +{selectedA - 5}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5 items-center py-1">
                  {Array.from({ length: selectedA }).map((_, rIdx) => {
                    const isExtraRow = selectedA > 5 && rIdx >= 5;
                    return (
                      <div key={rIdx} className="flex items-center gap-1.5">
                        {Array.from({ length: selectedB }).map((__, cIdx) => {
                          const isExtraCol =
                            selectedA <= 5 && selectedB > 5 && cIdx >= 5;
                          const highlightExtra = isExtraRow || isExtraCol;
                          return (
                            <span
                              key={cIdx}
                              className={`w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full flex items-center justify-center text-[10px] font-bold shadow-2xs ${
                                highlightExtra
                                  ? 'bg-[#16A34A] text-white'
                                  : 'bg-[#F59E0B] text-[#163022]'
                              }`}
                            >
                              🐾
                            </span>
                          );
                        })}
                        <span className="font-math text-xs font-bold text-[#567361] w-7 text-right tabular-nums">
                          {(rIdx + 1) * selectedB}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 7-Year-Old Secret Trick Steps */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#B45309]">
                  <Lightbulb className="w-4 h-4" />
                  Secret Trick: {selectedTrick.trickName}
                </div>
                <ul className="space-y-1.5 text-sm font-bold text-[#163022] tabular-nums">
                  {selectedTrick.stepLines.map((line) => (
                    <li
                      key={line}
                      className="px-3.5 py-2 rounded-xl bg-[#FFFBEB] border border-[#FDE68A]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
                {selectedTrick.memoryRhyme && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs sm:text-sm font-extrabold text-[#065F46]">
                    Rhyme to Remember: {selectedTrick.memoryRhyme}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  const targetFactor = Math.max(2, Math.min(9, selectedA)) as
                    | 2
                    | 3
                    | 4
                    | 5
                    | 6
                    | 7
                    | 8
                    | 9;
                  handleSelectSprintFilter(targetFactor);
                  setActiveMode('cat_sprint');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white border-b-4 border-[#14532D] active:translate-y-0.5 font-bold text-sm transition-all cursor-pointer"
              >
                Play ×{Math.max(2, selectedA)} Cat-Pounce Game
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* MODE 3: CAT-POUNCE 9x9 SPRINT (Playable Catch Game + Instant Tricks!) */}
      {/* ===================================================================== */}
      {activeMode === 'cat_sprint' && (
        <section className="space-y-5">
          {/* Table Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'bosses', label: 'Tricky Bosses (6×7, 7×8…)' },
                { id: 'all', label: 'All 9×9 Mix' },
                { id: 2, label: '×2' },
                { id: 3, label: '×3' },
                { id: 4, label: '×4' },
                { id: 5, label: '×5' },
                { id: 6, label: '×6' },
                { id: 7, label: '×7' },
                { id: 8, label: '×8' },
                { id: 9, label: '×9' },
              ] as Array<{ id: SprintFilter; label: string }>
            ).map((opt) => {
              const active = sprintFilter === opt.id;
              return (
                <button
                  key={String(opt.id)}
                  type="button"
                  onClick={() => handleSelectSprintFilter(opt.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#163022] text-white border-[#163022]'
                      : 'bg-[#FFFDF8] text-[#163022] border-[#D7E6CA] hover:border-[#16A34A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left/Center Playful Cat-Pounce Stage */}
            <div className="lg:col-span-8 bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#446251] tabular-nums">
                <span>
                  Coach:{' '}
                  <strong className="text-[#163022]">
                    {sprintQ.mentorGuide.catName}
                  </strong>{' '}
                  ({sprintQ.mentorGuide.titleEn})
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-[#B45309]">
                    Combo: {sprintCombo} in a row
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#15803D]">
                    Caught: {sprintSessionWins}
                  </span>
                </div>
              </div>

              {/* Animated Cat + Giant Equation */}
              <div className="relative rounded-2xl bg-gradient-to-b from-[#ECFDF5] to-[#F7FBF1] border-2 border-[#C8E6C9] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-center gap-6">
                <motion.div
                  key={`${sprintQ.a}x${sprintQ.b}-${sprintFeedback}`}
                  animate={
                    sprintFeedback === 'correct'
                      ? { y: [0, -24, 0], rotate: [0, -8, 8, 0], scale: [1, 1.12, 1] }
                      : sprintFeedback === 'wrong'
                        ? { x: [0, -8, 8, -5, 5, 0] }
                        : { y: [0, -5, 0] }
                  }
                  transition={{
                    duration: sprintFeedback === 'idle' ? 1.8 : 0.55,
                    repeat: sprintFeedback === 'idle' ? Infinity : 0,
                  }}
                  className="w-28 h-28 sm:w-32 sm:h-32 shrink-0"
                >
                  <img
                    src={getCatCutout(sprintQ.mentorGuide.catId)}
                    alt={sprintQ.mentorGuide.catName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </motion.div>

                <div className="text-center sm:text-left space-y-2">
                  <div className="text-xs font-bold text-[#15803D]">
                    Pounce on the right StarFish bubble!
                  </div>
                  <div className="font-math text-5xl sm:text-6xl font-extrabold text-[#163022] tracking-tight tabular-nums">
                    {sprintQ.a} × {sprintQ.b} ={' '}
                    <span className="text-[#EA580C]">
                      {sprintFeedback === 'correct' ? sprintQ.answer : '?'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setShowSprintTrick(true);
                        speakLine(
                          sprintTrick.spokenTip,
                          sprintQ.mentorGuide.catId,
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] text-xs font-bold border border-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      Show Cat Trick!
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakLine(
                          `What is ${sprintQ.a} times ${sprintQ.b}?`,
                          sprintQ.mentorGuide.catId,
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#EEF4E6] text-[#163022] text-xs font-bold border border-[#D7E6CA] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Read Aloud
                    </button>
                  </div>
                </div>
              </div>

              {/* 4 Big Playful Answer Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {sprintQ.choices.map((val) => {
                  const isCorrectShown =
                    sprintFeedback === 'correct' && val === sprintQ.answer;
                  const isWrongPicked =
                    sprintFeedback === 'wrong' && sprintWrongChoice === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleAnswerSprint(val)}
                      className={`py-5 rounded-2xl border-2 font-math text-3xl font-extrabold transition-all tabular-nums cursor-pointer active:scale-95 ${
                        isCorrectShown
                          ? 'bg-[#16A34A] border-[#14532D] text-white scale-105 shadow-md'
                          : isWrongPicked
                            ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
                            : 'bg-white border-[#D7E6CA] hover:border-[#16A34A] hover:bg-[#F0FDF4] text-[#163022] border-b-4'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Live Cat Trick Helper Panel */}
            <div className="lg:col-span-4 bg-[#FFFDF8] border-2 border-[#D7E6CA] rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#F59E0B] bg-[#FEF9C3] shrink-0">
                    <img
                      src={getCatCompanion(sprintQ.mentorGuide.catId).image}
                      alt={sprintQ.mentorGuide.catName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#15803D]">
                      {sprintQ.mentorGuide.catName}’s Helper Card
                    </div>
                    <div className="font-display text-lg font-bold text-[#163022]">
                      {showSprintTrick
                        ? sprintTrick.trickName
                        : 'Need a Secret Trick?'}
                    </div>
                  </div>
                </div>

                {showSprintTrick ? (
                  <div className="space-y-2.5">
                    {sprintTrick.stepLines.map((line) => (
                      <div
                        key={line}
                        className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-sm font-bold text-[#163022] tabular-nums"
                      >
                        {line}
                      </div>
                    ))}
                    {sprintTrick.memoryRhyme && (
                      <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-extrabold text-[#065F46]">
                        {sprintTrick.memoryRhyme}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-[#F4F8EE] border border-[#D7E6CA] text-sm font-semibold text-[#355242] leading-relaxed space-y-2">
                    <p>
                      <strong className="text-[#163022]">
                        {sprintQ.mentorGuide.catName}’s rule:
                      </strong>{' '}
                      {sprintQ.mentorGuide.superTrickEn}
                    </p>
                    <p className="text-xs text-[#567361]">
                      Stuck? Tap <strong>Show Cat Trick!</strong> anytime — no
                      points lost!
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#E4EED8] flex items-center justify-between text-xs font-bold text-[#446251]">
                <span className="inline-flex items-center gap-1 text-[#B45309]">
                  <Star className="w-4 h-4 fill-[#FBBF24] text-[#D97706]" />
                  Every 3 in a row = +1 Star!
                </span>
                <span className="inline-flex items-center gap-1 text-[#15803D]">
                  <Sparkles className="w-3.5 h-3.5" />
                  New facts stamp your 9×9 Grid
                </span>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
