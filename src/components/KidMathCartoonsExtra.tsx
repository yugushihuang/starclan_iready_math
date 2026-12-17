import React from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { StackedFraction } from './MathVisuals';
import { HoppingCatBadge } from './CartoonCatActors';
import { RealUSCoin, RealUSDollarBill, USCoinKind } from './RealUSCurrency';

/* ============================================================================
   REUSABLE STORYBOOK ILLUSTRATED PROPS (Juice Box, Soup Bowl, Pool, Bike, etc.)
   ============================================================================ */

function JuiceBoxProp({ className = 'w-16 h-20' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 80 100"
      className={className}
      animate={{ y: [0, -3, 0], rotate: [-2, 2, -2] }}
      transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
    >
      {/* Bent drinking straw */}
      <path
        d="M 52 28 L 52 12 Q 52 6 58 6 L 70 8"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 52 28 L 52 12 Q 52 6 58 6 L 70 8"
        fill="none"
        stroke="#FEF3C7"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      {/* Top flap */}
      <polygon points="16,28 24,20 62,20 56,28" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="2.5" />
      {/* Side panel */}
      <polygon points="56,28 62,20 62,86 56,94" fill="#7C3AED" stroke="#5B21B6" strokeWidth="2.5" />
      {/* Front carton body */}
      <rect x="16" y="28" width="40" height="66" rx="4" fill="#9333EA" stroke="#5B21B6" strokeWidth="2.5" />
      {/* White fruit label band */}
      <rect x="20" y="42" width="32" height="34" rx="5" fill="#FFFDF8" />
      {/* Little grape cluster */}
      <circle cx="36" cy="54" r="4.5" fill="#7E22CE" />
      <circle cx="31" cy="59" r="4.5" fill="#9333EA" />
      <circle cx="41" cy="59" r="4.5" fill="#9333EA" />
      <circle cx="36" cy="64" r="4.5" fill="#A855F7" />
      <path d="M 36 49 Q 40 44 44 46" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
      {/* Shine */}
      <line x1="22" y1="33" x2="22" y2="39" stroke="#E9D5FF" strokeWidth="2.5" strokeLinecap="round" />
    </motion.svg>
  );
}

function SoupBowlProp({ className = 'w-20 h-16' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 100 80"
      className={className}
      animate={{ y: [0, -2, 0] }}
      transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
    >
      {/* Rising steam curls */}
      <motion.path
        d="M 34 22 Q 30 14 36 8"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{ y: [0, -4, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      />
      <motion.path
        d="M 50 20 Q 54 12 48 6"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2.1, delay: 0.3 }}
      />
      <motion.path
        d="M 66 22 Q 62 14 68 8"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{ y: [0, -4, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.9, delay: 0.6 }}
      />
      {/* Ceramic bowl base */}
      <path d="M 14 38 C 14 66 30 72 50 72 C 70 72 86 66 86 38 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
      <rect x="34" y="70" width="32" height="5" rx="2.5" fill="#D97706" />
      {/* Rim + golden soup */}
      <ellipse cx="50" cy="38" rx="36" ry="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
      <ellipse cx="50" cy="39" rx="31" ry="9" fill="#F59E0B" />
      {/* Cute carrot & pea soup bits */}
      <circle cx="36" cy="39" r="3" fill="#EA580C" />
      <circle cx="52" cy="37" r="2.8" fill="#16A34A" />
      <circle cx="64" cy="40" r="3" fill="#EA580C" />
      <circle cx="44" cy="42" r="2.5" fill="#16A34A" />
      <circle cx="58" cy="42" r="2.2" fill="#FEF08A" />
    </motion.svg>
  );
}

function WaterBottle1LProp({ className = 'w-12 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 100" className={className}>
      {/* Cap */}
      <rect x="23" y="4" width="18" height="10" rx="3" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
      {/* Neck & bottle body */}
      <path
        d="M 25 14 L 39 14 L 46 28 L 48 86 Q 48 94 40 94 L 24 94 Q 16 94 16 86 L 18 28 Z"
        fill="#DBEAFE"
        stroke="#2563EB"
        strokeWidth="2.5"
      />
      {/* Sparkling water fill */}
      <path
        d="M 18 34 Q 32 38 46 34 L 47 86 Q 47 92 40 92 L 24 92 Q 17 92 17 86 Z"
        fill="#60A5FA"
      />
      {/* 1 L label band */}
      <rect x="17" y="48" width="30" height="22" rx="3" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
      <text x="32" y="63" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">
        1 L
      </text>
      {/* Shine */}
      <line x1="22" y1="36" x2="22" y2="45" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function EyedropperProp({ className = 'w-14 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 100" className={className}>
      {/* Rubber bulb */}
      <path d="M 24 24 C 24 8 46 8 46 24 L 44 34 L 26 34 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="22" y="32" width="26" height="7" rx="3" fill="#475569" />
      {/* Glass tube */}
      <path d="M 28 39 L 42 39 L 39 68 L 35 76 L 31 68 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
      {/* Liquid inside tube */}
      <polygon points="30,55 40,55 38,67 35,73 32,67" fill="#38BDF8" />
      {/* Animated tiny 1 mL drop */}
      <motion.path
        d="M 35 80 C 31 86 29 90 35 94 C 41 90 39 86 35 80 Z"
        fill="#0284C7"
        animate={{ y: [0, 5, 0], opacity: [1, 0.5, 1] }}
        transition={{ repeat: Infinity, duration: 1.4 }}
      />
    </svg>
  );
}

function KiddiePoolProp({ className = 'w-20 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 72" className={className}>
      {/* Bottom ring */}
      <ellipse cx="55" cy="54" rx="46" ry="14" fill="#86EFAC" stroke="#15803D" strokeWidth="2.5" />
      {/* Middle wall */}
      <path d="M 9 34 L 9 54 A 46 14 0 0 0 101 54 L 101 34 Z" fill="#BBF7D0" stroke="#15803D" strokeWidth="2.5" />
      {/* Top inflated ring */}
      <ellipse cx="55" cy="32" rx="46" ry="15" fill="#86EFAC" stroke="#15803D" strokeWidth="2.5" />
      {/* Cool water */}
      <ellipse cx="55" cy="32" rx="37" ry="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
      <ellipse cx="55" cy="32" rx="22" ry="5" fill="none" stroke="#E0F2FE" strokeWidth="1.8" strokeDasharray="6 4" />
      {/* Cute little fish decals on the side */}
      <circle cx="32" cy="49" r="3" fill="#F97316" />
      <polygon points="29,49 25,46 25,52" fill="#F97316" />
      <circle cx="56" cy="52" r="3" fill="#EAB308" />
      <polygon points="53,52 49,49 49,55" fill="#EAB308" />
      <circle cx="80" cy="49" r="3" fill="#EC4899" />
      <polygon points="77,49 73,46 73,52" fill="#EC4899" />
    </svg>
  );
}

function BirdbathProp({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 90" className={className}>
      {/* Pedestal */}
      <path d="M 38 44 L 52 44 L 58 76 L 32 76 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
      <rect x="24" y="75" width="42" height="8" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
      {/* Basin */}
      <path d="M 12 28 C 12 46 30 48 45 48 C 60 48 78 46 78 28 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
      <ellipse cx="45" cy="28" rx="33" ry="9" fill="#38BDF8" stroke="#475569" strokeWidth="2.5" />
      {/* Cute little bluebird on rim */}
      <circle cx="24" cy="20" r="6" fill="#2563EB" />
      <circle cx="26" cy="18" r="1.2" fill="#FFFFFF" />
      <polygon points="30,19 35,21 30,23" fill="#F59E0B" />
      <polygon points="18,22 12,18 15,25" fill="#1D4ED8" />
    </svg>
  );
}

function WateringCanProp({ className = 'w-18 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 84" className={className}>
      {/* Handle */}
      <path d="M 60 28 C 80 18 88 46 66 56" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
      {/* Spout */}
      <path d="M 36 52 L 14 34 L 18 28 L 40 44 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2.2" />
      {/* Sprinkling drops */}
      <motion.g
        animate={{ y: [0, 4, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      >
        <circle cx="10" cy="40" r="2.2" fill="#0284C7" />
        <circle cx="14" cy="47" r="2.2" fill="#38BDF8" />
        <circle cx="8" cy="51" r="2" fill="#0284C7" />
      </motion.g>
      {/* Can body */}
      <rect x="34" y="26" width="34" height="42" rx="6" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
      <ellipse cx="51" cy="26" rx="17" ry="5" fill="#CBD5E1" stroke="#334155" strokeWidth="2.2" />
      <line x1="42" y1="36" x2="42" y2="58" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function RulerProp({ className = 'w-28 h-12', label }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 140 52" className={className}>
      <rect x="6" y="10" width="128" height="32" rx="5" fill="#FDE047" stroke="#A16207" strokeWidth="2.5" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = 16 + i * 9;
        const tall = i % 2 === 0;
        return (
          <line
            key={i}
            x1={x}
            y1="10"
            x2={x}
            y2={tall ? 24 : 18}
            stroke="#713F12"
            strokeWidth="2"
          />
        );
      })}
      {label && (
        <text x="70" y="36" textAnchor="middle" fill="#713F12" fontSize="11" fontWeight="800">
          {label}
        </text>
      )}
    </svg>
  );
}

function PaperclipProp({ className = 'w-14 h-16' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 64 80"
      className={className}
      animate={{ rotate: [-5, 5, -5] }}
      transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
    >
      <path
        d="M 24 22 L 24 54 C 24 64 42 64 42 54 L 42 18 C 42 8 18 8 18 20 L 18 56 C 18 72 48 72 48 56 L 48 26"
        fill="none"
        stroke="#475569"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M 24 22 L 24 54 C 24 64 42 64 42 54 L 42 18 C 42 8 18 8 18 20 L 18 56 C 18 72 48 72 48 56 L 48 26"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

function HardcoverBookProp({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 80" className={className}>
      {/* Pages */}
      <path d="M 16 18 L 66 12 L 72 60 L 22 68 Z" fill="#FFFDF8" stroke="#7F1D1D" strokeWidth="2.5" />
      {/* Front red hardcover */}
      <path d="M 12 22 L 60 16 L 66 64 L 18 72 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
      {/* Spine */}
      <path d="M 12 22 L 18 72 L 26 70 L 20 21 Z" fill="#991B1B" />
      {/* Gold star emblem */}
      <circle cx="42" cy="40" r="9" fill="#FDE047" stroke="#92400E" strokeWidth="1.5" />
      <text x="42" y="44" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="900">
        1kg
      </text>
      {/* Ribbon bookmark */}
      <polygon points="48,66 54,65 55,77 51,73 47,78" fill="#F59E0B" />
    </svg>
  );
}

function RedBicycleProp({ className = 'w-36 h-24' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 180 110"
      className={className}
      animate={{ x: [0, 4, 0] }}
      transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
    >
      {/* Back & Front Tires */}
      <circle cx="42" cy="76" r="24" fill="#F8FAFC" stroke="#1E293B" strokeWidth="5" />
      <circle cx="42" cy="76" r="18" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="42" cy="76" r="4" fill="#334155" />
      <circle cx="138" cy="76" r="24" fill="#F8FAFC" stroke="#1E293B" strokeWidth="5" />
      <circle cx="138" cy="76" r="18" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="138" cy="76" r="4" fill="#334155" />
      {/* Bright Red Frame */}
      <path
        d="M 42 76 L 80 76 L 122 38 L 68 38 Z"
        fill="none"
        stroke="#DC2626"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Seat post & saddle */}
      <line x1="80" y1="76" x2="64" y2="28" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="52" y="23" width="24" height="7" rx="3.5" fill="#1E293B" />
      {/* Front fork & handlebars */}
      <line x1="138" y1="76" x2="118" y2="24" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 110 22 L 126 22 Q 134 22 132 30" fill="none" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
      {/* Basket */}
      <rect x="130" y="30" width="18" height="14" rx="3" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
      {/* Pedal gear */}
      <circle cx="80" cy="76" r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
    </motion.svg>
  );
}

function EraserProp({ className = 'w-20 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 52" className={className}>
      <rect x="8" y="10" width="54" height="32" rx="7" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" />
      <path d="M 52 10 L 82 10 Q 88 10 88 16 L 88 36 Q 88 42 82 42 L 52 42 Z" fill="#60A5FA" stroke="#1E40AF" strokeWidth="2.5" />
      <line x1="52" y1="10" x2="52" y2="42" stroke="#FFFFFF" strokeWidth="2.5" />
    </svg>
  );
}

function MagazineProp({ className = 'w-16 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 76 96" className={className}>
      <rect x="12" y="8" width="56" height="78" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="2.2" />
      <rect x="8" y="12" width="56" height="78" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
      <rect x="14" y="18" width="44" height="14" rx="2" fill="#FEF08A" />
      <text x="36" y="29" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="900">
        CAT MAG
      </text>
      {/* Cute mini cat cover icon */}
      <circle cx="36" cy="54" r="13" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
      <polygon points="25,46 27,36 33,43" fill="#FB923C" stroke="#9A3412" strokeWidth="1.5" />
      <polygon points="47,46 45,36 39,43" fill="#FB923C" stroke="#9A3412" strokeWidth="1.5" />
      <circle cx="32" cy="53" r="2" fill="#1E293B" />
      <circle cx="40" cy="53" r="2" fill="#1E293B" />
      <rect x="16" y="74" width="40" height="8" rx="2" fill="#FFFFFF" />
      <text x="36" y="80.5" textAnchor="middle" fill="#0F172A" fontSize="7.5" fontWeight="800">
        $3.35
      </text>
    </svg>
  );
}



function PeaPodProp({ peas }: { peas: number }) {
  return (
    <svg viewBox="0 0 90 30" className="w-16 h-6">
      <path d="M 6 16 Q 45 2 84 15 Q 45 29 6 16 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
      {Array.from({ length: peas }, (_, i) => {
        const cx = 22 + (i * 46) / Math.max(1, peas - 1 || 1);
        return (
          <circle
            key={i}
            cx={peas === 1 ? 45 : cx}
            cy="15"
            r="5"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="1.4"
          />
        );
      })}
    </svg>
  );
}

function AutumnLeafProp({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className}>
      <path
        d="M 18 4 L 22 12 L 30 10 L 25 18 L 32 22 L 22 25 L 18 30 L 14 25 L 4 22 L 11 18 L 6 10 L 14 12 Z"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="1.8"
      />
      <line x1="18" y1="26" x2="18" y2="34" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function ThermometerProp({ className = 'w-12 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 96" className={className}>
      <rect x="16" y="8" width="16" height="58" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="2.5" />
      <circle cx="24" cy="74" r="14" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
      <rect x="20" y="26" width="8" height="44" rx="4" fill="#EF4444" />
      <line x1="34" y1="22" x2="40" y2="22" stroke="#475569" strokeWidth="2" />
      <line x1="34" y1="34" x2="42" y2="34" stroke="#DC2626" strokeWidth="2.5" />
      <line x1="34" y1="46" x2="40" y2="46" stroke="#475569" strokeWidth="2" />
      <text x="24" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">
        76°
      </text>
    </svg>
  );
}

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
        <path
          d="M 20 125 Q 180 5 340 125"
          fill="#ECFDF5"
          stroke="#059669"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line x1="180" y1="65" x2="180" y2="28" stroke="#92400E" strokeWidth="2.5" />
        <polygon points="180,28 214,37 180,46" fill="#F59E0B" />
        <text x="180" y="20" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="800">
          Top: {mid}
        </text>
        <rect x="4" y="128" width="54" height="24" rx="8" fill={rollsLeft ? '#059669' : '#E2E8F0'} />
        <text x="31" y="144" textAnchor="middle" fill={rollsLeft ? '#FFFFFF' : '#475569'} fontSize="13" fontWeight="800">
          {low}
        </text>
        <rect x="302" y="128" width="54" height="24" rx="8" fill={!rollsLeft ? '#059669' : '#E2E8F0'} />
        <text x="329" y="144" textAnchor="middle" fill={!rollsLeft ? '#FFFFFF' : '#475569'} fontSize="13" fontWeight="800">
          {high}
        </text>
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
      <motion.div
        initial={{ x: rollsLeft ? -40 : 40, y: -32 }}
        animate={{ x: rollsLeft ? -115 : 115, y: -14 }}
        transition={{ delay: 0.7, duration: 1.2, type: 'spring', bounce: 0.35 }}
        className="-mt-8 pointer-events-none"
      >
        <HoppingCatBadge catId="sandstorm" size="sm" />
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
          className="flex flex-col items-center gap-3.5"
        >
          <div className="flex items-center gap-2">
            <HoppingCatBadge catId="sandstorm" size="sm" />
            <div className="px-4 py-1.5 rounded-full bg-[#FEF3C7] border-2 border-[#F59E0B] font-math text-sm sm:text-base font-bold text-[#92400E]">
              Estimate to the Nearest 100!
            </div>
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
          className="flex flex-col items-center gap-3.5"
        >
          {/* Visual Hundred-Blocks crossing out 3 of 7! */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {[1, 2, 3, 4, 5, 6, 7].map((block) => {
              const crossed = block > 4;
              return (
                <motion.div
                  key={block}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: crossed ? 0.45 : 1 }}
                  transition={{ delay: block * 0.08 }}
                  className={`w-10 h-10 rounded-lg border-2 font-math text-xs font-extrabold flex items-center justify-center relative ${
                    crossed
                      ? 'bg-[#FEE2E2] border-[#EF4444] text-[#991B1B] line-through'
                      : 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]'
                  }`}
                >
                  100
                </motion.div>
              );
            })}
          </div>
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
            <div className="px-4 py-2.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] font-math text-2xl sm:text-3xl font-bold text-[#065F46]">
              700
            </div>
            <span className="font-math text-2xl font-bold text-[#162B20]">−</span>
            <div className="px-4 py-2.5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] font-math text-2xl sm:text-3xl font-bold text-[#991B1B]">
              300
            </div>
            <span className="font-math text-2xl font-bold text-[#162B20]">=</span>
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.35 }}
              className="px-5 py-2.5 rounded-2xl bg-[#FEF3C7] border-[3px] border-[#D97706] font-math text-3xl sm:text-4xl font-bold text-[#92400E]"
            >
              400
            </motion.div>
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#1F6F4A]">
            Rhyme: 0–4 lets it rest, 5–9 climbs to the next 100!
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 8: FRACTIONS PART 2 (Sets 4/12=1/3, Cookie + 1/8 Line, Twin Chocolate Bars, 25/12 vs 2 5/12)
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
            transition={{ delay: 1.1 }}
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
          className="flex flex-col items-center gap-3 w-full max-w-lg"
        >
          {/* Illustrated 1/8 Chocolate-Chip Cookie! */}
          <div className="flex items-center gap-3 bg-[#FFFBEB] border-2 border-[#FDE68A] px-4 py-2 rounded-2xl">
            <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0">
              <circle cx="32" cy="32" r="28" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
              {/* 1/8 slice highlighted */}
              <path d="M 32 32 L 32 4 A 28 28 0 0 1 51.8 12.2 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
              {/* 8 slice lines */}
              {[0, 45, 90, 135].map((deg) => (
                <line
                  key={deg}
                  x1="32"
                  y1="4"
                  x2="32"
                  y2="60"
                  stroke="#B45309"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                  transform={`rotate(${deg} 32 32)`}
                />
              ))}
              {/* Chocolate chips */}
              <circle cx="39" cy="14" r="2.2" fill="#451A03" />
              <circle cx="20" cy="24" r="2" fill="#451A03" />
              <circle cx="44" cy="40" r="2.2" fill="#451A03" />
              <circle cx="26" cy="46" r="2" fill="#451A03" />
            </svg>
            <div className="text-xs sm:text-sm font-bold text-[#78350F] leading-snug">
              1/8 is just 1 slice of a whole cookie — smaller than 1!
            </div>
          </div>

          <div className="w-full p-4 pt-7 rounded-2xl bg-[#EFF6FF] border-2 border-[#93C5FD] relative">
            <motion.div
              initial={{ left: '5%', top: '6px' }}
              animate={{ left: ['5%', '11%', '16.5%'], top: ['6px', '-8px', '4px'] }}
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
                  <line
                    key={i}
                    x1={x}
                    y1={i === 0 || i === 8 ? 32 : 37}
                    x2={x}
                    y2={i === 0 || i === 8 ? 56 : 51}
                    stroke="#1E293B"
                    strokeWidth={i === 0 || i === 8 ? 3 : 2}
                  />
                );
              })}
              <text x="20" y="76" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="800">
                0
              </text>
              <text x="380" y="76" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="800">
                1
              </text>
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
          className="flex flex-col items-center gap-3.5 w-full max-w-md"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Twin Chocolate Bars — exact same delicious piece!
          </div>
          <div className="flex items-center justify-center gap-5">
            {/* 2/6 chocolate bar */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="relative p-1.5 rounded-xl bg-[#78350F] shadow-sm">
                <div className="w-36 h-20 rounded-lg overflow-hidden border-2 border-[#451A03] grid grid-cols-3 grid-rows-2 bg-[#FEF3C7]">
                  {[0, 1, 2, 3, 4, 5].map((cell) => {
                    const shaded = cell === 0 || cell === 3;
                    return (
                      <div
                        key={cell}
                        className={`border border-[#451A03]/60 ${
                          shaded
                            ? 'bg-gradient-to-br from-[#92400E] to-[#78350F] shadow-inner'
                            : 'bg-[#FDE68A]/50'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
              <StackedFraction fraction={{ numerator: 2, denominator: 6 }} size="md" />
            </div>

            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.45, type: 'spring' }}
              className="font-math text-3xl font-bold text-[#059669]"
            >
              =
            </motion.span>

            {/* 1/3 chocolate bar */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="relative p-1.5 rounded-xl bg-[#78350F] shadow-sm">
                <div className="w-36 h-20 rounded-lg overflow-hidden border-2 border-[#451A03] grid grid-cols-3 bg-[#FEF3C7]">
                  {[0, 1, 2].map((cell) => (
                    <div
                      key={cell}
                      className={`border border-[#451A03]/60 ${
                        cell === 0
                          ? 'bg-gradient-to-br from-[#92400E] to-[#78350F] shadow-inner'
                          : 'bg-[#FDE68A]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <StackedFraction fraction={{ numerator: 1, denominator: 3 }} size="md" />
            </div>
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#065F46] bg-[#ECFDF5] border border-[#059669] px-4 py-1.5 rounded-xl">
            Same chocolate size = EQUIVALENT (2/6 = 1/3)!
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_fa3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5 w-full max-w-lg"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Turn 2 whole bars into twelfths: 12/12 + 12/12 = 24/12!
          </div>
          {/* Visual 12-square bars showing 2 wholes + 5 slices */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {[12, 12, 5].map((filled, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div className="grid grid-cols-6 gap-0.5 p-1 bg-[#78350F] rounded-lg">
                  {Array.from({ length: 12 }, (_, sq) => (
                    <span
                      key={sq}
                      className={`w-3.5 h-3.5 rounded-[2px] ${
                        sq < filled ? 'bg-[#F59E0B]' : 'bg-[#FEF3C7]/35'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-math text-[11px] font-bold text-[#065F46]">
                  {filled}/12
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 sm:gap-5 flex-wrap">
            <div className="px-4 py-2.5 rounded-2xl bg-white border-2 border-[#D8E0D5] flex flex-col items-center">
              <StackedFraction fraction={{ numerator: 25, denominator: 12 }} size="md" />
              <span className="text-[11px] font-bold text-[#4A6154]">25 slices</span>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6, type: 'spring' }}
              className="w-11 h-11 rounded-full bg-[#FEF3C7] border-2 border-[#D97706] font-math text-2xl font-bold text-[#92400E] flex items-center justify-center"
            >
              &lt;
            </motion.div>

            <div className="px-4 py-2.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] flex flex-col items-center">
              <div className="flex items-center gap-1.5 font-math text-lg font-bold text-[#065F46]">
                <span>2</span>
                <StackedFraction fraction={{ numerator: 5, denominator: 12 }} size="sm" />
              </div>
              <span className="text-[11px] font-bold text-[#059669]">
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
   CARTOON 9: 2D & 3D SHAPES (Railroad Tracks, Crowned Square, Tissue Box & Die)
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
          className="flex flex-col items-center gap-3"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Opposite sides run like parallel railroad tracks that never bump!
          </div>
          <svg viewBox="0 0 280 135" className="w-64 h-32 overflow-visible">
            {/* Subtle wooden railroad ties extending past top & bottom */}
            {[20, 45, 70, 95, 120, 145, 170, 195, 220, 245].map((x) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="30" stroke="#92400E" strokeWidth="2.5" opacity="0.45" />
                <line x1={x} y1="100" x2={x} y2="112" stroke="#92400E" strokeWidth="2.5" opacity="0.45" />
              </g>
            ))}
            <rect x="50" y="24" width="180" height="82" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="3.5" />
            <motion.line
              x1="15"
              y1="24"
              x2="265"
              y2="24"
              stroke="#F59E0B"
              strokeWidth="5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
            />
            <motion.line
              x1="15"
              y1="106"
              x2="265"
              y2="106"
              stroke="#F59E0B"
              strokeWidth="5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
            />
            {/* Square corner symbols */}
            <rect x="50" y="24" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="216" y="24" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="50" y="92" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="216" y="92" width="14" height="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          </svg>
          <div className="font-math text-xs sm:text-sm font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#3B82F6] px-4 py-1.5 rounded-xl">
            Parallelogram AND Rectangle (2 pairs of parallel tracks!)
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
              className="w-28 h-28 bg-[#86EFAC] border-[3px] border-[#166534] relative flex items-center justify-center shadow-xs mt-4"
            >
              {/* Cute SVG Golden Crown on top */}
              <svg viewBox="0 0 60 28" className="w-12 h-6 absolute -top-6">
                <polygon
                  points="4,26 8,8 20,17 30,4 40,17 52,8 56,26"
                  fill="#FBBF24"
                  stroke="#B45309"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
              {/* Right angle corner markers */}
              <span className="w-3.5 h-3.5 border-r-2 border-b-2 border-[#14532D] absolute top-0 left-0" />
              <span className="w-3.5 h-3.5 border-l-2 border-b-2 border-[#14532D] absolute top-0 right-0" />
              <span className="text-xs font-bold text-[#14532D] text-center px-2">
                4 Equal Sides
                <br />+ 4 Square Corners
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
            3D Cube &amp; Tissue Box Prism: 4 roof + 4 floor + 4 walls = 12 edges!
          </div>
          <div className="flex items-center justify-center gap-7">
            {/* Color-coded 3D Cube */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 120 115" className="w-28 h-28">
                <polygon points="22,38 78,38 98,20 42,20" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
                <rect x="22" y="38" width="56" height="56" fill="#BBF7D0" stroke="#166534" strokeWidth="2" />
                <polygon points="78,38 98,20 98,76 78,94" fill="#86EFAC" stroke="#166534" strokeWidth="2" />
                {/* 4 upright edges in coral */}
                <line x1="22" y1="38" x2="22" y2="94" stroke="#EA580C" strokeWidth="3.5" />
                <line x1="78" y1="38" x2="78" y2="94" stroke="#EA580C" strokeWidth="3.5" />
                <line x1="98" y1="20" x2="98" y2="76" stroke="#EA580C" strokeWidth="3.5" />
                <line x1="42" y1="20" x2="42" y2="76" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="4 3" />
                {/* 4 bottom floor edges in blue */}
                <line x1="22" y1="94" x2="78" y2="94" stroke="#2563EB" strokeWidth="3.5" />
                <line x1="78" y1="94" x2="98" y2="76" stroke="#2563EB" strokeWidth="3.5" />
                <line x1="42" y1="76" x2="22" y2="94" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 3" />
                <line x1="42" y1="76" x2="98" y2="76" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 3" />
              </svg>
              <span className="text-[11px] font-bold text-[#163022]">3D Cube</span>
            </div>

            {/* Illustrated Tissue Box Rectangular Prism! */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 168 115" className="w-36 h-28">
                {/* Fluffy white tissue popping out the top! */}
                <path
                  d="M 64 34 C 54 14 70 2 84 12 C 94 2 114 14 102 34 Z"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="2"
                />
                <polygon points="18,45 120,45 144,25 42,25" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
                {/* Tissue slot oval */}
                <ellipse cx="82" cy="35" rx="22" ry="4.5" fill="#475569" />
                <rect x="18" y="45" width="102" height="50" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="2" />
                <polygon points="120,45 144,25 144,75 120,95" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2" />
                {/* 4 upright edges */}
                <line x1="18" y1="45" x2="18" y2="95" stroke="#EA580C" strokeWidth="3.5" />
                <line x1="120" y1="45" x2="120" y2="95" stroke="#EA580C" strokeWidth="3.5" />
                <line x1="144" y1="25" x2="144" y2="75" stroke="#EA580C" strokeWidth="3.5" />
                <line x1="42" y1="25" x2="42" y2="75" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="4 3" />
                {/* 4 bottom floor edges */}
                <line x1="18" y1="95" x2="120" y2="95" stroke="#2563EB" strokeWidth="3.5" />
                <line x1="120" y1="95" x2="144" y2="75" stroke="#2563EB" strokeWidth="3.5" />
                <line x1="42" y1="75" x2="18" y2="95" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 3" />
                <line x1="42" y1="75" x2="144" y2="75" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 3" />
              </svg>
              <span className="text-[11px] font-bold text-[#163022]">Tissue-Box Prism</span>
            </div>
          </div>
          <div className="font-math text-xs sm:text-sm font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            <span className="text-[#D97706]">4 top</span> +{' '}
            <span className="text-[#2563EB]">4 bottom</span> +{' '}
            <span className="text-[#EA580C]">4 walls</span> = 12 EDGES!
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_gs3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3 w-full max-w-lg"
        >
          {/* Illustrated 3D White Game Die! */}
          <motion.svg
            viewBox="0 0 110 100"
            className="w-24 h-22"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          >
            <polygon points="20,30 68,30 90,14 42,14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="20" y="30" width="48" height="48" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
            <polygon points="68,30 90,14 90,62 68,78" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.5" />
            {/* Dice pips: 5 on front, 2 on top, 3 on right */}
            <circle cx="33" cy="43" r="3.5" fill="#1E293B" />
            <circle cx="55" cy="43" r="3.5" fill="#1E293B" />
            <circle cx="44" cy="54" r="3.5" fill="#1E293B" />
            <circle cx="33" cy="65" r="3.5" fill="#1E293B" />
            <circle cx="55" cy="65" r="3.5" fill="#1E293B" />
            <circle cx="48" cy="22" r="2.8" fill="#1E293B" />
            <circle cx="64" cy="22" r="2.8" fill="#1E293B" />
            <circle cx="79" cy="46" r="2.8" fill="#1E293B" />
            {/* Glowing corner dots */}
            <circle cx="20" cy="30" r="4" fill="#3B82F6" />
            <circle cx="68" cy="30" r="4" fill="#3B82F6" />
            <circle cx="90" cy="14" r="4" fill="#3B82F6" />
            <circle cx="68" cy="78" r="4" fill="#3B82F6" />
          </motion.svg>

          <div className="grid grid-cols-3 gap-3 w-full text-center">
            <div className="p-3 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669]">
              <div className="font-math text-2xl font-bold text-[#065F46]">6</div>
              <div className="text-xs font-bold text-[#047857]">Flat Faces</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#FEF3C7] border-2 border-[#D97706]">
              <div className="font-math text-2xl font-bold text-[#92400E]">12</div>
              <div className="text-xs font-bold text-[#B45309]">Straight Edges</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#EFF6FF] border-2 border-[#3B82F6]">
              <div className="font-math text-2xl font-bold text-[#1D4ED8]">8</div>
              <div className="text-xs font-bold text-[#1E40AF]">Pointy Corners</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 10: LINE PLOTS (Illustrated Pea Pods, Thermometer, Leaves & Green Fence!)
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
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          {/* Illustrated Pea Pods Basket + Table! */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5 bg-[#F0FDF4] border-2 border-[#86EFAC] px-3 py-1.5 rounded-xl">
              <PeaPodProp peas={3} />
              <span className="text-xs font-bold text-[#166534]">
                Lin’s Pea Pods!
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5 bg-white p-2.5 rounded-xl border-2 border-[#D8E0D5]">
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
                  className={`px-2 py-1 rounded-lg text-center border font-math text-xs font-bold ${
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
                        className="w-3.5 h-3.5 rounded-full bg-[#16A34A] border border-[#14532D]"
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
              4 pods with 3 peas → 4 green dots above 3!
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
          className="flex flex-col items-center gap-3.5 w-full max-w-lg"
        >
          <div className="flex items-center gap-4">
            <ThermometerProp className="w-11 h-22 shrink-0" />
            <div className="space-y-2">
              <div className="text-sm font-bold text-[#162B20]">
                Esha’s Temperature Strip — light up every 76°F!
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[78, 76, 77, 76, 79, 80, 79, 81, 77, 76].map((temp, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: temp === 76 ? 1.08 : 1 }}
                    transition={{ delay: i * 0.09 }}
                    className={`w-9 h-9 rounded-lg font-math text-xs font-bold flex items-center justify-center border-2 ${
                      temp === 76
                        ? 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
                        : 'bg-white border-[#CBD5E1] text-[#64748B]'
                    }`}
                  >
                    {temp}°
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
          <div className="font-math text-sm sm:text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            Three 76°F days → Place 3 marks above 76!
          </div>
        </motion.div>
      )}

      {(sceneIdx === 2 || sceneIdx === 3) && (
        <motion.div
          key={`c_lp_${sceneIdx}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-2.5 w-full max-w-lg"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#162B20]">
            <AutumnLeafProp className="w-6 h-6 shrink-0" />
            <span>
              {sceneIdx === 2
                ? '“7 inches OR LONGER” = Put a glowing green fence before 7!'
                : '4 is ONLY 7 · 13 is ALL leaves · 7 or longer = 4 + 3 + 1 = 8!'}
            </span>
          </div>
          <div className="bg-white border-2 border-[#D8E0D5] rounded-2xl px-4 py-3 flex items-end gap-2.5 sm:gap-4 relative">
            {leafCols.map((col) => {
              const included = col.val >= 7;
              return (
                <React.Fragment key={col.val}>
                  {/* Glowing Green Wooden Fence right before 7! */}
                  {col.val === 7 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.5 }}
                      className="w-2 self-stretch bg-[#16A34A] rounded-full shadow-[0_0_10px_#22C55E] origin-bottom mx-0.5"
                      title="7 or longer fence"
                    />
                  )}
                  <div
                    className={`flex flex-col items-center gap-1 px-2 py-1 rounded-xl ${
                      included
                        ? 'bg-[#ECFDF5] border-2 border-[#059669]'
                        : 'opacity-45'
                    }`}
                  >
                    <div className="flex flex-col-reverse items-center gap-0.5 min-h-[72px]">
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
                </React.Fragment>
              );
            })}
          </div>
          <div className="font-math text-xs sm:text-sm font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl flex items-center gap-1.5">
            <AutumnLeafProp className="w-5 h-5" />
            4 (at 7) + 3 (at 8) + 1 (at 9) = 8 leaves!
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 11: MEASUREMENT UNITS — ALL REAL OBJECTS ILLUSTRATED & ANIMATED!
   (Ruler, Eyedropper, 1 L Bottle, Grape Juice Box, Soup Bowl, Kiddie Pool,
    Birdbath, Watering Can, Paperclip, Heavy Hardcover Book, Red Bicycle!)
   ============================================================================ */

export function CartoonMeasurementUnits({ sceneIdx }: { sceneIdx: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-3 sm:px-4 py-2 gap-3">
      {sceneIdx === 0 && (
        <motion.div
          key="c_mu0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-2 gap-3.5 w-full max-w-lg"
        >
          {/* Crossed-out yellow wooden ruler */}
          <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] flex flex-col items-center text-center gap-2 relative">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626]">
              <X className="w-4 h-4 stroke-[3]" /> Length Only!
            </div>
            <div className="relative flex items-center justify-center py-1">
              <RulerProp className="w-28 h-12 opacity-65" label="cm / m" />
              <X className="w-12 h-12 text-[#DC2626] stroke-[3.5] absolute" />
            </div>
            <div className="text-xs font-bold text-[#991B1B]">
              Rulers measure length, NOT drinks!
            </div>
          </div>

          {/* Animated Eyedropper (1 mL) + 1 L Water Bottle */}
          <div className="p-3.5 rounded-2xl bg-[#EFF6FF] border-2 border-[#2563EB] flex flex-col items-center text-center gap-2">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8]">
              <Check className="w-4 h-4 stroke-[3]" /> Liquid Volume!
            </div>
            <div className="flex items-end justify-center gap-3">
              <div className="flex flex-col items-center">
                <EyedropperProp className="w-11 h-16" />
                <span className="font-math text-[11px] font-extrabold text-[#0284C7]">1 mL</span>
              </div>
              <div className="flex flex-col items-center">
                <WaterBottle1LProp className="w-11 h-18" />
                <span className="font-math text-[11px] font-extrabold text-[#1E3A8A]">1 Liter</span>
              </div>
            </div>
            <div className="text-xs font-bold text-[#1D4ED8]">
              Small = mL · Big = Liters (L)!
            </div>
          </div>
        </motion.div>
      )}

      {sceneIdx === 1 && (
        <motion.div
          key="c_mu1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl"
        >
          {/* Milliliters (mL): ILLUSTRATED GRAPE JUICE BOX + STEAMING SOUP BOWL! */}
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-3.5 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] flex flex-col items-center text-center gap-2"
          >
            <div className="font-math text-base sm:text-lg font-extrabold text-[#065F46]">
              Milliliters (mL) · &lt; 1 Liter
            </div>
            <div className="flex items-end justify-center gap-4 py-1">
              <div className="flex flex-col items-center gap-1">
                <JuiceBoxProp className="w-15 h-20" />
                <span className="text-[11px] font-bold text-[#5B21B6] bg-white px-2 py-0.5 rounded-lg border border-[#DDD6FE]">
                  Juice Box
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <SoupBowlProp className="w-20 h-16" />
                <span className="text-[11px] font-bold text-[#B45309] bg-white px-2 py-0.5 rounded-lg border border-[#FDE68A]">
                  Soup Bowl
                </span>
              </div>
            </div>
            <div className="text-[11px] font-bold text-[#047857]">
              Both hold LESS than 1 big water bottle!
            </div>
          </motion.div>

          {/* Liters (L): ILLUSTRATED KIDDIE POOL + BIRDBATH + WATERING CAN! */}
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="p-3.5 rounded-2xl bg-[#FFFBEB] border-2 border-[#D97706] flex flex-col items-center text-center gap-2"
          >
            <div className="font-math text-base sm:text-lg font-extrabold text-[#92400E]">
              Liters (L) · Many Bottles!
            </div>
            <div className="flex items-end justify-center gap-2.5 py-1">
              <div className="flex flex-col items-center gap-1">
                <KiddiePoolProp className="w-18 h-13" />
                <span className="text-[10px] font-bold text-[#163022] bg-white px-1.5 py-0.5 rounded border border-[#FDE68A]">
                  Kiddie Pool
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <BirdbathProp className="w-14 h-14" />
                <span className="text-[10px] font-bold text-[#163022] bg-white px-1.5 py-0.5 rounded border border-[#FDE68A]">
                  Birdbath
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <WateringCanProp className="w-16 h-14" />
                <span className="text-[10px] font-bold text-[#163022] bg-white px-1.5 py-0.5 rounded border border-[#FDE68A]">
                  Watering Can
                </span>
              </div>
            </div>
            <div className="text-[11px] font-bold text-[#B45309]">
              Hold MANY big 1-Liter bottles!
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
          <div className="p-4 rounded-2xl bg-white border-2 border-[#D8E0D5] flex flex-col items-center text-center gap-2">
            <PaperclipProp className="w-14 h-16" />
            <div className="font-math text-xl font-bold text-[#162B20]">1 gram (g)</div>
            <div className="text-xs font-bold text-[#1F6F4A]">
              Super light — like 1 tiny paperclip!
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#059669] flex flex-col items-center text-center gap-2">
            <HardcoverBookProp className="w-16 h-16" />
            <div className="font-math text-xl font-bold text-[#065F46]">1 kilogram (kg)</div>
            <div className="text-xs font-bold text-[#047857]">
              = 1,000 g — like 1 heavy book!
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
          className="flex flex-col items-center gap-2.5 w-full max-w-xl"
        >
          {/* Illustrated Red Kids Bicycle! */}
          <div className="flex items-center justify-center gap-4 bg-white border-2 border-[#D7E6CA] rounded-2xl px-5 py-2 shadow-xs">
            <RedBicycleProp className="w-32 h-20" />
            <span className="font-math text-2xl font-extrabold text-[#16A34A]">≈</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center -space-x-4">
                {[0, 1, 2, 3].map((b) => (
                  <HardcoverBookProp key={b} className="w-11 h-11" />
                ))}
              </div>
              <span className="font-math text-xs font-extrabold text-[#065F46]">
                10 Heavy Books = 10 kg!
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 w-full text-center">
            <div className="p-2.5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] flex flex-col items-center opacity-80">
              <div className="font-math text-sm font-bold text-[#991B1B] line-through">
                10 g / 1,000 g
              </div>
              <div className="text-[11px] text-[#991B1B]">Only 10 clips / 1 book!</div>
            </div>
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
              className="p-2.5 rounded-xl bg-[#ECFDF5] border-2 border-[#059669] flex flex-col items-center"
            >
              <div className="font-math text-base font-extrabold text-[#065F46]">✓ 10 kg</div>
              <div className="text-[11px] font-bold text-[#047857]">Just right!</div>
            </motion.div>
            <div className="p-2.5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] flex flex-col items-center opacity-80">
              <div className="font-math text-sm font-bold text-[#991B1B] line-through">100 kg</div>
              <div className="text-[11px] text-[#991B1B]">Heavier than a grown-up!</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   CARTOON 12: MONEY & MAKING CHANGE (Coins, Ruler, Eraser, Magazine, $1/$2/$5 Bills!)
   ============================================================================ */

export function CartoonMoneyChange({ sceneIdx }: { sceneIdx: number }) {
  const coinShowcase: USCoinKind[] = ['quarter', 'dime', 'nickel', 'penny'];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-2 gap-3.5">
      {sceneIdx === 0 && (
        <motion.div
          key="c_mc0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3.5"
        >
          <div className="text-sm font-bold text-[#162B20]">
            Meet the 4 Real US Coins — always count biggest value first!
          </div>
          <div className="flex items-end justify-center gap-4 sm:gap-7 flex-wrap">
            {coinShowcase.map((kind, i) => (
              <motion.div
                key={kind}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2, type: 'spring' }}
                className="flex flex-col items-center"
              >
                <RealUSCoin kind={kind} size="lg" showCaption />
              </motion.div>
            ))}
          </div>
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
            Step 1: Add BOTH school items Eric bought!
          </div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <div className="px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#D8E0D5] flex flex-col items-center gap-1">
              <RulerProp className="w-24 h-10" />
              <div className="text-xs font-bold text-[#4A6154]">Ruler</div>
              <div className="font-math text-lg font-extrabold text-[#162B20]">$1.29</div>
            </div>
            <span className="font-math text-2xl font-bold">+</span>
            <div className="px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#D8E0D5] flex flex-col items-center gap-1">
              <EraserProp className="w-18 h-10" />
              <div className="text-xs font-bold text-[#4A6154]">Eraser</div>
              <div className="font-math text-lg font-extrabold text-[#162B20]">$0.39</div>
            </div>
            <span className="font-math text-2xl font-bold">=</span>
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
              className="px-4 py-3 rounded-2xl bg-[#FEF3C7] border-2 border-[#D97706] text-center"
            >
              <div className="text-xs font-bold text-[#92400E]">Total Spent</div>
              <div className="font-math text-2xl font-extrabold text-[#92400E]">$1.68</div>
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
          className="flex flex-col items-center gap-3 w-full max-w-xl"
        >
          <div className="flex items-center gap-2.5 flex-wrap justify-center">
            <div className="flex -space-x-6">
              <RealUSDollarBill amount={1} size="sm" />
              <RealUSDollarBill amount={1} size="sm" />
            </div>
            <span className="text-sm font-bold text-[#162B20]">
              Paid $2.00 — Count UP from $1.68!
            </span>
          </div>

          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            <span className="px-2.5 py-1.5 rounded-xl bg-white border-2 border-[#CBD5E1] font-math text-sm font-bold">
              $1.68
            </span>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-0.5">
                <RealUSCoin kind="penny" size="sm" />
                <RealUSCoin kind="penny" size="sm" />
              </div>
              <span className="text-[10px] font-bold text-[#C2410C] mt-0.5">→ $1.70</span>
            </div>
            <div className="flex flex-col items-center">
              <RealUSCoin kind="nickel" size="sm" />
              <span className="text-[10px] font-bold text-[#475569] mt-0.5">→ $1.75</span>
            </div>
            <div className="flex flex-col items-center">
              <RealUSCoin kind="quarter" size="sm" />
              <span className="text-[10px] font-bold text-[#059669] mt-0.5">→ $2.00!</span>
            </div>
          </div>

          <div className="font-math text-sm sm:text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            1 Quarter + 1 Nickel + 2 Pennies = 32¢ change!
          </div>
        </motion.div>
      )}

      {sceneIdx === 3 && (
        <motion.div
          key="c_mc3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-3 w-full max-w-xl"
        >
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <MagazineProp className="w-13 h-16" />
            <span className="text-xs sm:text-sm font-bold text-[#162B20]">
              Miguel’s $3.35 Magazine paid with
            </span>
            <RealUSDollarBill amount={5} size="sm" />
          </div>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <span className="px-2.5 py-1.5 rounded-xl bg-white border-2 border-[#CBD5E1] font-math text-xs sm:text-sm font-bold">
              $3.35
            </span>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1">
                <RealUSCoin kind="quarter" size="sm" />
                <RealUSCoin kind="quarter" size="sm" />
                <RealUSCoin kind="dime" size="sm" />
                <RealUSCoin kind="nickel" size="sm" />
              </div>
              <span className="text-[10px] font-bold text-[#B45309] mt-0.5">+65¢ → $4.00</span>
            </div>
            <div className="flex flex-col items-center">
              <RealUSDollarBill amount={1} size="sm" />
              <span className="text-[10px] font-bold text-[#059669] mt-0.5">+$1 → $5.00!</span>
            </div>
          </div>

          <div className="font-math text-sm sm:text-base font-bold text-[#065F46] bg-[#ECFDF5] border-2 border-[#059669] px-4 py-1.5 rounded-xl">
            Total Change = $1.65 (1 Dollar + 65¢!)
          </div>
        </motion.div>
      )}
    </div>
  );
}
