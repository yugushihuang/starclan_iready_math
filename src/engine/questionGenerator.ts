import { SKILL_LIST } from '../data/companions';
import {
  ChoiceOption,
  MathQuestion,
  PlayerProgress,
  SkillId,
  StoryMode,
} from '../types';
import { getSkillMasteryPct } from '../utils/storage';
import {
  buildFractionAdvancedDrill,
  buildGeometryShapesDrill,
  buildLinePlotsDrill,
  buildMeasurementUnitsDrill,
  buildMoneyChangeDrill,
  generateEstimateRound,
  generateFractionAdvanced,
  generateGeometryShapes,
  generateLinePlots,
  generateMeasurementUnits,
  generateMoneyChange,
} from './extraQuestionGenerators';

let qCounter = 1;
function makeId(skill: SkillId): string {
  qCounter += 1;
  return `${skill}_${Date.now()}_${qCounter}`;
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

function uniqueNumbers(target: number, candidates: number[]): number[] {
  const result = [target];
  for (const c of candidates) {
    if (c > 0 && Number.isInteger(c) && !result.includes(c)) {
      result.push(c);
    }
    if (result.length === 4) break;
  }
  let bump = 1;
  while (result.length < 4) {
    const fallback = target + bump;
    if (!result.includes(fallback)) result.push(fallback);
    bump += 1;
  }
  return result;
}

/**
 * SKILL 1 (Screenshot 1): Multi-step Missing-Factor Equations
 * e.g. "Molly buys 2 boxes of crackers. Each box has 4 packages. Total 80 crackers.
 *       Which equation and answer show the number of crackers in each package?"
 */
function generateMultiEquation(storyMode: StoryMode): MathQuestion {
  const scenarios =
    storyMode === 'warrior'
      ? [
          {
            actor: 'Leafpool',
            verb: 'gathers',
            outerPlural: 'baskets',
            outerSingle: 'basket',
            innerPlural: 'bundles',
            innerSingle: 'bundle',
            item: 'marigold leaves',
            itemZh: '金盏花叶',
            outerZh: '篮',
            innerZh: '束',
          },
          {
            actor: 'Brightheart',
            verb: 'carries',
            outerPlural: 'moss bags',
            outerSingle: 'moss bag',
            innerPlural: 'pouches',
            innerSingle: 'pouch',
            item: 'healing berries',
            itemZh: '浆果',
            outerZh: '袋',
            innerZh: '小包',
          },
          {
            actor: 'Silverstream',
            verb: 'collects',
            outerPlural: 'hollow logs',
            outerSingle: 'hollow log',
            innerPlural: 'nests',
            innerSingle: 'nest',
            item: 'shiny pebbles',
            itemZh: '鹅卵石',
            outerZh: '根空树干',
            innerZh: '个窝',
          },
        ]
      : [
          {
            actor: 'Molly',
            verb: 'buys',
            outerPlural: 'boxes',
            outerSingle: 'box',
            innerPlural: 'packages',
            innerSingle: 'package',
            item: 'crackers',
            itemZh: '饼干',
            outerZh: '盒',
            innerZh: '包',
          },
          {
            actor: 'Liam',
            verb: 'buys',
            outerPlural: 'packs',
            outerSingle: 'pack',
            innerPlural: 'trays',
            innerSingle: 'tray',
            item: 'muffins',
            itemZh: '松饼',
            outerZh: '提',
            innerZh: '盘',
          },
          {
            actor: 'Nora',
            verb: 'orders',
            outerPlural: 'cases',
            outerSingle: 'case',
            innerPlural: 'bags',
            innerSingle: 'bag',
            item: 'pretzels',
            itemZh: '椒盐脆饼',
            outerZh: '箱',
            innerZh: '袋',
          },
        ];

  const sc = pick(scenarios);
  const presets = [
    { outer: 2, inner: 4, perInner: 10, wrongPerInner: 20 },
    { outer: 2, inner: 3, perInner: 10, wrongPerInner: 15 },
    { outer: 2, inner: 5, perInner: 6, wrongPerInner: 12 },
    { outer: 3, inner: 2, perInner: 8, wrongPerInner: 16 },
    { outer: 2, inner: 4, perInner: 5, wrongPerInner: 10 },
    { outer: 3, inner: 3, perInner: 4, wrongPerInner: 8 },
    { outer: 2, inner: 3, perInner: 7, wrongPerInner: 14 },
  ];
  const p = pick(presets);
  const total = p.outer * p.inner * p.perInner;
  const totalGroups = p.outer * p.inner;

  const multEq = `${p.inner} × ${p.outer} × ? = ${total}`;
  const divEq = `${p.inner} ÷ ${p.outer} × ? = ${total}`;
  const multRead = `${p.inner} times ${p.outer} times what equals ${total}`;
  const divRead = `${p.inner} divided by ${p.outer} times what equals ${total}`;

  const correctText = `There are ${p.perInner} ${sc.item} in each ${sc.innerSingle}.`;
  const wrongText = `There are ${p.wrongPerInner} ${sc.item} in each ${sc.innerSingle}.`;

  const choices: ChoiceOption[] = shuffle([
    {
      id: 'correct',
      label: multEq,
      secondaryLabel: correctText,
      readAloud: `${multRead}. ${correctText}`,
    },
    {
      id: 'wrong_val',
      label: multEq,
      secondaryLabel: wrongText,
      readAloud: `${multRead}. ${wrongText}`,
    },
    {
      id: 'wrong_op_right_val',
      label: divEq,
      secondaryLabel: correctText,
      readAloud: `${divRead}. ${correctText}`,
    },
    {
      id: 'wrong_both',
      label: divEq,
      secondaryLabel: wrongText,
      readAloud: `${divRead}. ${wrongText}`,
    },
  ]);

  const prompt = `${sc.actor} ${sc.verb} ${p.outer} ${sc.outerPlural} of ${sc.item}. Each ${sc.outerSingle} has ${p.inner} ${sc.innerPlural} of ${sc.item} in it. ${sc.actor} ${sc.verb} a total of ${total} ${sc.item}. Which equation and answer show the number of ${sc.item} in each ${sc.innerSingle}?`;

  const promptZh = `${sc.actor}有 ${p.outer} ${sc.outerZh}${sc.itemZh}，每${sc.outerZh}里面有 ${p.inner} ${sc.innerZh}，一共有 ${total} 个${sc.itemZh}。哪个算式和答案表示每${sc.innerZh}有多少个？`;

  return {
    id: makeId('multi_equation'),
    skillId: 'multi_equation',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-2',
    prompt,
    promptZh,
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback: {
      wrong_val: {
        en: `Great equation (${p.inner} × ${p.outer} × ? = ${total})! Now check the count: ${p.inner} × ${p.outer} = ${totalGroups} ${sc.innerPlural}, and ${totalGroups} × ${p.perInner} = ${total}.`,
        zh: `算式选对了（${p.inner} × ${p.outer} × ? = ${total}）！再算一次数量：一共有 ${totalGroups} ${sc.innerZh}，${totalGroups} × ${p.perInner} = ${total}。`,
      },
      wrong_op_right_val: {
        en: `You got ${p.perInner} right, but watch the sign! We multiply ${p.inner} × ${p.outer} to find all ${totalGroups} ${sc.innerPlural}—never divide them.`,
        zh: `数字 ${p.perInner} 算对了，但符号陷阱要注意！求总共有几${sc.innerZh}要用乘法 ${p.inner} × ${p.outer}，不能用 ÷！`,
      },
      wrong_both: {
        en: `Watch out for the ÷ trap! First multiply ${p.outer} × ${p.inner} = ${totalGroups} ${sc.innerPlural}. Then ask: ${totalGroups} × ? = ${total} → ? = ${p.perInner}.`,
        zh: `小心 ÷ 陷阱！第一步先乘：${p.outer} × ${p.inner} = ${totalGroups} ${sc.innerZh}；第二步想 ${totalGroups} × ? = ${total}，答案是 ${p.perInner}。`,
      },
    },
    hints: [
      {
        en: `Step 1: Find how many ${sc.innerPlural} there are in all: ${p.outer} × ${p.inner} = ${totalGroups}.`,
        zh: `第1步：先算一共有多少${sc.innerZh}：${p.outer} × ${p.inner} = ${totalGroups}。`,
      },
      {
        en: `Step 2: Use multiplication in the equation: ${p.inner} × ${p.outer} × ? = ${total}.`,
        zh: `第2步：方程里全用乘法：${p.inner} × ${p.outer} × ? = ${total}。`,
      },
      {
        en: `Step 3: Since ${totalGroups} × ${p.perInner} = ${total}, each ${sc.innerSingle} has ${p.perInner} ${sc.item}.`,
        zh: `第3步：因为 ${totalGroups} × ${p.perInner} = ${total}，所以每${sc.innerZh}有 ${p.perInner} 个。`,
      },
    ],
    explanation: {
      en: `${p.outer} ${sc.outerPlural} × ${p.inner} ${sc.innerPlural} = ${totalGroups} ${sc.innerPlural}. Then ${totalGroups} × ${p.perInner} = ${total}, so ${multEq} and ? = ${p.perInner}.`,
      zh: `${p.outer} × ${p.inner} = ${totalGroups} ${sc.innerZh}，再由 ${totalGroups} × ${p.perInner} = ${total}，得出 ${multEq}，每${sc.innerZh}有 ${p.perInner} 个。`,
    },
    visual: {
      kind: 'box_equation',
      outerCount: p.outer,
      outerLabel: sc.outerSingle,
      innerCount: p.inner,
      innerLabel: sc.innerSingle,
      itemLabel: sc.item,
      totalItems: total,
      perInner: p.perInner,
    },
  };
}

/**
 * SKILL 2 (Screenshot 2): Patterns in the Multiplication Table
 * Exact replica of Screenshot 2 (shaded diagonal 1,4,9,16,25 -> 25 + 11) + row/diagonal variants!
 */
function generateMultPattern(): MathQuestion {
  const variants = [
    // Exact Screenshot 2 diagonal squares 0..5
    {
      maxFactor: 5,
      shadedCells: [1, 2, 3, 4, 5].map((n) => ({ row: n, col: n, value: n * n })),
      patternSteps: [3, 5, 7, 9],
      nextStep: 11,
      lastVal: 25,
      nextVal: 36,
      correctExpr: '25 + 11',
      correctRead: '25 plus 11',
      wrongExprs: [
        { expr: '25 × 4', read: '25 times 4', reasonEn: 'Notice the jumps are +3, +5, +7, +9. We add the next odd number (+11), not multiply by 4!', reasonZh: '看相邻差值是 +3, +5, +7, +9，规律是加下一个奇数 +11，不是 × 4！' },
        { expr: '25 × 6', read: '25 times 6', reasonEn: 'Careful! 6 × 6 = 36, NOT 25 × 6! To go from 25 to 36, we add 11 (25 + 11).', reasonZh: '注意！下一个数是 6 × 6 = 36，不是 25 × 6！从 25 到 36 要 +11。' },
        { expr: '25 + 1', read: '25 plus 1', reasonEn: 'The jumps grow by 2 each time (+3, +5, +7, +9), so the next jump is +11, not +1!', reasonZh: '每次跳的步子都在变大（+3, +5, +7, +9），下一跳是 +11，不是 +1！' },
      ],
    },
    // Diagonal squares 0..4 (1, 4, 9, 16 -> 16 + 9)
    {
      maxFactor: 4,
      shadedCells: [1, 2, 3, 4].map((n) => ({ row: n, col: n, value: n * n })),
      patternSteps: [3, 5, 7],
      nextStep: 9,
      lastVal: 16,
      nextVal: 25,
      correctExpr: '16 + 9',
      correctRead: '16 plus 9',
      wrongExprs: [
        { expr: '16 × 5', read: '16 times 5', reasonEn: 'The next square is 5 × 5 = 25, not 16 × 5! Look at the jumps: +3, +5, +7, so next is +9.', reasonZh: '下一个数是 5 × 5 = 25，不是 16 × 5！差值是 +3, +5, +7，所以下一步是 +9。' },
        { expr: '16 + 7', read: '16 plus 7', reasonEn: 'The jump grows by 2 each time: +3, +5, +7… after +7 comes +9!', reasonZh: '差值每次多 2：+3, +5, +7……7 之后是 +9，不是重复 +7！' },
        { expr: '16 + 1', read: '16 plus 1', reasonEn: 'Check the jump from 9 to 16 (+7). The next jump must be +9!', reasonZh: '9 到 16 跳了 +7，下一跳是 +9，不是 +1！' },
      ],
    },
    // Diagonal squares 0..6 (1, 4, 9, 16, 25, 36 -> 36 + 13)
    {
      maxFactor: 6,
      shadedCells: [1, 2, 3, 4, 5, 6].map((n) => ({ row: n, col: n, value: n * n })),
      patternSteps: [3, 5, 7, 9, 11],
      nextStep: 13,
      lastVal: 36,
      nextVal: 49,
      correctExpr: '36 + 13',
      correctRead: '36 plus 13',
      wrongExprs: [
        { expr: '36 × 7', read: '36 times 7', reasonEn: 'Next is 7 × 7 = 49, not 36 × 7! Adding 13 to 36 gives 49.', reasonZh: '下一个是 7 × 7 = 49，不是 36 × 7！36 + 13 = 49。' },
        { expr: '36 + 11', read: '36 plus 11', reasonEn: '25 + 11 gave 36. The jumps go up by 2 every step, so next is +13!', reasonZh: '25 到 36 已经用了 +11，每次加 2，下一个是 +13！' },
        { expr: '36 + 6', read: '36 plus 6', reasonEn: 'Count the odd jumps: +3, +5, +7, +9, +11 → next is +13!', reasonZh: '差值是奇数递增：+3, +5, +7, +9, +11 → 下一个是 +13！' },
      ],
    },
    // Shaded Row 4 (4, 8, 12, 16, 20 -> 20 + 4)
    {
      maxFactor: 5,
      shadedCells: [1, 2, 3, 4, 5].map((c) => ({ row: 4, col: c, value: 4 * c })),
      patternSteps: [4, 4, 4, 4],
      nextStep: 4,
      lastVal: 20,
      nextVal: 24,
      correctExpr: '20 + 4',
      correctRead: '20 plus 4',
      wrongExprs: [
        { expr: '20 × 4', read: '20 times 4', reasonEn: 'In row 4, every step adds 4 (+4, +4, +4, +4). Multiplying 20 × 4 would jump all the way to 80!', reasonZh: '第 4 行每次都是加 4（+4），不是乘 4！20 × 4 会变成 80。' },
        { expr: '20 + 6', read: '20 plus 6', reasonEn: 'Each shaded box increases by 4 (4, 8, 12, 16, 20), so the next number is 20 + 4.', reasonZh: '相邻两个阴影数都差 4，所以下一个是 20 + 4。' },
        { expr: '20 + 1', read: '20 plus 1', reasonEn: 'We are skip-counting by 4s, not 1s! Next is 20 + 4 = 24.', reasonZh: '这是 4 的跳数，不是 +1，下一个是 20 + 4 = 24。' },
      ],
    },
    // Upper diagonal n*(n+1): (1,2)=2, (2,3)=6, (3,4)=12, (4,5)=20 -> 20 + 10
    {
      maxFactor: 5,
      shadedCells: [1, 2, 3, 4].map((n) => ({ row: n, col: n + 1, value: n * (n + 1) })),
      patternSteps: [4, 6, 8],
      nextStep: 10,
      lastVal: 20,
      nextVal: 30,
      correctExpr: '20 + 10',
      correctRead: '20 plus 10',
      wrongExprs: [
        { expr: '20 × 5', read: '20 times 5', reasonEn: 'Look at the jumps between shaded numbers: +4, +6, +8. The next jump is +10, not × 5!', reasonZh: '相邻阴影数字的差是 +4, +6, +8，下一跳是 +10，不是 × 5！' },
        { expr: '20 + 8', read: '20 plus 8', reasonEn: '12 + 8 gave 20, and the jump grows by 2 each time (+4, +6, +8 → +10)!', reasonZh: '12 到 20 已经加了 8，每次步子多 2，下一跳是 +10！' },
        { expr: '20 + 2', read: '20 plus 2', reasonEn: 'The jump grows by 2, meaning 8 + 2 = 10, so we add 10 to 20!', reasonZh: '是差值本身增加 2（8 + 2 = 10），所以要 20 + 10！' },
      ],
    },
  ];

  const v = pick(variants);
  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const rawChoices: ChoiceOption[] = [
    {
      id: 'correct',
      label: v.correctExpr,
      readAloud: v.correctRead,
    },
    ...v.wrongExprs.map((w, idx) => {
      const id = `wrong_${idx}`;
      trapFeedback[id] = { en: w.reasonEn, zh: w.reasonZh };
      return { id, label: w.expr, readAloud: w.read };
    }),
  ];

  const jumpsList = v.patternSteps.map((s) => `+${s}`).join(', ');
  const prompt =
    'The shaded numbers show a pattern in the multiplication table. Which expression can find the number that comes next in the pattern?';
  const promptZh =
    '乘法表中阴影涂色的数字组成了一个规律。下面哪个算式可以算出规律中的下一个数字？';

  return {
    id: makeId('mult_pattern'),
    skillId: 'mult_pattern',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh,
    readAloudPrompt: prompt,
    choices: shuffle(rawChoices),
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `List the shaded numbers in order: ${v.shadedCells.map((c) => c.value).join(', ')}.`,
        zh: `按顺序写出阴影数字：${v.shadedCells.map((c) => c.value).join(', ')}。`,
      },
      {
        en: `Find the jump between each pair: ${jumpsList}. What jump comes next?`,
        zh: `算一算相邻两个数之间跳了多少：${jumpsList}。下一跳是多少？`,
      },
      {
        en: `The next jump is +${v.nextStep}, so the next expression is ${v.correctExpr} (= ${v.nextVal}).`,
        zh: `下一跳是 +${v.nextStep}，所以下一个算式是 ${v.correctExpr}（等于 ${v.nextVal}）。`,
      },
    ],
    explanation: {
      en: `The shaded numbers jump by ${jumpsList}. Following the pattern, the next jump is +${v.nextStep}, giving ${v.correctExpr} = ${v.nextVal}.`,
      zh: `阴影数字的间隔依次是 ${jumpsList}，按规律下一跳是 +${v.nextStep}，所以选 ${v.correctExpr} = ${v.nextVal}。`,
    },
    visual: {
      kind: 'mult_table',
      maxFactor: v.maxFactor,
      shadedCells: v.shadedCells,
      patternSteps: v.patternSteps,
      nextExpression: v.correctExpr,
      nextValue: v.nextVal,
    },
  };
}

/**
 * SKILL 3 (Screenshot 3): Two-Step Save & Add (Start + Rate × Time)
 * e.g. "Eduardo has $24 saved. If he saves $8 each week, how much money will he have in 5 weeks?"
 */
function generateTwoStepSave(storyMode: StoryMode): MathQuestion {
  const isWarrior = storyMode === 'warrior';
  const templates = isWarrior
    ? [
        {
          name: 'Brightheart',
          item: 'fresh herbs',
          itemZh: '草药',
          unitPrefix: '',
          unitSuffix: ' herbs',
          stepUnit: 'day',
          stepPlural: 'days',
          verbHas: 'has',
          verbCollects: 'gathers',
        },
        {
          name: 'Silverstream',
          item: 'river shells',
          itemZh: '河贝壳',
          unitPrefix: '',
          unitSuffix: ' shells',
          stepUnit: 'week',
          stepPlural: 'weeks',
          verbHas: 'has',
          verbCollects: 'finds',
        },
        {
          name: 'Graystripe',
          item: 'pine cones',
          itemZh: '松果',
          unitPrefix: '',
          unitSuffix: ' pine cones',
          stepUnit: 'day',
          stepPlural: 'days',
          verbHas: 'has',
          verbCollects: 'collects',
        },
      ]
    : [
        {
          name: 'Eduardo',
          item: 'money',
          itemZh: '美元',
          unitPrefix: '$',
          unitSuffix: '',
          stepUnit: 'week',
          stepPlural: 'weeks',
          verbHas: 'has',
          verbCollects: 'saves',
        },
        {
          name: 'Chloe',
          item: 'money',
          itemZh: '美元',
          unitPrefix: '$',
          unitSuffix: '',
          stepUnit: 'week',
          stepPlural: 'weeks',
          verbHas: 'has',
          verbCollects: 'saves',
        },
        {
          name: 'Maya',
          item: 'stickers',
          itemZh: '贴纸',
          unitPrefix: '',
          unitSuffix: ' stickers',
          stepUnit: 'week',
          stepPlural: 'weeks',
          verbHas: 'has',
          verbCollects: 'earns',
        },
      ];

  const t = pick(templates);
  const presets = [
    { start: 24, rate: 8, steps: 5 }, // Exact Screenshot 3! 24 + 40 = 64
    { start: 18, rate: 6, steps: 4 }, // 18 + 24 = 42
    { start: 15, rate: 7, steps: 5 }, // 15 + 35 = 50
    { start: 22, rate: 9, steps: 4 }, // 22 + 36 = 58
    { start: 16, rate: 8, steps: 6 }, // 16 + 48 = 64
    { start: 25, rate: 6, steps: 5 }, // 25 + 30 = 55
    { start: 19, rate: 7, steps: 4 }, // 19 + 28 = 47
  ];
  const p = pick(presets);
  const added = p.rate * p.steps;
  const total = p.start + added;
  const combinedFirstTrap = (p.start + p.rate) * p.steps; // e.g., (24+8)*5 = 160!
  const doubleAddedTrap = added * 2; // e.g., 80

  const vals = uniqueNumbers(total, [added, combinedFirstTrap, doubleAddedTrap, total + p.rate]);

  const fmt = (n: number) => `${t.unitPrefix}${n}${t.unitSuffix}`;
  const fmtRead = (n: number) =>
    t.unitPrefix === '$' ? `${n} dollars` : `${n}${t.unitSuffix}`;

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = vals.map((val, idx) => {
    const id = idx === 0 ? 'correct' : `wrong_${val}`;
    if (val === added) {
      trapFeedback[id] = {
        en: `Classic i-Ready trap! ${fmt(added)} is only the new amount (${p.rate} × ${p.steps}). Don’t forget to ADD the ${fmt(p.start)} already saved!`,
        zh: `经典陷阱！${fmt(added)} 只是新增加的部分（${p.rate} × ${p.steps}），别忘了加上原本就有的 ${fmt(p.start)}！`,
      };
    } else if (val === combinedFirstTrap) {
      trapFeedback[id] = {
        en: `Watch the order! Only the ${fmt(p.rate)} repeats each ${t.stepUnit}, not the starting ${fmt(p.start)}. Multiply ${p.rate} × ${p.steps} = ${added} first, then add ${p.start}!`,
        zh: `注意运算顺序！只有每${t.stepUnit === 'week' ? '周' : '天'}新增的 ${p.rate} 要乘以 ${p.steps}，原本的 ${p.start} 只需要最后加一次！`,
      };
    } else if (idx !== 0) {
      trapFeedback[id] = {
        en: `Let’s do 2 steps: first ${p.rate} × ${p.steps} = ${added}, then add the starting ${p.start} → ${p.start} + ${added} = ${total}.`,
        zh: `分两步算：先算 ${p.rate} × ${p.steps} = ${added}，再加上原有的 ${p.start}，等于 ${total}。`,
      };
    }
    return {
      id,
      label: fmt(val),
      readAloud: fmtRead(val),
    };
  });

  const prompt =
    t.unitPrefix === '$'
      ? `${t.name} ${t.verbHas} $${p.start} saved. If ${t.name} ${t.verbCollects} $${p.rate} each ${t.stepUnit}, how much money will ${t.name} have in ${p.steps} ${t.stepPlural}?`
      : `${t.name} ${t.verbHas} ${p.start} ${t.item} saved. If ${t.name} ${t.verbCollects} ${p.rate} ${t.item} each ${t.stepUnit}, how many ${t.item} will ${t.name} have in ${p.steps} ${t.stepPlural}?`;

  const stepZh = t.stepUnit === 'week' ? '周' : '天';
  const promptZh = `${t.name}原本已经存了 ${p.start} ${t.itemZh}。如果每${stepZh}再增加 ${p.rate} ${t.itemZh}，${p.steps} ${stepZh}后一共有多少？`;

  return {
    id: makeId('two_step_save'),
    skillId: 'two_step_save',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh,
    readAloudPrompt: prompt,
    choices: shuffle(choices),
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `Step 1: Find how much is added in ${p.steps} ${t.stepPlural}: ${p.rate} × ${p.steps} = ${added}.`,
        zh: `第1步：先算 ${p.steps} ${stepZh}新增加了多少：${p.rate} × ${p.steps} = ${added}。`,
      },
      {
        en: `Step 2: Add what ${t.name} already had at the start: ${p.start} + ${added} = ${total}.`,
        zh: `第2步：加上一开始已经有的：${p.start} + ${added} = ${total}。`,
      },
    ],
    explanation: {
      en: `First multiply ${p.rate} × ${p.steps} = ${added}. Then add the starting amount: ${p.start} + ${added} = ${fmt(total)}.`,
      zh: `先乘后加：${p.rate} × ${p.steps} = ${added}，再加原有数量 ${p.start} + ${added} = ${fmt(total)}。`,
    },
    visual: {
      kind: 'save_bar',
      unitPrefix: t.unitPrefix,
      unitSuffix: t.unitSuffix,
      startAmount: p.start,
      ratePerStep: p.rate,
      stepsCount: p.steps,
      stepUnit: t.stepUnit,
      total,
    },
  };
}

/**
 * SKILL 4 (Screenshot 4): Two-Step Need & Pack ((Target - AlreadyHave) ÷ PackSize)
 * e.g. "The science teacher needs 32 hand lenses. She already has 24.
 *       Hand lenses come in packages of 8. How many packages should she order?"
 */
function generateTwoStepPack(storyMode: StoryMode): MathQuestion {
  const scenarios =
    storyMode === 'warrior'
      ? [
          {
            role: 'Brightheart',
            pronoun: 'She',
            item: 'catmint leaves',
            itemZh: '猫薄荷叶',
            packWord: 'bundles',
            packZh: '束',
          },
          {
            role: 'Sandstorm',
            pronoun: 'She',
            item: 'moss balls',
            itemZh: '苔藓球',
            packWord: 'packs',
            packZh: '包',
          },
          {
            role: 'Leafpool',
            pronoun: 'She',
            item: 'cobweb strips',
            itemZh: '蛛网绷带',
            packWord: 'packages',
            packZh: '包',
          },
        ]
      : [
          {
            role: 'The science teacher',
            pronoun: 'She',
            item: 'hand lenses',
            itemZh: '放大镜',
            packWord: 'packages',
            packZh: '包',
          },
          {
            role: 'The art teacher',
            pronoun: 'She',
            item: 'paintbrushes',
            itemZh: '画笔',
            packWord: 'packages',
            packZh: '包',
          },
          {
            role: 'Coach Rivera',
            pronoun: 'He',
            item: 'tennis balls',
            itemZh: '网球',
            packWord: 'cans',
            packZh: '罐',
          },
        ];

  const sc = pick(scenarios);
  const presets = [
    { packSize: 8, havePacks: 3, needPacks: 1 }, // Exact Screenshot 4: 32 need, 24 have, pack of 8 -> 1!
    { packSize: 6, havePacks: 3, needPacks: 2 }, // 30 need, 18 have, pack of 6 -> 2
    { packSize: 8, havePacks: 2, needPacks: 2 }, // 32 need, 16 have, pack of 8 -> 2
    { packSize: 4, havePacks: 4, needPacks: 3 }, // 28 need, 16 have, pack of 4 -> 3
    { packSize: 6, havePacks: 4, needPacks: 1 }, // 30 need, 24 have, pack of 6 -> 1
    { packSize: 5, havePacks: 3, needPacks: 3 }, // 30 need, 15 have, pack of 5 -> 3
    { packSize: 8, havePacks: 2, needPacks: 3 }, // 40 need, 16 have, pack of 8 -> 3
  ];
  const p = pick(presets);
  const alreadyHave = p.havePacks * p.packSize;
  const needMore = p.needPacks * p.packSize;
  const targetTotal = alreadyHave + needMore;
  const forgotSubtractTrap = p.havePacks + p.needPacks; // e.g., 32 ÷ 8 = 4!

  const vals = uniqueNumbers(p.needPacks, [
    needMore,
    forgotSubtractTrap,
    p.needPacks + 1,
    p.needPacks + 2,
  ]);

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = vals.map((val, idx) => {
    const id = idx === 0 ? 'correct' : `wrong_${val}`;
    if (val === needMore) {
      trapFeedback[id] = {
        en: `Halfway there! ${targetTotal} − ${alreadyHave} = ${needMore} more ${sc.item}. Now divide into ${sc.packWord} of ${p.packSize}: ${needMore} ÷ ${p.packSize} = ${p.needPacks}!`,
        zh: `完成了一半！${targetTotal} − ${alreadyHave} = 还需要 ${needMore} 个。别忘了除以每${sc.packZh} ${p.packSize} 个：${needMore} ÷ ${p.packSize} = ${p.needPacks} ${sc.packZh}！`,
      };
    } else if (val === forgotSubtractTrap) {
      trapFeedback[id] = {
        en: `Watch out! ${forgotSubtractTrap} is for ALL ${targetTotal} ${sc.item}. Remember ${sc.pronoun.toLowerCase()} ALREADY has ${alreadyHave}! Subtract first: ${targetTotal} − ${alreadyHave} = ${needMore}.`,
        zh: `小心陷阱！${forgotSubtractTrap} 是总数 ${targetTotal} 除以 ${p.packSize}，但已经有了 ${alreadyHave} 个！要先减：${targetTotal} − ${alreadyHave} = ${needMore}。`,
      };
    } else if (idx !== 0) {
      trapFeedback[id] = {
        en: `Step 1: ${targetTotal} − ${alreadyHave} = ${needMore} needed. Step 2: ${needMore} ÷ ${p.packSize} = ${p.needPacks} ${sc.packWord}.`,
        zh: `第1步：${targetTotal} − ${alreadyHave} = ${needMore} 个。第2步：${needMore} ÷ ${p.packSize} = ${p.needPacks} ${sc.packZh}。`,
      };
    }
    return {
      id,
      label: String(val),
      readAloud: String(val),
    };
  });

  const prompt = `${sc.role} needs ${targetTotal} ${sc.item}. ${sc.pronoun} already has ${alreadyHave}. ${sc.item[0].toUpperCase()}${sc.item.slice(1)} come in ${sc.packWord} of ${p.packSize}. How many ${sc.packWord} should ${sc.pronoun.toLowerCase()} get to have a total of ${targetTotal} ${sc.item}?`;
  const promptZh = `${sc.role}一共需要 ${targetTotal} 个${sc.itemZh}，现在已经有了 ${alreadyHave} 个。每${sc.packZh}装 ${p.packSize} 个，还需要再拿几${sc.packZh}？`;

  return {
    id: makeId('two_step_pack'),
    skillId: 'two_step_pack',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh,
    readAloudPrompt: prompt,
    choices: shuffle(choices),
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: `Step 1: How many MORE ${sc.item} are needed? Subtract: ${targetTotal} − ${alreadyHave} = ${needMore}.`,
        zh: `第1步：先算还差多少个：${targetTotal} − ${alreadyHave} = ${needMore}。`,
      },
      {
        en: `Step 2: Put those ${needMore} into ${sc.packWord} of ${p.packSize}: ${needMore} ÷ ${p.packSize} = ${p.needPacks}.`,
        zh: `第2步：把还差的 ${needMore} 个按每${sc.packZh} ${p.packSize} 个分：${needMore} ÷ ${p.packSize} = ${p.needPacks}。`,
      },
    ],
    explanation: {
      en: `First subtract what is already there: ${targetTotal} − ${alreadyHave} = ${needMore}. Then divide by ${p.packSize} per pack: ${needMore} ÷ ${p.packSize} = ${p.needPacks}.`,
      zh: `先减后除：${targetTotal} − ${alreadyHave} = ${needMore}，再算 ${needMore} ÷ ${p.packSize} = ${p.needPacks} ${sc.packZh}。`,
    },
    visual: {
      kind: 'package_visual',
      itemName: sc.item,
      quantityPerPack: p.packSize,
      targetTotal,
      alreadyHave,
      packsNeeded: p.needPacks,
    },
  };
}

/**
 * SKILL 5 (Screenshot 5): Division with Remainders (Leftover items)
 * e.g. "Meg has 47 baby carrots to share equally with 6 friends.
 *       She puts an equal number on 6 plates. How many carrots are left over?"
 */
function generateRemainderShare(storyMode: StoryMode): MathQuestion {
  const scenarios =
    storyMode === 'warrior'
      ? [
          { name: 'Brightheart', item: 'sweet berries', itemZh: '甜浆果', container: 'leaves', friendWord: 'clanmates' },
          { name: 'Silverstream', item: 'minnows', itemZh: '小鱼干', container: 'plates', friendWord: 'kittens' },
          { name: 'Leafpool', item: 'juniper berries', itemZh: '杜松子', container: 'bowls', friendWord: 'apprentices' },
        ]
      : [
          { name: 'Meg', item: 'baby carrots', itemZh: '小胡萝卜', container: 'plates', friendWord: 'friends' },
          { name: 'Sam', item: 'strawberries', itemZh: '草莓', container: 'plates', friendWord: 'friends' },
          { name: 'Zoe', item: 'grapes', itemZh: '葡萄', container: 'bowls', friendWord: 'friends' },
        ];

  const sc = pick(scenarios);
  const presets = [
    { groups: 6, perGroup: 7, remainder: 5 }, // Exact Screenshot 5: 47 ÷ 6 = 7 R 5!
    { groups: 5, perGroup: 6, remainder: 3 }, // 33 ÷ 5 = 6 R 3
    { groups: 4, perGroup: 7, remainder: 3 }, // 31 ÷ 4 = 7 R 3
    { groups: 6, perGroup: 5, remainder: 4 }, // 34 ÷ 6 = 5 R 4
    { groups: 7, perGroup: 6, remainder: 2 }, // 44 ÷ 7 = 6 R 2
    { groups: 5, perGroup: 8, remainder: 4 }, // 44 ÷ 5 = 8 R 4
    { groups: 6, perGroup: 8, remainder: 3 }, // 51 ÷ 6 = 8 R 3
  ];
  const p = pick(presets);
  const total = p.groups * p.perGroup + p.remainder;
  const shared = p.groups * p.perGroup;

  const vals = uniqueNumbers(p.remainder, [
    p.perGroup,
    p.groups,
    p.remainder > 1 ? p.remainder - 1 : p.remainder + 1,
    p.remainder + 2,
  ]);

  const trapFeedback: Record<string, { en: string; zh: string }> = {};
  const choices: ChoiceOption[] = vals.map((val, idx) => {
    const id = idx === 0 ? 'correct' : `wrong_${val}`;
    if (val === p.perGroup) {
      trapFeedback[id] = {
        en: `Ooh, classic trap! ${p.perGroup} is how many go on EACH plate (${p.groups} × ${p.perGroup} = ${shared}). The question asks how many are LEFT OVER: ${total} − ${shared} = ${p.remainder}!`,
        zh: `经典易错陷阱！${p.perGroup} 是每盘分到的个数（${p.groups} × ${p.perGroup} = ${shared}）。题目问的是“剩下几个”：${total} − ${shared} = ${p.remainder}！`,
      };
    } else if (val === p.groups) {
      trapFeedback[id] = {
        en: `${p.groups} is the number of ${sc.container}. Remember: leftovers must always be smaller than ${p.groups}! Check ${total} − ${shared} = ${p.remainder}.`,
        zh: `${p.groups} 是盘子的数量！余数一定比盘子数 ${p.groups} 小。算 ${total} − ${shared} = ${p.remainder}。`,
      };
    } else if (idx !== 0) {
      trapFeedback[id] = {
        en: `Check your closest ${p.groups}s fact: ${p.groups} × ${p.perGroup} = ${shared}. Then subtract: ${total} − ${shared} = ${p.remainder} left over!`,
        zh: `找最接近 ${total} 的 ${p.groups} 的乘法口诀：${p.groups} × ${p.perGroup} = ${shared}，再用 ${total} − ${shared} = ${p.remainder}。`,
      };
    }
    return {
      id,
      label: String(val),
      readAloud: String(val),
    };
  });

  const prompt = `${sc.name} has ${total} ${sc.item} to share equally with ${p.groups} ${sc.friendWord}. ${sc.name} puts an equal number of ${sc.item} on ${p.groups} ${sc.container}. How many ${sc.item} are left over?`;
  const promptZh = `${sc.name}有 ${total} 个${sc.itemZh}，平均分放在 ${p.groups} 个盘子里，最后会剩下几个${sc.itemZh}？`;

  const anchorBase = p.groups * 5;
  const hopsFromFive: string[] = [];
  for (let m = 5; m <= p.perGroup; m++) {
    hopsFromFive.push(`${p.groups * m} (×${m})`);
  }
  const overshoot = p.groups * (p.perGroup + 1);
  const steppingStoneEn =
    p.perGroup >= 5
      ? `Cat Trick: Start at easy ${p.groups} × 5 = ${anchorBase}! Hop by ${p.groups}s: ${hopsFromFive.join(' → ')}. Next is ${overshoot} (too big!). So ${p.groups} × ${p.perGroup} = ${shared} is closest!`
      : `Cat Trick: Hop by ${p.groups}s up to ${total}: ${p.groups} × ${p.perGroup} = ${shared} (next is ${overshoot}, too big!).`;

  return {
    id: makeId('remainder_share'),
    skillId: 'remainder_share',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh,
    readAloudPrompt: prompt,
    choices: shuffle(choices),
    correctChoiceId: 'correct',
    trapFeedback,
    hints: [
      {
        en: steppingStoneEn,
        zh: `妙招：先跳到好记的 ${p.groups} × 5 = ${anchorBase}，再一次次加 ${p.groups}，找到不超过 ${total} 的 ${p.groups} × ${p.perGroup} = ${shared}（下一个 ${overshoot} 超啦！）。`,
      },
      {
        en: `Step 2: Now subtract to find the leftovers outside the ${sc.container}: ${total} − ${shared} = ${p.remainder} left over!`,
        zh: `第2步：用总数减去分掉的：${total} − ${shared} = ${p.remainder} 个剩下。`,
      },
    ],
    explanation: {
      en: `${steppingStoneEn} Then ${total} − ${shared} = ${p.remainder} left over!`,
      zh: `用 ${p.groups} × 5 = ${anchorBase} 往后跳找到 ${p.groups} × ${p.perGroup} = ${shared}，再用 ${total} − ${shared} = 剩下 ${p.remainder} 个！`,
    },
    visual: {
      kind: 'plates_visual',
      itemName: sc.item,
      totalItems: total,
      groups: p.groups,
      perGroup: p.perGroup,
      remainder: p.remainder,
    },
  };
}

/**
 * SKILL 6A (Screenshot 6): Fractions Equal to Whole Numbers on Interactive Number Line
 * e.g. "Which fraction on the number line is equal to 3? Click on the number line above the correct fraction."
 */
function generateFractionNumberLine(): MathQuestion {
  const presets = [
    { denominator: 4, maxNumerator: 20, targetWhole: 3 }, // Exact Screenshot 6! (12/4)
    { denominator: 4, maxNumerator: 20, targetWhole: 4 }, // 16/4
    { denominator: 4, maxNumerator: 20, targetWhole: 2 }, // 8/4
    { denominator: 3, maxNumerator: 15, targetWhole: 3 }, // 9/3
    { denominator: 3, maxNumerator: 15, targetWhole: 4 }, // 12/3
    { denominator: 3, maxNumerator: 15, targetWhole: 2 }, // 6/3
    { denominator: 2, maxNumerator: 12, targetWhole: 4 }, // 8/2
    { denominator: 2, maxNumerator: 12, targetWhole: 5 }, // 10/2
    { denominator: 5, maxNumerator: 20, targetWhole: 3 }, // 15/5
  ];
  const p = pick(presets);
  const targetNumerator = p.targetWhole * p.denominator;

  const prompt = `Which fraction on the number line is equal to ${p.targetWhole}? Click on the number line above the correct fraction.`;
  const promptZh = `数轴上哪个分数等于整数 ${p.targetWhole}？请直接点击数轴上对应的分数刻度。`;

  const hopsPreview = Array.from({ length: p.targetWhole }, (_, i) => {
    const w = i + 1;
    return `${w * p.denominator}/${p.denominator} = ${w}`;
  }).join(', ');

  return {
    id: makeId('fraction_whole'),
    skillId: 'fraction_whole',
    inputType: 'number_line',
    prompt,
    promptZh,
    readAloudPrompt: prompt,
    numberLine: {
      denominator: p.denominator,
      maxNumerator: p.maxNumerator,
      targetWhole: p.targetWhole,
      targetNumerator,
    },
    trapFeedback: {
      numerator_is_whole: {
        en: `Watch out! ${p.targetWhole}/${p.denominator} is LESS than 1 whole! Every ${p.denominator}/${p.denominator} makes 1 whole, so ${p.targetWhole} wholes is ${targetNumerator}/${p.denominator}.`,
        zh: `小心陷阱！${p.targetWhole}/${p.denominator} 还不到 1 个整数！每 ${p.denominator}/${p.denominator} 才等于 1，所以 ${p.targetWhole} 等于 ${targetNumerator}/${p.denominator}！`,
      },
      default: {
        en: `Count by 1-whole hops of ${p.denominator}/${p.denominator}: ${hopsPreview}!`,
        zh: `每次跳 1 个整数（${p.denominator}/${p.denominator}）：${hopsPreview}！`,
      },
    },
    hints: [
      {
        en: `Remember: ${p.denominator}/${p.denominator} = 1 whole.`,
        zh: `记住：${p.denominator}/${p.denominator} = 1 个整数。`,
      },
      {
        en: `Count ${p.targetWhole} whole jumps: ${hopsPreview}.`,
        zh: `跳 ${p.targetWhole} 个整数步：${hopsPreview}。`,
      },
      {
        en: `Multiply ${p.targetWhole} × ${p.denominator} = ${targetNumerator}, so click above ${targetNumerator}/${p.denominator}!`,
        zh: `用乘法最快：${p.targetWhole} × ${p.denominator} = ${targetNumerator}，点击 ${targetNumerator}/${p.denominator}！`,
      },
    ],
    explanation: {
      en: `Since ${targetNumerator} ÷ ${p.denominator} = ${p.targetWhole}, the fraction ${targetNumerator}/${p.denominator} equals ${p.targetWhole}.`,
      zh: `因为 ${targetNumerator} ÷ ${p.denominator} = ${p.targetWhole}，所以数轴上的 ${targetNumerator}/${p.denominator} 等于 ${p.targetWhole}。`,
    },
  };
}

/**
 * SKILL 6B (Screenshot 7): Fractions Equal to Whole Numbers (Multiple Choice)
 * e.g. "Which fraction equals 4?" -> 2/8, 8/2, 4/8, 8/4
 */
function generateFractionChoice(): MathQuestion {
  const presets = [
    { whole: 4, denom: 2, num: 8 }, // Exact Screenshot 7! (8/2 = 4; distractors 2/8, 4/8, 8/4)
    { whole: 3, denom: 4, num: 12 }, // 12/4 = 3
    { whole: 4, denom: 3, num: 12 }, // 12/3 = 4
    { whole: 5, denom: 2, num: 10 }, // 10/2 = 5
    { whole: 3, denom: 2, num: 6 }, // 6/2 = 3
    { whole: 6, denom: 2, num: 12 }, // 12/2 = 6
    { whole: 5, denom: 3, num: 15 }, // 15/3 = 5
    { whole: 3, denom: 5, num: 15 }, // 15/5 = 3
  ];
  const p = pick(presets);

  const readFrac = (n: number, d: number) => `${n} over ${d}`;

  const choices: ChoiceOption[] = shuffle([
    {
      id: 'correct',
      label: `${p.num}/${p.denom}`,
      fraction: { numerator: p.num, denominator: p.denom },
      readAloud: readFrac(p.num, p.denom),
    },
    {
      id: 'flipped',
      label: `${p.denom}/${p.num}`,
      fraction: { numerator: p.denom, denominator: p.num },
      readAloud: readFrac(p.denom, p.num),
    },
    {
      id: 'small_top',
      label: `${p.whole}/${p.num}`,
      fraction: { numerator: p.whole, denominator: p.num },
      readAloud: readFrac(p.whole, p.num),
    },
    {
      id: 'wrong_whole',
      label: `${p.num}/${p.whole}`,
      fraction: { numerator: p.num, denominator: p.whole },
      readAloud: readFrac(p.num, p.whole),
    },
  ]);

  const prompt = `Which fraction equals ${p.whole}?`;
  const promptZh = `下面哪个分数等于整数 ${p.whole}？`;

  return {
    id: makeId('fraction_whole'),
    skillId: 'fraction_whole',
    inputType: 'multiple_choice',
    choiceLayout: 'grid-4',
    prompt,
    promptZh,
    readAloudPrompt: prompt,
    choices,
    correctChoiceId: 'correct',
    trapFeedback: {
      flipped: {
        en: `Upside-down trap! ${p.denom}/${p.num} has a smaller top number, so it is less than 1. To equal ${p.whole}, the bigger number goes on TOP: ${p.num} ÷ ${p.denom} = ${p.whole}!`,
        zh: `上下颠倒陷阱！${p.denom}/${p.num} 分子比分母小，还不到 1。要等于 ${p.whole}，大数必须在上面：${p.num} ÷ ${p.denom} = ${p.whole}！`,
      },
      small_top: {
        en: `Check Top ÷ Bottom! ${p.whole}/${p.num} is smaller than 1 whole. We need Top ÷ Bottom = ${p.whole}, which is ${p.num}/${p.denom}!`,
        zh: `记住“分子 ÷ 分母”！${p.whole}/${p.num} 还不到 1，我们需要 分子 ÷ 分母 = ${p.whole}，也就是 ${p.num}/${p.denom}！`,
      },
      wrong_whole: {
        en: `Almost! Divide Top ÷ Bottom: ${p.num} ÷ ${p.whole} = ${p.denom}, not ${p.whole}! Look for ${p.num} ÷ ${p.denom} = ${p.whole}.`,
        zh: `差一点！算一下分子 ÷ 分母：${p.num} ÷ ${p.whole} = ${p.denom}，不是 ${p.whole}！要选 ${p.num} ÷ ${p.denom} = ${p.whole}。`,
      },
    },
    hints: [
      {
        en: `Golden Fraction Secret: A fraction bar means DIVIDE (Top ÷ Bottom)!`,
        zh: `分数秘诀：分数线就代表“除以”（分子 ÷ 分母）！`,
      },
      {
        en: `Test each fraction: which one has Top ÷ Bottom = ${p.whole}?`,
        zh: `逐个算一下：哪个选项的 分子 ÷ 分母 = ${p.whole}？`,
      },
      {
        en: `${p.num} ÷ ${p.denom} = ${p.whole}, so ${p.num}/${p.denom} equals ${p.whole}!`,
        zh: `${p.num} ÷ ${p.denom} = ${p.whole}，所以答案是 ${p.num}/${p.denom}！`,
      },
    ],
    explanation: {
      en: `A fraction bar means division: ${p.num} ÷ ${p.denom} = ${p.whole}, so ${p.num}/${p.denom} = ${p.whole}.`,
      zh: `分数线就是除号：${p.num} ÷ ${p.denom} = ${p.whole}，所以 ${p.num}/${p.denom} = ${p.whole}。`,
    },
    visual: {
      kind: 'fraction_groups',
      targetWhole: p.whole,
      correctNumerator: p.num,
      correctDenominator: p.denom,
    },
  };
}

export function generateQuestionForSkill(
  skillId: SkillId,
  storyMode: StoryMode,
  fractionSubtype?: 'number_line' | 'choice',
): MathQuestion {
  switch (skillId) {
    case 'multi_equation':
      return generateMultiEquation(storyMode);
    case 'mult_pattern':
      return generateMultPattern();
    case 'two_step_save':
      return generateTwoStepSave(storyMode);
    case 'two_step_pack':
      return generateTwoStepPack(storyMode);
    case 'remainder_share':
      return generateRemainderShare(storyMode);
    case 'estimate_round':
      return generateEstimateRound(storyMode);
    case 'fraction_whole':
      if (fractionSubtype === 'number_line') return generateFractionNumberLine();
      if (fractionSubtype === 'choice') return generateFractionChoice();
      return Math.random() < 0.55
        ? generateFractionNumberLine()
        : generateFractionChoice();
    case 'fraction_advanced':
      return generateFractionAdvanced();
    case 'geometry_shapes':
      return generateGeometryShapes();
    case 'line_plots':
      return generateLinePlots();
    case 'measurement_units':
      return generateMeasurementUnits();
    case 'money_change':
      return generateMoneyChange();
  }
}

/**
 * Builds an 8-question Adaptive Daily Sprint prioritizing her lowest-mastery skills
 * across all 12 i-Ready diagnostic skill areas!
 */
export function buildAdaptiveSprint(progress: PlayerProgress): MathQuestion[] {
  const rankedSkills = [...SKILL_LIST].sort((a, b) => {
    const ma = getSkillMasteryPct(progress.skills[a.id]);
    const mb = getSkillMasteryPct(progress.skills[b.id]);
    if (ma !== mb) return ma - mb;
    return Math.random() - 0.5;
  });

  // Pick her 6 weakest skills + 2 extra bonus questions from her top 2 weakest skills = 8 total
  const chosenSkills: SkillId[] = [
    ...rankedSkills.slice(0, 6).map((s) => s.id),
    rankedSkills[0].id,
    rankedSkills[1].id,
  ];

  return shuffle(
    chosenSkills.map((skillId, idx) =>
      generateQuestionForSkill(
        skillId,
        progress.storyMode,
        skillId === 'fraction_whole'
          ? idx % 2 === 0
            ? 'number_line'
            : 'choice'
          : undefined,
      ),
    ),
  );
}

/**
 * Builds a focused 5-to-6 question Skill Drill ensuring every sub-type of a multi-screenshot skill is practiced!
 */
export function buildSkillDrill(skillId: SkillId, storyMode: StoryMode): MathQuestion[] {
  if (skillId === 'fraction_whole') {
    return [
      generateFractionNumberLine(),
      generateFractionChoice(),
      generateFractionNumberLine(),
      generateFractionChoice(),
      generateFractionNumberLine(),
    ];
  }
  if (skillId === 'fraction_advanced') return buildFractionAdvancedDrill();
  if (skillId === 'geometry_shapes') return buildGeometryShapesDrill();
  if (skillId === 'line_plots') return buildLinePlotsDrill();
  if (skillId === 'measurement_units') return buildMeasurementUnitsDrill();
  if (skillId === 'money_change') return buildMoneyChangeDrill();

  return Array.from({ length: 5 }, () => generateQuestionForSkill(skillId, storyMode));
}

/**
 * Builds an authentic 12-question i-Ready Diagnostic Mock Test covering ALL 12 skill areas!
 */
export function buildMockExam(): MathQuestion[] {
  return [
    generateQuestionForSkill('multi_equation', 'classic'),
    generateQuestionForSkill('mult_pattern', 'classic'),
    generateQuestionForSkill('two_step_save', 'classic'),
    generateQuestionForSkill('two_step_pack', 'classic'),
    generateQuestionForSkill('remainder_share', 'classic'),
    generateEstimateRound('classic'),
    generateFractionNumberLine(),
    generateFractionAdvanced(),
    generateGeometryShapes(),
    generateLinePlots(),
    generateMeasurementUnits(),
    generateMoneyChange(),
  ];
}
