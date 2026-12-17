import { SkillId } from '../types';

export interface VideoScene {
  id: string;
  chapterEn: string;
  chapterZh: string;
  durationSec: number;
  narrationEn: string;
  narrationZh: string;
  captionEn: string;
  captionZh: string;
}

export interface VideoPawCheck {
  questionEn: string;
  options: string[];
  correctIndex: number;
  hintEn: string;
  cheerEn: string;
}

export interface ConceptVideoLesson {
  skillId: SkillId;
  lessonNum: string;
  mentorCatId: string;
  titleEn: string;
  titleZh: string;
  subtitleEn: string;
  subtitleZh: string;
  formulaRuleEn: string;
  formulaRuleZh: string;
  pawCheck: VideoPawCheck;
  scenes: VideoScene[];
}

export const CONCEPT_VIDEO_LESSONS: Record<SkillId, ConceptVideoLesson> = {
  multi_equation: {
    skillId: 'multi_equation',
    lessonNum: 'Lesson 01',
    mentorCatId: 'brightheart',
    titleEn: 'Missing-Factor Equations',
    titleZh: '盒子装小包：连乘方程动画课',
    subtitleEn: 'Open 2 cracker boxes, count all 8 little pouches, and share 80 crackers equally!',
    subtitleZh: '打开 2 个大饼干盒，数出 8 个小袋子，再把 80 块饼干平均装进去！',
    formulaRuleEn: '2 boxes × 4 pouches × ? = 80  →  8 pouches × 10 = 80',
    formulaRuleZh: '2 大盒 × 每盒 4 小袋 × ? = 80  →  一共 8 小袋，每袋 10 块！',
    pawCheck: {
      questionEn: '2 boxes each hold 4 pouches. Which sign counts ALL the pouches?',
      options: ['4 × 2 = 8 pouches', '4 ÷ 2 = 2 pouches', '4 − 2 = 2 pouches'],
      correctIndex: 0,
      hintEn: 'Peek inside both boxes! 4 pouches in Box 1 and 4 in Box 2 makes MORE pouches — multiply 4 × 2!',
      cheerEn: 'Purr-fect! 4 × 2 = 8 pouches, so 8 × 10 = 80 crackers!',
    },
    scenes: [
      {
        id: 'me_1',
        chapterEn: '1. Open Boxes',
        chapterZh: '1. 打开大盒子',
        durationSec: 10,
        narrationEn:
          'Hi little warrior! Look at these 2 big cracker boxes. Each box hides 4 little pouches inside, and altogether there are 80 yummy crackers!',
        narrationZh:
          '嗨小勇士！看这两个大饼干盒，每个盒子里藏着 4 个小袋子，合起来一共有 80 块香香的饼干！',
        captionEn: '2 big boxes · 4 little pouches inside each · 80 crackers in all!',
        captionZh: '2 个大盒子，每盒藏 4 小袋，一共 80 块饼干！',
      },
      {
        id: 'me_2',
        chapterEn: '2. Count Pouches',
        chapterZh: '2. 数出一共几袋',
        durationSec: 11,
        narrationEn:
          'Pop the boxes open! Count the pouches hopping out: 1, 2, 3, 4 from Box 1... and 5, 6, 7, 8 from Box 2! That is 4 times 2 equals 8 pouches! Remember: we MULTIPLY to count them all!',
        narrationZh:
          '啪！盒子打开啦！数数跳出来几个小袋子：第 1 盒有 4 袋，第 2 盒也有 4 袋，合起来 4 乘以 2 等于 8 小袋！数总袋数要用乘号哦！',
        captionEn: '4 pouches + 4 pouches = 4 × 2 = 8 little pouches!',
        captionZh: '每盒 4 袋 × 2 盒 = 一共 8 个小袋子（一定要用 ×）！',
      },
      {
        id: 'me_3',
        chapterEn: '3. Fill with 10s',
        chapterZh: '3. 每袋装 10 块',
        durationSec: 11,
        narrationEn:
          'Now let’s fill all 8 pouches with 10 crackers each! Count by tens with me: 10, 20, 30, 40, 50, 60, 70, 80! Yay! Exactly 80 crackers! So each pouch holds 10!',
        narrationZh:
          '现在给这 8 个小袋子每袋装 10 块饼干，跟我一起十个十个地数：10、20、30、40、50、60、70、80！刚好 80 块！所以每袋 10 块！',
        captionEn: 'Count by 10s: 10, 20, 30, 40, 50, 60, 70, 80 → 10 in each pouch!',
        captionZh: '十个十个数：10, 20, 30, 40, 50, 60, 70, 80 → 每袋正好 10 块！',
      },
      {
        id: 'me_4',
        chapterEn: '4. No ÷ Trap!',
        chapterZh: '4. 不踩 ÷ 陷阱',
        durationSec: 10,
        narrationEn:
          'Watch out for the sneaky divide sign! 4 divided by 2 only gives 2 pouches—that is silly! Pick 4 times 2 times question mark equals 80, and 10 crackers!',
        narrationZh:
          '小心淘气的除号陷阱！4 除以 2 会变成只有 2 袋，那就不对啦！一定要选 4 × 2 × ? = 80，每袋 10 块！',
        captionEn: 'Cross out 4 ÷ 2! Pick 4 × 2 × ? = 80 (10 crackers each).',
        captionZh: '划掉 4 ÷ 2！认准 4 × 2 × ? = 80，每袋 10 块！',
      },
    ],
  },

  mult_pattern: {
    skillId: 'mult_pattern',
    lessonNum: 'Lesson 02',
    mentorCatId: 'graystripe',
    titleEn: 'Multiplication Table Patterns',
    titleZh: '长大魔法方块：乘法表规律动画课',
    subtitleEn: 'Watch real square tiles grow bigger with L-shaped golden rims: +3, +5, +7, +9, +11!',
    subtitleZh: '看小方块怎么一圈圈长大：每次多加一条“L形金边”，轻松看懂 +3、+5、+7、+9、+11！',
    formulaRuleEn: 'Jumps grow by +2 each step: +3, +5, +7, +9 → next is 25 + 11!',
    formulaRuleZh: '每长大一圈多加的方块依次是 +3、+5、+7、+9 → 下一圈是 25 + 11！',
    pawCheck: {
      questionEn: 'The golden rims grew +3, +5, +7, +9. What comes right after +9?',
      options: ['+10', '+11', '× 6'],
      correctIndex: 1,
      hintEn: 'Each new rim adds 2 MORE tiles than the last one! 9 + 2 = 11!',
      cheerEn: 'Brilliant! +11 is next, so 25 + 11 = 36!',
    },
    scenes: [
      {
        id: 'mp_1',
        chapterEn: '1. Growing Squares',
        chapterZh: '1. 会长大的方块',
        durationSec: 11,
        narrationEn:
          'Look at the shaded numbers on the table: 1, 4, 9, 16, 25! Each one is a real square made of tiles! Start with 1 tile. Now add 3 golden tiles around the edge to make a 2 by 2 square of 4!',
        narrationZh:
          '看乘法表涂色的数字：1、4、9、16、25，它们其实是会长大的正方形积木！从 1 块开始，外面贴一圈 3 块金色积木，就变成了 4 块！',
        captionEn: '1 tile + 3 golden edge tiles = 4 tiles (2 × 2 square)!',
        captionZh: '1 块积木 + 贴一圈 3 块金边 = 4 块（2×2 正方形）！',
      },
      {
        id: 'mp_2',
        chapterEn: '2. Count the Rims',
        chapterZh: '2. 数每圈加几块',
        durationSec: 12,
        narrationEn:
          'Watch the magic L-shaped rims grow! From 4 to 9, we add 5 tiles. From 9 to 16, we add 7 tiles. From 16 to 25, we add 9 tiles! Every new golden rim needs 2 more tiles!',
        narrationZh:
          '看神奇的 L 形金边越变越长！4 变 9 加了 5 块，9 变 16 加了 7 块，16 变 25 加了 9 块！每长大一圈，金边都比上一圈多 2 块！',
        captionEn: 'Golden rims grow by 2 each time: +3, +5, +7, +9!',
        captionZh: '神奇金边每次多 2 块：+3 → +5 → +7 → +9！',
      },
      {
        id: 'mp_3',
        chapterEn: '3. Build the Next!',
        chapterZh: '3. 拼出下一个！',
        durationSec: 11,
        narrationEn:
          'Now it’s your turn to grow the 5 by 5 square of 25! After plus 3, plus 5, plus 7, plus 9... what golden rim comes next? Plus 11! 25 plus 11 makes a giant 6 by 6 square of 36!',
        narrationZh:
          '轮到我们把 25 块的大方块再长大一圈啦！+3、+5、+7、+9 之后，下一条金边是几块？是 +11！25 + 11 = 36，正好是 6×6！',
        captionEn: 'After +9 comes +11!  25 + 11 = 36 (a 6 × 6 square)!',
        captionZh: '+9 后面一定是 +11！25 + 11 = 36（6 × 6 大方块）！',
      },
      {
        id: 'mp_4',
        chapterEn: '4. Secret Trick',
        chapterZh: '4. 考场秒杀招',
        durationSec: 10,
        narrationEn:
          'So on i-Ready, never pick 25 times 6—that makes 150 giant tiles! Just check the hop between each shaded number: +3, +5, +7, +9, so the answer is 25 plus 11!',
        narrationZh:
          '所以考试时千万别选 25 × 6（150 太大啦）！只要看相邻阴影数字跳了几步：+3、+5、+7、+9，下一跳直接选 25 + 11！',
        captionEn: 'Always check the hops: +3, +5, +7, +9 → pick 25 + 11!',
        captionZh: '看跳步规律：+3、+5、+7、+9 → 稳选 25 + 11！',
      },
    ],
  },

  two_step_save: {
    skillId: 'two_step_save',
    lessonNum: 'Lesson 03',
    mentorCatId: 'brightheart',
    titleEn: 'Two-Step Save & Add',
    titleZh: '存钱罐合并：两步累加动画课',
    subtitleEn: 'Watch $8 coins drop week by week, then pour BOTH jars together so you never forget the start!',
    subtitleZh: '看 5 周金币叮咚落进新罐子，再把旧存钱罐和它倒在一起，再也不会忘加原本的钱！',
    formulaRuleEn: 'Step 1: $8 × 5 = $40 new  ·  Step 2: $24 old + $40 new = $64',
    formulaRuleZh: '第1步：新存 $8 × 5 = $40  ·  第2步：旧罐 $24 + 新罐 $40 = $64！',
    pawCheck: {
      questionEn: 'After saving $40 in the new gold jar, what must we do next?',
      options: ['Stop at $40', 'Pour in the old $24 jar ($24 + $40)', 'Multiply $24 × 5'],
      correctIndex: 1,
      hintEn: 'Don’t leave the old green jar behind! Pour BOTH jars together by adding $24 + $40!',
      cheerEn: 'Yes! $24 old + $40 new = $64 altogether!',
    },
    scenes: [
      {
        id: 'ts_1',
        chapterEn: '1. The Old Jar',
        chapterZh: '1. 原本的存钱罐',
        durationSec: 10,
        narrationEn:
          'Look! Eduardo ALREADY has 24 dollars shining inside his green jar. Let’s keep that 24 dollars safe on the left while he saves more money!',
        narrationZh:
          '快看！Eduardo 的绿色存钱罐里本来就已经有 24 美元啦！我们先把这 24 美元好好放在左边！',
        captionEn: 'Green Jar already holds $24 safely inside!',
        captionZh: '绿色旧罐子里已经安安静静躺着 $24 啦！',
      },
      {
        id: 'ts_2',
        chapterEn: '2. Drop 5 Weeks',
        chapterZh: '2. 5 周金币叮咚掉',
        durationSec: 12,
        narrationEn:
          'Now watch 5 weeks go by! Each week, 8 shiny dollars drop into the gold jar! Count by eights: 8, 16, 24, 32, 40! That’s 8 times 5 equals 40 NEW dollars!',
        narrationZh:
          '现在看 5 周过去，每周有 8 美元金币叮咚掉进金色新罐子！跟我一起数：8、16、24、32、40！5 周一共新存了 40 美元！',
        captionEn: '5 weeks of $8 coins: 8, 16, 24, 32, 40 → $8 × 5 = $40 new!',
        captionZh: '5 周各存 $8：8, 16, 24, 32, 40 → 新存了 $40！',
      },
      {
        id: 'ts_3',
        chapterEn: '3. Pour Together!',
        chapterZh: '3. 两罐倒一起！',
        durationSec: 11,
        narrationEn:
          'Hold on—don’t stop at 40! Pour the old 24 dollars AND the new 40 dollars together into the big treasure chest! 24 plus 40 equals 64 dollars altogether!',
        narrationZh:
          '别停在 40 哦！现在把旧罐里的 24 美元和新罐里的 40 美元一起倒进大宝箱！24 加 40 等于 64 美元！',
        captionEn: 'Pour BOTH jars together: $24 (old) + $40 (new) = $64!',
        captionZh: '两罐合体：$24（旧）+ $40（新）= $64 总共的钱！',
      },
      {
        id: 'ts_4',
        chapterEn: '4. Beat Both Traps',
        chapterZh: '4. 躲开两个坑',
        durationSec: 10,
        narrationEn:
          'Great job! Remember: 40 forgot the old jar, and 160 multiplied the old jar by 5 by mistake! Multiply the new weeks first, then pour in the old jar!',
        narrationZh:
          '太聪明了！40 是忘了旧罐子，160 是错把旧罐子也乘了 5！记住：先算新存的（乘），再倒进旧罐子（加）！',
        captionEn: 'Rule: Multiply new weeks ($8×5=$40), then add old jar (+$24=$64)!',
        captionZh: '口诀：先乘新存的（8×5=40），再加旧罐的（+24=64）！',
      },
    ],
  },

  two_step_pack: {
    skillId: 'two_step_pack',
    lessonNum: 'Lesson 04',
    mentorCatId: 'leafpool',
    titleEn: 'Two-Step Need & Pack',
    titleZh: '填满小货架：先减再分包动画课',
    subtitleEn: 'See 24 lenses already sitting on a 32-slot shelf, leaving 1 empty row for 1 pack of 8!',
    subtitleZh: '32 个格子的货架已经摆满 24 个放大镜，只剩 1 排 8 个空格，正好 1 包填满！',
    formulaRuleEn: 'Step 1: 32 − 24 = 8 empty spots  ·  Step 2: 8 ÷ 8 = 1 pack!',
    formulaRuleZh: '第1步：32 − 24 = 剩 8 个空格  ·  第2步：8 ÷ 每包 8 个 = 买 1 包！',
    pawCheck: {
      questionEn: 'The teacher needs 8 more lenses, and each pack holds 8. How many PACKS does she buy?',
      options: ['1 pack', '8 packs', '32 packs'],
      correctIndex: 0,
      hintEn: 'Careful! 8 is the number of lenses. One single pack ALREADY holds all 8 lenses!',
      cheerEn: 'Spot on! 8 ÷ 8 = 1 pack fills every empty spot!',
    },
    scenes: [
      {
        id: 'tp_1',
        chapterEn: '1. Look at Shelf',
        chapterZh: '1. 看看小货架',
        durationSec: 10,
        narrationEn:
          'The teacher’s tray has 32 spots for hand lenses—four neat rows of 8. Look! Three whole rows are ALREADY full! That’s 24 hand lenses she already owns!',
        narrationZh:
          '老师的托盘有 32 个格子，整齐排成 4 排、每排 8 个。看！前 3 排已经摆满了 24 个放大镜！',
        captionEn: 'Tray has 32 spots · 24 lenses are ALREADY sitting on the tray!',
        captionZh: '一共要 32 个格子，前 3 排已经摆好 24 个放大镜啦！',
      },
      {
        id: 'tp_2',
        chapterEn: '2. Count Empty Spots',
        chapterZh: '2. 数出空格子',
        durationSec: 10,
        narrationEn:
          'Count the empty dotted spots left at the bottom! 32 minus 24 leaves just 8 empty spots! So she only needs 8 MORE hand lenses—not 32!',
        narrationZh:
          '数一数最下面还空着几个虚线格子？32 减 24 等于只差 8 个空格！所以老师只需要再补 8 个就行！',
        captionEn: 'Step 1: 32 − 24 = 8 empty spots still left to fill!',
        captionZh: '第 1 步：32 − 24 = 只剩下 8 个空格要填！',
      },
      {
        id: 'tp_3',
        chapterEn: '3. Pop 1 Pack In!',
        chapterZh: '3. 拆 1 包填满！',
        durationSec: 11,
        narrationEn:
          'Now watch! Hand lenses come in yellow packages of 8. Open ONE package—pop, pop, pop! All 8 shiny lenses hop right into the 8 empty spots! 8 divided by 8 equals 1 package!',
        narrationZh:
          '看好了！每包黄色包装里正好装 8 个放大镜。拆开 1 包——啪啪啪！8 个放大镜刚好跳进这 8 个空格！8 ÷ 8 = 只要买 1 包！',
        captionEn: 'Step 2: 1 pack of 8 fills all 8 empty spots! (8 ÷ 8 = 1 pack)',
        captionZh: '第 2 步：1 包正好装 8 个，完美填满空格！（8 ÷ 8 = 1 包）',
      },
      {
        id: 'tp_4',
        chapterEn: '4. Two-Step Check',
        chapterZh: '4. 避坑小检查',
        durationSec: 9,
        narrationEn:
          'See how easy that picture makes it? Don’t pick 8 (that’s lenses, not packs!) and don’t pick 4 (she already has 3 rows!). Subtract first, then divide into packs!',
        narrationZh:
          '看完动画是不是一眼就懂了？8 是还差“几个”，不是“几包”；4 是忘了已有 3 排！记住：先减空格，再除每包个数！',
        captionEn: 'Subtract first (32−24=8), then divide into packs (8÷8=1)!',
        captionZh: '先减已有（32−24=8），再除每包数（8÷8=1 包）！',
      },
    ],
  },

  remainder_share: {
    skillId: 'remainder_share',
    lessonNum: 'Lesson 05',
    mentorCatId: 'brightheart',
    titleEn: 'Division Leftovers (Remainders)',
    titleZh: '分胡萝卜找剩下的：余数动画课',
    subtitleEn: 'Learn Brightheart’s Easy ×5 Stepping-Stone Trick to find 6×7=42 near 47, then spot the 5 leftover carrots!',
    subtitleZh: '学会亮心的“×5 跳石头妙招”，轻松找到离 47 最近的 6×7=42，再数出多出来的 5 根胡萝卜！',
    formulaRuleEn: 'Trick: Easy 6×5=30 → +6=36 → +6=42 (48 is too big!)  ·  47 − 42 = 5 LEFT OVER!',
    formulaRuleZh: '妙招：先跳 6×5=30 → 36 → 42（48 超了！） → 47 − 42 = 剩下 5 根！',
    pawCheck: {
      questionEn: 'How did Brightheart find that 6 × 7 = 42 is the closest stone to 47?',
      options: [
        'Start at easy 6×5=30, hop +6 to 36, +6 to 42 (48 splashes past 47!)',
        'Guess any random number',
        'Pick 6 × 8 = 48 even though it is bigger than 47',
      ],
      correctIndex: 0,
      hintEn: 'Never jump past 47! Use easy 6×5=30, then hop by 6s: 36, 42 — stop before 48!',
      cheerEn: 'Meow-velous! Easy ×5 anchor → 36 → 42 leaves 5 carrots LEFT OVER!',
    },
    scenes: [
      {
        id: 'rs_1',
        chapterEn: '1. The 6 Plates',
        chapterZh: '1. 摆好 6 个盘子',
        durationSec: 10,
        narrationEn:
          'Meg has a big bag of 47 baby carrots to share equally on 6 plates! Look closely at what the question asks: how many carrots are LEFT OVER outside the plates?',
        narrationZh:
          'Meg 有一大袋 47 根小胡萝卜，要公平分到 6 个盘子里！看清楚问题最后问的不是每盘几根，而是“剩下（left over）”几根！',
        captionEn: '47 carrots · 6 plates · Question asks: How many LEFT OVER?',
        captionZh: '47 根胡萝卜分到 6 个盘子 · 题目问：最后剩下几根？',
      },
      {
        id: 'rs_2',
        chapterEn: '2. Easy ×5 Jump Trick!',
        chapterZh: '2. 找最近倍数的妙招！',
        durationSec: 13,
        narrationEn:
          'Wait—how do we know 6 times 7 equals 42 is the closest number to 47? Use my Easy Five Trick! Start at 6 times 5 equals 30! Now hop by 6s: 30, plus 6 is 36, plus 6 is 42! Uh oh, one more 6 is 48—too big! Splash! So 6 times 7 equals 42 is our closest safe stone!',
        narrationZh:
          '咦，怎么想到离 47 最近的是 6×7=42 呢？用亮心的 ×5 跳石头妙招！先跳到超好记的 6×5=30，再一步步加 6：36、42！再加 6 是 48 超出 47 啦！所以 6×7=42 是最接近的安全石头！',
        captionEn: 'Trick: Easy 6×5 = 30 → +6 = 36 (×6) → +6 = 42 (×7)! Next is 48 (Too big!)',
        captionZh: '妙招：先记 6×5=30 → +6=36 → +6=42（×7），48 太大啦！',
      },
      {
        id: 'rs_3',
        chapterEn: '3. Spot the Leftovers!',
        chapterZh: '3. 数一数剩下的！',
        durationSec: 11,
        narrationEn:
          'Uh oh! Look outside the plates! Count the leftover carrots wiggling on the table: 1, 2, 3, 4, 5! 47 minus 42 leaves 5 carrots—not enough to give all 6 plates another one!',
        narrationZh:
          '呀！看盘子外面还有几根晃来晃去的小胡萝卜！一起来数：1、2、3、4、5！47 减 42 剩下 5 根，不够给 6 个盘子每人再发 1 根啦！',
        captionEn: 'Count the extra carrots: 1, 2, 3, 4, 5 → 5 LEFT OVER!',
        captionZh: '数盘子外面的胡萝卜：1, 2, 3, 4, 5 → 剩下 5 根！',
      },
      {
        id: 'rs_4',
        chapterEn: '4. 7 vs 5 Trick',
        chapterZh: '4. 分清 7 和 5',
        durationSec: 10,
        narrationEn:
          'Never get tricked by 7 and 5! 7 is sitting ON each plate. 5 is LEFT OVER outside the plates! When the question says LEFT OVER, pick 5!',
        narrationZh:
          '永远别把 7 和 5 搞混啦！7 是“每个盘子里的”，5 才是“盘子外面剩下的”！看到 left over 就选 5！',
        captionEn: '7 = ON each plate  ·  5 = LEFT OVER outside! Pick 5!',
        captionZh: '7 = 每盘里面有几根  ·  5 = 外面剩下几根！问剩下就选 5！',
      },
    ],
  },

  estimate_round: {
    skillId: 'estimate_round',
    lessonNum: 'Lesson 06',
    mentorCatId: 'sandstorm',
    titleEn: 'Round & Estimate Differences',
    titleZh: '',
    subtitleEn: 'Ride the Rounding Hill! Roll 718 down to 700 and 331 down to 300, then subtract!',
    subtitleZh: '',
    formulaRuleEn: 'Tens 0–4 → Roll Down · Tens 5–9 → Climb Up · 700 − 300 = 400',
    formulaRuleZh: '',
    pawCheck: {
      questionEn: 'On the Rounding Hill between 700 and 800, where does 718 roll?',
      options: ['Down to 700', 'Up to 800', 'Stays at 750'],
      correctIndex: 0,
      hintEn: 'Look at the tens digit of 718: it is 1 (below 750), so it rolls back down!',
      cheerEn: 'Whoosh! 718 rolls right down to 700!',
    },
    scenes: [
      {
        id: 'er_1',
        chapterEn: '1. The Rounding Hill',
        chapterZh: '',
        durationSec: 10,
        narrationEn:
          'Welcome to the Rounding Hill! When Max estimates 718 minus 331 to the nearest 100, we do not subtract right away—we roll each number to its closest friendly hundred first!',
        narrationZh: '',
        captionEn: 'Step 1: Round BOTH numbers to the nearest 100 before subtracting!',
        captionZh: '',
      },
      {
        id: 'er_2',
        chapterEn: '2. Roll 718 to 700',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Look at 718 on the hill between 700 and 800! The top of the hill is 750. Since 718 is way below 750—its tens digit is only 1—it rolls right back down to 700!',
        narrationZh: '',
        captionEn: '718 is below 750 (tens digit is 1) → rolls back to 700!',
        captionZh: '',
      },
      {
        id: 'er_3',
        chapterEn: '3. Roll 331 to 300',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Now put 331 on the hill between 300 and 400! The hilltop is 350. Since 331 has a 3 in the tens place, it did not reach the top yet—whoosh! It rolls down to 300!',
        narrationZh: '',
        captionEn: '331 is below 350 (tens digit is 3) → rolls back to 300!',
        captionZh: '',
      },
      {
        id: 'er_4',
        chapterEn: '4. Easy Subtract!',
        chapterZh: '',
        durationSec: 10,
        narrationEn:
          'Now subtracting is super fast! 700 minus 300 equals 400! Remember: 4 or less, let it rest; 5 or more, raise the score! Type 400 on the keypad!',
        narrationZh: '',
        captionEn: '700 − 300 = 400! Remember: 0–4 rests down, 5–9 climbs up!',
        captionZh: '',
      },
    ],
  },

  fraction_whole: {
    skillId: 'fraction_whole',
    lessonNum: 'Lesson 07',
    mentorCatId: 'silverstream',
    titleEn: 'Fractions Equal to Wholes',
    titleZh: '小猫跳石头与拼满月：分数等于整数',
    subtitleEn: 'Watch Silverstream hop across river stones (4/4 = 1, 8/4 = 2, 12/4 = 3) and snap 8 half-pies into 4 wholes!',
    subtitleZh: '',
    formulaRuleEn: 'Number Line: 3 × 4 = 12 → 12/4  ·  Choices: Top ÷ Bottom (8 ÷ 2 = 4)',
    formulaRuleZh: '',
    pawCheck: {
      questionEn: 'How many full pies do 8 half-pies (8/2) snap together to make?',
      options: ['2 full pies', '4 full pies', '8 full pies'],
      correctIndex: 1,
      hintEn: 'Use the Top ÷ Bottom trick! 8 ÷ 2 = 4 full pies!',
      cheerEn: 'Splash-tastic! 8/2 = 8 ÷ 2 = 4 whole pies!',
    },
    scenes: [
      {
        id: 'fw_1',
        chapterEn: '1. Four Mini Hops = 1',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Watch Silverstream cross the river! Between 0 and 1, there are 4 little stepping stones: one-fourth, two-fourths, three-fourths, FOUR-FOURTHS! Four little hops equals 1 big whole!',
        narrationZh: '',
        captionEn: '4 little fourth-hops = 1 WHOLE! So 4/4 = 1!',
        captionZh: '',
      },
      {
        id: 'fw_2',
        chapterEn: '2. Leap to 3 Wholes!',
        chapterZh: '',
        durationSec: 12,
        narrationEn:
          'Now watch Silverstream make 3 big leaps! Leap 1 lands on 4 fourths (that’s 1!). Leap 2 lands on 8 fourths (that’s 2!). Leap 3 lands on 12 fourths (that’s 3!). Easy trick: 3 times 4 is 12, so tap 12 over 4!',
        narrationZh: '',
        captionEn: 'Leap 1: 4/4 = 1 · Leap 2: 8/4 = 2 · Leap 3: 12/4 = 3! (3 × 4 = 12)',
        captionZh: '',
      },
      {
        id: 'fw_3',
        chapterEn: '3. Snap Half-Pies!',
        chapterZh: '',
        durationSec: 12,
        narrationEn:
          'What about “Which fraction equals 4?” Think of 8 over 2 as 8 yummy half-pies! Watch every 2 halves snap together into 1 full pie! 1, 2, 3, 4 whole pies! That’s why Top divided by Bottom works: 8 divided by 2 equals 4!',
        narrationZh: '',
        captionEn: '8 half-pies snap into 4 FULL pies! 8/2 = 8 ÷ 2 = 4!',
        captionZh: '',
      },
      {
        id: 'fw_4',
        chapterEn: '4. Tiny Slice Trap',
        chapterZh: '',
        durationSec: 10,
        narrationEn:
          'Look at 2 over 8: that’s just 2 tiny slices—not even ONE full pie! So whenever the top number is smaller than the bottom, it can NEVER be 4! Always put the big number on top and check Top ÷ Bottom!',
        narrationZh: '',
        captionEn: '2/8 is just 2 tiny slices (< 1 pie)! Always check Top ÷ Bottom!',
        captionZh: '',
      },
    ],
  },

  fraction_advanced: {
    skillId: 'fraction_advanced',
    lessonNum: 'Lesson 08',
    mentorCatId: 'silverstream',
    titleEn: 'Sets, Equivalents & Comparing',
    titleZh: '',
    subtitleEn: 'Group 12 triangles into thirds, spot 1/8 between 0 and 1, match 2/6 = 1/3, and compare 25/12!',
    subtitleZh: '',
    formulaRuleEn: '4/12 = 1/3 · 1/8 sits between 0 & 1 · 2/6 = 1/3 · 2 5/12 = 29/12',
    formulaRuleZh: '',
    pawCheck: {
      questionEn: 'Because 1/8 is smaller than 1 whole cookie, which number line holds 1/8?',
      options: ['0 to 1', '0 to 8', '0 to 18'],
      correctIndex: 0,
      hintEn: 'Remember the cookie! 1/8 is LESS than 1 whole, so it lives between 0 and 1!',
      cheerEn: 'Yay! 1/8 lives right between 0 and 1 (just 1 tiny hop)!',
    },
    scenes: [
      {
        id: 'fa_1',
        chapterEn: '1. Group the Set',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Look at 12 little triangles with 4 painted blue! Instead of counting one by one, draw circles around equal groups of 4! Look: 1 blue group and 2 white groups—that’s 1 out of 3 equal groups, so 4 twelfths equals one-third!',
        narrationZh: '',
        captionEn: '4 blue out of 12 = 1 blue group out of 3 equal groups → 1/3!',
        captionZh: '',
      },
      {
        id: 'fa_2',
        chapterEn: '2. Spot 1/8 on 0–1',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Where does one-eighth live? Because 1 over 8 is smaller than 1 whole cookie, it MUST live on a number line from 0 to 1—NEVER from 0 to 8! Cut 0 to 1 into 8 tiny hops and jump just 1 hop from 0!',
        narrationZh: '',
        captionEn: '1/8 is LESS than 1! Check 0 → 1, cut into 8 hops, take 1 hop!',
        captionZh: '',
      },
      {
        id: 'fa_3',
        chapterEn: '3. Same Shaded Size',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Look at these two twin chocolate bars! One is cut into 6 pieces with 2 shaded. The other is cut into 3 pieces with 1 shaded. Slide them next to each other—exact same shaded size! So 2 sixths and 1 third are EQUIVALENT!',
        narrationZh: '',
        captionEn: '2/6 and 1/3 cover the EXACT same shaded area → Equivalent!',
        captionZh: '',
      },
      {
        id: 'fa_4',
        chapterEn: '4. Compare 25/12',
        chapterZh: '',
        durationSec: 12,
        narrationEn:
          'Last magic trick! How does 25 twelfths compare to 2 and 5 twelfths? Turn the 2 wholes into twelfths! 1 whole is 12 twelfths, so 2 wholes is 24 twelfths! Add 5 more: 29 twelfths! Now it’s easy: 25 is LESS than 29!',
        narrationZh: '',
        captionEn: '2 wholes = 24/12 · So 2 5/12 = 29/12 → 25/12 < 2 5/12!',
        captionZh: '',
      },
    ],
  },

  geometry_shapes: {
    skillId: 'geometry_shapes',
    lessonNum: 'Lesson 09',
    mentorCatId: 'graystripe',
    titleEn: '2D & 3D Shapes Explorer',
    titleZh: '',
    subtitleEn: 'Discover secret shape family names (every square is a rhombus!) and count 12 glowing edges on 3D boxes!',
    subtitleZh: '',
    formulaRuleEn: 'Rectangle = Parallelogram · Square = Rhombus too · Cube & Prism = 12 edges',
    formulaRuleZh: '',
    pawCheck: {
      questionEn: 'How many straight edges does a 3D cube or tissue-box prism have?',
      options: ['6 edges', '8 edges', '12 edges'],
      correctIndex: 2,
      hintEn: 'Count the 3 teams of 4! 4 roof + 4 floor + 4 upright walls = 12 edges!',
      cheerEn: 'Awesome! 4 + 4 + 4 = 12 straight edges!',
    },
    scenes: [
      {
        id: 'gs_1',
        chapterEn: '1. Parallel Tracks',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Look at this blue rectangle! Its top and bottom sides run straight like railroad tracks that never bump—and its left and right sides do too! Any 4-sided shape with 2 pairs of parallel tracks is ALSO a parallelogram!',
        narrationZh: '',
        captionEn: 'Opposite sides run like parallel tracks → Parallelogram AND Rectangle!',
        captionZh: '',
      },
      {
        id: 'gs_2',
        chapterEn: '2. Secret Rhombus!',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Here is the biggest i-Ready secret! A rhombus just needs 4 equal sides. Now check this green square: 1, 2, 3, 4 equal sides—AND 4 square corners! That means EVERY square is ALSO a rhombus! Both Tess and Jack are right!',
        narrationZh: '',
        captionEn: '4 equal sides = Rhombus · 4 equal sides + 4 square corners = Square → BOTH!',
        captionZh: '',
      },
      {
        id: 'gs_3',
        chapterEn: '3. Count 12 Edges!',
        chapterZh: '',
        durationSec: 12,
        narrationEn:
          'Now check a 3D cube and a long tissue-box prism! Let’s count the glowing edges in 3 neat teams of 4: 4 around the top roof, 4 around the bottom floor, and 4 standing walls! 4 plus 4 plus 4 equals 12 edges on BOTH shapes!',
        narrationZh: '',
        captionEn: '4 top + 4 bottom + 4 upright = 12 EDGES on both cube & prism!',
        captionZh: '',
      },
      {
        id: 'gs_4',
        chapterEn: '4. 6 Faces, 8 Corners',
        chapterZh: '',
        durationSec: 10,
        narrationEn:
          'Never mix up faces, edges, and corners! Think of a dice: 6 flat faces, 8 pointy corners, and 12 straight edges! Both a cube and a rectangular prism share all three numbers!',
        narrationZh: '',
        captionEn: 'Cube & Rectangular Prism: 6 faces · 8 corners · 12 edges!',
        captionZh: '',
      },
    ],
  },

  line_plots: {
    skillId: 'line_plots',
    lessonNum: 'Lesson 10',
    mentorCatId: 'firestar',
    titleEn: 'Tables & Line Plots',
    titleZh: '',
    subtitleEn: 'Turn pea-pod tables and temperatures into neat stacks of dots—and never miss “7 inches or longer”!',
    subtitleZh: '',
    formulaRuleEn: '1 match in table = 1 dot/X · “7 or longer” = count 7 AND everything to its right!',
    formulaRuleZh: '',
    pawCheck: {
      questionEn: 'When a question asks for leaves “7 inches OR LONGER”, which numbers do we count?',
      options: ['Only 7', '7, 8, and 9', 'Only 4 and 6'],
      correctIndex: 1,
      hintEn: 'Remember the glowing green fence before 7! Count 7 AND every column to its right!',
      cheerEn: 'Sharp eyes! 7, 8, and 9 together give 4 + 3 + 1 = 8 leaves!',
    },
    scenes: [
      {
        id: 'lp_1',
        chapterEn: '1. Pea Pod Tally',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Look at Lin’s pea pod table! Each row is ONE pea pod. To find how many dots go above the number 3, scan down the column and light up every 3! Pod B, Pod C, Pod G, Pod J—4 pods! So stack 4 dots above 3!',
        narrationZh: '',
        captionEn: '4 pea pods have 3 peas (B, C, G, J) → stack 4 dots above 3!',
        captionZh: '',
      },
      {
        id: 'lp_2',
        chapterEn: '2. Spot Every 76°',
        chapterZh: '',
        durationSec: 10,
        narrationEn:
          'Same trick for Esha’s temperature strip! Touch each box from left to right and count every 76: one, two, three! Three days were 76 degrees, so put 3 marks right above 76!',
        narrationZh: '',
        captionEn: 'Count every 76 across the strip: 1, 2, 3 → 3 marks above 76!',
        captionZh: '',
      },
      {
        id: 'lp_3',
        chapterEn: '3. “Or Longer” Fence!',
        chapterZh: '',
        durationSec: 12,
        narrationEn:
          'Watch out for the sneaky phrase “7 inches OR LONGER”! Put a glowing green fence right BEFORE 7! Now count EVERY X on 7 AND to the right of 7: 4 leaves at 7, plus 3 leaves at 8, plus 1 leaf at 9 equals 8 leaves!',
        narrationZh: '',
        captionEn: '7 inches OR LONGER = 7, 8, and 9!  4 + 3 + 1 = 8 leaves!',
        captionZh: '',
      },
      {
        id: 'lp_4',
        chapterEn: '4. Beat the Trap!',
        chapterZh: '',
        durationSec: 10,
        narrationEn:
          'Don’t stop at 4 (that’s ONLY 7 inches) and don’t count 13 (that counts the tiny 4 and 6 inch leaves too)! Fence off the starting number and add everything from there to the right!',
        narrationZh: '',
        captionEn: '4 is ONLY 7 · 13 is ALL leaves · 7 or longer = 4 + 3 + 1 = 8!',
        captionZh: '',
      },
    ],
  },

  measurement_units: {
    skillId: 'measurement_units',
    lessonNum: 'Lesson 11',
    mentorCatId: 'leafpool',
    titleEn: 'Liquid Volume & Mass Units',
    titleZh: '',
    subtitleEn: 'Compare a tiny 1 mL drop to a big 1 L bottle, and a 1 g paperclip to a 10 kg bicycle!',
    subtitleZh: '',
    formulaRuleEn: 'Small drink/soup = mL · Big pool/tub = L · Paperclip = 1 g · Bike ≈ 10 kg',
    formulaRuleZh: '',
    pawCheck: {
      questionEn: 'Which one is best measured in milliliters (mL) because it holds LESS than 1 big water bottle?',
      options: ['Grape Juice Box', 'Kiddie Pool', 'Garden Birdbath'],
      correctIndex: 0,
      hintEn: 'A kiddie pool and birdbath hold MANY big liters — pick the small drink!',
      cheerEn: 'Purr-fect! A grape juice box (and small soup bowl) uses milliliters (mL)!',
    },
    scenes: [
      {
        id: 'mu_1',
        chapterEn: '1. Liquid = mL or L',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'When measuring LIQUID inside a drink or bowl, never pick meters or centimeters—those measure length with a ruler! Liquid only uses MILLILITERS for small amounts and LITERS for big amounts!',
        narrationZh: '',
        captionEn: 'Liquids use mL (small) or L (big) — NEVER meters or centimeters!',
        captionZh: '',
      },
      {
        id: 'mu_2',
        chapterEn: '2. Juice Box & Soup',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Picture a big 1-liter water bottle! A kiddie pool, birdbath, and garden watering can hold MANY big liters. But a little grape juice box or a small bowl of soup is less than 1 liter—so measure them in MILLILITERS!',
        narrationZh: '',
        captionEn: 'Juice box & small soup bowl (< 1 L) → best measured in milliliters (mL)!',
        captionZh: '',
      },
      {
        id: 'mu_3',
        chapterEn: '3. Paperclip vs Book',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Now let’s weigh things (mass)! 1 GRAM is super light—like 1 tiny paperclip! 1 KILOGRAM is 1,000 grams—like 1 heavy hardcover book! Always ask: does it feel like paperclips or heavy books?',
        narrationZh: '',
        captionEn: '1 gram ≈ 1 paperclip · 1 kilogram (1,000 g) ≈ 1 heavy book!',
        captionZh: '',
      },
      {
        id: 'mu_4',
        chapterEn: '4. Weigh the Bike!',
        chapterZh: '',
        durationSec: 10,
        narrationEn:
          'How heavy is a red bicycle? 10 grams is 10 paperclips—no way! 1,000 grams is just 1 book—way too light! 100 kilograms is heavier than a grown-up! A bicycle feels like 10 heavy books: 10 kilograms!',
        narrationZh: '',
        captionEn: 'A bicycle ≈ 10 heavy books = 10 kilograms (10 kg)!',
        captionZh: '',
      },
    ],
  },

  money_change: {
    skillId: 'money_change',
    lessonNum: 'Lesson 12',
    mentorCatId: 'brightheart',
    titleEn: 'Making Change with Coins & Bills',
    titleZh: '',
    subtitleEn: 'Add items, count UP with crisp US quarters, dimes, nickels, pennies & $1 bills to make exact change!',
    subtitleZh: '',
    formulaRuleEn: 'Quarter 25¢ · Dime 10¢ · Nickel 5¢ · Penny 1¢ · Count UP to $2 or $5!',
    formulaRuleZh: '',
    pawCheck: {
      questionEn: 'Miguel’s magazine is $3.35 and he pays with a $5 bill. How much change does he get?',
      options: ['$1.65', '$2.65', '65¢'],
      correctIndex: 0,
      hintEn: 'Count UP! +65¢ reaches $4.00, then +$1 bill reaches $5.00 → $1.65!',
      cheerEn: 'Cha-ching! +65¢ to $4.00, plus $1.00 to $5.00 = $1.65 change!',
    },
    scenes: [
      {
        id: 'mc_1',
        chapterEn: '1. Know Your Coins',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Meet the 4 US coins! A big Quarter is 25 cents. A tiny Dime is 10 cents. A medium Nickel is 5 cents. And a copper Penny is 1 cent! Always count the biggest bills and coins first!',
        narrationZh: '',
        captionEn: 'Quarter = 25¢ · Dime = 10¢ · Nickel = 5¢ · Penny = 1¢!',
        captionZh: '',
      },
      {
        id: 'mc_2',
        chapterEn: '2. Add Both Items',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'Eric buys a ruler for 1 dollar 29 cents and an eraser for 39 cents. Step 1: Add them together! 29 cents plus 39 cents is 68 cents, so his total is 1 dollar 68 cents!',
        narrationZh: '',
        captionEn: 'Step 1: $1.29 + $0.39 = $1.68 total spent!',
        captionZh: '',
      },
      {
        id: 'mc_3',
        chapterEn: '3. Count Up to $2!',
        chapterZh: '',
        durationSec: 11,
        narrationEn:
          'He pays with 2 dollars! Let’s count UP from 1 dollar 68 cents! Add 2 pennies to hit 1 dollar 70. Add 1 nickel to hit 1 dollar 75. Add 1 quarter to hit 2 dollars! 25 plus 5 plus 2 equals 32 cents!',
        narrationZh: '',
        captionEn: '$1.68 → +2¢ ($1.70) → +5¢ ($1.75) → +25¢ ($2.00) = 32¢ change!',
        captionZh: '',
      },
      {
        id: 'mc_4',
        chapterEn: '4. Count Up to $5!',
        chapterZh: '',
        durationSec: 12,
        narrationEn:
          'Now try Miguel’s 3 dollar 35 cent magazine with a 5 dollar bill! Count up to 4 dollars first: 15 cents hits 3 fifty, plus 2 quarters hits 4 dollars—that’s 65 cents! Then add ONE dollar bill to hit 5 dollars! Total change: 1 dollar 65 cents!',
        narrationZh: '',
        captionEn: '$3.35 → +65¢ ($4.00) → +$1.00 ($5.00) = $1.65 change!',
        captionZh: '',
      },
    ],
  },
};

export function getLessonTotalSeconds(lesson: ConceptVideoLesson): number {
  return lesson.scenes.reduce((sum, s) => sum + s.durationSec, 0);
}
