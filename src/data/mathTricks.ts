export interface TableCatGuide {
  factor: number;
  catId: string;
  catName: string;
  titleEn: string;
  superTrickEn: string;
  chantEn: string;
  accentHex: string;
  softBg: string;
  borderHex: string;
}

export interface FactTrickBreakdown {
  a: number;
  b: number;
  product: number;
  trickName: string;
  stepLines: string[];
  spokenTip: string;
  memoryRhyme?: string;
}

export interface ClosestJumpPuzzle {
  id: string;
  divisor: number;
  target: number;
  quotient: number;
  closestProduct: number;
  overshootProduct: number;
  remainder: number;
  catId: string;
  itemName: string;
  anchorFactor: number;
  anchorProduct: number;
}

/**
 * Each times table (x2 through x9) has a real Warrior Cat mentor and a 7-year-old friendly mental trick!
 */
export const TABLE_CAT_GUIDES: TableCatGuide[] = [
  {
    factor: 2,
    catId: 'cloudtail',
    catName: 'Cloudtail',
    titleEn: '×2 Twin Paws',
    superTrickEn: 'Just DOUBLE the number — add it to itself!',
    chantEn: 'Two fluffy paws: add the number twice!',
    accentHex: '#0284C7',
    softBg: '#F0F9FF',
    borderHex: '#BAE6FD',
  },
  {
    factor: 3,
    catId: 'ravenpaw',
    catName: 'Ravenpaw',
    titleEn: '×3 Double + One',
    superTrickEn: 'Double the number first, then add 1 more group!',
    chantEn: 'Double it fast, then hop one more!',
    accentHex: '#7C3AED',
    softBg: '#F5F3FF',
    borderHex: '#DDD6FE',
  },
  {
    factor: 4,
    catId: 'sandstorm',
    catName: 'Sandstorm',
    titleEn: '×4 Double-Double',
    superTrickEn: 'Double it once, then DOUBLE it again!',
    chantEn: 'Two fast leaps: double, then double again!',
    accentHex: '#D97706',
    softBg: '#FFFBEB',
    borderHex: '#FDE68A',
  },
  {
    factor: 5,
    catId: 'brightheart',
    catName: 'Brightheart',
    titleEn: '×5 Magic Anchor',
    superTrickEn: 'Count by 5s (5, 10, 15, 20…) — ALWAYS ends in 0 or 5!',
    chantEn: 'High-five paws! ×5 is your secret anchor for bigger tables!',
    accentHex: '#16A34A',
    softBg: '#F0FDF4',
    borderHex: '#BBF7D0',
  },
  {
    factor: 6,
    catId: 'firestar',
    catName: 'Firestar',
    titleEn: '×6 Five + One More',
    superTrickEn: 'Jump to easy ×5 first, then add ONE more group!',
    chantEn: 'Use ×5 as a bridge, then take just 1 more leap!',
    accentHex: '#EA580C',
    softBg: '#FFF7ED',
    borderHex: '#FED7AA',
  },
  {
    factor: 7,
    catId: 'leafpool',
    catName: 'Leafpool',
    titleEn: '×7 Five + Two',
    superTrickEn: 'Split 7 into 5 + 2! Do easy ×5, then add ×2!',
    chantEn: 'Break 7 into 5 and 2 — easy paws every time!',
    accentHex: '#059669',
    softBg: '#ECFDF5',
    borderHex: '#A7F3D0',
  },
  {
    factor: 8,
    catId: 'graystripe',
    catName: 'Graystripe',
    titleEn: '×8 Triple Double',
    superTrickEn: 'Double → Double → Double! (Or do ×10 minus ×2!)',
    chantEn: 'Three bouncy doubles land right on ×8!',
    accentHex: '#4F46E5',
    softBg: '#EEF2FF',
    borderHex: '#C7D2FE',
  },
  {
    factor: 9,
    catId: 'silverstream',
    catName: 'Silverstream',
    titleEn: '×9 Ten Minus One',
    superTrickEn: 'Do easy ×10, then subtract 1 group! Bonus: digits ALWAYS add to 9!',
    chantEn: 'Jump to ×10 and step back 1 — digits add up to 9!',
    accentHex: '#0891B2',
    softBg: '#ECFEFF',
    borderHex: '#A5F3FC',
  },
];

const SPECIAL_RHYMES: Record<string, string> = {
  '3x4': '1, 2, 3, 4! → 12 = 3 × 4!',
  '4x3': '1, 2, 3, 4! → 12 = 3 × 4!',
  '6x4': '6 × 4 = 24 — six cats knocking on the door!',
  '4x6': '4 × 6 = 24 — four cats racing through the door!',
  '6x6': '6 × 6 = 36 — six kitties doing tricks!',
  '6x7': '6 × 7 = 42 — six cats jump on seven shoes!',
  '7x6': '7 × 6 = 42 — start at 6 × 5 = 30, add two 6s (36, 42)!',
  '6x8': '6 × 8 = 48 — six cats dancing by the gate!',
  '8x6': '8 × 6 = 48 — eight cats leaping by the gate!',
  '7x7': '7 × 7 = 49 — seven stars shine in a line!',
  '7x8': '5, 6, 7, 8! → 56 = 7 × 8!',
  '8x7': '5, 6, 7, 8! → 56 = 7 × 8!',
  '8x8': '8 × 8 = 64 — I ate and ate till I fell on the floor!',
  '9x9': '9 × 9 = 81 — nine cats basking in the sun!',
};

/**
 * Generates a concrete, 7-year-old friendly mental math shortcut for ANY fact from 1x1 to 9x9!
 */
export function getFactTrickBreakdown(a: number, b: number): FactTrickBreakdown {
  const product = a * b;
  const key = `${a}x${b}`;
  const rhyme = SPECIAL_RHYMES[key];

  // Put the trickier/special factor in focus so the shortcut is always the easiest possible for a 7-year-old
  if (a === 1 || b === 1) {
    const other = a === 1 ? b : a;
    return {
      a,
      b,
      product,
      trickName: 'Mirror Cat Trick',
      stepLines: [`Any number × 1 stays the SAME: ${other}!`],
      spokenTip: `Super easy! Anything times 1 stays the same, so ${a} times ${b} equals ${product}!`,
    };
  }

  if (a === 9 || b === 9) {
    const other = a === 9 ? b : a;
    const tens = other * 10;
    const d1 = Math.floor(product / 10);
    const d2 = product % 10;
    return {
      a,
      b,
      product,
      trickName: '×10 Jump Back + Digit-9 Check',
      stepLines: [
        `Step 1: Jump to easy ×10 → ${other} × 10 = ${tens}`,
        `Step 2: Step back one ${other} → ${tens} − ${other} = ${product}`,
        `Magic Check: ${d1} + ${d2} = 9!`,
      ],
      spokenTip: `Use the 9s magic trick! Start at ${other} times 10 equals ${tens}. Take away one ${other}, and you land on ${product}! Check the digits: ${d1} plus ${d2} equals 9!`,
      memoryRhyme: rhyme,
    };
  }

  if (a === 5 || b === 5) {
    const other = a === 5 ? b : a;
    const hops = Array.from({ length: other }, (_, i) => (i + 1) * 5).join(', ');
    return {
      a,
      b,
      product,
      trickName: 'High-Five Skip Count',
      stepLines: [
        `Count by 5s ${other} times: ${hops}!`,
        `Hint: ${other % 2 === 0 ? 'Even number × 5 ends in 0!' : 'Odd number × 5 ends in 5!'}`,
      ],
      spokenTip: `Count by fives ${other} times: ${hops}! ${a} times ${b} equals ${product}!`,
    };
  }

  if (a === 2 || b === 2) {
    const other = a === 2 ? b : a;
    return {
      a,
      b,
      product,
      trickName: 'Twin Paws Double',
      stepLines: [`Just double ${other}: ${other} + ${other} = ${product}!`],
      spokenTip: `Twin paws trick! Just double ${other}: ${other} plus ${other} equals ${product}!`,
    };
  }

  if (a === 4 || b === 4) {
    const other = a === 4 ? b : a;
    const d1 = other * 2;
    return {
      a,
      b,
      product,
      trickName: 'Double-Double Leap',
      stepLines: [
        `Leap 1 (double): ${other} + ${other} = ${d1}`,
        `Leap 2 (double again!): ${d1} + ${d1} = ${product}!`,
      ],
      spokenTip: `Double-double trick! Double ${other} to get ${d1}, then double ${d1} to land on ${product}!`,
      memoryRhyme: rhyme,
    };
  }

  if (a === 6 || b === 6) {
    const other = a === 6 ? b : a;
    const fiveBase = other * 5;
    return {
      a,
      b,
      product,
      trickName: 'Easy ×5 Anchor + 1 More Jump',
      stepLines: [
        `Step 1: Jump to easy ×5 → 5 × ${other} = ${fiveBase}`,
        `Step 2: Add ONE more ${other} → ${fiveBase} + ${other} = ${product}!`,
      ],
      spokenTip: `Use the easy 5 anchor! 5 times ${other} is ${fiveBase}. Add one more ${other}: ${fiveBase} plus ${other} equals ${product}!`,
      memoryRhyme: rhyme,
    };
  }

  if (a === 7 || b === 7) {
    const other = a === 7 ? b : a;
    const fiveBase = other * 5;
    const twoPart = other * 2;
    return {
      a,
      b,
      product,
      trickName: 'Split 7 into Easy 5 + 2',
      stepLines: [
        `Step 1: Easy ×5 → 5 × ${other} = ${fiveBase}`,
        `Step 2: Easy ×2 → 2 × ${other} = ${twoPart}`,
        `Step 3: Put them together → ${fiveBase} + ${twoPart} = ${product}!`,
      ],
      spokenTip: `Split 7 into 5 and 2! 5 times ${other} is ${fiveBase}, and 2 times ${other} is ${twoPart}. Add ${fiveBase} plus ${twoPart} to get ${product}!`,
      memoryRhyme: rhyme,
    };
  }

  if (a === 8 || b === 8) {
    const other = a === 8 ? b : a;
    const d1 = other * 2;
    const d2 = other * 4;
    return {
      a,
      b,
      product,
      trickName: 'Triple Double Bounce',
      stepLines: [
        `Bounce 1 (×2): ${other} + ${other} = ${d1}`,
        `Bounce 2 (×4): ${d1} + ${d1} = ${d2}`,
        `Bounce 3 (×8): ${d2} + ${d2} = ${product}!`,
      ],
      spokenTip: `Triple double trick! ${other} doubles to ${d1}, doubles to ${d2}, and doubles once more to ${product}!`,
      memoryRhyme: rhyme,
    };
  }

  // Remaining: 3 × 3
  const d = a * 2;
  return {
    a,
    b,
    product,
    trickName: 'Double + One More',
    stepLines: [
      `Step 1: Double ${b} → ${b} + ${b} = ${d}`,
      `Step 2: Add one more ${b} → ${d} + ${b} = ${product}!`,
    ],
    spokenTip: `Double ${b} to get ${d}, then add one more ${b} to get ${product}!`,
    memoryRhyme: rhyme,
  };
}

/**
 * Curated "Closest Stepping-Stone" puzzles (starting with the exact 47 ÷ 6 -> 6×7=42 case!)
 * so Jessica practices finding the closest multiplication stone WITHOUT going over!
 */
export const CLOSEST_JUMP_PUZZLES: ClosestJumpPuzzle[] = [
  {
    id: 'cj_47_6',
    divisor: 6,
    target: 47,
    quotient: 7,
    closestProduct: 42,
    overshootProduct: 48,
    remainder: 5,
    catId: 'brightheart',
    itemName: 'baby carrots',
    anchorFactor: 5,
    anchorProduct: 30,
  },
  {
    id: 'cj_33_5',
    divisor: 5,
    target: 33,
    quotient: 6,
    closestProduct: 30,
    overshootProduct: 35,
    remainder: 3,
    catId: 'firestar',
    itemName: 'sweet berries',
    anchorFactor: 5,
    anchorProduct: 25,
  },
  {
    id: 'cj_31_4',
    divisor: 4,
    target: 31,
    quotient: 7,
    closestProduct: 28,
    overshootProduct: 32,
    remainder: 3,
    catId: 'sandstorm',
    itemName: 'acorns',
    anchorFactor: 5,
    anchorProduct: 20,
  },
  {
    id: 'cj_44_7',
    divisor: 7,
    target: 44,
    quotient: 6,
    closestProduct: 42,
    overshootProduct: 49,
    remainder: 2,
    catId: 'leafpool',
    itemName: 'catmint leaves',
    anchorFactor: 5,
    anchorProduct: 35,
  },
  {
    id: 'cj_51_6',
    divisor: 6,
    target: 51,
    quotient: 8,
    closestProduct: 48,
    overshootProduct: 54,
    remainder: 3,
    catId: 'brightheart',
    itemName: 'star pebbles',
    anchorFactor: 5,
    anchorProduct: 30,
  },
  {
    id: 'cj_59_8',
    divisor: 8,
    target: 59,
    quotient: 7,
    closestProduct: 56,
    overshootProduct: 64,
    remainder: 3,
    catId: 'graystripe',
    itemName: 'silver minnows',
    anchorFactor: 5,
    anchorProduct: 40,
  },
  {
    id: 'cj_38_6',
    divisor: 6,
    target: 38,
    quotient: 6,
    closestProduct: 36,
    overshootProduct: 42,
    remainder: 2,
    catId: 'silverstream',
    itemName: 'river shells',
    anchorFactor: 5,
    anchorProduct: 30,
  },
  {
    id: 'cj_67_9',
    divisor: 9,
    target: 67,
    quotient: 7,
    closestProduct: 63,
    overshootProduct: 72,
    remainder: 4,
    catId: 'silverstream',
    itemName: 'moon petals',
    anchorFactor: 5,
    anchorProduct: 45,
  },
  {
    id: 'cj_29_4',
    divisor: 4,
    target: 29,
    quotient: 7,
    closestProduct: 28,
    overshootProduct: 32,
    remainder: 1,
    catId: 'sandstorm',
    itemName: 'pinecones',
    anchorFactor: 5,
    anchorProduct: 20,
  },
  {
    id: 'cj_53_7',
    divisor: 7,
    target: 53,
    quotient: 7,
    closestProduct: 49,
    overshootProduct: 56,
    remainder: 4,
    catId: 'leafpool',
    itemName: 'juniper berries',
    anchorFactor: 5,
    anchorProduct: 35,
  },
];

/**
 * The famous "Tricky Bosses" that 7-year-olds love conquering once they learn the tricks!
 */
export const TRICKY_BOSS_FACTS: Array<[number, number]> = [
  [6, 7],
  [7, 6],
  [7, 8],
  [8, 7],
  [6, 8],
  [8, 6],
  [7, 7],
  [8, 8],
  [6, 9],
  [7, 9],
  [8, 9],
  [9, 7],
  [9, 8],
  [6, 6],
  [4, 7],
  [4, 8],
];
