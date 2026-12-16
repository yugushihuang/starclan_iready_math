import { CatCompanion, SkillCategory, SkillId, SkillMeta } from '../types';

export const HERO_CLEARING_IMAGE =
  '/src/assets/images/forest_clearing_hero_3d_1797378250841.jpg';

export const CAT_COMPANIONS: CatCompanion[] = [
  {
    id: 'flamepaw',
    name: 'Flamepaw',
    nameZh: '火爪',
    clanTitle: 'Thunder Clearing Apprentice',
    clanTitleZh: '雷林见习生',
    specialty: 'Two-Step Word Problems & Money',
    specialtyZh: '两步应用题与金钱',
    unlockStars: 0,
    image: '/src/assets/images/cat_flamepaw_3d_1797378246667.jpg',
    greetingEn: 'Ready to patrol the forest? Let’s spot every tricky math trap together!',
    greetingZh: '准备好巡逻森林了吗？我们一起识破每一道数学陷阱！',
    cheerEn: [
      'Swift as a forest leap! You nailed it!',
      'StarClan would be proud of that sharp thinking!',
      'Clean catch! That i-Ready trap didn’t fool you!',
    ],
    nudgeEn: [
      'Good try! Let’s check each step carefully together.',
      'Almost! Tap the hint below and watch how the numbers fit.',
      'Every great warrior learns by checking their tracks. Try once more!',
    ],
  },
  {
    id: 'silvermist',
    name: 'Silvermist',
    nameZh: '银雾',
    clanTitle: 'River Stream Scout',
    clanTitleZh: '河溪侦察猫',
    specialty: 'Fractions & Number Lines',
    specialtyZh: '分数与数轴',
    unlockStars: 4,
    image: '/src/assets/images/cat_silvermist_3d_1797378248079.jpg',
    greetingEn: 'Every river stone is a fraction hop. Count equal parts and you will never slip!',
    greetingZh: '河里的每块石头都是一步分数跳跃，数清等份就能稳稳过河！',
    cheerEn: [
      'Smooth as river water! Spot-on answer!',
      'You leaped right to the exact fraction!',
      'Brilliant! Your fraction eyes are super sharp!',
    ],
    nudgeEn: [
      'Pause by the stream—check how many equal parts make 1 whole.',
      'Let’s count the equal jumps together!',
      'Close! Look closely at the top and bottom numbers.',
    ],
  },
  {
    id: 'fernleaf',
    name: 'Fernleaf',
    nameZh: '蕨叶',
    clanTitle: 'Medicine Cat Guide',
    clanTitleZh: '巫医导师',
    specialty: 'Equations, Leftovers & Units',
    specialtyZh: '方程、余数与单位',
    unlockStars: 10,
    image: '/src/assets/images/cat_fernleaf_3d_1797378248398.jpg',
    greetingEn: 'Sorting herbs and measuring potions takes calm eyes. Check each unit and leftover!',
    greetingZh: '整理草药需要细心，看清单位和余数！',
    cheerEn: [
      'Measured with true medicine-cat care!',
      'Every bundle and unit measured perfectly!',
      'Wonderful work—calm thinking wins every time!',
    ],
    nudgeEn: [
      'Wait—re-read the last sentence! What is the question asking for?',
      'Let’s look at the visual model so nothing hides from us.',
      'Take a gentle breath and check each step one by one.',
    ],
  },
  {
    id: 'starshadow',
    name: 'Starshadow',
    nameZh: '星影',
    clanTitle: 'Twilight Pattern Tracker',
    clanTitleZh: '暮光规律追踪者',
    specialty: 'Patterns, Shapes & Line Plots',
    specialtyZh: '规律、图形与点线图',
    unlockStars: 18,
    image: '/src/assets/images/cat_starshadow_3d_1797378249927.jpg',
    greetingEn: 'Look closely at shapes, charts, and patterns like stars in the sky—every clue shines bright!',
    greetingZh: '像看夜空星星一样观察图形和图表，线索马上现形！',
    cheerEn: [
      'You spotted the hidden pattern in the dark!',
      'Sharp eyes! Nothing gets past a twilight tracker!',
      'Spot on! You read every single clue right!',
    ],
    nudgeEn: [
      'Check each number or side one by one.',
      'Watch out for tricky words like "or longer" and "both"!',
      'Let’s reveal a step-by-step clue!',
    ],
  },
  {
    id: 'dawnstar',
    name: 'Dawnstar',
    nameZh: '晨星',
    clanTitle: 'Highrock Clan Leader',
    clanTitleZh: '高岩族长',
    specialty: 'Rounding & Full Exam Mastery',
    specialtyZh: '估算与全能冲刺',
    unlockStars: 28,
    image: '/src/assets/images/cat_dawnstar_3d_1797378252682.jpg',
    greetingEn: 'From Highrock, you can see the whole territory. You are ready to shine on your i-Ready test!',
    greetingZh: '站在高岩上纵览全领地，你已经准备好在 i-Ready 考试中大放异彩！',
    cheerEn: [
      'A true Clan Leader answer! Unstoppable!',
      'Golden sunrise brilliance! Every step was crystal clear!',
      'You have mastered this challenge like a legend of StarClan!',
    ],
    nudgeEn: [
      'Even Clan Leaders double-check their math before deciding.',
      'Look at the visual model—you will spot the answer in seconds.',
      'No rush! Check both steps and try again.',
    ],
  },
];

export interface ClanRank {
  titleEn: string;
  titleZh: string;
  minStars: number;
}

export const CLAN_RANKS: ClanRank[] = [
  { titleEn: 'Forest Kit', titleZh: '森林幼崽', minStars: 0 },
  { titleEn: 'Clan Apprentice', titleZh: '族群见习生', minStars: 5 },
  { titleEn: 'Swift Warrior', titleZh: '敏捷武士', minStars: 14 },
  { titleEn: 'Senior Warrior', titleZh: '资深武士', minStars: 26 },
  { titleEn: 'Clan Deputy', titleZh: '族群副族长', minStars: 42 },
  { titleEn: 'StarClan Leader', titleZh: '星族族长', minStars: 60 },
];

export function getClanRank(stars: number): {
  current: ClanRank;
  next: ClanRank | null;
  progressPct: number;
} {
  let idx = 0;
  for (let i = 0; i < CLAN_RANKS.length; i++) {
    if (stars >= CLAN_RANKS[i].minStars) {
      idx = i;
    }
  }
  const current = CLAN_RANKS[idx];
  const next = idx < CLAN_RANKS.length - 1 ? CLAN_RANKS[idx + 1] : null;
  const progressPct = next
    ? Math.min(
        100,
        Math.round(((stars - current.minStars) / (next.minStars - current.minStars)) * 100),
      )
    : 100;
  return { current, next, progressPct };
}

export const SKILL_CATEGORIES: Array<{ id: SkillCategory; label: string }> = [
  { id: 'all', label: 'All 12 Lessons' },
  { id: 'operations', label: 'Operations & Rounding' },
  { id: 'fractions', label: 'Fractions' },
  { id: 'geometry', label: '2D & 3D Shapes' },
  { id: 'data', label: 'Line Plots' },
  { id: 'measurement', label: 'Units & Money' },
];

export const SKILL_LIST: SkillMeta[] = [
  {
    id: 'multi_equation',
    index: '01.',
    category: 'operations',
    titleEn: 'Missing-Factor Equations',
    titleZh: '连乘方程找未知数',
    shortEn: 'Equations',
    ireadyTag: 'a × b × ? = Total',
    trapTipEn: 'Boxes × packages × ? = Total — multiply the groups first, never divide them!',
    trapTipZh: '先用乘法算出总包数，再找 × ? = 总数！',
  },
  {
    id: 'mult_pattern',
    index: '02.',
    category: 'operations',
    titleEn: 'Multiplication Table Patterns',
    titleZh: '乘法表阴影规律',
    shortEn: 'Patterns',
    ireadyTag: 'Shaded Grid Rules',
    trapTipEn: 'Find the jump between each shaded number (+3, +5, +7, +9 → next is +11!).',
    trapTipZh: '算相邻阴影数字的差，找到下一跳！',
  },
  {
    id: 'two_step_save',
    index: '03.',
    category: 'operations',
    titleEn: 'Two-Step Save & Add',
    titleZh: '两步应用题（原有 + 新增）',
    shortEn: 'Save & Add',
    ireadyTag: 'Start + (Rate × Time)',
    trapTipEn: 'Multiply the new weeks first, then remember to ADD what was already saved!',
    trapTipZh: '先算新存的，再加原本已经有的！',
  },
  {
    id: 'two_step_pack',
    index: '04.',
    category: 'operations',
    titleEn: 'Two-Step Need & Pack',
    titleZh: '两步应用题（还差多少 → 买几包）',
    shortEn: 'Need & Pack',
    ireadyTag: '(Need − Have) ÷ Pack',
    trapTipEn: 'Step 1: Subtract what you already have. Step 2: Divide into packages!',
    trapTipZh: '第一步减掉已有的，第二步除以每包数量！',
  },
  {
    id: 'remainder_share',
    index: '05.',
    category: 'operations',
    titleEn: 'Division Leftovers',
    titleZh: '平均分找余数（剩下几个）',
    shortEn: 'Leftovers',
    ireadyTag: 'Find the Remainder',
    trapTipEn: 'Check if it asks “how many left over?” — pick the remainder, not the amount per plate!',
    trapTipZh: '看清问的是剩下几个，选余数！',
  },
  {
    id: 'estimate_round',
    index: '06.',
    category: 'operations',
    titleEn: 'Round & Estimate Differences',
    titleZh: '四舍五入估算差值',
    shortEn: 'Rounding',
    ireadyTag: 'Nearest 100 · Keypad',
    trapTipEn: 'Look at the tens digit: 0–4 stays down, 5–9 bumps up! Round BOTH numbers first, then subtract.',
    trapTipZh: '看十位数字：0–4 舍去，5–9 进位，两个数都先四舍五入再相减！',
  },
  {
    id: 'fraction_whole',
    index: '07.',
    category: 'fractions',
    titleEn: 'Fractions Equal to Wholes',
    titleZh: '分数与整数相等',
    shortEn: 'Whole Fractions',
    ireadyTag: 'Number Line & Top ÷ Bottom',
    trapTipEn: 'Top ÷ Bottom = Whole Number! On a number line, every 4/4 is 1 whole hop.',
    trapTipZh: '分子 ÷ 分母 = 整数！',
  },
  {
    id: 'fraction_advanced',
    index: '08.',
    category: 'fractions',
    titleEn: 'Sets, Equivalents & Comparing',
    titleZh: '分数集合、等值与比较',
    shortEn: 'Compare Fractions',
    ireadyTag: 'Sets · 1/8 · Equivalent · > < =',
    trapTipEn: 'For 1/8, check that the line goes from 0 to 1! For mixed numbers like 2 5/12, remember 2 wholes = 24/12.',
    trapTipZh: '看清数轴是 0 到 1，比较带分数时先把整数化成同分母分数！',
  },
  {
    id: 'geometry_shapes',
    index: '09.',
    category: 'geometry',
    titleEn: '2D & 3D Shapes Explorer',
    titleZh: '平面四边形与立体图形',
    shortEn: '2D & 3D Shapes',
    ireadyTag: 'Parallelograms · Rhombus · 12 Edges',
    trapTipEn: 'Every rectangle is a parallelogram, every square is ALSO a rhombus, and cubes + prisms both have 12 edges!',
    trapTipZh: '长方形是平行四边形，正方形也是菱形，正方体和长方体都有 12 条棱！',
  },
  {
    id: 'line_plots',
    index: '10.',
    category: 'data',
    titleEn: 'Tables & Line Plots',
    titleZh: '数据表格与点线图',
    shortEn: 'Line Plots',
    ireadyTag: 'Count Dots · "Or Longer"',
    trapTipEn: 'Count each match carefully! When it says “7 inches or longer”, INCLUDE 7 AND every column to its right!',
    trapTipZh: '看到 “or longer” 要把那个数字本身和右边所有列都加起来！',
  },
  {
    id: 'measurement_units',
    index: '11.',
    category: 'measurement',
    titleEn: 'Liquid Volume & Mass Units',
    titleZh: '体积（mL/L）与质量（g/kg）',
    shortEn: 'Volume & Mass',
    ireadyTag: 'mL vs L · g vs kg',
    trapTipEn: 'Small drinks or soup bowls use milliliters (mL). Big tubs use liters (L). A bicycle weighs about 10 kilograms (kg)!',
    trapTipZh: '小果汁盒和汤碗用 mL，大水池用 L，自行车约 10 kg！',
  },
  {
    id: 'money_change',
    index: '12.',
    category: 'measurement',
    titleEn: 'Making Change with Coins & Bills',
    titleZh: '购物找零（硬币与纸币）',
    shortEn: 'Money & Change',
    ireadyTag: 'US Bills & Coins',
    trapTipEn: 'Add all items first, then count UP to $2 or $5! Quarter = 25¢, Dime = 10¢, Nickel = 5¢, Penny = 1¢.',
    trapTipZh: '先加总价，再数找零：Quarter 25¢、Dime 10¢、Nickel 5¢、Penny 1¢！',
  },
];

export const SKILL_MAP: Record<SkillId, SkillMeta> = SKILL_LIST.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<SkillId, SkillMeta>,
);
