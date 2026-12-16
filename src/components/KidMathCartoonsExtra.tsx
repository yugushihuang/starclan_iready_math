import React from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { StackedFraction } from './MathVisuals';
import { HoppingCatBadge } from './CartoonCatActors';

/* ============================================================================
   CARTOON 7: ROUNDING HILL (Estimate 718 − 331 -> 700 − 300 = 400)
   ============================================================================ */

function RoundingHill({
  low,
  mid,
  high,
  value,
  rollsLeft,
}: {
  low: number;
  mid: number;
  high: number;
  value: number;
  rollsLeft: boolean;
}) {
  return (
    <div className="w-full max-w-md flex flex-col items-center gap-2">
      <svg viewBox="0 0 360 155" className="w-full h-36 sm:h-40 overflow-visible">
        {/* Soft green hill curve */}
        <path
          d="M 20 125 Q 180 5 340 125"
          fill="#ECFDF5"
          stroke="#059669"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Hilltop flagpole at midpoint */}
        <line x1="180" y1="65" x2="180" y2="28" stroke="#92400E" strokeWidth="2.5" />
        <polygon points="180,28 214,37 180,46" fill="#F59E0B" />
        <text x="180" y="20" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="800">
          Top: {mid}
        </text>
        {/* Left & Right valley labels */}
        <rect x="4" y="128" width="54" height="24" rx="8" fill={rollsLeft ? '#059669' : '#E2E8F0'} />
        <text x="31" y="144" textAnchor="middle" fill={rollsLeft ? '#FFFFFF' : '#475569'} fontSize="13" fontWeight="800">
          {low}
        </text>
        <rect x="302" y="128" width="54" height="24" rx="8" fill={!rollsLeft ? '#059669' : '#E2E8F0'} />
        <text x="329" y="144" textAnchor="middle" fill={!rollsLeft ? '#FFFFFF' : '#475569'} fontSize="13" fontWeight="800">
          {high}
        </text>

        {/* Rolling Number Ball! */}
        <motion.g
          initial={{ x: rollsLeft ? 105 : 235, y: 78 }}
          animate={{ x: rollsLeft ? 32 : 326, y: 108 }}
          transition={{ delay: 0.7, duration: 1.2, type: 'spring', bounce: 0.35 }}
        >
          <circle cx="0" cy="0" r="22" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
          <text x="0" y="5" textAnchor="middle" fill="#713F12" fontSize="13" fontWeight="800">
            {value}
          </text>
        </motion.g>
      </svg>
      {/* Brightheart rolling right alongside the number ball! */}
      <motion.div
        initial={{ x: rollsLeft ? -40 : 40, y: -32 }}
        animate={{ x: rollsLeft ? -115 : 115, y: -14 }}
        transition={{ delay: 0.7, duration: 1.2, type: 'spring', bounce: 0.35 }}
        className="-mt-8 pointer-events-none"
      >
        <HoppingCatBadge catId="brightheart" size="sm" />
      </motion.div>
    </div>
  );
}

export function CartoonEstimateRound({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_er0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="px-4 py-1.5 rounded-full bg-[#FEF3C7] border-2 border-[#F59E0B] font-math text-sm sm:text-base font-bold text-[#92400E]">
            Estimate to the Nearest 100!
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="px-6 py-4 rounded-2xl bg-white border-2 border-[#1F6F4A] font-math text-3xl font-bold text-[#162B20] shadow-xs"
            >
              7<span className="text-[#D97706] underline">1</span>8
            </motion.div>
            <span className="font-math text-3xl font-bold text-[#4A6154]">−</span>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45, type: 'spring' }}
              className="px-6 py-4 rounded-2xl bg-white border-2 border-[#1F6F4A] font-math text-3xl font-bold text-[#162B20] shadow-xs"
            >
              3<span className="text-[#D97706] underline">3</span>1
            </motion.div>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-[#4A6154]">
            Peek at the tens digit to see which friendly 100 each number rolls to!
          </div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_er1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-2 w-full"
        >
          <div className="text-sm font-bold text-[#162B20]">
            718 is below 750 — whoosh! It rolls back down to 700!
          </div>
          <RoundingHill low={700} mid={750} high={800} value={718} rollsLeft />
          <div className="font-math text-base font-bold text-[#065F46] bg-[#ECFDF5] border border-[#059669] px-4 py-1 rounded-xl">
            718 → 700
          </div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_er2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-2 w-full"
        >
          <div className="text-sm font-bold text-[#162B20]">
            331 is below 350 — whoosh! It rolls back down to 300!
          </div>
          <RoundingHill low={300} mid={350} high={400} value={331} rollsLeft />
          <div className="font-math text-base font-bold text-[#065F46] bg-[#ECFDF5] border border-[#059669] px-4 py-1 rounded-xl">
            331 → 300
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_er3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
            <div className="px-5 py-3 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] font-math text-2xl sm:text-3xl font-bold text-[#065F46]">
              700
            </div>
            <span className="font-math text-2xl font-bold text-[#162B20]">−</span>
            <div className="px-5 py-3 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] font-math text-2xl sm:text-3xl font-bold text-[#065F46]">
              300
            </div>
            <span className="font-math text-2xl font-bold text-[#162B20]">=</span>
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.35 }}
              className="px-6 py-3 rounded-2xl bg-[#FEF3C7] border-[3px] border-[#D97706] font-math text-3xl sm:text-4xl font-bold text-[#92400E]"
            >
              400
            </motion.div>
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#1F6F4A]">
            Rhyme to remember: 0–4 lets it rest, 5–9 climbs to the next 100!
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 8: FRACTIONS PART 2 (Sets 4/12=1/3, 1/8 Line, 2/6=1/3, 25/12 vs 2 5/12)
   ============================================================================ */

export function CartoonFractionAdvanced({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_fa0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Circle 3 equal groups of 4 triangles!
          </div>
          <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            {[0, 1, 2].map((grp) => (
              <motion.div
                key={grp}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: grp * 0.35, type: 'spring' }}
                className={`p-3 rounded-2xl border-2 grid grid-cols-2 gap-1.5 ${
                  grp === 0
                    ? 'bg-[#DBEAFE] border-[#2563EB]'
                    : 'bg-white border-dashed border-[#94A3B8]'
                }`}
              >
                {[0, 1, 2, 3].map((t) => (
                  <svg key={t} viewBox="0 0 28 24" className="w-7 h-6">
                    <polygon
                      points="14,2 26,22 2,22"
                      fill={grp === 0 ? '#3B82F6' : '#F8FAFC'}
                      stroke="#1E293B"
                      strokeWidth="2"
                    />
                  </svg>
                ))}
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="font-math text-base sm:text-lg font-bold text-[#1D4ED8] bg-[#EFF6FF] border-2 border-[#3B82F6] px-4 py-1.5 rounded-xl"
          >
            1 blue group out of 3 equal groups = 1/3!
          </motion.div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_fa1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-lg"
        >
          <div className="text-sm font-bold text-[#162B20]">
            1/8 lives between 0 and 1 — take just 1 tiny hop!
          </div>
          <div className="w-full p-5 pt-7 rounded-2xl bg-[#EFF6FF] border-2 border-[#93C5FD] relative">
            {/* Silverstream hopping from 0 to 1/8! */}
            <motion.div
              initial={{ left: '5%', top: '8px' }}
              animate={{ left: ['5%', '11%', '16.5%'], top: ['8px', '-8px', '4px'] }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
              className="absolute -translate-x-1/2 pointer-events-none z-10"
            >
              <HoppingCatBadge catId="silverstream" size="sm" />
            </motion.div>
            <svg viewBox="0 0 400 84" className="w-full h-20 overflow-visible">
              <line x1="20" y1="44" x2="380" y2="44" stroke="#1E293B" strokeWidth="3" />
              {Array.from({ length: 9 }, (_, i) => {
                const x = 20 + (i / 8) * 360;
                return (
                  <g key={i}>
                    <line
                      x1={x}
                      y1={i === 0 || i === 8 ? 32 : 37}
                      x2={x}
                      y2={i === 0 || i === 8 ? 56 : 51}
                      stroke="#1E293B"
                      strokeWidth={i === 0 || i === 8 ? 3 : 2}
                    />
                  </g>
                );
              })}
              <text x="20" y="76" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="800">
                0
              </text>
              <text x="380" y="76" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="800">
                1
              </text>
              {/* 1st hop arch */}
              <motion.path
                d="M 20 42 Q 42 8 65 42"
                fill="none"
                stroke="#D97706"
                strokeWidth="3.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
              />
              <motion.circle
                cx="65"
                cy="44"
                r="9"
                fill="#059669"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.75, type: 'spring' }}
              />
              <motion.text
                x="65"
                y="18"
                textAnchor="middle"
                fill="#059669"
                fontSize="14"
                fontWeight="800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                1/8!
              </motion.text>
            </svg>
          </div>
          <div className="text-xs font-bold text-[#DC2626]">
            Trap check: Cross out any number line that goes from 0 to 8!
          </div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_fa2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-md"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Twin chocolate bars — exact same shaded blue strip!
          </div>
          <div className="flex items-center justify-center gap-6">
            {/* 2/6 bar */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-36 h-24 rounded-xl overflow-hidden border-2 border-[#1E293B] grid grid-cols-3 grid-rows-2 bg-white">
                {[0, 1, 2, 3, 4, 5].map((cell) => {
                  const shaded = cell === 0 || cell === 3;
                  return (
                    <div
                      key={cell}
                      className={`border border-[#1E293B]/60 ${
                        shaded ? 'bg-[#60A5FA]' : 'bg-white'
                      }`}
                    />
                  );
                })}
              </div>
              <StackedFraction fraction={{ numerator: 2, denominator: 6 }} size="md" />
            </div>

            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="font-math text-3xl font-bold text-[#059669]"
            >
              =
            </motion.span>

            {/* 1/3 bar */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-36 h-24 rounded-xl overflow-hidden border-2 border-[#1E293B] grid grid-cols-3 bg-white">
                {[0, 1, 2].map((cell) => (
                  <div
                    key={cell}
                    className={`border border-[#1E293B]/60 ${
                      cell === 0 ? 'bg-[#60A5FA]' : 'bg-white'
                    }`}
                  />
                ))}
              </div>
              <StackedFraction fraction={{ numerator: 1, denominator: 3 }} size="md" />
            </div>
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#065F46] bg-[#ECFDF5] border border-[#059669] px-4 py-1.5 rounded-xl">
            Same shaded size = EQUIVALENT!
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_fa3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-lg"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Turn 2 wholes into twelfths first: 12/12 + 12/12 = 24/12!
          </div>
          <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
            <div className="p-4 rounded-2xl bg-white border-2 border-[#D8E0D5] flex flex-col items-center gap-1">
              <StackedFraction fraction={{ numerator: 25, denominator: 12 }} size="lg" />
              <span className="text-xs font-bold text-[#4A6154]">25 slices</span>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
              className="w-12 h-12 rounded-full bg-[#FEF3C7] border-2 border-[#D97706] font-math text-2xl font-bold text-[#92400E] flex items-center justify-center"
            >
              &lt;
            </motion.div>

            <div className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 font-math text-xl font-bold text-[#065F46]">
                <span>2</span>
                <StackedFraction fraction={{ numerator: 5, denominator: 12 }} size="md" />
              </div>
              <span className="text-xs font-bold text-[#059669]">
                24/12 + 5/12 = 29 slices!
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 9: 2D & 3D SHAPES (Rectangle=Parallelogram, Square=Rhombus, 12 Edges!)
   ============================================================================ */

export function CartoonGeometryShapes({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_gs0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Two pairs of parallel railroad tracks → Parallelogram + Rectangle!
          </div>
          <svg viewBox="0 0 260 130" className="w-60 h-32 overflow-visible">
            <rect x="40" y="25" width="180" height="80" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="3.5" />
            {/* Glowing parallel arrows top & bottom */}
            <motion.line
              x1="40"
              y1="25"
              x2="220"
              y2="25"
              stroke="#F59E0B"
              strokeWidth="5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
            />
            <motion.line
              x1="40"
              y1="105"
              x2="220"
              y2="105"
              stroke="#F59E0B"
              strokeWidth="5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
            />
            {/* Square corner symbols */}
            <rect x="40" y="25" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="206" y="25" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="40" y="91" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="206" y="91" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          </svg>
          <div className="font-math text-xs sm:text-sm font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#3B82F6] px-4 py-1.5 rounded-xl">
            Parallelogram AND Rectangle (NOT a square: 2 long + 2 short sides!)
          </div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_gs1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Every square wears BOTH crowns: Rhombus + Square!
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
              className="w-28 h-28 bg-[#86EFAC] border-[3px] border-[#166534] relative flex items-center justify-center shadow-xs"
            >
              <span className="absolute -top-3 bg-[#FEF3C7] border border-[#D97706] text-[10px] font-bold text-[#92400E] px-1.5 rounded">
                same
              </span>
              <span className="absolute -bottom-3 bg-[#FEF3C7] border border-[#D97706] text-[10px] font-bold text-[#92400E] px-1.5 rounded">
                same
              </span>
              <span className="text-xs font-bold text-[#14532D] text-center px-2">
                4 Equal Sides<br />+ 4 Square Corners
              </span>
            </motion.div>

            <div className="space-y-2 text-left text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-[#065F46]">
                <Check className="w-4 h-4 text-[#059669]" />
                Tess says Rhombus (4 equal sides) ✓
              </div>
              <div className="flex items-center gap-2 font-bold text-[#065F46]">
                <Check className="w-4 h-4 text-[#059669]" />
                Jack says Square (4 equal sides + 4 square corners) ✓
              </div>
              <div className="px-3 py-1 rounded-lg bg-[#ECFDF5] border border-[#059669] font-bold text-[#065F46]">
                BOTH Tess and Jack are correct!
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_gs2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Count the 3 teams of 4 edges: 4 top + 4 bottom + 4 upright = 12!
          </div>
          <div className="flex items-center justify-center gap-8">
            {/* Cube */}
            <svg viewBox="0 0 120 120" className="w-28 h-28">
              <polygon points="22,38 78,38 98,20 42,20" fill="#BBF7D0" stroke="#166534" strokeWidth="2.5" />
              <rect x="22" y="38" width="56" height="56" fill="#86EFAC" stroke="#166534" strokeWidth="2.5" />
              <polygon points="78,38 98,20 98,76 78,94" fill="#4ADE80" stroke="#166534" strokeWidth="2.5" />
              <line x1="42" y1="20" x2="42" y2="76" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="42" y1="76" x2="22" y2="94" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="42" y1="76" x2="98" y2="76" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
            </svg>
            {/* Rectangular Prism */}
            <svg viewBox="0 0 165 120" className="w-36 h-28">
              <polygon points="18,45 120,45 144,25 42,25" fill="#BBF7D0" stroke="#166534" strokeWidth="2.5" />
              <rect x="18" y="45" width="102" height="50" fill="#86EFAC" stroke="#166534" strokeWidth="2.5" />
              <polygon points="120,45 144,25 144,75 120,95" fill="#4ADE80" stroke="#166534" strokeWidth="2.5" />
              <line x1="42" y1="25" x2="42" y2="75" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="42" y1="75" x2="18" y2="95" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="42" y1="75" x2="144" y2="75" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
            </svg>
          </div>
          <div className="font-math text-sm sm:text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            4 top + 4 bottom + 4 upright = 12 EDGES each!
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_gs3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-3 gap-3 w-full max-w-lg text-center"
        >
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669]">
            <div className="font-math text-3xl font-bold text-[#065F46]">6</div>
            <div className="text-xs font-bold text-[#047857] mt-1">Flat Faces</div>
            <div className="text-[11px] text-[#4A6154]">Like a dice</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#FEF3C7] border-2 border-[#D97706]">
            <div className="font-math text-3xl font-bold text-[#92400E]">12</div>
            <div className="text-xs font-bold text-[#B45309] mt-1">Straight Edges</div>
            <div className="text-[11px] text-[#78350F]">4 + 4 + 4</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#EFF6FF] border-2 border-[#3B82F6]">
            <div className="font-math text-3xl font-bold text-[#1D4ED8]">8</div>
            <div className="text-xs font-bold text-[#1E40AF] mt-1">Corners</div>
            <div className="text-[11px] text-[#475569]">4 top + 4 bottom</div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 10: LINE PLOTS (Pea Pods -> Dots, Temps -> Marks, "7 or longer" Fence!)
   ============================================================================ */

export function CartoonLinePlots({ sceneIdx }: { sceneIdx: number }) {
  const leafCols = [
    { val: 4, xs: 2 },
    { val: 5, xs: 0 },
    { val: 6, xs: 3 },
    { val: 7, xs: 4 },
    { val: 8, xs: 3 },
    { val: 9, xs: 1 },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-3.5">
      {sceneIdx === 0 && (
        <motion.div
          key="c_lp0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          <div className="grid grid-cols-5 gap-1.5 bg-white p-3 rounded-xl border-2 border-[#D8E0D5]">
            {[
              { id: 'A', v: 4 },
              { id: 'B', v: 3 },
              { id: 'C', v: 3 },
              { id: 'D', v: 4 },
              { id: 'E', v: 4 },
              { id: 'F', v: 2 },
              { id: 'G', v: 3 },
              { id: 'H', v: 4 },
              { id: 'I', v: 5 },
              { id: 'J', v: 3 },
            ].map((pod) => (
              <div
                key={pod.id}
                className={`px-2 py-1.5 rounded-lg text-center border font-math text-xs font-bold ${
                  pod.v === 3
                    ? 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
                    : 'bg-[#FAFBF9] border-[#E2E8F0] text-[#64748B]'
                }`}
              >
                <div className="text-[10px] opacity-70">{pod.id}</div>
                <div>{pod.v}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-4 px-4 pb-1 border-b-2 border-[#162B20]">
              {[2, 3, 4, 5].map((n) => (
                <div key={n} className="flex flex-col items-center gap-1 w-7">
                  {n === 2 && <span className="w-3.5 h-3.5 rounded-full bg-[#3B82F6]" />}
                  {n === 3 &&
                    [0, 1, 2, 3].map((d) => (
                      <motion.span
                        key={d}
                        initial={{ scale: 0, y: -12 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ delay: 0.35 + d * 0.25, type: 'spring' }}
                        className="w-3.5 h-3.5 rounded-full bg-[#D97706]"
                      />
                    ))}
                </div>
              ))}
            </div>
            <div className="flex gap-4 font-math text-xs font-bold text-[#162B20]">
              {[2, 3, 4, 5].map((n) => (
                <span key={n} className="w-7 text-center">
                  {n}
                </span>
              ))}
            </div>
            <div className="text-xs font-bold text-[#92400E]">
              4 pods had 3 peas → 4 dots above 3!
            </div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_lp1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-4 w-full max-w-lg"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Light up every 76°F across the row!
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            {[78, 76, 77, 76, 79, 80, 79, 81, 77, 76].map((temp, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0.8 }}
                animate={{ scale: temp === 76 ? 1.08 : 1 }}
                transition={{ delay: i * 0.1 }}
                className={`w-10 h-10 rounded-lg font-math text-sm font-bold flex items-center justify-center border-2 ${
                  temp === 76
                    ? 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
                    : 'bg-white border-[#CBD5E1] text-[#64748B]'
                }`}
              >
                {temp}
              </motion.span>
            ))}
          </div>
          <div className="font-math text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            Three 76s → Place 3 marks above 76!
          </div>
        </motion.div>
      )}

      {(sceneIdx === 2 || sceneIdx === 3) && (
        <motion.div
          key={`c_lp_${sceneIdx}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3 w-full max-w-lg"
        >
          <div className="text-xs sm:text-sm font-bold text-[#162B20]">
            {sceneIdx === 2
              ? '“7 inches OR LONGER” = Put a fence at 7 and count 7, 8, and 9!'
              : '4 is ONLY 7 · 13 is ALL leaves · 7 or longer = 4 + 3 + 1 = 8!'}
          </div>
          <div className="bg-white border-2 border-[#D8E0D5] rounded-2xl px-5 py-4 flex items-end gap-3 sm:gap-5 relative">
            {leafCols.map((col) => {
              const included = col.val >= 7;
              return (
                <div
                  key={col.val}
                  className={`flex flex-col items-center gap-1 px-2 py-1 rounded-xl ${
                    included
                      ? 'bg-[#ECFDF5] border-2 border-[#059669]'
                      : 'opacity-45'
                  }`}
                >
                  <div className="flex flex-col-reverse items-center gap-0.5 min-h-[76px]">
                    {Array.from({ length: col.xs }, (_, idx) => (
                      <span
                        key={idx}
                        className={`font-math text-sm font-extrabold leading-none ${
                          included ? 'text-[#059669]' : 'text-[#475569]'
                        }`}
                      >
                        ✕
                      </span>
                    ))}
                  </div>
                  <span className="font-math text-sm font-bold text-[#162B20] border-t border-[#CBD5E1] pt-1 w-6 text-center">
                    {col.val}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="font-math text-sm sm:text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            4 (at 7) + 3 (at 8) + 1 (at 9) = 8 leaves!
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 11: MEASUREMENT UNITS (mL vs L, Paperclip 1g vs Heavy Book 1kg -> Bike 10kg!)
   ============================================================================ */

export function CartoonMeasurementUnits({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_mu0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-2 gap-4 w-full max-w-md"
        >
          <div className="p-4 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center space-y-1">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626]">
              <X className="w-4 h-4 stroke-[3]" /> Length Only!
            </div>
            <div className="font-math text-lg font-bold text-[#991B1B] line-through">
              meters / cm
            </div>
            <div className="text-xs text-[#991B1B]">For rulers, NOT drinks!</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#EFF6FF] border-2 border-[#2563EB] text-center space-y-1">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8]">
              <Check className="w-4 h-4 stroke-[3]" /> Liquid Volume!
            </div>
            <div className="font-math text-lg font-bold text-[#1E3A8A]">
              mL &amp; Liters
            </div>
            <div className="text-xs font-bold text-[#1D4ED8]">For juice, soup &amp; pools!</div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_mu1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-2 gap-4 w-full max-w-lg"
        >
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center space-y-1.5"
          >
            <div className="font-math text-xl font-bold text-[#065F46]">
              Milliliters (mL)
            </div>
            <div className="text-xs font-semibold text-[#047857]">
              SMALL liquids (&lt; 1 bottle)
            </div>
            <div className="text-xs text-[#162B20] font-bold">
              Juice Box · Small Soup Bowl
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="p-4 rounded-2xl bg-[#FFFBEB] border-2 border-[#D97706] text-center space-y-1.5"
          >
            <div className="font-math text-xl font-bold text-[#92400E]">
              Liters (L)
            </div>
            <div className="text-xs font-semibold text-[#B45309]">
              BIG containers!
            </div>
            <div className="text-xs text-[#162B20] font-bold">
              Kiddie Pool · Birdbath · Watering Can
            </div>
          </motion.div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_mu2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-2 gap-4 w-full max-w-lg"
        >
          <div className="p-4 rounded-2xl bg-white border-2 border-[#D8E0D5] text-center space-y-1.5">
            <div className="font-math text-2xl font-bold text-[#162B20]">1 gram (g)</div>
            <div className="text-xs font-bold text-[#4A6154]">Super light!</div>
            <div className="text-xs text-[#1F6F4A] font-semibold">
              Like 1 tiny paperclip
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] text-center space-y-1.5">
            <div className="font-math text-2xl font-bold text-[#065F46]">1 kilogram (kg)</div>
            <div className="text-xs font-bold text-[#047857]">= 1,000 grams!</div>
            <div className="text-xs text-[#065F46] font-semibold">
              Like 1 heavy hardcover book
            </div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_mu3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5 w-full max-w-lg"
        >
          <div className="text-sm font-bold text-[#162B20]">
            A bicycle weighs about 10 heavy books → 10 kilograms!
          </div>
          <div className="grid grid-cols-3 gap-3 w-full text-center">
            <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] opacity-75">
              <div className="font-math font-bold text-[#991B1B] line-through">1,000 g</div>
              <div className="text-[11px] text-[#991B1B]">Only 1 book!</div>
            </div>
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
              className="p-3 rounded-xl bg-[#ECFDF5] border-2 border-[#059669]"
            >
              <div className="font-math font-bold text-[#065F46]">✓ 10 kg</div>
              <div className="text-[11px] font-bold text-[#047857]">Just right!</div>
            </motion.div>
            <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] opacity-75">
              <div className="font-math font-bold text-[#991B1B] line-through">100 kg</div>
              <div className="text-[11px] text-[#991B1B]">Grown-up heavy!</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 12: MONEY & MAKING CHANGE (US Coins + Count UP to $2 and $5!)
   ============================================================================ */

export function CartoonMoneyChange({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-4">
      {sceneIdx === 0 && (
        <motion.div
          key="c_mc0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap"
        >
          {[
            { name: 'Quarter', val: '25¢', size: 'w-16 h-16', bg: 'bg-[#E2E8F0] border-[#64748B] text-[#1E293B]' },
            { name: 'Dime', val: '10¢', size: 'w-11 h-11', bg: 'bg-[#F1F5F9] border-[#64748B] text-[#1E293B]' },
            { name: 'Nickel', val: '5¢', size: 'w-14 h-14', bg: 'bg-[#E5E7EB] border-[#6B7280] text-[#1E293B]' },
            { name: 'Penny', val: '1¢', size: 'w-12 h-12', bg: 'bg-[#FDBA74] border-[#C2410C] text-[#7C2D12]' },
          ].map((coin, i) => (
            <motion.div
              key={coin.name}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.2, type: 'spring' }}
              className="flex flex-col items-center gap-1.5"
            >
              <div
                className={`${coin.size} rounded-full border-[3px] flex items-center justify-center font-math font-bold text-sm shadow-xs ${coin.bg}`}
              >
                {coin.val}
              </div>
              <span className="text-xs font-bold text-[#162B20]">{coin.name}</span>
            </motion.div>
          ))}
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_mc1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Step 1: Add BOTH items Eric bought!
          </div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <div className="px-4 py-3 rounded-2xl bg-white border-2 border-[#D8E0D5] text-center">
              <div className="text-xs text-[#4A6154]">Ruler</div>
              <div className="font-math text-xl font-bold text-[#162B20]">$1.29</div>
            </div>
            <span className="font-math text-2xl font-bold">+</span>
            <div className="px-4 py-3 rounded-2xl bg-white border-2 border-[#D8E0D5] text-center">
              <div className="text-xs text-[#4A6154]">Eraser</div>
              <div className="font-math text-xl font-bold text-[#162B20]">$0.39</div>
            </div>
            <span className="font-math text-2xl font-bold">=</span>
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
              className="px-5 py-3 rounded-2xl bg-[#FEF3C7] border-2 border-[#D97706] text-center"
            >
              <div className="text-xs font-bold text-[#92400E]">Total Spent</div>
              <div className="font-math text-2xl font-bold text-[#92400E]">$1.68</div>
            </motion.div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 2 && (
        <motion.div
          key="c_mc2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5 w-full max-w-lg"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Count UP from $1.68 to $2.00!
          </div>
          <div className="flex items-center justify-center gap-2 flex-wrap font-math text-xs sm:text-sm font-bold">
            <span className="px-3 py-2 rounded-xl bg-white border-2 border-[#CBD5E1]">$1.68</span>
            <span className="text-[#C2410C]">+2¢ (2P) →</span>
            <span className="px-3 py-2 rounded-xl bg-white border-2 border-[#CBD5E1]">$1.70</span>
            <span className="text-[#475569]">+5¢ (1N) →</span>
            <span className="px-3 py-2 rounded-xl bg-white border-2 border-[#CBD5E1]">$1.75</span>
            <span className="text-[#059669]">+25¢ (1Q) →</span>
            <span className="px-3 py-2 rounded-xl bg-[#ECFDF5] border-2 border-[#059669] text-[#065F46]">
              $2.00!
            </span>
          </div>
          <div className="font-math text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            1 Quarter + 1 Nickel + 2 Pennies = 32¢!
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_mc3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5 w-full max-w-lg"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Count UP from $3.35 to $5.00!
          </div>
          <div className="flex items-center justify-center gap-2.5 flex-wrap font-math text-sm font-bold">
            <span className="px-3 py-2 rounded-xl bg-white border-2 border-[#CBD5E1]">$3.35</span>
            <span className="text-[#D97706]">+65¢ (2Q, 1D, 1N) →</span>
            <span className="px-3 py-2 rounded-xl bg-white border-2 border-[#CBD5E1]">$4.00</span>
            <span className="text-[#059669]">+$1 bill →</span>
            <span className="px-3 py-2 rounded-xl bg-[#ECFDF5] border-2 border-[#059669] text-[#065F46]">
              $5.00!
            </span>
          </div>
          <div className="font-math text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-5 py-1.5 rounded-xl">
            Total Change = $1.65 (Not $2.65!)
          </div>
        </motion.div>
      )}
    </div>
  );
}
