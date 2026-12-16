import {
  ChoiceOption,
  CoinSpec,
  MathQuestion,
  SkillId,
  StoryMode,
} from '../types';

let extraCounter = 1;
function makeId(skill: SkillId): string {
  extraCounter += 1;
  return `${skill}_${Date.now()}_${extraCounter}`;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function centsToCoins(cents: number): CoinSpec {
  let rem = Math.max(0, Math.round(cents));
  const bills1 = Math.floor(rem / 100);
  rem -= bills1 * 100;
  const quarters = Math.floor(rem / 25);
  rem -= quarters * 25;
  const dimes = Math.floor(rem / 10);
  rem -= dimes * 10;
  const nickels = Math.floor(rem / 5);
  rem -= nickels * 5;
  const pennies = rem;
  return { bills1, quarters, dimes, nickels, pennies };
}

function formatMoney(cents: number): string {
  const dollars = Math.floor(cents / 100);
  const c = cents % 100;
  return `$${dollars}.${c < 10 ? '0' : ''}${c}`;
}

function readMoney(cents: number): string {
  const dollars = Math.floor(cents / 100);
  const c = cents % 100;
  if (dollars === 0) return `${c} cents`;
  if (c === 0) return `${dollars} ${dollars === 1 ? 'dollar' : 'dollars'}`;
  return `${dollars} ${dollars === 1 ? 'dollar' : 'dollars'} and ${c} cents`;
}

/**
 * SKILL 6 (Screenshot 45%): Rounding to Nearest 100 & Estimating Differences (Keypad Input!)
 */
export function generateEstimateRound(storyMode: StoryMode): MathQuestion {
  const names =
    storyMode === 'warrior'
      ? ['Brightheart', 'Firestar', 'Graystripe', 'Silverstream']
      : ['Max', 'Lena', 'Noah', 'Chloe'];

  const presets = [
    { a: 718, b: 331, aR: 700, bR: 300 }, // Exact Screenshot 45%! 700 - 300 = 400
    { a: 684, b: 219, aR: 700, bR: 200 }, // 500
    { a: 842, b: 476, aR: 800, bR: 500 }, // 300
    { a: 591, b: 289, aR: 600, bR: 300 }, // 300
    { a: 912, b: 408, aR: 900, bR: 400 }, // 500
    { a: 762, b: 341, aR: 800, bR: 300 }, // 500
    { a: 629, b: 188, aR: 600, bR: 200 }, // 400
  ];
  const p = pick(presets);
  const name = pick(names);
  const ans = p.aR - p.bR;
  const exactDiff = p.a - p.b;

  const prompt = `${name} estimates ${p.a} − ${p.b} by rounding each number to the nearest 100. What is ${name}’s estimate of the difference?`;

  return {
    id: makeId('estimate_round'),
    skillId: 'estimate_round',
    inputType: 'keypad',
    prompt,
    promptZh: '',
    readAloudPrompt: `${name} estimates ${p.a} minus ${p.b} by rounding each number to the nearest 100. What is ${name}'s estimate of the difference?`,
    keypad: {
      correctAnswer: String(ans),
      placeholder: 'Type the answer',
      maxLength: 5,
    },
    trapFeedback: {
      [String(exactDiff)]: {
        en: `You found the exact difference (${exactDiff}), but the question asks for the ESTIMATE! Round each number to the nearest 100 first: ${p.a} → ${p.aR}, ${p.b} → ${p.bR}, then ${p.aR} − ${p.bR} = ${ans}!`,
        zh: '',
      },
      [String(p.aR + p.bR)]: {
        en: `Watch the minus sign! "Difference" means SUBTRACT (${p.aR} − ${p.bR} = ${ans}), not add!`,
        zh: '',
      },
      default: {
        en: `Round each number to the nearest 100 first: ${p.a} rounds to ${p.aR}, and ${p.b} rounds to ${p.bR}. Then subtract: ${p.aR} − ${p.bR} = ${ans}!`,
        zh: '',
      },
    },
    hints: [
      {
        en: `Step 1: Round ${p.a} to the nearest 100. Look at the tens digit (${Math.floor((p.a % 100) / 10)}): ${p.a} rounds to ${p.aR}.`,
        zh: '',
      },
      {
        en: `Step 2: Round ${p.b} to the nearest 100. Look at the tens digit (${Math.floor((p.b % 100) / 10)}): ${p.b} rounds to ${p.bR}.`,
        zh: '',
      },
      {
        en: `Step 3: Subtract the rounded hundreds: ${p.aR} − ${p.bR} = ${ans}.`,
        zh: '',
      },
    ],
    explanation: {
      en: `${p.a} rounds to ${p.aR} and ${p.b} rounds to ${p.bR}. Their estimated difference is ${p.aR} − ${p.bR} = ${ans}.`,
      zh: '',
    },
    visual: {
      kind: 'rounding_bar',
      a: p.a,
      b: p.b,
      aRounded: p.aR,
      bRounded: p.bR,
      operation: '-',
      result: ans,
    },
  };
}

/**
 * SKILL 8A (Screenshot 40%): Fraction of a Set (Shaded Triangles -> 4/12 = 1/3)
 */
function generateFractionOfSet(): MathQuestion {
  const presets = [
    {
      rows: 2,
      cols: 6,
      shaded: 4,
      ans: { n: 1, d: 3 },
      wrongs: [
        { id: 'w1', n: 1, d: 4, why: 'There are 4 shaded triangles, which makes 1 out of 3 equal groups of 4 (4/12 = 1/3), not 1/4!' },
        { id: 'w2', n: 1, d: 2, why: 'Half of 12 would be 6 shaded triangles, but only 4 are shaded! 4 out of 12 = 1/3.' },
        { id: 'w3', n: 1, d: 12, why: '1/12 would be just ONE shaded triangle. Here 4 of the 12 triangles are shaded (4/12 = 1/3)!' },
      ],
    },
    {
      rows: 2,
      cols: 6,
      shaded: 3,
      ans: { n: 1, d: 4 },
      wrongs: [
        { id: 'w1', n: 1, d: 3, why: '1/3 of 12 is 4 triangles, but only 3 are shaded! 3 out of 12 = 1/4.' },
        { id: 'w2', n: 1, d: 2, why: 'Half of 12 is 6 triangles, not 3! 3 out of 12 = 1/4.' },
        { id: 'w3', n: 1, d: 12, why: '1/12 is just 1 triangle. Here 3 of 12 are shaded (3/12 = 1/4)!' },
      ],
    },
    {
      rows: 2,
      cols: 4,
      shaded: 2,
      ans: { n: 1, d: 4 },
      wrongs: [
        { id: 'w1', n: 1, d: 2, why: 'Half of 8 is 4 triangles, but only 2 are shaded! 2 out of 8 = 1/4.' },
        { id: 'w2', n: 1, d: 8, why: '1/8 is just 1 triangle. Here 2 of 8 are shaded (2/8 = 1/4)!' },
        { id: 'w3', n: 1, d: 3, why: 'Make equal groups of 2 from 8 triangles: there are 4 groups, so 1 group is 1/4!' },
      ],
    },
  ];
  const p = pick(presets);
  const total = p.rows * p.cols;

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle([
    {
      id: 'correct',
      label: `${p.ans.n}/${p.ans.d}`,
      fraction: { numerator: p.ans.n, denominator: p.ans.d },
      readAloud: `${p.ans.n} over ${p.ans.d}`,
    },
    ...p.wrongs.map((w) => {
      trapFeedback[w.id] = { en: w.why, zh: '' };
      return {
        id: w.id,
        label: `${w.n}/${w.d}`,
        fraction: { numerator: w.n, denominator: w.d },
        readAloud: `${w.n} over ${w.d}`,
      };
    }),
  ]);

  const prompt = 'Which fraction names the shaded part of the set?';

  return {
    id: makeId('fraction_advanced'),
    skillId: 'fraction_advanced',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `Count carefully: ${p.shaded} triangles are shaded out of ${total} triangles in all (${p.shaded}/${total}).`,
        zh: '',
      },
      {
        en: `Split the ${total} triangles into equal groups of ${p.shaded}: you get ${p.ans.d} equal groups, and 1 group is shaded → ${p.ans.n}/${p.ans.d}!`,
        zh: '',
      },
    ],
    explanation: {
      en: `${p.shaded} out of ${total} triangles are shaded. Grouping by ${p.shaded}s gives ${p.ans.d} equal groups with 1 shaded, so ${p.shaded}/${total} = ${p.ans.n}/${p.ans.d}.`,
      zh: '',
    },
    visual: {
      kind: 'triangle_set',
      rows: p.rows,
      cols: p.cols,
      shadedCount: p.shaded,
      simplifiedNum: p.ans.n,
      simplifiedDenom: p.ans.d,
    },
  };
}

/**
 * SKILL 8B (Screenshot Unit Fraction Number Line): "Which point shows 1/8?"
 */
function generateUnitFractionLineChoice(): MathQuestion {
  const presets = [
    { denom: 8, word: 'one-eighth' }, // Exact Screenshot!
    { denom: 6, word: 'one-sixth' },
    { denom: 4, word: 'one-fourth' },
  ];
  const p = pick(presets);

  const choices: ChoiceOption[] = shuffle([
    {
      id: 'correct',
      label: `1/${p.denom} on 0–1 line`,
      readAloud: `Number line from 0 to 1 split into ${p.denom} parts, with the dot at the first mark`,
      choiceVisual: {
        kind: 'mini_number_line',
        maxVal: 1,
        divisions: p.denom,
        dotTick: 1,
        tickStyle: 'unit_0_to_1',
      },
    },
    {
      id: 'wrong_near_1',
      label: `${p.denom - 1}/${p.denom} on 0–1 line`,
      readAloud: `Number line from 0 to 1 split into ${p.denom} parts, with the dot near 1`,
      choiceVisual: {
        kind: 'mini_number_line',
        maxVal: 1,
        divisions: p.denom,
        dotTick: p.denom - 1,
        tickStyle: 'unit_0_to_1',
      },
    },
    {
      id: 'wrong_whole_n',
      label: `Dot at ${p.denom} on 0–${p.denom} line`,
      readAloud: `Number line from 0 to ${p.denom} with the dot at ${p.denom}`,
      choiceVisual: {
        kind: 'mini_number_line',
        maxVal: p.denom,
        divisions: p.denom,
        dotTick: p.denom,
        tickStyle: 'whole_0_to_n',
      },
    },
    {
      id: 'wrong_whole_1',
      label: `Dot at 1 on 0–${p.denom} line`,
      readAloud: `Number line from 0 to ${p.denom} with the dot at 1`,
      choiceVisual: {
        kind: 'mini_number_line',
        maxVal: p.denom,
        divisions: p.denom,
        dotTick: 1,
        tickStyle: 'whole_0_to_n',
      },
    },
  ]);

  const prompt = `Which point shows 1/${p.denom}?`;

  return {
    id: makeId('fraction_advanced'),
    skillId: 'fraction_advanced',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: `Which point shows ${p.word}?`,
    choices,
    correctChoiceId: 'correct',
    trapFeedback: {
      wrong_near_1: {
        en: `Good eye spotting the 0 to 1 line! But count from 0: that dot is at ${p.denom - 1}/${p.denom} (almost 1). For 1/${p.denom}, pick the FIRST tiny hop after 0!`,
        zh: '',
      },
      wrong_whole_n: {
        en: `Watch the labels! That line goes from 0 to ${p.denom}, so that dot is the whole number ${p.denom}—not 1/${p.denom}! Look for a line from 0 to 1.`,
        zh: '',
      },
      wrong_whole_1: {
        en: `Sneaky trap! Look at the end of that line: it goes up to ${p.denom}, so that dot sits on the whole number 1! A fraction 1/${p.denom} must sit between 0 and 1!`,
        zh: '',
      },
    },
    hints: [
      {
        en: `Step 1: 1/${p.denom} is smaller than 1 whole, so look ONLY at the number lines that go from 0 to 1!`,
        zh: '',
      },
      {
        en: `Step 2: From 0 to 1 is split into ${p.denom} equal hops. Take just 1 hop from 0 to land on 1/${p.denom}!`,
        zh: '',
      },
    ],
    explanation: {
      en: `1/${p.denom} is 1 of ${p.denom} equal parts between 0 and 1, so the dot belongs on the first tick mark after 0 on the 0-to-1 line.`,
      zh: '',
    },
  };
}

/**
 * SKILL 8C (Screenshot Equivalent Fractions Dropdown): 2/6 vs 1/3
 */
function generateEquivalentFractionDropdown(): MathQuestion {
  const presets = [
    { lp: 6, ls: 2, rp: 3, rs: 1 }, // Exact Screenshot: 2/6 and 1/3!
    { lp: 8, ls: 2, rp: 4, rs: 1 }, // 2/8 and 1/4
    { lp: 6, ls: 4, rp: 3, rs: 2 }, // 4/6 and 2/3
  ];
  const p = pick(presets);
  const prompt =
    'Are the fractions equivalent? Use the drop-down menus to best explain your answer.';

  return {
    id: makeId('fraction_advanced'),
    skillId: 'fraction_advanced',
    inputType: 'dropdown_sentence',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    dropdowns: {
      segments: [
        { kind: 'text', text: 'The fractions are' },
        {
          kind: 'select',
          id: 'eq_state',
          options: ['equivalent', 'not equivalent'],
          correctValue: 'equivalent',
          placeholder: 'Choose...',
        },
        { kind: 'text', text: 'because' },
        {
          kind: 'select',
          id: 'eq_reason',
          options: [
            'the shaded area in both shapes is the same size',
            'both shapes have the same number of total parts',
            'the top numbers are different',
          ],
          correctValue: 'the shaded area in both shapes is the same size',
          placeholder: 'Choose...',
        },
        { kind: 'text', text: '.' },
      ],
    },
    trapFeedback: {
      default: {
        en: `Look closely at the two same-size rectangles: the shaded blue strip on the left (${p.ls}/${p.lp}) covers the EXACT same area as the shaded strip on the right (${p.rs}/${p.rp})! So they ARE equivalent!`,
        zh: '',
      },
    },
    hints: [
      {
        en: `Compare the total blue shaded area on both rectangles. Even though one is cut into smaller pieces, the blue amount is the exact same size!`,
        zh: '',
      },
      {
        en: `Pick "equivalent" and "the shaded area in both shapes is the same size".`,
        zh: '',
      },
    ],
    explanation: {
      en: `${p.ls}/${p.lp} and ${p.rs}/${p.rp} are equivalent because both shapes are the same size and the shaded area in both shapes is the same size.`,
      zh: '',
    },
    visual: {
      kind: 'equivalent_bars',
      leftParts: p.lp,
      leftShaded: p.ls,
      rightParts: p.rp,
      rightShaded: p.rs,
    },
  };
}

/**
 * SKILL 8D (Screenshot Comparing Improper & Mixed Fractions Dropdown): 25/12 vs 23/12 and 25/12 vs 2 5/12
 */
function generateCompareMixedDropdown(): MathQuestion {
  const presets = [
    {
      d: 12,
      n1: 25,
      n2: 23,
      op1: '>',
      mixW: 2,
      mixN: 5,
      op2: '<',
      explainMixed: '2 5/12 = 24/12 + 5/12 = 29/12, and 25/12 < 29/12',
    }, // Exact Screenshot!
    {
      d: 8,
      n1: 19,
      n2: 17,
      op1: '>',
      mixW: 2,
      mixN: 5,
      op2: '<',
      explainMixed: '2 5/8 = 16/8 + 5/8 = 21/8, and 19/8 < 21/8',
    },
    {
      d: 6,
      n1: 17,
      n2: 15,
      op1: '>',
      mixW: 3,
      mixN: 1,
      op2: '<',
      explainMixed: '3 1/6 = 18/6 + 1/6 = 19/6, and 17/6 < 19/6',
    },
  ];
  const p = pick(presets);
  const prompt =
    'Use the drop-down menus to choose the symbol that correctly compares each pair of fractions.';

  return {
    id: makeId('fraction_advanced'),
    skillId: 'fraction_advanced',
    inputType: 'dropdown_sentence',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    dropdowns: {
      segments: [
        { kind: 'fraction', fraction: { numerator: p.n1, denominator: p.d } },
        {
          kind: 'select',
          id: 'cmp_1',
          options: ['>', '<', '='],
          correctValue: p.op1,
          placeholder: 'Choose...',
        },
        { kind: 'fraction', fraction: { numerator: p.n2, denominator: p.d } },
        { kind: 'break' },
        { kind: 'fraction', fraction: { numerator: p.n1, denominator: p.d } },
        {
          kind: 'select',
          id: 'cmp_2',
          options: ['>', '<', '='],
          correctValue: p.op2,
          placeholder: 'Choose...',
        },
        {
          kind: 'fraction',
          fraction: { whole: p.mixW, numerator: p.mixN, denominator: p.d },
        },
      ],
    },
    trapFeedback: {
      default: {
        en: `Check both rows! Top row has the same bottom (${p.d}): ${p.n1} > ${p.n2}. Bottom row: turn ${p.mixW} ${p.mixN}/${p.d} into ${p.d}ths (${p.explainMixed})!`,
        zh: '',
      },
    },
    hints: [
      {
        en: `Row 1: Same bottom number (${p.d}), so just compare tops: ${p.n1} is greater than ${p.n2} (>).`,
        zh: '',
      },
      {
        en: `Row 2: Don’t get fooled by the digits! ${p.mixW} wholes = ${p.mixW * p.d}/${p.d}. Add ${p.mixN}/${p.d} → ${p.mixW * p.d + p.mixN}/${p.d}. Since ${p.n1} < ${p.mixW * p.d + p.mixN}, choose < !`,
        zh: '',
      },
    ],
    explanation: {
      en: `First pair: ${p.n1}/${p.d} > ${p.n2}/${p.d}. Second pair: ${p.explainMixed}, so ${p.n1}/${p.d} < ${p.mixW} ${p.mixN}/${p.d}.`,
      zh: '',
    },
  };
}

export function generateFractionAdvanced(): MathQuestion {
  const r = Math.random();
  if (r < 0.25) return generateFractionOfSet();
  if (r < 0.5) return generateUnitFractionLineChoice();
  if (r < 0.75) return generateEquivalentFractionDropdown();
  return generateCompareMixedDropdown();
}

export function buildFractionAdvancedDrill(): MathQuestion[] {
  return [
    generateFractionOfSet(),
    generateUnitFractionLineChoice(),
    generateEquivalentFractionDropdown(),
    generateCompareMixedDropdown(),
    generateFractionOfSet(),
  ];
}

/**
 * SKILL 9 (Screenshots 61%, 63%, 65%): 2D Quadrilaterals & 3D Prisms
 */
function generateClassifyRectangle(): MathQuestion {
  const prompt = 'Which words name the shape?';
  const choices: ChoiceOption[] = shuffle([
    {
      id: 'correct',
      label: 'parallelogram and rectangle',
      readAloud: 'parallelogram and rectangle',
    },
    {
      id: 'only_rect',
      label: 'rectangle only',
      readAloud: 'rectangle only',
    },
    {
      id: 'with_square',
      label: 'parallelogram, rectangle, and square',
      readAloud: 'parallelogram, rectangle, and square',
    },
    {
      id: 'with_rhombus',
      label: 'parallelogram, rectangle, and rhombus',
      readAloud: 'parallelogram, rectangle, and rhombus',
    },
  ]);

  return {
    id: makeId('geometry_shapes'),
    skillId: 'geometry_shapes',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback: {
      only_rect: {
        en: 'It IS a rectangle, AND its opposite sides are parallel like railroad tracks—so it is ALSO a parallelogram!',
        zh: '',
      },
      with_square: {
        en: 'Watch out! A square must have 4 EQUAL sides, but this rectangle has 2 long sides and 2 short sides.',
        zh: '',
      },
      with_rhombus: {
        en: 'A rhombus needs all 4 sides to be the exact same length! This shape has 2 long sides and 2 short sides, so it is a parallelogram and rectangle.',
        zh: '',
      },
    },
    hints: [
      {
        en: 'Check opposite sides: top & bottom are parallel, left & right are parallel → it is a parallelogram!',
        zh: '',
      },
      {
        en: 'Check corners & sides: 4 square corners (rectangle!), but 2 long + 2 short sides (NOT a square or rhombus).',
        zh: '',
      },
    ],
    explanation: {
      en: 'This shape has 2 pairs of parallel sides (parallelogram) and 4 square corners (rectangle), but its sides are not all equal.',
      zh: '',
    },
    visual: {
      kind: 'shape_2d',
      shape: 'rectangle',
      color: '#4F7FD9',
    },
  };
}

function generateRhombusSquareDropdown(): MathQuestion {
  const prompt =
    'Tess says this shape is a rhombus. Jack says the shape is a square. Who is correct? Use the drop-down menus to explain.';

  return {
    id: makeId('geometry_shapes'),
    skillId: 'geometry_shapes',
    inputType: 'dropdown_sentence',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    dropdowns: {
      segments: [
        { kind: 'text', text: 'A rhombus is a quadrilateral with' },
        {
          kind: 'select',
          id: 'rhom_sides',
          options: ['2', '3', '4'],
          correctValue: '4',
          placeholder: 'Choose...',
        },
        { kind: 'text', text: 'sides the same length. A square is a quadrilateral with' },
        {
          kind: 'select',
          id: 'sq_sides',
          options: ['2', '3', '4'],
          correctValue: '4',
          placeholder: 'Choose...',
        },
        { kind: 'text', text: 'sides the same length and' },
        {
          kind: 'select',
          id: 'sq_corners',
          options: ['2', '3', '4'],
          correctValue: '4',
          placeholder: 'Choose...',
        },
        { kind: 'text', text: 'square corners.' },
        { kind: 'break' },
        {
          kind: 'select',
          id: 'who_correct',
          options: [
            'Both Tess and Jack are',
            'Only Jack is',
            'Only Tess is',
            'Neither Tess nor Jack is',
          ],
          correctValue: 'Both Tess and Jack are',
          placeholder: 'Choose...',
        },
        { kind: 'text', text: 'correct.' },
      ],
    },
    trapFeedback: {
      default: {
        en: 'Remember the magic square secret: a square has 4 equal sides AND 4 square corners, which means EVERY square is ALSO a rhombus! So BOTH Tess and Jack are correct!',
        zh: '',
      },
    },
    hints: [
      {
        en: 'Count the equal sides of a rhombus (4) and the equal sides + square corners of a square (4 and 4).',
        zh: '',
      },
      {
        en: 'Because a square has 4 equal sides, it follows the rhombus rule too—so BOTH Tess and Jack are correct!',
        zh: '',
      },
    ],
    explanation: {
      en: 'A rhombus has 4 equal sides. A square has 4 equal sides and 4 square corners. Since a square meets both rules, both Tess and Jack are correct!',
      zh: '',
    },
    visual: {
      kind: 'shape_2d',
      shape: 'square',
      color: '#8CD790',
    },
  };
}

function generate3DPrismsAlike(): MathQuestion {
  const variants = [
    {
      correct: 'Each shape has 12 edges.',
      wrongs: [
        { id: 'w1', text: 'Each shape has 7 faces.', why: 'Count the flat faces like a dice: top, bottom, front, back, left, right = 6 faces (not 7)!' },
        { id: 'w2', text: 'Each shape has 8 faces.', why: 'They have 8 CORNERS (vertices), not 8 faces! Count the edges: 4 on top + 4 on bottom + 4 going down = 12 edges!' },
        { id: 'w3', text: 'Each shape has 6 edges.', why: '6 is the number of flat FACES! There are 12 straight EDGES on both a cube and a rectangular prism!' },
      ],
      explain: 'Both a cube and a rectangular prism have 12 edges (4 on top, 4 on the bottom, and 4 standing up), 6 faces, and 8 vertices.',
    },
    {
      correct: 'Each shape has 6 faces.',
      wrongs: [
        { id: 'w1', text: 'Each shape has 8 faces.', why: '8 is the number of corners (vertices)! Like a number cube, both shapes have 6 flat faces.' },
        { id: 'w2', text: 'Each shape has 10 edges.', why: 'Count the edges: 4 on top + 4 on bottom + 4 upright = 12 edges, not 10! Look for 6 faces.' },
        { id: 'w3', text: 'Each shape has 4 corners.', why: 'A flat rectangle has 4 corners, but a 3D prism has 4 corners on top + 4 on bottom = 8 corners! Pick 6 faces.' },
      ],
      explain: 'Like a number cube (die), both a cube and a rectangular prism have 6 flat faces.',
    },
  ];
  const v = pick(variants);
  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle([
    { id: 'correct', label: v.correct, readAloud: v.correct },
    ...v.wrongs.map((w) => {
      trapFeedback[w.id] = { en: w.why, zh: '' };
      return { id: w.id, label: w.text, readAloud: w.text };
    }),
  ]);

  const prompt = 'How are the shapes alike?';

  return {
    id: makeId('geometry_shapes'),
    skillId: 'geometry_shapes',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: 'Count edges in 3 neat groups of 4: 4 edges around the top, 4 edges around the bottom, and 4 vertical edges = 12 edges!',
        zh: '',
      },
      {
        en: 'Also remember: both shapes have 6 flat faces (like a dice) and 8 corners.',
        zh: '',
      },
    ],
    explanation: { en: v.explain, zh: '' },
    visual: {
      kind: 'shapes_3d',
      leftShape: 'cube',
      rightShape: 'rect_prism',
    },
  };
}

export function generateGeometryShapes(): MathQuestion {
  const r = Math.random();
  if (r < 0.34) return generateClassifyRectangle();
  if (r < 0.67) return generateRhombusSquareDropdown();
  return generate3DPrismsAlike();
}

export function buildGeometryShapesDrill(): MathQuestion[] {
  return [
    generateClassifyRectangle(),
    generateRhombusSquareDropdown(),
    generate3DPrismsAlike(),
    generateClassifyRectangle(),
    generate3DPrismsAlike(),
  ];
}

/**
 * SKILL 10 (Screenshots 78%, 83%, 86%): Tables & Line Plots
 */
function generateVerticalTablePlot(): MathQuestion {
  const presets = [
    {
      name: 'Lin',
      rows: [
        { label: 'A', value: 4 },
        { label: 'B', value: 3 },
        { label: 'C', value: 3 },
        { label: 'D', value: 4 },
        { label: 'E', value: 4 },
        { label: 'F', value: 2 },
        { label: 'G', value: 3 },
        { label: 'H', value: 4 },
        { label: 'I', value: 5 },
        { label: 'J', value: 3 },
      ],
      targetVal: 3,
      answer: 4, // Exact Screenshot 78%! (B, C, G, J -> 4 pods have 3 peas!)
    },
    {
      name: 'Maya',
      rows: [
        { label: 'A', value: 5 },
        { label: 'B', value: 4 },
        { label: 'C', value: 3 },
        { label: 'D', value: 4 },
        { label: 'E', value: 2 },
        { label: 'F', value: 4 },
        { label: 'G', value: 5 },
        { label: 'H', value: 3 },
        { label: 'I', value: 4 },
        { label: 'J', value: 4 },
      ],
      targetVal: 4,
      answer: 5,
    },
  ];
  const p = pick(presets);
  const matchingLabels = p.rows
    .filter((r) => r.value === p.targetVal)
    .map((r) => r.label)
    .join(', ');

  const nums = [p.answer, p.answer - 1, p.answer + 1, p.targetVal === p.answer ? p.answer + 2 : p.targetVal];
  const unique = Array.from(new Set(nums)).slice(0, 4);
  while (unique.length < 4) unique.push(unique.length + 2);

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle(
    unique.map((n) => {
      const id = n === p.answer ? 'correct' : `wrong_${n}`;
      if (n !== p.answer) {
        trapFeedback[id] = {
          en: `Touch every row in the table that equals ${p.targetVal}: pods ${matchingLabels}. Count them together: there are ${p.answer} dots to place above ${p.targetVal}!`,
          zh: '',
        };
      }
      return { id, label: String(n), readAloud: String(n) };
    }),
  );

  const prompt = `${p.name} counted the number of peas in 10 pea pods and started making a line plot. How many dots should ${p.name} place above the ${p.targetVal}?`;

  return {
    id: makeId('line_plots'),
    skillId: 'line_plots',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `Scan down the "Number of Peas" column and count EVERY time you see the number ${p.targetVal}.`,
        zh: '',
      },
      {
        en: `Pods ${matchingLabels} all have ${p.targetVal} peas. That is ${p.answer} pods → ${p.answer} dots!`,
        zh: '',
      },
    ],
    explanation: {
      en: `The number ${p.targetVal} appears ${p.answer} times in the table (pods ${matchingLabels}), so place ${p.answer} dots above ${p.targetVal}.`,
      zh: '',
    },
    visual: {
      kind: 'vertical_table_plot',
      title: 'Pea Pods',
      col1Header: 'Pod',
      col2Header: 'Number of Peas',
      rows: p.rows,
      minVal: 2,
      maxVal: 5,
      prefilledVal: 2,
      prefilledDots: 1,
      plotAxisLabel: 'Number of Peas',
    },
  };
}

function generateHorizontalTempPlot(): MathQuestion {
  const presets = [
    {
      name: 'Esha',
      values: [78, 76, 77, 76, 79, 80, 79, 81, 77, 76],
      target: 76,
      answer: 3, // Exact Screenshot 83%!
    },
    {
      name: 'Esha',
      values: [78, 76, 77, 76, 79, 80, 79, 81, 77, 76],
      target: 79,
      answer: 2,
    },
    {
      name: 'Leo',
      values: [77, 78, 77, 76, 77, 80, 77, 79, 78, 81],
      target: 77,
      answer: 4,
    },
  ];
  const p = pick(presets);
  const candidates = [p.answer, p.answer + 1, Math.max(1, p.answer - 1), p.answer + 2];
  const unique = Array.from(new Set(candidates)).slice(0, 4);

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle(
    unique.map((n) => {
      const id = n === p.answer ? 'correct' : `wrong_${n}`;
      if (n !== p.answer) {
        trapFeedback[id] = {
          en: `Point to each ${p.target} in the row from left to right! Count carefully: ${p.target} appears ${p.answer} times, so put ${p.answer} marks above ${p.target}.`,
          zh: '',
        };
      }
      return { id, label: String(n), readAloud: String(n) };
    }),
  );

  const prompt = `${p.name} records the daily high temperatures in a table and wants to show them on a line plot. How many marks should be above the ${p.target} on the scale?`;

  return {
    id: makeId('line_plots'),
    skillId: 'line_plots',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `Check every box in the temperature strip from left to right and count how many boxes say ${p.target}.`,
        zh: '',
      },
      {
        en: `The number ${p.target} appears ${p.answer} times, so there should be ${p.answer} marks above ${p.target}.`,
        zh: '',
      },
    ],
    explanation: {
      en: `Counting across the table, ${p.target}°F appears ${p.answer} times, so ${p.name} puts ${p.answer} marks above ${p.target}.`,
      zh: '',
    },
    visual: {
      kind: 'horizontal_table_plot',
      title: 'Temperatures Recorded (°F)',
      values: p.values,
      minVal: 76,
      maxVal: 81,
      axisLabel: 'Temperature (°F)',
    },
  };
}

function generateLeafOrLongerPlot(): MathQuestion {
  const presets = [
    {
      title: 'Leaves',
      item: 'leaves',
      counts: { 4: 2, 5: 0, 6: 3, 7: 4, 8: 3, 9: 1 } as Record<number, number>,
      threshold: 7,
      answer: 8, // 4 + 3 + 1 = 8 (Exact Screenshot 86%!)
      onlyThreshold: 4,
      totalAll: 13,
      extraWrong: 9,
    },
    {
      title: 'Leaves',
      item: 'leaves',
      counts: { 4: 2, 5: 1, 6: 3, 7: 2, 8: 3, 9: 1 } as Record<number, number>,
      threshold: 6,
      answer: 9, // 3 + 2 + 3 + 1 = 9
      onlyThreshold: 3,
      totalAll: 12,
      extraWrong: 6,
    },
  ];
  const p = pick(presets);
  const includedCols = Object.entries(p.counts)
    .filter(([k, v]) => Number(k) >= p.threshold && v > 0)
    .map(([k, v]) => `${v} at ${k} in.`);

  const trapFeedback: Record<string, { en: string; zh: string }> = {
    only_exact: {
      en: `Watch the words "or longer"! ${p.onlyThreshold} is ONLY the leaves at ${p.threshold} inches. We must ALSO add the columns to the right (${includedCols.join(' + ')}) = ${p.answer}!`,
      zh: '',
    },
    all_leaves: {
      en: `${p.totalAll} is ALL the leaves on the whole chart! Only count the Xs at ${p.threshold} inches AND longer (${p.threshold}, ${p.threshold + 1}, ...) = ${p.answer}!`,
      zh: '',
    },
    extra_wrong: {
      en: `Count every X above ${p.threshold} AND to the right of ${p.threshold}: ${includedCols.join(' + ')} = ${p.answer}!`,
      zh: '',
    },
  };

  const choices: ChoiceOption[] = shuffle([
    { id: 'correct', label: String(p.answer), readAloud: String(p.answer) },
    { id: 'only_exact', label: String(p.onlyThreshold), readAloud: String(p.onlyThreshold) },
    { id: 'all_leaves', label: String(p.totalAll), readAloud: String(p.totalAll) },
    { id: 'extra_wrong', label: String(p.extraWrong), readAloud: String(p.extraWrong) },
  ]);

  const prompt = `The line plot shows the lengths of some ${p.item}. How many ${p.item} are ${p.threshold} inches or longer?`;

  return {
    id: makeId('line_plots'),
    skillId: 'line_plots',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `"${p.threshold} inches or longer" means start at ${p.threshold} and count EVERY X on ${p.threshold} and to its RIGHT!`,
        zh: '',
      },
      {
        en: `Add those columns together: ${includedCols.join(' + ')} = ${p.answer} ${p.item}!`,
        zh: '',
      },
    ],
    explanation: {
      en: `Counting ${p.threshold} inches and everything to its right gives ${includedCols.join(' + ')} = ${p.answer} ${p.item}.`,
      zh: '',
    },
    visual: {
      kind: 'leaf_line_plot',
      title: p.title,
      axisLabel: 'Length in Inches',
      minVal: 4,
      maxVal: 9,
      counts: p.counts,
      highlightFrom: p.threshold,
    },
  };
}

export function generateLinePlots(): MathQuestion {
  const r = Math.random();
  if (r < 0.34) return generateVerticalTablePlot();
  if (r < 0.67) return generateHorizontalTempPlot();
  return generateLeafOrLongerPlot();
}

export function buildLinePlotsDrill(): MathQuestion[] {
  return [
    generateVerticalTablePlot(),
    generateHorizontalTempPlot(),
    generateLeafOrLongerPlot(),
    generateVerticalTablePlot(),
    generateLeafOrLongerPlot(),
  ];
}

/**
 * SKILL 11 (Screenshots 95%, 88%, 85%): Liquid Volume (mL/L) & Mass (g/kg)
 */
function generateJuiceBoxVolumeUnit(): MathQuestion {
  const variants = [
    {
      objectId: 'juice_box' as const,
      item: 'a juice box',
      correct: 'milliliters',
      wrongs: [
        { id: 'w1', label: 'meters', why: 'Meters measure LENGTH (how long or tall), not liquid volume!' },
        { id: 'w2', label: 'centimeters', why: 'Centimeters measure LENGTH (like with a ruler), not how much liquid fits inside!' },
        { id: 'w3', label: 'liters', why: 'A 1-liter bottle is huge—almost 5 juice boxes! A small juice box is best measured in milliliters (mL).' },
      ],
      hint1: 'Meters and centimeters measure LENGTH, not liquid! Cross those two out right away.',
      hint2: 'A juice box is small (much less than a big 1-liter soda bottle), so milliliters is best!',
      explain: 'Liquid volume uses milliliters or liters. Because a juice box holds a small amount of liquid, milliliters is the best unit.',
    },
    {
      objectId: 'milk_jug' as const,
      item: 'a large jug of milk',
      correct: 'liters',
      wrongs: [
        { id: 'w1', label: 'meters', why: 'Meters measure length, not liquid volume!' },
        { id: 'w2', label: 'grams', why: 'Grams measure mass (weight), not liquid volume!' },
        { id: 'w3', label: 'milliliters', why: 'A large milk jug holds several big liters, so liters is much easier than counting thousands of tiny milliliters!' },
      ],
      hint1: 'For liquid volume, choose between milliliters (tiny/small) and liters (large).',
      hint2: 'A big milk jug holds several liters of milk!',
      explain: 'A large jug of milk holds a big amount of liquid, so liters is the best unit.',
    },
  ];
  const v = pick(variants);
  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle([
    { id: 'correct', label: v.correct, readAloud: v.correct },
    ...v.wrongs.map((w) => {
      trapFeedback[w.id] = { en: w.why, zh: '' };
      return { id: w.id, label: w.label, readAloud: w.label };
    }),
  ]);

  const prompt = `Which unit of measurement is best to estimate the volume of ${v.item}?`;

  return {
    id: makeId('measurement_units'),
    skillId: 'measurement_units',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      { en: v.hint1, zh: '' },
      { en: v.hint2, zh: '' },
    ],
    explanation: { en: v.explain, zh: '' },
    visual: {
      kind: 'object_illustration',
      objectId: v.objectId,
    },
  };
}

function generatePickObjectMilliliters(): MathQuestion {
  const prompt =
    'Which object has a liquid volume that is best measured in milliliters?';
  const choices: ChoiceOption[] = shuffle([
    {
      id: 'correct',
      label: 'Small bowl of soup',
      readAloud: 'Small bowl of soup',
      choiceVisual: {
        kind: 'liquid_object',
        objectId: 'soup_bowl',
        caption: 'Bowl of soup',
      },
    },
    {
      id: 'birdbath',
      label: 'Birdbath',
      readAloud: 'Birdbath',
      choiceVisual: {
        kind: 'liquid_object',
        objectId: 'birdbath',
        caption: 'Birdbath',
      },
    },
    {
      id: 'pool',
      label: 'Kiddie pool',
      readAloud: 'Kiddie pool',
      choiceVisual: {
        kind: 'liquid_object',
        objectId: 'kiddie_pool',
        caption: 'Kiddie pool',
      },
    },
    {
      id: 'watering_can',
      label: 'Watering can',
      readAloud: 'Garden watering can',
      choiceVisual: {
        kind: 'liquid_object',
        objectId: 'watering_can',
        caption: 'Watering can',
      },
    },
  ]);

  return {
    id: makeId('measurement_units'),
    skillId: 'measurement_units',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback: {
      birdbath: {
        en: 'A birdbath holds several large liters of water! Milliliters are for smaller containers like a bowl of soup.',
        zh: '',
      },
      pool: {
        en: 'A kiddie pool holds LOTS of water—hundreds of liters! Pick the smallest liquid container (bowl of soup).',
        zh: '',
      },
      watering_can: {
        en: 'A big garden watering can holds several liters! A small bowl of soup holds less than 1 liter, so milliliters is best.',
        zh: '',
      },
    },
    hints: [
      {
        en: 'Milliliters (mL) are tiny drops—use them for the SMALLEST liquid container!',
        zh: '',
      },
      {
        en: 'Compare the 4 objects: birdbath, kiddie pool, and watering can all hold multiple liters. Only the bowl of soup is small!',
        zh: '',
      },
    ],
    explanation: {
      en: 'A small bowl of soup holds less than 1 liter of liquid, so milliliters is the best unit to measure it.',
      zh: '',
    },
  };
}

function generateEstimateMass(): MathQuestion {
  const variants = [
    {
      objectId: 'bicycle' as const,
      item: 'a bicycle',
      correct: '10 kilograms',
      wrongs: [
        { id: 'w1', label: '1,000 grams', why: '1,000 grams is only 1 kilogram (about the weight of 1 big textbook)—way too light for a bicycle!' },
        { id: 'w2', label: '100 kilograms', why: '100 kilograms is heavier than a grown-up adult! A kid’s bike is about 10 kilograms.' },
        { id: 'w3', label: '10 grams', why: '10 grams is as light as a single pencil! A bicycle weighs about 10 kilograms.' },
      ],
      hint1: 'Remember: 1 gram ≈ 1 paperclip. 1 kilogram ≈ 1 heavy textbook (1,000 grams).',
      hint2: 'A bicycle feels like carrying about 10 heavy textbooks → 10 kilograms!',
      explain: 'A bicycle weighs about the same as 10 heavy books, so 10 kilograms is the best estimate.',
    },
    {
      objectId: 'apple' as const,
      item: 'an apple',
      correct: '150 grams',
      wrongs: [
        { id: 'w1', label: '15 kilograms', why: '15 kilograms is as heavy as a medium dog! An apple fits right in your hand (about 150 grams).' },
        { id: 'w2', label: '2 grams', why: '2 grams is as light as 2 paperclips! An apple is heavier—about 150 grams.' },
        { id: 'w3', label: '100 kilograms', why: '100 kilograms is as heavy as a grown-up! An apple is about 150 grams.' },
      ],
      hint1: '1 kilogram is a heavy textbook—an apple is much lighter than a big textbook!',
      hint2: 'Since an apple is lighter than 1 kg (1,000 g) but heavier than 2 paperclips, 150 grams is just right!',
      explain: 'An apple is lighter than 1 kilogram, and 150 grams is a realistic mass for a fruit you hold in your hand.',
    },
  ];
  const v = pick(variants);
  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle([
    { id: 'correct', label: v.correct, readAloud: v.correct },
    ...v.wrongs.map((w) => {
      trapFeedback[w.id] = { en: w.why, zh: '' };
      return { id: w.id, label: w.label, readAloud: w.label };
    }),
  ]);

  const prompt = `Which is the best estimate for the mass of ${v.item}?`;

  return {
    id: makeId('measurement_units'),
    skillId: 'measurement_units',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      { en: v.hint1, zh: '' },
      { en: v.hint2, zh: '' },
    ],
    explanation: { en: v.explain, zh: '' },
    visual: {
      kind: 'object_illustration',
      objectId: v.objectId,
    },
  };
}

export function generateMeasurementUnits(): MathQuestion {
  const r = Math.random();
  if (r < 0.34) return generateJuiceBoxVolumeUnit();
  if (r < 0.67) return generatePickObjectMilliliters();
  return generateEstimateMass();
}

export function buildMeasurementUnitsDrill(): MathQuestion[] {
  return [
    generateJuiceBoxVolumeUnit(),
    generatePickObjectMilliliters(),
    generateEstimateMass(),
    generateJuiceBoxVolumeUnit(),
    generateEstimateMass(),
  ];
}

/**
 * SKILL 12 (Screenshots 91% & 90%): Making Change with US Coins & Bills
 */
function generateTwoItemChange(): MathQuestion {
  const presets = [
    {
      name: 'Eric',
      item1: 'a ruler',
      p1: 129,
      item2: 'an eraser',
      p2: 39,
      paid: 200,
      wrongCents: [37, 42, 22], // Exact Screenshot 91%! 129+39=168 -> change 32¢!
    },
    {
      name: 'Sofia',
      item1: 'a notebook',
      p1: 115,
      item2: 'a sticker sheet',
      p2: 45,
      paid: 200,
      wrongCents: [50, 35, 30], // 160 -> change 40¢
    },
    {
      name: 'Liam',
      item1: 'a bookmark',
      p1: 85,
      item2: 'a pencil',
      p2: 58,
      paid: 200,
      wrongCents: [67, 47, 52], // 143 -> change 57¢
    },
  ];
  const p = pick(presets);
  const totalSpent = p.p1 + p.p2;
  const change = p.paid - totalSpent;

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle<ChoiceOption>([
    {
      id: 'correct',
      label: formatMoney(change),
      readAloud: readMoney(change),
      choiceVisual: { kind: 'money_set' as const, coins: centsToCoins(change) },
    },
    ...p.wrongCents.map((wc, i) => {
      const id = `wrong_${i}`;
      trapFeedback[id] = {
        en: `That set equals ${formatMoney(wc)}! First add ${formatMoney(p.p1)} + ${formatMoney(p.p2)} = ${formatMoney(totalSpent)}. Then count UP to ${formatMoney(p.paid)}: ${formatMoney(p.paid)} − ${formatMoney(totalSpent)} = ${formatMoney(change)}!`,
        zh: '',
      };
      return {
        id,
        label: formatMoney(wc),
        readAloud: readMoney(wc),
        choiceVisual: { kind: 'money_set' as const, coins: centsToCoins(wc) },
      };
    }),
  ]);

  const prompt = `${p.name} bought ${p.item1} for ${formatMoney(p.p1)} and ${p.item2} for ${formatMoney(p.p2)}. ${p.name} paid with ${formatMoney(p.paid)}. What is the correct amount of change?`;

  return {
    id: makeId('money_change'),
    skillId: 'money_change',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: `${p.name} bought ${p.item1} for ${readMoney(p.p1)} and ${p.item2} for ${readMoney(p.p2)}. ${p.name} paid with ${readMoney(p.paid)}. What is the correct amount of change?`,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `Step 1: Add the two items together: ${formatMoney(p.p1)} + ${formatMoney(p.p2)} = ${formatMoney(totalSpent)}.`,
        zh: '',
      },
      {
        en: `Step 2: Subtract from ${formatMoney(p.paid)} (or count up!): ${formatMoney(p.paid)} − ${formatMoney(totalSpent)} = ${formatMoney(change)}.`,
        zh: '',
      },
      {
        en: `Count the coins in each box (Quarter = 25¢, Dime = 10¢, Nickel = 5¢, Penny = 1¢) to find ${formatMoney(change)}!`,
        zh: '',
      },
    ],
    explanation: {
      en: `${formatMoney(p.p1)} + ${formatMoney(p.p2)} = ${formatMoney(totalSpent)}. Counting up to ${formatMoney(p.paid)} leaves ${formatMoney(change)} in change.`,
      zh: '',
    },
  };
}

function generateFiveDollarChange(): MathQuestion {
  const presets = [
    {
      name: 'Miguel',
      item: 'a magazine',
      price: 335,
      paid: 500,
      wrongCents: [265, 155, 175], // Exact Screenshot 90%! $5.00 - $3.35 = $1.65!
    },
    {
      name: 'Hana',
      item: 'a cat storybook',
      price: 365,
      paid: 500,
      wrongCents: [235, 125, 145], // $1.35
    },
    {
      name: 'Owen',
      item: 'a box of markers',
      price: 275,
      paid: 500,
      wrongCents: [325, 215, 235], // $2.25
    },
  ];
  const p = pick(presets);
  const change = p.paid - p.price;

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = shuffle<ChoiceOption>([
    {
      id: 'correct',
      label: formatMoney(change),
      readAloud: readMoney(change),
      choiceVisual: { kind: 'money_set' as const, coins: centsToCoins(change) },
    },
    ...p.wrongCents.map((wc, i) => {
      const id = `wrong_${i}`;
      const isDollarBorrowTrap = wc === change + 100;
      trapFeedback[id] = {
        en: isDollarBorrowTrap
          ? `Watch the sneaky $1 trap! That shows ${formatMoney(wc)}, which would make ${formatMoney(p.price + wc)}! From ${formatMoney(p.price)} up to $4.00 is ${formatMoney(400 - p.price)}, then +$1.00 = ${formatMoney(change)}!`
          : `Count the bill and coins carefully—that box equals ${formatMoney(wc)}. Check ${formatMoney(p.paid)} − ${formatMoney(p.price)} = ${formatMoney(change)}!`,
        zh: '',
      };
      return {
        id,
        label: formatMoney(wc),
        readAloud: readMoney(wc),
        choiceVisual: { kind: 'money_set' as const, coins: centsToCoins(wc) },
      };
    }),
  ]);

  const prompt = `${p.name} bought ${p.item} for ${formatMoney(p.price)}. ${p.name} paid with a $5 bill. Click on the correct amount of change ${p.name} should receive.`;

  return {
    id: makeId('money_change'),
    skillId: 'money_change',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh: '',
    readAloudPrompt: `${p.name} bought ${p.item} for ${readMoney(p.price)}. ${p.name} paid with a 5 dollar bill. Click on the correct amount of change ${p.name} should receive.`,
    choices,
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `Super-easy Count-Up Trick! From ${formatMoney(p.price)} up to the next dollar ($${Math.ceil(p.price / 100)}.00) is ${100 - (p.price % 100)}¢.`,
        zh: '',
      },
      {
        en: `Now jump from $${Math.ceil(p.price / 100)}.00 up to $5.00 (+$${5 - Math.ceil(p.price / 100)}.00). Total change = ${formatMoney(change)}!`,
        zh: '',
      },
    ],
    explanation: {
      en: `Count up from ${formatMoney(p.price)} to $5.00: +${100 - (p.price % 100)}¢ reaches $${Math.ceil(p.price / 100)}.00, then +$${5 - Math.ceil(p.price / 100)}.00 reaches $5.00. Total change = ${formatMoney(change)}!`,
      zh: '',
    },
  };
}

export function generateMoneyChange(): MathQuestion {
  return Math.random() < 0.5 ? generateTwoItemChange() : generateFiveDollarChange();
}

export function buildMoneyChangeDrill(): MathQuestion[] {
  return [
    generateTwoItemChange(),
    generateFiveDollarChange(),
    generateTwoItemChange(),
    generateFiveDollarChange(),
    generateTwoItemChange(),
  ];
}
