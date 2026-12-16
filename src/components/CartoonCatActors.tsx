import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { CAT_COMPANIONS, HERO_CLEARING_IMAGE } from '../data/companions';
import { SkillId } from '../types';

export type CatMood = 'curious' | 'counting' | 'alert' | 'cheer';

export interface SceneCatBeat {
  leadCatId: string;
  leadMood: CatMood;
  leadTag: string;
  friendCatId?: string;
  friendMood?: CatMood;
  friendTag?: string;
}

const CAT_BY_ID = Object.fromEntries(CAT_COMPANIONS.map((c) => [c.id, c]));

const PAW_COLORS: Record<string, { fur: string; pad: string; stroke: string }> = {
  flamepaw: { fur: '#F59E0B', pad: '#FBCFE8', stroke: '#B45309' },
  silvermist: { fur: '#94A3B8', pad: '#FBCFE8', stroke: '#475569' },
  fernleaf: { fur: '#D97706', pad: '#FDE68A', stroke: '#92400E' },
  starshadow: { fur: '#64748B', pad: '#FDE68A', stroke: '#334155' },
  dawnstar: { fur: '#FBBF24', pad: '#FBCFE8', stroke: '#B45309' },
};

/**
 * Cute animated cat paw that reaches out and gently taps toward the math props
 */
function AnimatedCatPaw({
  catId,
  side,
  active,
}: {
  catId: string;
  side: 'left' | 'right';
  active: boolean;
}) {
  const palette = PAW_COLORS[catId] ?? PAW_COLORS.flamepaw;
  const flip = side === 'right';
  return (
    <motion.svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={`w-9 h-9 sm:w-10 sm:h-10 drop-shadow-sm shrink-0 ${
        flip ? '-scale-x-100' : ''
      }`}
      animate={
        active
          ? {
              x: [0, 5, 0],
              rotate: [0, -10, 4, 0],
            }
          : { x: 0, rotate: 0 }
      }
      transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
    >
      {/* Fluffy paw arm */}
      <ellipse
        cx="24"
        cy="29"
        rx="13"
        ry="11"
        fill={palette.fur}
        stroke={palette.stroke}
        strokeWidth="2.2"
      />
      {/* 3 cute toe beans */}
      <circle cx="15" cy="17" r="4.5" fill={palette.fur} stroke={palette.stroke} strokeWidth="2" />
      <circle cx="24" cy="13" r="4.8" fill={palette.fur} stroke={palette.stroke} strokeWidth="2" />
      <circle cx="33" cy="17" r="4.5" fill={palette.fur} stroke={palette.stroke} strokeWidth="2" />
      {/* Pink pads */}
      <circle cx="15" cy="17" r="2.2" fill={palette.pad} />
      <circle cx="24" cy="13" r="2.4" fill={palette.pad} />
      <circle cx="33" cy="17" r="2.2" fill={palette.pad} />
      <ellipse cx="24" cy="29" rx="6" ry="5" fill={palette.pad} />
    </motion.svg>
  );
}

/**
 * Tailored 4-scene Warrior Cat duo choreography for all 12 i-Ready math lessons
 */
export const LESSON_CAT_CHOREOGRAPHY: Record<SkillId, SceneCatBeat[]> = {
  multi_equation: [
    {
      leadCatId: 'fernleaf',
      leadMood: 'curious',
      leadTag: '2 big boxes!',
      friendCatId: 'flamepaw',
      friendMood: 'curious',
      friendTag: 'Yummy snacks!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'counting',
      leadTag: '1, 2... 8 pouches!',
      friendCatId: 'flamepaw',
      friendMood: 'counting',
      friendTag: '4 × 2 = 8!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'cheer',
      leadTag: 'Count by 10s!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: '80 crackers!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'alert',
      leadTag: 'No ÷ trap!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: 'Pick × !',
    },
  ],
  mult_pattern: [
    {
      leadCatId: 'starshadow',
      leadMood: 'curious',
      leadTag: 'Growing squares!',
      friendCatId: 'flamepaw',
      friendMood: 'curious',
      friendTag: 'Add 3 tiles!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'counting',
      leadTag: '+3, +5, +7, +9!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'cheer',
      leadTag: 'Next rim: +11!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: '25 + 11 = 36!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'alert',
      leadTag: 'Watch the hops!',
      friendCatId: 'dawnstar',
      friendMood: 'cheer',
      friendTag: 'Golden trick!',
    },
  ],
  two_step_save: [
    {
      leadCatId: 'flamepaw',
      leadMood: 'curious',
      leadTag: '$24 safe inside!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'counting',
      leadTag: '8, 16, 24, 32, 40!',
      friendCatId: 'silvermist',
      friendMood: 'counting',
      friendTag: '5 shiny weeks!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'cheer',
      leadTag: 'Pour BOTH jars!',
      friendCatId: 'dawnstar',
      friendMood: 'cheer',
      friendTag: '$24 + $40 = $64!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'alert',
      leadTag: 'Never stop at 40!',
      friendCatId: 'dawnstar',
      friendMood: 'cheer',
      friendTag: 'Add the start!',
    },
  ],
  two_step_pack: [
    {
      leadCatId: 'fernleaf',
      leadMood: 'curious',
      leadTag: '24 already full!',
      friendCatId: 'silvermist',
      friendMood: 'curious',
      friendTag: 'Check the tray!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'counting',
      leadTag: '32 − 24 = 8 left!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'cheer',
      leadTag: 'Pop 1 pack of 8!',
      friendCatId: 'silvermist',
      friendMood: 'cheer',
      friendTag: 'Just 1 pack!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'alert',
      leadTag: 'Subtract first!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: 'Then divide!',
    },
  ],
  remainder_share: [
    {
      leadCatId: 'flamepaw',
      leadMood: 'curious',
      leadTag: '47 carrots · 6 plates!',
      friendCatId: 'fernleaf',
      friendMood: 'curious',
      friendTag: 'Share equally!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'counting',
      leadTag: '7 on each plate!',
      friendCatId: 'fernleaf',
      friendMood: 'counting',
      friendTag: '6 × 7 = 42!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'cheer',
      leadTag: '5 left over!',
      friendCatId: 'fernleaf',
      friendMood: 'cheer',
      friendTag: 'Wiggling extras!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'alert',
      leadTag: 'Pick the 5!',
      friendCatId: 'fernleaf',
      friendMood: 'alert',
      friendTag: 'Not 7 per plate!',
    },
  ],
  estimate_round: [
    {
      leadCatId: 'dawnstar',
      leadMood: 'curious',
      leadTag: 'Rounding Hill!',
      friendCatId: 'flamepaw',
      friendMood: 'curious',
      friendTag: 'Peek at tens!',
    },
    {
      leadCatId: 'dawnstar',
      leadMood: 'counting',
      leadTag: '718 rolls to 700!',
    },
    {
      leadCatId: 'dawnstar',
      leadMood: 'counting',
      leadTag: '331 rolls to 300!',
    },
    {
      leadCatId: 'dawnstar',
      leadMood: 'cheer',
      leadTag: '700 − 300 = 400!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: 'Easy estimate!',
    },
  ],
  fraction_whole: [
    {
      leadCatId: 'silvermist',
      leadMood: 'counting',
      leadTag: '4 hops = 1 whole!',
      friendCatId: 'flamepaw',
      friendMood: 'curious',
      friendTag: 'Across the river!',
    },
    {
      leadCatId: 'silvermist',
      leadMood: 'cheer',
      leadTag: '3 leaps → 12/4!',
    },
    {
      leadCatId: 'silvermist',
      leadMood: 'counting',
      leadTag: '8 ÷ 2 = 4 pies!',
      friendCatId: 'fernleaf',
      friendMood: 'cheer',
      friendTag: 'Snap halves!',
    },
    {
      leadCatId: 'silvermist',
      leadMood: 'alert',
      leadTag: '2/8 is tiny!',
      friendCatId: 'dawnstar',
      friendMood: 'cheer',
      friendTag: 'Big Top ÷ Bottom!',
    },
  ],
  fraction_advanced: [
    {
      leadCatId: 'silvermist',
      leadMood: 'counting',
      leadTag: 'Circle 3 groups!',
      friendCatId: 'starshadow',
      friendMood: 'cheer',
      friendTag: '4/12 = 1/3!',
    },
    {
      leadCatId: 'silvermist',
      leadMood: 'alert',
      leadTag: 'Line 0 to 1 ONLY!',
    },
    {
      leadCatId: 'silvermist',
      leadMood: 'cheer',
      leadTag: 'Same chocolate size!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: '2/6 = 1/3!',
    },
    {
      leadCatId: 'silvermist',
      leadMood: 'counting',
      leadTag: '2 wholes = 24/12!',
      friendCatId: 'starshadow',
      friendMood: 'cheer',
      friendTag: '25/12 < 29/12!',
    },
  ],
  geometry_shapes: [
    {
      leadCatId: 'starshadow',
      leadMood: 'curious',
      leadTag: 'Parallel tracks!',
      friendCatId: 'silvermist',
      friendMood: 'cheer',
      friendTag: '2 names fit!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'cheer',
      leadTag: 'Square = Rhombus!',
      friendCatId: 'dawnstar',
      friendMood: 'cheer',
      friendTag: 'Both are right!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'counting',
      leadTag: 'Count 12 edges!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'cheer',
      leadTag: 'Shape secrets!',
      friendCatId: 'silvermist',
      friendMood: 'cheer',
      friendTag: 'Ready to ace it!',
    },
  ],
  line_plots: [
    {
      leadCatId: 'starshadow',
      leadMood: 'counting',
      leadTag: 'Spot every 3!',
      friendCatId: 'fernleaf',
      friendMood: 'cheer',
      friendTag: '4 pea pods!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'counting',
      leadTag: 'Count every 76°!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'alert',
      leadTag: 'Include 7 + right!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: '4 + 3 + 1 = 8!',
    },
    {
      leadCatId: 'starshadow',
      leadMood: 'cheer',
      leadTag: 'Sharp tracker eyes!',
      friendCatId: 'fernleaf',
      friendMood: 'cheer',
      friendTag: 'Count twice!',
    },
  ],
  measurement_units: [
    {
      leadCatId: 'fernleaf',
      leadMood: 'alert',
      leadTag: 'Liquid = mL or L!',
      friendCatId: 'silvermist',
      friendMood: 'curious',
      friendTag: 'Not meters!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'counting',
      leadTag: 'Small drink → mL!',
      friendCatId: 'flamepaw',
      friendMood: 'cheer',
      friendTag: 'Big pool → L!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'curious',
      leadTag: '1g vs 1kg!',
    },
    {
      leadCatId: 'fernleaf',
      leadMood: 'cheer',
      leadTag: 'Bike = 10 kg!',
      friendCatId: 'dawnstar',
      friendMood: 'cheer',
      friendTag: '10 heavy books!',
    },
  ],
  money_change: [
    {
      leadCatId: 'flamepaw',
      leadMood: 'counting',
      leadTag: '25¢, 10¢, 5¢, 1¢!',
      friendCatId: 'silvermist',
      friendMood: 'curious',
      friendTag: 'Know each coin!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'counting',
      leadTag: '$1.29 + $0.39!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'cheer',
      leadTag: 'Count UP to $2!',
      friendCatId: 'silvermist',
      friendMood: 'cheer',
      friendTag: '32¢ change!',
    },
    {
      leadCatId: 'flamepaw',
      leadMood: 'cheer',
      leadTag: '65¢ + $1 = $1.65!',
      friendCatId: 'dawnstar',
      friendMood: 'cheer',
      friendTag: 'Count up to $5!',
    },
  ],
};

function AnimatedCatActor({
  catId,
  mood,
  tag,
  side,
  voiceActive,
}: {
  catId: string;
  mood: CatMood;
  tag: string;
  side: 'left' | 'right';
  voiceActive: boolean;
}) {
  const cat = CAT_BY_ID[catId] ?? CAT_COMPANIONS[0];

  const bodyAnim =
    mood === 'cheer'
      ? { y: [0, -11, 0], scale: [1, 1.05, 1] }
      : mood === 'alert'
        ? { rotate: [-4, 4, -4, 0], x: [-2, 2, -2, 0] }
        : mood === 'counting'
          ? { y: [0, -7, 0], rotate: [0, side === 'left' ? 3 : -3, 0] }
          : { y: [0, -4, 0], rotate: [side === 'left' ? -2 : 2, side === 'left' ? 3 : -3, side === 'left' ? -2 : 2] };

  const ringColor =
    mood === 'alert'
      ? 'border-[#F59E0B] ring-[#FEF3C7]'
      : mood === 'cheer'
        ? 'border-[#10B981] ring-[#D1FAE5]'
        : 'border-[#1F6F4A] ring-white/80';

  const pillColor =
    mood === 'alert'
      ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
      : mood === 'cheer'
        ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
        : 'bg-white border-[#C8D9C3] text-[#162B20]';

  return (
    <motion.div
      key={`${catId}_${mood}_${tag}`}
      initial={{ opacity: 0, scale: 0.78, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 240, damping: 18 }}
      className="flex flex-col items-center gap-1.5 shrink-0 select-none"
    >
      {/* Floating Cat Reaction Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 6, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className={`px-2.5 py-1 rounded-full border-2 text-[11px] sm:text-xs font-bold shadow-sm whitespace-nowrap ${pillColor}`}
      >
        {tag}
      </motion.div>

      {/* Living 3D Pixar Cat Portrait + Pointing Paw */}
      <div
        className={`relative flex items-end ${
          side === 'left' ? 'flex-row' : 'flex-row-reverse'
        }`}
      >
        <motion.div
          animate={bodyAnim}
          transition={{
            repeat: Infinity,
            duration: voiceActive ? 1.35 : 2.2,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          {/* Celebration Stars around the Cat's Ears */}
          {mood === 'cheer' && (
            <>
              <motion.span
                animate={{ scale: [0.7, 1.25, 0.7], opacity: [0.5, 1, 0.5], y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
                className="absolute -top-2.5 -left-2 text-[#F59E0B] pointer-events-none z-10"
              >
                <Sparkles className="w-5 h-5 fill-[#FDE047]" />
              </motion.span>
              <motion.span
                animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6], y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, delay: 0.4 }}
                className="absolute -top-2 -right-2 text-[#F59E0B] pointer-events-none z-10"
              >
                <Sparkles className="w-4 h-4 fill-[#FDE047]" />
              </motion.span>
            </>
          )}

          {/* 3D Cat Portrait Frame */}
          <div
            className={`w-20 h-20 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-[3px] ring-4 shadow-lg bg-[#1E3B2C] ${ringColor}`}
          >
            <img
              src={cat.image}
              alt={cat.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Cat Nameplate */}
          <div className="mt-1 text-center">
            <span className="inline-block px-2 py-0.5 rounded-md bg-[#12261C]/85 text-white text-[10px] font-bold tracking-wide shadow-xs">
              {cat.name}
            </span>
          </div>
        </motion.div>

        {/* Animated Fuzzy Cat Paw pointing toward the math props */}
        <div
          className={`hidden sm:block mb-5 ${
            side === 'left' ? '-ml-3' : '-mr-3'
          } z-10`}
        >
          <AnimatedCatPaw
            catId={cat.id}
            side={side}
            active={voiceActive || mood === 'counting' || mood === 'cheer'}
          />
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Circular 3D Cat Token that hops directly on number lines or rides down Rounding Hill!
 */
export function HoppingCatBadge({
  catId,
  size = 'md',
}: {
  catId: string;
  size?: 'sm' | 'md';
}) {
  const cat = CAT_BY_ID[catId] ?? CAT_COMPANIONS[0];
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  return (
    <div
      className={`${dim} rounded-full overflow-hidden border-2 border-white ring-2 ring-[#F59E0B] shadow-md bg-[#1B3527]`}
    >
      <img
        src={cat.image}
        alt={cat.name}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

/**
 * Sunlit Warrior Cats Woodland Stage Backdrop wrapping the entire cartoon canvas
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
      {/* Main Interactive Woodland Stage Layout: Cat Actors + Math Props Together! */}
      <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4">
        {/* Left Lead 3D Warrior Cat Actor (desktop side-by-side) */}
        <div className="hidden md:flex items-center justify-center">
          <AnimatedCatActor
            catId={beat.leadCatId}
            mood={beat.leadMood}
            tag={beat.leadTag}
            side="left"
            voiceActive={voiceActive}
          />
        </div>

        {/* Center Sunlit Mossy Stone Math Board */}
        <div className="flex-1 w-full bg-white/92 backdrop-blur-sm border-2 border-[#C7DBC1] rounded-3xl shadow-md px-3 sm:px-5 py-4 min-h-[245px] flex items-center justify-center relative">
          {children}
        </div>

        {/* Right Friend 3D Warrior Cat Actor (desktop side-by-side when scene has a duo!) */}
        {beat.friendCatId && (
          <div className="hidden md:flex items-center justify-center">
            <AnimatedCatActor
              catId={beat.friendCatId}
              mood={beat.friendMood ?? 'cheer'}
              tag={beat.friendTag ?? 'Yay!'}
              side="right"
              voiceActive={voiceActive}
            />
          </div>
        )}

        {/* Mobile / Compact Row so the 3D Warrior Cats ALWAYS appear inside the animation on phones too */}
        <div className="flex md:hidden items-center justify-center gap-5 pt-1">
          <AnimatedCatActor
            catId={beat.leadCatId}
            mood={beat.leadMood}
            tag={beat.leadTag}
            side="left"
            voiceActive={voiceActive}
          />
          {beat.friendCatId && (
            <AnimatedCatActor
              catId={beat.friendCatId}
              mood={beat.friendMood ?? 'cheer'}
              tag={beat.friendTag ?? 'Yay!'}
              side="right"
              voiceActive={voiceActive}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Dreamy sunlit forest backdrop + floating golden fireflies for ConceptVideoPlayer
 */
export function ForestCartoonBackdrop() {
  const fireflies = [
    { left: '8%', top: '16%', delay: 0, dur: 3.4 },
    { left: '22%', top: '72%', delay: 0.9, dur: 4.1 },
    { left: '84%', top: '20%', delay: 0.4, dur: 3.7 },
    { left: '92%', top: '65%', delay: 1.3, dur: 4.4 },
    { left: '52%', top: '10%', delay: 0.7, dur: 3.9 },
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
      {/* Warm Sunbeam & Moss Gradient Veil for Crisp Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#EBF6E6]/78 via-[#F6FBF1]/72 to-[#E5F2DF]/86" />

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
