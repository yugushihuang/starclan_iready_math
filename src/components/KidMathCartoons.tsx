import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { SkillId } from '../types';
import { StackedFraction } from './MathVisuals';
import {
  CartoonEstimateRound,
  CartoonFractionAdvanced,
  CartoonGeometryShapes,
  CartoonLinePlots,
  CartoonMeasurementUnits,
  CartoonMoneyChange,
} from './KidMathCartoonsExtra';
import { HoppingCatBadge, WoodlandCinemaStage } from './CartoonCatActors';

/* ============================================================================
   CUTE HAND-CRAFTED SVG PROPS FOR 7-YEAR-OLD STORYBOOK ANIMATIONS
   ============================================================================ */

function CuteCarrot({ className = 'w-5 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 40" className={className} aria-hidden="true">
      {/* Leafy green sprout */}
      <path
        d="M14 11 C11 5 7 4 6 7 C8 8 11 9 13 12"
        fill="#22C55E"
        stroke="#15803D"
        strokeWidth="1.4"
      />
      <path
        d="M14 11 C14 4 14 2 16 4 C16 7 15 9 14 12"
        fill="#4ADE80"
        stroke="#15803D"
        strokeWidth="1.4"
      />
      <path
        d="M14 11 C17 5 21 4 22 7 C20 8 17 9 15 12"
        fill="#22C55E"
        stroke="#15803D"
        strokeWidth="1.4"
      />
      {/* Plump orange carrot body */}
      <path
        d="M8 13 C8 10 20 10 20 13 L16 36 C15 39 13 39 12 36 Z"
        fill="#FB923C"
        stroke="#C2410C"
        strokeWidth="1.8"
      />
      {/* Subtle ridge lines */}
      <line x1="10.5" y1="18" x2="14" y2="18" stroke="#EA580C" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="13" y1="24" x2="17" y2="24" stroke="#EA580C" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="11.5" y1="30" x2="14.5" y2="30" stroke="#EA580C" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function CuteHandLens({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="15" cy="15" r="9.5" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.6" />
      <circle cx="12" cy="12" r="2.5" fill="#FFFFFF" opacity="0.85" />
      <line x1="22" y1="22" x2="31" y2="31" stroke="#78350F" strokeWidth="4.2" strokeLinecap="round" />
    </svg>
  );
}

function CuteCrackerPouch({
  label,
  countText,
  accent = 'emerald',
}: {
  label: string;
  countText?: string;
  accent?: 'emerald' | 'amber';
}) {
  const fill = accent === 'emerald' ? '#ECFDF5' : '#FEF3C7';
  const stroke = accent === 'emerald' ? '#059669' : '#D97706';
  const textCol = accent === 'emerald' ? '#065F46' : '#92400E';

  return (
    <div
      className="w-15 sm:w-16 rounded-xl border-2 px-1.5 py-2 flex flex-col items-center justify-center shadow-xs relative"
      style={{ backgroundColor: fill, borderColor: stroke }}
    >
      {/* Cute crimped pouch top */}
      <div
        className="w-9 h-1 rounded-full mb-1 opacity-45"
        style={{ backgroundColor: stroke }}
      />
      {/* Tiny biscuit grid graphic */}
      <div className="grid grid-cols-2 gap-0.5 mb-1">
        {[0, 1, 2, 3].map((dot) => (
          <span
            key={dot}
            className="w-2 h-2 rounded-[2px] bg-[#F59E0B] border border-[#B45309]/40"
          />
        ))}
      </div>
      <span
        className="font-math text-xs sm:text-sm font-bold leading-none"
        style={{ color: textCol }}
      >
        {label}
      </span>
      {countText && (
        <span className="text-[10px] font-semibold text-[#4A6154] mt-0.5 tabular-nums">
          {countText}
        </span>
      )}
    </div>
  );
}

function CuteGoldCoin({ label = '$8' }: { label?: string }) {
  return (
    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FDE047] border-[3px] border-[#CA8A04] shadow-sm flex items-center justify-center relative">
      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-dashed border-[#A16207]/60 flex items-center justify-center font-math text-sm sm:text-base font-bold text-[#713F12]">
        {label}
      </div>
    </div>
  );
}

function CuteGlassJar({
  amount,
  title,
  color,
}: {
  amount: string;
  title: string;
  color: 'green' | 'gold';
}) {
  const isGreen = color === 'green';
  return (
    <div className="flex flex-col items-center">
      {/* Lid */}
      <div className="w-20 h-3.5 rounded-t-md bg-[#92400E] border-2 border-[#78350F]" />
      {/* Jar Body */}
      <div
        className={`w-28 sm:w-32 h-28 sm:h-32 rounded-b-3xl rounded-t-xl border-[3px] flex flex-col items-center justify-center p-2 relative overflow-hidden shadow-xs ${
          isGreen
            ? 'bg-[#ECFDF5] border-[#059669]'
            : 'bg-[#FFFBEB] border-[#D97706]'
        }`}
      >
        {/* Stacked coins glow inside bottom of jar */}
        <div
          className={`absolute bottom-0 inset-x-0 h-11 opacity-30 ${
            isGreen ? 'bg-[#34D399]' : 'bg-[#FBBF24]'
          }`}
        />
        <span className="relative text-[11px] font-bold text-[#4A6154]">
          {title}
        </span>
        <span
          className={`relative font-math text-2xl sm:text-3xl font-bold mt-0.5 ${
            isGreen ? 'text-[#065F46]' : 'text-[#92400E]'
          }`}
        >
          {amount}
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
   CARTOON 1: MISSING-FACTOR EQUATIONS (Boxes Pop Open -> 8 Pouches -> Count by 10s!)
   ============================================================================ */

function CartoonMultiEquation({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_me0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-xl"
        >
          <motion.div
            initial={{ scale: 0.85, y: -8 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring' }}
            className="px-4 py-1.5 rounded-full bg-[#FEF3C7] border-2 border-[#F59E0B] font-math text-sm sm:text-base font-bold text-[#92400E]"
          >
            80 Yummy Crackers in Total!
          </motion.div>

          <div className="flex items-center justify-center gap-6 sm:gap-10">
            {[1, 2].map((box) => (
              <motion.div
                key={box}
                initial={{ y: 24, opacity: 0, scale: 0.85 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: box * 0.3, type: 'spring', stiffness: 220 }}
                className="flex flex-col items-center"
              >
                {/* Box Lid */}
                <motion.div
                  animate={{ rotate: box === 1 ? [-4, 0, -4] : [4, 0, 4] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                  className="w-36 h-4 rounded-t-lg bg-[#D97706] border-2 border-[#92400E]"
                />
                {/* Box Front */}
                <div className="w-36 bg-[#FEF3C7] border-2 border-t-0 border-[#92400E] rounded-b-xl p-3 flex flex-col items-center gap-2 shadow-sm">
                  <span className="text-xs font-bold text-[#78350F]">
                    Box #{box}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[1, 2, 3, 4].map((p) => (
                      <div
                        key={p}
                        className="w-11 h-9 rounded-lg bg-white border-2 border-[#F59E0B] flex items-center justify-center font-math text-sm font-bold text-[#B45309]"
                      >
                        ?
                      </div>
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#92400E]">
                    4 little pouches
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_me1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-xl"
        >
          <div className="text-sm font-bold text-[#1F6F4A]">
            Pouches hopping out of BOTH boxes! Count them:
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-lg">
            {Array.from({ length: 8 }, (_, idx) => (
              <motion.div
                key={idx}
                initial={{ y: -35, scale: 0.4, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.22, type: 'spring', stiffness: 260 }}
              >
                <CuteCrackerPouch
                  label={`#${idx + 1}`}
                  accent={idx < 4 ? 'emerald' : 'amber'}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.9, type: 'spring' }}
            className="font-math text-lg sm:text-2xl font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-5 py-2 rounded-xl"
          >
            4 × 2 = 8 pouches! (Multiply!)
          </motion.div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_me2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-xl"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Count by 10s with me to reach 80!
          </div>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {Array.from({ length: 8 }, (_, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0.7, y: 12, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.28, type: 'spring', stiffness: 260 }}
              >
                <CuteCrackerPouch
                  label="10"
                  countText={`→ ${(idx + 1) * 10}`}
                  accent="emerald"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.3, type: 'spring' }}
            className="font-math text-lg sm:text-xl font-bold text-[#162B20] bg-[#FEF3C7] border-2 border-[#F59E0B] px-5 py-2 rounded-xl"
          >
            8 pouches × <span className="text-[#1F6F4A]">10</span> = 80 crackers!
          </motion.div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_me3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg"
        >
          <motion.div
            initial={{ x: -16, opacity: 0 }}
            animate={{ x: 0, opacity: 0.78 }}
            className="p-4 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center space-y-1.5"
          >
            <div className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626]">
              <X className="w-4 h-4 stroke-[3]" /> Silly Trap!
            </div>
            <div className="font-math text-xl font-bold text-[#991B1B] line-through">
              4 ÷ 2 × ? = 80
            </div>
            <p className="text-xs text-[#991B1B]">
              4 ÷ 2 makes only 2 pouches — no way!
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 16, scale: 0.88, opacity: 0 }}
            animate={{ x: 0, scale: 1, opacity: 1 }}
            transition={{ delay: 0.35, type: 'spring' }}
            className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center space-y-1.5 shadow-sm"
          >
            <div className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]">
              <Check className="w-4 h-4 stroke-[3]" /> Right Answer!
            </div>
            <div className="font-math text-xl font-bold text-[#065F46]">
              4 × 2 × ? = 80
            </div>
            <p className="text-xs font-bold text-[#047857]">
              10 crackers in each package!
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 2: MULTIPLICATION PATTERNS (Real Growing Square Tiles with L-Rims!)
   ============================================================================ */

function GrowingSquareGrid({
  size,
  highlightRim,
  tileSize = 'w-6 h-6 sm:w-7 sm:h-7',
}: {
  size: number;
  highlightRim: boolean;
  tileSize?: string;
}) {
  const cells = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const isRim = r === size - 1 || c === size - 1;
      cells.push({ r, c, isRim });
    }
  }
  return (
    <div
      className="grid gap-1 p-1.5 bg-white border-2 border-[#D8E0D5] rounded-xl shadow-xs"
      style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
    >
      {cells.map((cell, i) => (
        <motion.div
          key={`${size}_${cell.r}_${cell.c}`}
          initial={cell.isRim && highlightRim ? { scale: 0, rotate: -10 } : { scale: 1 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={
            cell.isRim && highlightRim
              ? { delay: 0.25 + (cell.r + cell.c) * 0.08, type: 'spring', stiffness: 280 }
              : { duration: 0.2 }
          }
          className={`${tileSize} rounded-[5px] border flex items-center justify-center text-[10px] font-bold ${
            cell.isRim && highlightRim
              ? 'bg-[#FDE047] border-[#CA8A04] text-[#713F12]'
              : 'bg-[#A7F3D0] border-[#059669] text-[#065F46]'
          }`}
        >
          {cell.isRim && highlightRim ? '+' : ''}
        </motion.div>
      ))}
    </div>
  );
}

function CartoonMultPattern({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_mp0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Watch 1 square grow by adding a golden L-rim of 3 tiles!
          </div>
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            <div className="flex flex-col items-center gap-1.5">
              <GrowingSquareGrid size={1} highlightRim={false} tileSize="w-9 h-9" />
              <span className="font-math text-sm font-bold text-[#065F46]">
                1×1 = 1
              </span>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
              className="px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#D97706] font-math text-base font-bold text-[#92400E]"
            >
              +3 →
            </motion.div>

            <div className="flex flex-col items-center gap-1.5">
              <GrowingSquareGrid size={2} highlightRim tileSize="w-9 h-9" />
              <span className="font-math text-sm font-bold text-[#92400E]">
                2×2 = 4!
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_mp1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3 w-full"
        >
          <div className="text-xs sm:text-sm font-bold text-[#162B20]">
            Count the yellow L-rim tiles added each time:
          </div>
          <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-6">
            <div className="flex flex-col items-center gap-1">
              <span className="font-math text-xs font-bold text-[#B45309] bg-[#FEF3C7] px-2 py-0.5 rounded-full">
                +5 tiles
              </span>
              <GrowingSquareGrid size={3} highlightRim tileSize="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="font-math text-xs font-bold text-[#162B20]">9</span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="font-math text-xs font-bold text-[#B45309] bg-[#FEF3C7] px-2 py-0.5 rounded-full">
                +7 tiles
              </span>
              <GrowingSquareGrid size={4} highlightRim tileSize="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-math text-xs font-bold text-[#162B20]">16</span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="font-math text-xs font-bold text-[#B45309] bg-[#FEF3C7] px-2 py-0.5 rounded-full">
                +9 tiles
              </span>
              <GrowingSquareGrid size={5} highlightRim tileSize="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="font-math text-xs font-bold text-[#162B20]">25</span>
            </div>
          </div>
          <div className="font-math text-sm font-bold text-[#92400E]">
            Golden rims: +3 → +5 → +7 → +9 (each rim adds 2 more!)
          </div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_mp2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <div className="flex flex-col items-center gap-1.5">
            <GrowingSquareGrid size={6} highlightRim tileSize="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs font-semibold text-[#4A6154]">
              25 green + 11 yellow rim tiles!
            </span>
          </div>

          <div className="space-y-2.5 text-center sm:text-left">
            <div className="font-math text-sm font-bold text-[#B45309]">
              +3, +5, +7, +9 → NEXT IS +11!
            </div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
              className="font-math text-2xl sm:text-3xl font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-5 py-2.5 rounded-2xl"
            >
              25 + 11 = 36
            </motion.div>
            <div className="text-xs font-semibold text-[#4A6154]">
              Matches 6 × 6 = 36 perfectly!
            </div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_mp3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-lg"
        >
          <div className="flex items-center justify-center gap-2 flex-wrap font-math text-sm font-bold">
            {[1, 4, 9, 16, 25].map((n, i) => (
              <React.Fragment key={n}>
                <span className="w-10 h-10 rounded-xl bg-white border-2 border-[#D8E0D5] flex items-center justify-center text-[#162B20]">
                  {n}
                </span>
                {i < 4 && (
                  <span className="text-[#D97706]">+{[3, 5, 7, 9][i]}</span>
                )}
              </React.Fragment>
            ))}
            <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E]">
              +11 → 36!
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center opacity-75">
              <div className="text-xs font-bold text-[#DC2626]">✗ Too Giant!</div>
              <div className="font-math text-xl font-bold text-[#991B1B] line-through">
                25 × 6
              </div>
              <div className="text-[11px] text-[#991B1B]">150 tiles!</div>
            </div>
            <motion.div
              initial={{ scale: 0.88 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.3 }}
              className="p-3.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center"
            >
              <div className="text-xs font-bold text-[#059669]">✓ Pick This!</div>
              <div className="font-math text-xl font-bold text-[#065F46]">
                25 + 11
              </div>
              <div className="text-[11px] font-bold text-[#047857]">= 36 tiles!</div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 3: TWO-STEP SAVE & ADD (Real Glass Jars + Dropping $8 Gold Coins!)
   ============================================================================ */

function CartoonTwoStepSave({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_ts0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center justify-center gap-6 sm:gap-10"
        >
          <motion.div
            initial={{ scale: 0.75, y: 18 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring' }}
          >
            <CuteGlassJar amount="$24" title="Already Saved" color="green" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="text-left space-y-2 max-w-[200px]"
          >
            <div className="text-sm font-bold text-[#162B20]">
              Keep this green jar safe!
            </div>
            <p className="text-xs text-[#4A6154] leading-relaxed">
              Eduardo ALREADY has $24 inside. Next he saves $8 every week for 5 weeks!
            </p>
          </motion.div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_ts1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-xl"
        >
          <div className="text-sm font-bold text-[#92400E]">
            Clink! Drop $8 each week for 5 weeks:
          </div>

          <div className="flex items-center justify-center gap-2.5 sm:gap-4 flex-wrap">
            {[1, 2, 3, 4, 5].map((wk) => (
              <motion.div
                key={wk}
                initial={{ y: -48, opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: wk * 0.34, type: 'spring', stiffness: 260 }}
                className="flex flex-col items-center gap-1"
              >
                <span className="text-[11px] font-bold text-[#4A6154]">
                  Week {wk}
                </span>
                <CuteGoldCoin label="$8" />
                <span className="font-math text-xs font-bold text-[#B45309] tabular-nums">
                  ${wk * 8}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.0, type: 'spring' }}
            className="font-math text-base sm:text-lg font-bold text-[#92400E] bg-[#FEF3C7] border-2 border-[#F59E0B] px-4 py-1.5 rounded-xl"
          >
            New Gold Jar = $8 × 5 = $40! (Wait—don’t stop yet!)
          </motion.div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_ts2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-5 flex-wrap">
            <motion.div
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring' }}
            >
              <CuteGlassJar amount="$24" title="Old Jar" color="green" />
            </motion.div>

            <span className="font-math text-3xl font-bold text-[#162B20]">+</span>

            <motion.div
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              <CuteGlassJar amount="$40" title="5 New Weeks" color="gold" />
            </motion.div>

            <span className="font-math text-3xl font-bold text-[#162B20]">=</span>

            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.85, type: 'spring', stiffness: 250 }}
              className="px-6 py-5 rounded-2xl bg-[#ECFDF5] border-[3px] border-[#059669] text-center shadow-sm"
            >
              <div className="text-xs font-bold text-[#047857]">All Together!</div>
              <div className="font-math text-3xl sm:text-4xl font-bold text-[#065F46] mt-0.5">
                $64
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_ts3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-3 gap-3 w-full max-w-lg"
        >
          <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center opacity-75">
            <div className="text-xs font-bold text-[#DC2626]">✗ Forgot Old Jar</div>
            <div className="font-math text-2xl font-bold text-[#991B1B] line-through mt-1">
              $40
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center opacity-75">
            <div className="text-xs font-bold text-[#DC2626]">✗ Wrong Order</div>
            <div className="font-math text-2xl font-bold text-[#991B1B] line-through mt-1">
              $160
            </div>
          </div>
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.3 }}
            className="p-3.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center"
          >
            <div className="text-xs font-bold text-[#059669]">✓ Both Jars!</div>
            <div className="font-math text-2xl font-bold text-[#065F46] mt-1">
              $64
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 4: TWO-STEP NEED & PACK (32-Slot Tray with 24 Lenses + 1 Pack of 8!)
   ============================================================================ */

function CartoonTwoStepPack({ sceneIdx }: { sceneIdx: number }) {
  const showEmptyHighlight = sceneIdx >= 1;
  const fillEmptyRow = sceneIdx >= 2;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-3.5">
      {sceneIdx < 3 ? (
        <motion.div
          key={`c_tp_${sceneIdx}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3 w-full max-w-xl"
        >
          <div className="text-xs sm:text-sm font-bold text-[#162B20]">
            {sceneIdx === 0 && '32-slot lens tray: 3 rows (24) are ALREADY full!'}
            {sceneIdx === 1 && 'Look at the bottom row: only 8 empty dotted spots!'}
            {sceneIdx === 2 && 'Pop! 1 yellow pack of 8 fills ALL 8 empty spots!'}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* 4 rows × 8 slots tray = 32 real slots! */}
            <div className="p-3 rounded-2xl bg-white border-2 border-[#D8E0D5] space-y-1.5 shadow-xs">
              {[0, 1, 2, 3].map((row) => {
                const isLastRow = row === 3;
                return (
                  <div key={row} className="flex items-center gap-1.5">
                    <span className="font-math text-[10px] font-bold text-[#4A6154] w-9 text-right">
                      {isLastRow ? (fillEmptyRow ? '+8' : 'Empty') : `${(row + 1) * 8}`}
                    </span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 8 }, (_, col) => {
                        if (!isLastRow) {
                          return (
                            <div
                              key={col}
                              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center"
                            >
                              <CuteHandLens className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                          );
                        }
                        return (
                          <div
                            key={col}
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center ${
                              fillEmptyRow
                                ? 'bg-[#FEF3C7] border-2 border-[#D97706]'
                                : showEmptyHighlight
                                  ? 'bg-[#FFFBEB] border-2 border-dashed border-[#D97706]'
                                  : 'bg-[#F8FAFC] border border-dashed border-[#CBD5E1]'
                            }`}
                          >
                            {fillEmptyRow ? (
                              <motion.div
                                initial={{ scale: 0, y: -16 }}
                                animate={{ scale: 1, y: 0 }}
                                transition={{ delay: col * 0.12, type: 'spring', stiffness: 280 }}
                              >
                                <CuteHandLens className="w-5 h-5 sm:w-6 sm:h-6" />
                              </motion.div>
                            ) : (
                              <span className="font-math text-[10px] font-bold text-[#D97706]">
                                {showEmptyHighlight ? col + 1 : ''}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {sceneIdx === 2 && (
              <motion.div
                initial={{ x: 40, scale: 0.7, opacity: 0 }}
                animate={{ x: 0, scale: 1, opacity: 1 }}
                transition={{ type: 'spring' }}
                className="px-4 py-3.5 rounded-2xl bg-[#F5B041] border-2 border-[#78350F] text-center shadow-sm"
              >
                <div className="text-xs font-bold text-[#451A03]">1 Pack</div>
                <div className="font-math text-lg font-bold text-[#451A03]">
                  Qty 8
                </div>
                <div className="text-[11px] font-bold text-[#78350F] mt-0.5">
                  8 ÷ 8 = 1!
                </div>
              </motion.div>
            )}
          </div>

          {sceneIdx === 1 && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-math text-base font-bold text-[#92400E] bg-[#FEF3C7] border border-[#F59E0B] px-4 py-1.5 rounded-xl"
            >
              32 − 24 = 8 empty spots left!
            </motion.div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="c_tp3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-3 gap-3 w-full max-w-lg"
        >
          <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center opacity-75">
            <div className="text-xs font-bold text-[#DC2626]">✗ Lenses, Not Packs</div>
            <div className="font-math text-2xl font-bold text-[#991B1B] line-through mt-1">
              8
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center opacity-75">
            <div className="text-xs font-bold text-[#DC2626]">✗ Forgot 24 Owned</div>
            <div className="font-math text-2xl font-bold text-[#991B1B] line-through mt-1">
              4
            </div>
          </div>
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.3 }}
            className="p-3.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center"
          >
            <div className="text-xs font-bold text-[#059669]">✓ Just 1 Pack!</div>
            <div className="font-math text-2xl font-bold text-[#065F46] mt-1">
              1
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 5: DIVISION LEFTOVERS (Real Orange Baby Carrots on 6 Plates + 5 Wiggling Leftovers!)
   ============================================================================ */

function CartoonRemainderShare({ sceneIdx }: { sceneIdx: number }) {
  const showDealt = sceneIdx >= 1;
  const showLeftovers = sceneIdx >= 2;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-3.5">
      {sceneIdx < 3 ? (
        <motion.div
          key={`c_rs_${sceneIdx}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5 w-full max-w-xl"
        >
          {/* 6 Cute Plates with REAL visual mini carrots inside! */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {[1, 2, 3, 4, 5, 6].map((plate) => (
              <motion.div
                key={plate}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: plate * 0.08, type: 'spring' }}
                className="w-20 h-20 sm:w-22 sm:h-22 rounded-full bg-white border-[3px] border-[#E0A996] shadow-xs flex flex-col items-center justify-center p-1.5 relative"
              >
                <div className="w-full h-full rounded-full border border-dashed border-[#E8C0B2] flex flex-col items-center justify-center">
                  {showDealt ? (
                    <>
                      <motion.div
                        initial={{ scale: 0, y: 14 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ delay: 0.2 + plate * 0.12, type: 'spring' }}
                        className="flex flex-wrap items-center justify-center gap-0.5 max-w-[52px]"
                      >
                        {[0, 1, 2, 3, 4, 5, 6].map((c) => (
                          <span
                            key={c}
                            className="w-2 h-3.5 rounded-full bg-[#FB923C] border border-[#C2410C]/60 inline-block"
                          />
                        ))}
                      </motion.div>
                      <span className="font-math text-xs font-bold text-[#1F6F4A] mt-0.5">
                        7
                      </span>
                    </>
                  ) : (
                    <span className="text-xs font-semibold text-[#94A39B]">
                      Plate {plate}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Area: Bag OR 5 Wiggling Leftover Carrots! */}
          {!showLeftovers ? (
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-[#1F4E35] text-white shadow-xs">
              <CuteCarrot className="w-6 h-8" />
              <div className="text-left">
                <div className="font-math text-base font-bold">
                  {showDealt ? '6 × 7 = 42 carrots on plates!' : '47 Baby Carrots in Bag'}
                </div>
                <div className="text-[11px] text-[#D1FAE5]">
                  {showDealt ? 'Now let’s peek inside the bag for leftovers...' : 'Share equally on 6 plates!'}
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring' }}
              className="px-5 py-3 rounded-2xl bg-[#FFFBEB] border-[3px] border-[#F59E0B] flex flex-col items-center gap-2 shadow-sm"
            >
              <div className="text-xs font-bold text-[#92400E]">
                Count the LEFT OVER carrots outside the plates:
              </div>
              <div className="flex items-center justify-center gap-3">
                {[1, 2, 3, 4, 5].map((num) => (
                  <motion.div
                    key={num}
                    initial={{ y: -24, scale: 0, opacity: 0 }}
                    animate={{ y: [0, -5, 0], scale: 1, opacity: 1 }}
                    transition={{
                      scale: { delay: num * 0.22, type: 'spring' },
                      opacity: { delay: num * 0.22 },
                      y: { delay: 1.2 + num * 0.1, repeat: Infinity, duration: 1.4 },
                    }}
                    className="flex flex-col items-center"
                  >
                    <CuteCarrot className="w-6 h-9" />
                    <span className="font-math text-xs font-bold text-[#B45309]">
                      {num}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="font-math text-sm font-bold text-[#B45309]">
                47 − 42 = 5 LEFT OVER!
              </div>
            </motion.div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="c_rs3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-2 gap-4 w-full max-w-md"
        >
          <div className="p-4 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center opacity-75 space-y-1">
            <div className="text-xs font-bold text-[#DC2626]">✗ On Each Plate</div>
            <div className="font-math text-3xl font-bold text-[#991B1B] line-through">
              7
            </div>
            <div className="text-xs text-[#991B1B]">Not the leftover!</div>
          </div>
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.3 }}
            className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center space-y-1"
          >
            <div className="text-xs font-bold text-[#059669]">✓ Left Over!</div>
            <div className="font-math text-3xl font-bold text-[#065F46]">
              5
            </div>
            <div className="text-xs font-bold text-[#047857]">5 outside the plates!</div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 6: FRACTIONS = WHOLE NUMBERS (Cat River Stepping-Stones + Snapping Half-Pies!)
   ============================================================================ */

function HalfPiePair({ delay, index }: { delay: number; index: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center justify-center h-14 w-16 relative">
        {/* Left Half Pie sliding right */}
        <motion.svg
          viewBox="0 0 28 56"
          className="w-7 h-14"
          initial={{ x: -12, opacity: 0 }}
          animate={{ x: 0.5, opacity: 1 }}
          transition={{ delay, type: 'spring', stiffness: 200 }}
        >
          <path
            d="M 27 3 A 25 25 0 0 0 27 53 Z"
            fill="#FDE047"
            stroke="#CA8A04"
            strokeWidth="2.5"
          />
          <text x="15" y="32" textAnchor="middle" fill="#713F12" fontSize="11" fontWeight="700">
            1/2
          </text>
        </motion.svg>
        {/* Right Half Pie sliding left to SNAP into 1 Whole Pie! */}
        <motion.svg
          viewBox="0 0 28 56"
          className="w-7 h-14"
          initial={{ x: 12, opacity: 0 }}
          animate={{ x: -0.5, opacity: 1 }}
          transition={{ delay: delay + 0.15, type: 'spring', stiffness: 200 }}
        >
          <path
            d="M 1 3 A 25 25 0 0 1 1 53 Z"
            fill="#FBBF24"
            stroke="#CA8A04"
            strokeWidth="2.5"
          />
          <text x="13" y="32" textAnchor="middle" fill="#713F12" fontSize="11" fontWeight="700">
            1/2
          </text>
        </motion.svg>
      </div>
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.4, type: 'spring' }}
        className="font-math text-xs font-bold text-[#065F46] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded-full"
      >
        Whole #{index}
      </motion.span>
    </div>
  );
}

function TinyTwoEighthsPie() {
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16 mx-auto" aria-hidden="true">
      {/* Empty outline of 1 whole pie */}
      <circle cx="32" cy="32" r="26" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 3" />
      {/* Only 2 out of 8 slices (quarter circle = 90 deg) filled! */}
      <path
        d="M 32 32 L 32 6 A 26 26 0 0 1 58 32 Z"
        fill="#FCA5A5"
        stroke="#DC2626"
        strokeWidth="2"
      />
      {/* Divider line splitting the 2/8 slices */}
      <line x1="32" y1="32" x2="50.4" y2="13.6" stroke="#DC2626" strokeWidth="1.8" />
    </svg>
  );
}

function CartoonFractionWhole({ sceneIdx }: { sceneIdx: number }) {
  const ticks = Array.from({ length: 13 }, (_, i) => i);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-3.5">
      {(sceneIdx === 0 || sceneIdx === 1) && (
        <motion.div
          key={`c_fw_${sceneIdx}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-2 w-full max-w-xl"
        >
          <div className="text-xs sm:text-sm font-bold text-[#162B20]">
            {sceneIdx === 0
              ? 'Hop across 4 river stones to reach 1 BIG whole stone!'
              : '3 giant cat leaps across the river → land right on 12/4!'}
          </div>

          {/* Woodland River Strip with Stepping Stones */}
          <div className="w-full rounded-2xl bg-[#E0F2FE] border-2 border-[#7DD3FC] px-4 pt-9 pb-5 relative overflow-hidden">
            {/* Animated Bouncy Cat-Hop Arches */}
            <svg
              viewBox="0 0 600 54"
              className="w-full h-11 overflow-visible"
              aria-hidden="true"
            >
              {(sceneIdx === 0 ? [0] : [0, 1, 2]).map((hop) => {
                const x1 = (hop * 4 * 600) / 12;
                const x2 = ((hop + 1) * 4 * 600) / 12;
                const mid = (x1 + x2) / 2;
                return (
                  <g key={hop}>
                    <motion.path
                      d={`M ${x1} 50 Q ${mid} 2 ${x2} 50`}
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: hop * 0.65, duration: 0.55 }}
                    />
                    <motion.text
                      x={mid}
                      y="16"
                      textAnchor="middle"
                      fill="#92400E"
                      fontSize="13"
                      fontWeight="800"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: hop * 0.65 + 0.35 }}
                    >
                      Whole {hop + 1}!
                    </motion.text>
                  </g>
                );
              })}
            </svg>

            {/* River Line + Stepping Stones + Leaping Silvermist Cat! */}
            <div className="relative h-1 bg-[#0284C7]/40 rounded-full w-full">
              {/* Silvermist literally hopping across the river stones! */}
              <motion.div
                key={`cat_hop_${sceneIdx}`}
                initial={{ left: '0%', y: -40 }}
                animate={
                  sceneIdx === 0
                    ? { left: ['0%', '16.6%', '33.3%'], y: [-40, -68, -42] }
                    : {
                        left: ['0%', '16.6%', '33.3%', '50%', '66.6%', '83.3%', '98%'],
                        y: [-40, -68, -42, -68, -42, -68, -42],
                      }
                }
                transition={{
                  duration: sceneIdx === 0 ? 0.9 : 2.1,
                  ease: 'easeInOut',
                }}
                className="absolute top-0 -translate-x-1/2 z-20 pointer-events-none"
              >
                <HoppingCatBadge catId="silverstream" size="sm" />
              </motion.div>
              {ticks.map((n) => {
                const leftPct = (n / 12) * 100;
                const isWhole = n > 0 && n % 4 === 0;
                const isTarget =
                  (sceneIdx === 0 && n === 4) || (sceneIdx === 1 && n === 12);

                return (
                  <div
                    key={n}
                    style={{ left: `${leftPct}%` }}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                  >
                    {/* Stepping Stone Circle */}
                    <div
                      className={`rounded-full border-2 flex items-center justify-center ${
                        isTarget
                          ? 'w-7 h-7 bg-[#059669] border-white text-white shadow-md'
                          : isWhole
                            ? 'w-5 h-5 bg-[#FDE047] border-[#CA8A04]'
                            : 'w-3 h-3 bg-white border-[#0284C7]'
                      }`}
                    >
                      {isTarget && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>

                    {/* Fraction Label Underneath */}
                    <div className="mt-2">
                      {n === 0 ? (
                        <span className="font-math text-xs font-bold text-[#0C4A6E]">0</span>
                      ) : (
                        <StackedFraction
                          fraction={{ numerator: n, denominator: 4 }}
                          size="sm"
                          className={
                            isTarget
                              ? 'text-[#059669] font-bold'
                              : isWhole
                                ? 'text-[#92400E] font-bold'
                                : 'text-[#0369A1]'
                          }
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="h-10" />
          </div>

          {sceneIdx === 1 && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.9, type: 'spring' }}
              className="font-math text-sm sm:text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl"
            >
              Super Fast Trick: 3 × 4 = 12 → Tap 12/4!
            </motion.div>
          )}
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_fw2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-xl"
        >
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-2xl bg-[#FFFBEB] border-2 border-[#D97706]">
              <StackedFraction
                fraction={{ numerator: 8, denominator: 2 }}
                size="lg"
                className="text-[#92400E] text-2xl"
              />
            </div>
            <span className="font-math text-xl font-bold text-[#4A6154]">=</span>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.35, type: 'spring' }}
              className="font-math text-2xl sm:text-3xl font-bold text-[#065F46]"
            >
              8 ÷ 2 = 4 Pies!
            </motion.div>
          </div>

          {/* 8 Half-Pies Physically Snapping Together into 4 Whole Pies! */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
            {[1, 2, 3, 4].map((idx) => (
              <HalfPiePair key={idx} index={idx} delay={0.45 + idx * 0.35} />
            ))}
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_fw3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-2 gap-4 w-full max-w-md"
        >
          <div className="p-4 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center space-y-2">
            <div className="text-xs font-bold text-[#DC2626]">
              ✗ 2/8 is NOT even 1 pie!
            </div>
            <TinyTwoEighthsPie />
            <div className="text-xs font-semibold text-[#991B1B]">
              Small top = tiny piece (&lt; 1)!
            </div>
          </div>
          <motion.div
            initial={{ scale: 0.88 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.3 }}
            className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center flex flex-col items-center justify-center space-y-2"
          >
            <div className="text-xs font-bold text-[#059669]">
              ✓ Big Top ÷ Bottom!
            </div>
            <div className="flex items-center justify-center gap-5 text-[#065F46]">
              <StackedFraction fraction={{ numerator: 8, denominator: 2 }} size="lg" />
              <StackedFraction fraction={{ numerator: 12, denominator: 4 }} size="lg" />
            </div>
            <div className="text-xs font-bold text-[#047857]">
              8 ÷ 2 = 4 · 12 ÷ 4 = 3!
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export function KidMathCartoonStage({
  skillId,
  sceneIdx,
  voiceActive = false,
}: {
  skillId: SkillId;
  sceneIdx: number;
  voiceActive?: boolean;
}) {
  return (
    <WoodlandCinemaStage
      skillId={skillId}
      sceneIdx={sceneIdx}
      voiceActive={voiceActive}
    >
      <AnimatePresence mode="wait">
        {skillId === 'multi_equation' && (
          <CartoonMultiEquation key={`cme_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'mult_pattern' && (
          <CartoonMultPattern key={`cmp_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'two_step_save' && (
          <CartoonTwoStepSave key={`cts_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'two_step_pack' && (
          <CartoonTwoStepPack key={`ctp_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'remainder_share' && (
          <CartoonRemainderShare key={`crs_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'estimate_round' && (
          <CartoonEstimateRound key={`cer_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'fraction_whole' && (
          <CartoonFractionWhole key={`cfw_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'fraction_advanced' && (
          <CartoonFractionAdvanced key={`cfa_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'geometry_shapes' && (
          <CartoonGeometryShapes key={`cgs_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'line_plots' && (
          <CartoonLinePlots key={`clp_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'measurement_units' && (
          <CartoonMeasurementUnits key={`cmu_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
        {skillId === 'money_change' && (
          <CartoonMoneyChange key={`cmc_${sceneIdx}`} sceneIdx={sceneIdx} />
        )}
      </AnimatePresence>
    </WoodlandCinemaStage>
  );
}
