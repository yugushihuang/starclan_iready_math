import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { CAT_COMPANIONS, HERO_CLEARING_IMAGE } from '../data/companions';
import { SkillId } from '../types';
import { CatActionPose, LivingWarriorCat } from './LivingWarriorCat';

export interface SceneCatBeat {
  leadCatId: string;
  leadPose: CatActionPose;
  leadTag: string;
  friendCatId?: string;
  friendPose?: CatActionPose;
  friendTag?: string;
}

const CAT_BY_ID = Object.fromEntries(CAT_COMPANIONS.map((c) => [c.id, c]));

/**
 * Tailored 4-scene living Warrior Cat choreography for all 12 i-Ready math lessons!
 * Each scene gives the cats distinct physical actions: walking in, pouncing, counting,
 * shaking their heads at traps, and jumping for joy with high-paws!
 */
export const LESSON_CAT_CHOREOGRAPHY: Record<SkillId, SceneCatBeat[]> = {
  multi_equation: [
    {
      leadCatId: 'brightheart',
      leadPose: 'walk',
      leadTag: 'Ooh, 2 big boxes!',
      friendCatId: 'firestar',
      friendPose: 'pounce',
      friendTag: 'Yummy crackers!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'counting',
      leadTag: '1, 2... 8 pouches!',
      friendCatId: 'firestar',
      friendPose: 'counting',
      friendTag: '4 × 2 = 8!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'cheer',
      leadTag: 'Count by 10s!',
      friendCatId: 'firestar',
      friendPose: 'cheer',
      friendTag: '80 crackers! Yay!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'alert',
      leadTag: 'No ÷ trap!',
      friendCatId: 'firestar',
      friendPose: 'cheer',
      friendTag: 'Pick × !',
    },
  ],
  mult_pattern: [
    {
      leadCatId: 'graystripe',
      leadPose: 'curious',
      leadTag: 'Magic squares!',
      friendCatId: 'brightheart',
      friendPose: 'pounce',
      friendTag: 'Add 3 tiles!',
    },
    {
      leadCatId: 'graystripe',
      leadPose: 'counting',
      leadTag: '+3, +5, +7, +9!',
    },
    {
      leadCatId: 'graystripe',
      leadPose: 'cheer',
      leadTag: 'Next rim: +11!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: '25 + 11 = 36!',
    },
    {
      leadCatId: 'graystripe',
      leadPose: 'alert',
      leadTag: 'Check the hops!',
      friendCatId: 'sandstorm',
      friendPose: 'cheer',
      friendTag: 'Super trick!',
    },
  ],
  two_step_save: [
    {
      leadCatId: 'brightheart',
      leadPose: 'walk',
      leadTag: '$24 safe inside!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'counting',
      leadTag: '8, 16, 24, 32, 40!',
      friendCatId: 'silverstream',
      friendPose: 'counting',
      friendTag: '5 shiny weeks!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'pounce',
      leadTag: 'Pour BOTH jars!',
      friendCatId: 'firestar',
      friendPose: 'cheer',
      friendTag: '$24 + $40 = $64!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'alert',
      leadTag: 'Don’t stop at 40!',
      friendCatId: 'sandstorm',
      friendPose: 'cheer',
      friendTag: 'Add the start!',
    },
  ],
  two_step_pack: [
    {
      leadCatId: 'leafpool',
      leadPose: 'curious',
      leadTag: '24 already full!',
      friendCatId: 'brightheart',
      friendPose: 'walk',
      friendTag: 'Check the tray!',
    },
    {
      leadCatId: 'leafpool',
      leadPose: 'counting',
      leadTag: '32 − 24 = 8 left!',
    },
    {
      leadCatId: 'leafpool',
      leadPose: 'pounce',
      leadTag: 'Pop 1 pack of 8!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: 'Just 1 pack!',
    },
    {
      leadCatId: 'leafpool',
      leadPose: 'alert',
      leadTag: 'Subtract first!',
      friendCatId: 'firestar',
      friendPose: 'cheer',
      friendTag: 'Then divide!',
    },
  ],
  remainder_share: [
    {
      leadCatId: 'brightheart',
      leadPose: 'pounce',
      leadTag: '47 carrots!',
      friendCatId: 'leafpool',
      friendPose: 'curious',
      friendTag: '6 plates ready!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'counting',
      leadTag: '7 on each plate!',
      friendCatId: 'leafpool',
      friendPose: 'counting',
      friendTag: '6 × 7 = 42!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'cheer',
      leadTag: '5 wiggling extras!',
      friendCatId: 'leafpool',
      friendPose: 'cheer',
      friendTag: '5 left over!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'alert',
      leadTag: 'Pick the 5!',
      friendCatId: 'leafpool',
      friendPose: 'alert',
      friendTag: 'Not 7 per plate!',
    },
  ],
  estimate_round: [
    {
      leadCatId: 'sandstorm',
      leadPose: 'walk',
      leadTag: 'Rounding Hill!',
      friendCatId: 'brightheart',
      friendPose: 'pounce',
      friendTag: 'Peek at tens!',
    },
    {
      leadCatId: 'sandstorm',
      leadPose: 'counting',
      leadTag: '718 rolls to 700!',
    },
    {
      leadCatId: 'sandstorm',
      leadPose: 'counting',
      leadTag: '331 rolls to 300!',
    },
    {
      leadCatId: 'sandstorm',
      leadPose: 'cheer',
      leadTag: '700 − 300 = 400!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: 'Whoosh! Easy!',
    },
  ],
  fraction_whole: [
    {
      leadCatId: 'silverstream',
      leadPose: 'counting',
      leadTag: '4 hops = 1 whole!',
      friendCatId: 'brightheart',
      friendPose: 'pounce',
      friendTag: 'Jump across!',
    },
    {
      leadCatId: 'silverstream',
      leadPose: 'cheer',
      leadTag: '3 leaps → 12/4!',
    },
    {
      leadCatId: 'silverstream',
      leadPose: 'counting',
      leadTag: '8 ÷ 2 = 4 pies!',
      friendCatId: 'leafpool',
      friendPose: 'cheer',
      friendTag: 'Snap halves!',
    },
    {
      leadCatId: 'silverstream',
      leadPose: 'alert',
      leadTag: '2/8 is tiny!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: 'Big Top ÷ Bottom!',
    },
  ],
  fraction_advanced: [
    {
      leadCatId: 'silverstream',
      leadPose: 'counting',
      leadTag: 'Circle 3 groups!',
      friendCatId: 'graystripe',
      friendPose: 'cheer',
      friendTag: '4/12 = 1/3!',
    },
    {
      leadCatId: 'silverstream',
      leadPose: 'alert',
      leadTag: 'Line 0 to 1 ONLY!',
    },
    {
      leadCatId: 'silverstream',
      leadPose: 'cheer',
      leadTag: 'Same chocolate!',
      friendCatId: 'brightheart',
      friendPose: 'pounce',
      friendTag: '2/6 = 1/3!',
    },
    {
      leadCatId: 'silverstream',
      leadPose: 'counting',
      leadTag: '2 wholes = 24/12!',
      friendCatId: 'graystripe',
      friendPose: 'cheer',
      friendTag: '25/12 < 29/12!',
    },
  ],
  geometry_shapes: [
    {
      leadCatId: 'graystripe',
      leadPose: 'walk',
      leadTag: 'Parallel tracks!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: '2 names fit!',
    },
    {
      leadCatId: 'graystripe',
      leadPose: 'cheer',
      leadTag: 'Square = Rhombus!',
      friendCatId: 'sandstorm',
      friendPose: 'cheer',
      friendTag: 'Both are right!',
    },
    {
      leadCatId: 'graystripe',
      leadPose: 'counting',
      leadTag: 'Count 12 edges!',
    },
    {
      leadCatId: 'graystripe',
      leadPose: 'cheer',
      leadTag: 'Shape wizard!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: 'High-paw!',
    },
  ],
  line_plots: [
    {
      leadCatId: 'firestar',
      leadPose: 'counting',
      leadTag: 'Spot every 3!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: '4 pea pods!',
    },
    {
      leadCatId: 'firestar',
      leadPose: 'counting',
      leadTag: 'Count every 76°!',
    },
    {
      leadCatId: 'firestar',
      leadPose: 'alert',
      leadTag: 'Include 7 + right!',
      friendCatId: 'brightheart',
      friendPose: 'cheer',
      friendTag: '4 + 3 + 1 = 8!',
    },
    {
      leadCatId: 'firestar',
      leadPose: 'cheer',
      leadTag: 'Tracker eyes!',
      friendCatId: 'leafpool',
      friendPose: 'cheer',
      friendTag: 'Count twice!',
    },
  ],
  measurement_units: [
    {
      leadCatId: 'leafpool',
      leadPose: 'alert',
      leadTag: 'Liquid = mL or L!',
      friendCatId: 'silverstream',
      friendPose: 'curious',
      friendTag: 'Not meters!',
    },
    {
      leadCatId: 'leafpool',
      leadPose: 'counting',
      leadTag: 'Soup bowl → mL!',
      friendCatId: 'brightheart',
      friendPose: 'pounce',
      friendTag: 'Big pool → L!',
    },
    {
      leadCatId: 'leafpool',
      leadPose: 'curious',
      leadTag: '1g vs 1kg!',
    },
    {
      leadCatId: 'leafpool',
      leadPose: 'cheer',
      leadTag: 'Bike = 10 kg!',
      friendCatId: 'sandstorm',
      friendPose: 'cheer',
      friendTag: '10 heavy books!',
    },
  ],
  money_change: [
    {
      leadCatId: 'brightheart',
      leadPose: 'counting',
      leadTag: '25¢, 10¢, 5¢, 1¢!',
      friendCatId: 'firestar',
      friendPose: 'curious',
      friendTag: 'Shiny coins!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'pounce',
      leadTag: '$1.29 + $0.39!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'cheer',
      leadTag: 'Count UP to $2!',
      friendCatId: 'silverstream',
      friendPose: 'cheer',
      friendTag: '32¢ change!',
    },
    {
      leadCatId: 'brightheart',
      leadPose: 'cheer',
      leadTag: '65¢ + $1 = $1.65!',
      friendCatId: 'firestar',
      friendPose: 'cheer',
      friendTag: 'Count up to $5!',
    },
  ],
};

function StageCatCharacter({
  catId,
  pose,
  tag,
  side,
  talking,
}: {
  catId: string;
  pose: CatActionPose;
  tag: string;
  side: 'left' | 'right';
  talking: boolean;
}) {
  const cat = CAT_BY_ID[catId] ?? CAT_COMPANIONS[0];

  const pillColor =
    pose === 'alert'
      ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
      : pose === 'cheer'
        ? 'bg-[#DCFCE7] border-[#22C55E] text-[#166534]'
        : 'bg-white border-[#C8DEC1] text-[#162B20]';

  return (
    <motion.div
      key={`${catId}_${pose}_${tag}`}
      initial={{
        opacity: 0,
        x: side === 'left' ? -36 : 36,
        scale: 0.8,
      }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 16 }}
      className="flex flex-col items-center gap-1 shrink-0 select-none relative"
    >
      {/* Floating Comic Speech Pill */}
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className={`px-3 py-1 rounded-full border-2 text-xs font-extrabold shadow-sm whitespace-nowrap relative ${pillColor}`}
      >
        {tag}
      </motion.div>

      {/* Celebration Sparkles */}
      {pose === 'cheer' && (
        <motion.span
          animate={{ scale: [0.7, 1.3, 0.7], rotate: [0, 20, -15, 0] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
          className="absolute top-6 -right-1 text-[#F59E0B] pointer-events-none z-20"
        >
          <Sparkles className="w-5 h-5 fill-[#FDE047]" />
        </motion.span>
      )}

      {/* Articulated Background-Free Living Warrior Cat (jumps, talks, tap to pet!) */}
      <LivingWarriorCat
        catId={cat.id}
        pose={pose}
        facing={side === 'left' ? 'right' : 'left'}
        talking={talking}
        size="md"
        interactive
        frameless
        className="!w-36 !h-36 sm:!w-40 sm:!h-40"
      />

      {/* Playful Nameplate */}
      <span className="-mt-1 px-2.5 py-0.5 rounded-full bg-[#163524]/90 text-[#FEF9C3] text-[10px] font-bold tracking-wide shadow-xs">
        {cat.name}
      </span>
    </motion.div>
  );
}

/**
 * Mini animated Warrior Cat that actually runs/hops on number lines & Rounding Hill!
 */
export function HoppingCatBadge({
  catId,
  size = 'md',
}: {
  catId: string;
  size?: 'sm' | 'md';
}) {
  return (
    <LivingWarriorCat
      catId={catId}
      pose="walk"
      facing="right"
      size={size === 'sm' ? 'sm' : 'md'}
      interactive={false}
      frameless
      className={size === 'sm' ? '!w-14 !h-14' : '!w-20 !h-20'}
    />
  );
}

/**
 * Sunlit Warrior Cats Woodland Stage wrapping all 12 animated cartoon lessons
 */
export function WoodlandCinemaStage({
  skillId,
  sceneIdx,
  voiceActive,
  children,
}: {
  skillId: SkillId;
  sceneIdx: number;
  voiceActive: boolean;
  children: React.ReactNode;
}) {
  const beats = LESSON_CAT_CHOREOGRAPHY[skillId];
  const beat = beats[sceneIdx] ?? beats[0];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center px-3 sm:px-5 py-3">
      {/* Main Interactive Woodland Stage: Moving Cats + Math Props Together! */}
      <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4">
        {/* Left Lead Moving Warrior Cat (desktop side-by-side) */}
        <div className="hidden md:flex items-center justify-center">
          <StageCatCharacter
            catId={beat.leadCatId}
            pose={beat.leadPose}
            tag={beat.leadTag}
            side="left"
            talking={voiceActive}
          />
        </div>

        {/* Center Sunlit Mossy Clearing Math Board */}
        <div className="flex-1 w-full bg-[#FFFDF8]/94 backdrop-blur-sm border-[3px] border-[#C8DFB8] rounded-[28px] shadow-[0_10px_28px_rgba(22,43,32,0.10)] px-3 sm:px-5 py-4 min-h-[250px] flex items-center justify-center relative">
          {children}
        </div>

        {/* Right Friend Moving Warrior Cat (desktop side-by-side) */}
        {beat.friendCatId && (
          <div className="hidden md:flex items-center justify-center">
            <StageCatCharacter
              catId={beat.friendCatId}
              pose={beat.friendPose ?? 'cheer'}
              tag={beat.friendTag ?? 'Yay!'}
              side="right"
              talking={false}
            />
          </div>
        )}

        {/* Mobile / Compact Row so the moving cats ALWAYS act inside the scene on tablets/phones */}
        <div className="flex md:hidden items-center justify-center gap-4 pt-1">
          <StageCatCharacter
            catId={beat.leadCatId}
            pose={beat.leadPose}
            tag={beat.leadTag}
            side="left"
            talking={voiceActive}
          />
          {beat.friendCatId && (
            <StageCatCharacter
              catId={beat.friendCatId}
              pose={beat.friendPose ?? 'cheer'}
              tag={beat.friendTag ?? 'Yay!'}
              side="right"
              talking={false}
            />
          )}
        </div>
      </div>

      {/* Cute playful hint telling kids they can tap/pet any cat */}
      <div className="mt-1.5 text-[11px] font-bold text-[#2D5A3D]/80">
        Tip: Tap a cat anytime for a purr and high-paw!
      </div>
    </div>
  );
}

/**
 * Dreamy sunlit forest backdrop + fluttering butterflies + swaying ferns + golden fireflies
 */
export function ForestCartoonBackdrop() {
  const fireflies = [
    { left: '7%', top: '16%', delay: 0, dur: 3.4 },
    { left: '20%', top: '74%', delay: 0.9, dur: 4.1 },
    { left: '84%', top: '18%', delay: 0.4, dur: 3.7 },
    { left: '93%', top: '64%', delay: 1.3, dur: 4.4 },
    { left: '50%', top: '9%', delay: 0.7, dur: 3.9 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Sunlit 3D Forest Clearing Background */}
      <img
        src={HERO_CLEARING_IMAGE}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center opacity-35 scale-[1.03]"
      />
      {/* Warm Sunbeam & Meadow Gradient Veil */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#EDF8E4]/75 via-[#FAFDF3]/70 to-[#E2F2D5]/86" />

      {/* Fluttering Animated Woodland Butterfly! */}
      <motion.svg
        viewBox="0 0 36 28"
        className="absolute w-7 h-6 top-6 left-[12%] opacity-85"
        animate={{
          x: [0, 140, 260, 160, 0],
          y: [0, -14, 6, -10, 0],
          rotate: [-8, 8, -6, 10, -8],
        }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
      >
        <motion.ellipse
          cx="11"
          cy="13"
          rx="8"
          ry="6"
          fill="#FBBF24"
          stroke="#B45309"
          strokeWidth="1.2"
          animate={{ scaleY: [1, 0.35, 1] }}
          transition={{ repeat: Infinity, duration: 0.35 }}
        />
        <motion.ellipse
          cx="25"
          cy="13"
          rx="8"
          ry="6"
          fill="#FDE047"
          stroke="#B45309"
          strokeWidth="1.2"
          animate={{ scaleY: [1, 0.35, 1] }}
          transition={{ repeat: Infinity, duration: 0.35 }}
        />
        <ellipse cx="18" cy="14" rx="2" ry="7" fill="#78350F" />
      </motion.svg>

      {/* Gently Swaying Corner Ferns */}
      <motion.svg
        viewBox="0 0 120 90"
        className="absolute -bottom-2 -left-3 w-28 h-20 opacity-75"
        animate={{ rotate: [-3, 4, -3] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
        style={{ originX: '0%', originY: '100%' }}
      >
        <path d="M 8 88 Q 38 42 108 18" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
        {[24, 42, 60, 78, 94].map((x, i) => (
          <ellipse
            key={i}
            cx={x}
            cy={74 - i * 12}
            rx="12"
            ry="4.5"
            fill={i % 2 === 0 ? '#22C55E' : '#4ADE80'}
            transform={`rotate(${-35 + i * 3} ${x} ${74 - i * 12})`}
          />
        ))}
      </motion.svg>

      <motion.svg
        viewBox="0 0 120 90"
        className="absolute -bottom-2 -right-3 w-28 h-20 opacity-75 -scale-x-100"
        animate={{ rotate: [3, -4, 3] }}
        transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
        style={{ originX: '0%', originY: '100%' }}
      >
        <path d="M 8 88 Q 38 42 108 18" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
        {[24, 42, 60, 78, 94].map((x, i) => (
          <ellipse
            key={i}
            cx={x}
            cy={74 - i * 12}
            rx="12"
            ry="4.5"
            fill={i % 2 === 0 ? '#22C55E' : '#4ADE80'}
            transform={`rotate(${-35 + i * 3} ${x} ${74 - i * 12})`}
          />
        ))}
      </motion.svg>

      {/* Gentle Floating Golden Woodland Fireflies */}
      {fireflies.map((f, i) => (
        <motion.span
          key={i}
          style={{ left: f.left, top: f.top }}
          animate={{
            y: [0, -14, 0],
            opacity: [0.25, 0.95, 0.25],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: f.dur,
            delay: f.delay,
            ease: 'easeInOut',
          }}
          className="absolute w-2.5 h-2.5 rounded-full bg-[#FDE047] shadow-[0_0_10px_#F59E0B]"
        />
      ))}
    </div>
  );
}
