export type SkillId =
  | 'multi_equation'
  | 'mult_pattern'
  | 'two_step_save'
  | 'two_step_pack'
  | 'remainder_share'
  | 'fraction_whole'
  | 'estimate_round'
  | 'fraction_advanced'
  | 'geometry_shapes'
  | 'line_plots'
  | 'measurement_units'
  | 'money_change';

export type SkillCategory =
  | 'all'
  | 'operations'
  | 'fractions'
  | 'geometry'
  | 'data'
  | 'measurement';

export type StoryMode = 'warrior' | 'classic';
export type LangMode = 'en' | 'bilingual';
export type VideoVoiceLang = 'en' | 'zh';
export type AppTab = 'camp' | 'lessons' | 'tricks' | 'mock' | 'progress';
export type SessionMode = 'sprint' | 'skill' | 'mock' | 'mistakes';

export interface FractionValue {
  numerator: number;
  denominator: number;
  whole?: number;
}

export interface CoinSpec {
  bills1?: number;
  quarters?: number;
  dimes?: number;
  nickels?: number;
  pennies?: number;
}

export type ChoiceVisual =
  | {
      kind: 'mini_number_line';
      maxVal: number;
      divisions: number;
      dotTick: number;
      tickStyle: 'unit_0_to_1' | 'whole_0_to_n';
    }
  | {
      kind: 'money_set';
      coins: CoinSpec;
    }
  | {
      kind: 'liquid_object';
      objectId:
        | 'birdbath'
        | 'kiddie_pool'
        | 'watering_can'
        | 'soup_bowl'
        | 'bathtub'
        | 'fish_tank'
        | 'eyedropper'
        | 'spoon';
      caption: string;
    };

export interface ChoiceOption {
  id: string;
  label: string;
  secondaryLabel?: string;
  fraction?: FractionValue;
  choiceVisual?: ChoiceVisual;
  readAloud: string;
}

export interface MultTableVisualData {
  kind: 'mult_table';
  maxFactor: number;
  shadedCells: Array<{ row: number; col: number; value: number }>;
  patternSteps: number[];
  nextExpression: string;
  nextValue: number;
}

export interface PackageVisualData {
  kind: 'package_visual';
  itemName: string;
  quantityPerPack: number;
  targetTotal: number;
  alreadyHave: number;
  packsNeeded: number;
}

export interface PlatesVisualData {
  kind: 'plates_visual';
  itemName: string;
  totalItems: number;
  groups: number;
  perGroup: number;
  remainder: number;
}

export interface SaveBarVisualData {
  kind: 'save_bar';
  unitPrefix: string;
  unitSuffix: string;
  startAmount: number;
  ratePerStep: number;
  stepsCount: number;
  stepUnit: string;
  total: number;
}

export interface BoxEquationVisualData {
  kind: 'box_equation';
  outerCount: number;
  outerLabel: string;
  innerCount: number;
  innerLabel: string;
  itemLabel: string;
  totalItems: number;
  perInner: number;
}

export interface FractionChoiceVisualData {
  kind: 'fraction_groups';
  targetWhole: number;
  correctNumerator: number;
  correctDenominator: number;
}

export interface TriangleSetVisualData {
  kind: 'triangle_set';
  rows: number;
  cols: number;
  shadedCount: number;
  simplifiedNum: number;
  simplifiedDenom: number;
}

export interface EquivalentBarsVisualData {
  kind: 'equivalent_bars';
  leftParts: number;
  leftShaded: number;
  rightParts: number;
  rightShaded: number;
}

export interface Shape2DVisualData {
  kind: 'shape_2d';
  shape: 'rectangle' | 'square' | 'rhombus';
  color: string;
}

export interface Shapes3DVisualData {
  kind: 'shapes_3d';
  leftShape: 'cube';
  rightShape: 'rect_prism';
}

export interface VerticalTablePlotVisualData {
  kind: 'vertical_table_plot';
  title: string;
  col1Header: string;
  col2Header: string;
  rows: Array<{ label: string; value: number }>;
  minVal: number;
  maxVal: number;
  prefilledVal: number;
  prefilledDots: number;
  plotAxisLabel: string;
}

export interface HorizontalTablePlotVisualData {
  kind: 'horizontal_table_plot';
  title: string;
  values: number[];
  minVal: number;
  maxVal: number;
  axisLabel: string;
}

export interface LeafLinePlotVisualData {
  kind: 'leaf_line_plot';
  title: string;
  axisLabel: string;
  minVal: number;
  maxVal: number;
  counts: Record<number, number>;
  highlightFrom?: number;
}

export interface ObjectIllustrationVisualData {
  kind: 'object_illustration';
  objectId: 'juice_box' | 'bicycle' | 'milk_jug' | 'pencil' | 'dog' | 'apple';
  caption?: string;
}

export interface RoundingVisualData {
  kind: 'rounding_bar';
  a: number;
  b: number;
  aRounded: number;
  bRounded: number;
  operation: '-' | '+';
  result: number;
}

export type QuestionVisualData =
  | MultTableVisualData
  | PackageVisualData
  | PlatesVisualData
  | SaveBarVisualData
  | BoxEquationVisualData
  | FractionChoiceVisualData
  | TriangleSetVisualData
  | EquivalentBarsVisualData
  | Shape2DVisualData
  | Shapes3DVisualData
  | VerticalTablePlotVisualData
  | HorizontalTablePlotVisualData
  | LeafLinePlotVisualData
  | ObjectIllustrationVisualData
  | RoundingVisualData;

export interface NumberLineConfig {
  denominator: number;
  maxNumerator: number;
  targetWhole: number;
  targetNumerator: number;
}

export interface KeypadConfig {
  correctAnswer: string;
  placeholder?: string;
  maxLength?: number;
  unitPrefix?: string;
  unitSuffix?: string;
}

export type DropdownSegment =
  | { kind: 'text'; text: string }
  | { kind: 'fraction'; fraction: FractionValue }
  | { kind: 'break' }
  | {
      kind: 'select';
      id: string;
      options: string[];
      correctValue: string;
      placeholder?: string;
    };

export interface DropdownSentenceConfig {
  segments: DropdownSegment[];
}

export interface MathQuestion {
  id: string;
  skillId: SkillId;
  inputType: 'multiple_choice' | 'number_line' | 'keypad' | 'dropdown_sentence';
  prompt: string;
  promptZh: string;
  readAloudPrompt: string;
  choices?: ChoiceOption[];
  correctChoiceId?: string;
  numberLine?: NumberLineConfig;
  keypad?: KeypadConfig;
  dropdowns?: DropdownSentenceConfig;
  trapFeedback: Record<string, { en: string; zh: string }>;
  hints: Array<{ en: string; zh: string }>;
  explanation: { en: string; zh: string };
  visual?: QuestionVisualData;
  choiceLayout?: 'grid-2' | 'grid-4';
}

export type WarriorClan = 'ThunderClan' | 'RiverClan' | 'WindClan' | 'StarClan';

export interface CatCompanion {
  id: string;
  name: string;
  nameZh: string;
  clan: WarriorClan;
  clanTitle: string;
  clanTitleZh: string;
  specialty: string;
  specialtyZh: string;
  unlockStars: number;
  image: string;
  greetingEn: string;
  greetingZh: string;
  cheerEn: string[];
  nudgeEn: string[];
}

export interface SkillMeta {
  id: SkillId;
  index: string;
  category: Exclude<SkillCategory, 'all'>;
  titleEn: string;
  titleZh: string;
  shortEn: string;
  ireadyTag: string;
  trapTipEn: string;
  trapTipZh: string;
}

export interface SkillProgress {
  attempted: number;
  correct: number;
  recentHistory: boolean[];
}

export interface MissedQuestionRecord {
  id: string;
  skillId: SkillId;
  timestamp: number;
  prompt: string;
  trapNoteEn: string;
  trapNoteZh: string;
  question: MathQuestion;
}

export interface MockTestResult {
  id: string;
  timestamp: number;
  score: number;
  total: number;
  percentage: number;
  bySkill: Record<SkillId, { correct: number; total: number }>;
}

export type CatAccessoryId =
  | 'none'
  | 'flower_crown'
  | 'golden_star_halo'
  | 'butterfly_buddy'
  | 'berry_scarf'
  | 'crystal_tiara'
  | 'firefly_aura'
  | 'rainbow_cape'
  | 'heart_wings'
  | 'moon_crown'
  | 'rainbow_aura'
  | 'sunburst_halo'
  | 'leaf_cape'
  | 'star_lanterns'
  | 'royal_wings';

export type CampThemeId =
  | 'thunder_clearing'
  | 'starclan_silverpelt'
  | 'riverclan_stream'
  | 'highrock_sunset'
  | 'blossom_meadow'
  | 'moonpool_glow'
  | 'windclan_moor'
  | 'shadowclan_pines'
  | 'fourtrees_gathering'
  | 'starclan_golden_skies';

export interface DailyQuestState {
  dateKey: string;
  answeredToday: number;
  bestStreakToday: number;
  cartoonsToday: number;
  claimedIds: string[];
}

export interface PlayerProgress {
  stars: number;
  streak: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  activeCatId: string;
  equippedAccessory: CatAccessoryId;
  activeThemeId: CampThemeId;
  storyMode: StoryMode;
  langMode: LangMode;
  videoVoiceLang: VideoVoiceLang;
  soundEnabled: boolean;
  watchedLessons: SkillId[];
  skills: Record<SkillId, SkillProgress>;
  mistakes: MissedQuestionRecord[];
  mockHistory: MockTestResult[];
  sprintsCompleted: number;
  // Motivation & Playable Rewards
  treats: number;
  totalTreatsFed: number;
  catBondPoints: Record<string, number>;
  chestsOpened: number;
  collectedStickers: string[];
  dailyQuests: DailyQuestState;
  visitDates: string[];
  // 9x9 Times Table & Closest-Jump Mastery
  masteredTimesFacts: string[];
  closestJumpWins: number;
}
