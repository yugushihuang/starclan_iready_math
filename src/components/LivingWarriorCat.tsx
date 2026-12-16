import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CatAccessoryId } from '../types';
import { playCorrectSound, playSelectSound } from '../utils/audio';

export type CatActionPose =
  | 'curious'
  | 'counting'
  | 'pounce'
  | 'alert'
  | 'cheer'
  | 'walk';

interface CatVisualDesign {
  name: string;
  bodyMain: string;
  bodyLight: string;
  belly: string;
  stripes: string;
  earInner: string;
  eyeColor: string;
  eyeRing: string;
  nose: string;
  accessory:
    | 'brightheart_wreath'
    | 'clover_daisy'
    | 'fern_bell'
    | 'bluebell_herbs'
    | 'purple_berries'
    | 'maple_leaf'
    | 'marigold'
    | 'star_blossoms'
    | 'bluestar_circlet'
    | 'dawn_crown';
  isWhiteAndGinger?: boolean;
  isSolidWhite?: boolean;
  hasWhiteRightPaw?: boolean;
}

const CAT_DESIGNS: Record<string, CatVisualDesign> = {
  brightheart: {
    name: 'Brightheart',
    bodyMain: '#FFFFFF',
    bodyLight: '#FFFDF8',
    belly: '#FFF7ED',
    stripes: '#EA7B2A',
    earInner: '#FDA4AF',
    eyeColor: '#38BDF8',
    eyeRing: '#0284C7',
    nose: '#FB7185',
    accessory: 'brightheart_wreath',
    isWhiteAndGinger: true,
  },
  cloudtail: {
    name: 'Cloudtail',
    bodyMain: '#FFFFFF',
    bodyLight: '#FFFFFF',
    belly: '#F8FAFC',
    stripes: '#94A3B8',
    earInner: '#FBCFE8',
    eyeColor: '#38BDF8',
    eyeRing: '#0284C7',
    nose: '#F472B6',
    accessory: 'clover_daisy',
    isSolidWhite: true,
  },
  firestar: {
    name: 'Firestar',
    bodyMain: '#EA7B2A',
    bodyLight: '#F9A852',
    belly: '#FDE4C8',
    stripes: '#B84B14',
    earInner: '#F9A8B8',
    eyeColor: '#22C55E',
    eyeRing: '#15803D',
    nose: '#F472B6',
    accessory: 'fern_bell',
  },
  jayfeather: {
    name: 'Jayfeather',
    bodyMain: '#94A3B8',
    bodyLight: '#CBD5E1',
    belly: '#F1F5F9',
    stripes: '#475569',
    earInner: '#F5B0C0',
    eyeColor: '#7DD3FC',
    eyeRing: '#38BDF8',
    nose: '#D98A9C',
    accessory: 'bluebell_herbs',
  },
  silverstream: {
    name: 'Silverstream',
    bodyMain: '#9BA8B8',
    bodyLight: '#CBD5E1',
    belly: '#F1F5F9',
    stripes: '#64748B',
    earInner: '#F9B4C4',
    eyeColor: '#38BDF8',
    eyeRing: '#0369A1',
    nose: '#EC93A5',
    accessory: 'purple_berries',
  },
  squirrelflight: {
    name: 'Squirrelflight',
    bodyMain: '#C94B18',
    bodyLight: '#E87035',
    belly: '#FDE1C4',
    stripes: '#8C2D09',
    earInner: '#F9A8B8',
    eyeColor: '#22C55E',
    eyeRing: '#15803D',
    nose: '#FB7185',
    accessory: 'maple_leaf',
    hasWhiteRightPaw: true,
  },
  leafpool: {
    name: 'Leafpool',
    bodyMain: '#C27834',
    bodyLight: '#DF9B55',
    belly: '#FDE8CC',
    stripes: '#7C4214',
    earInner: '#F5A5B4',
    eyeColor: '#F59E0B',
    eyeRing: '#B45309',
    nose: '#D97777',
    accessory: 'marigold',
  },
  graystripe: {
    name: 'Graystripe',
    bodyMain: '#5C697D',
    bodyLight: '#8290A6',
    belly: '#CBD5E1',
    stripes: '#334155',
    earInner: '#D89BA8',
    eyeColor: '#FBBF24',
    eyeRing: '#B45309',
    nose: '#8F6A73',
    accessory: 'star_blossoms',
  },
  bluestar: {
    name: 'Bluestar',
    bodyMain: '#6B7E99',
    bodyLight: '#94A8C4',
    belly: '#E2E8F0',
    stripes: '#334155',
    earInner: '#E2A9B8',
    eyeColor: '#3B82F6',
    eyeRing: '#1D4ED8',
    nose: '#94747E',
    accessory: 'bluestar_circlet',
  },
  sandstorm: {
    name: 'Sandstorm',
    bodyMain: '#F29F3D',
    bodyLight: '#FBC978',
    belly: '#FFF3DC',
    stripes: '#C46819',
    earInner: '#FBB6C4',
    eyeColor: '#84CC16',
    eyeRing: '#3F6212',
    nose: '#F472B6',
    accessory: 'dawn_crown',
  },
};

const PET_PHRASES = ['Purrrr! ✨', 'Meow! 🐾', 'High-paw!', 'You got this!', 'StarClan power!'];

/**
 * Fully articulated, living animated canonical Warrior Cat character with independent
 * moving tail, ears, blinking eyes, talking mouth, animated paws, tap-to-pet bursts,
 * AND live equippable StarClan dress-up accessories!
 */
export function LivingWarriorCat({
  catId,
  pose = 'curious',
  facing = 'right',
  talking = false,
  size = 'md',
  interactive = true,
  equippedAccessory = 'none',
  className = '',
}: {
  catId: string;
  pose?: CatActionPose;
  facing?: 'left' | 'right';
  talking?: boolean;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  equippedAccessory?: CatAccessoryId;
  className?: string;
}) {
  const design = CAT_DESIGNS[catId] ?? CAT_DESIGNS.brightheart;
  const [petBurstId, setPetBurstId] = useState(0);
  const [isPurring, setIsPurring] = useState(false);

  const handlePet = () => {
    if (!interactive) return;
    setPetBurstId((n) => n + 1);
    setIsPurring(true);
    if (pose === 'cheer') {
      playCorrectSound(true);
    } else {
      playSelectSound(true);
    }
    window.setTimeout(() => setIsPurring(false), 1100);
  };

  const dimClass =
    size === 'sm'
      ? 'w-16 h-16'
      : size === 'lg'
        ? 'w-32 h-32 sm:w-36 sm:h-36'
        : 'w-24 h-24 sm:w-32 sm:h-32';

  const uid = `${catId}_${size}`;
  const isHappyEyes = pose === 'cheer' || isPurring;
  const isAlert = pose === 'alert' && !isPurring;
  const lookOffsetX = facing === 'right' ? 1.8 : -1.8;

  // Full-body storybook acting choreography
  const bodyMotion = isPurring
    ? { y: [0, -18, 0, -10, 0], rotate: [0, -6, 6, 0], scale: [1, 1.09, 0.97, 1] }
    : pose === 'cheer'
      ? { y: [0, -16, 0, -9, 0], rotate: [0, -5, 5, 0], scale: [1, 1.06, 1] }
      : pose === 'pounce'
        ? { y: [0, 4, -14, 0], x: [0, -4, 10, 0], scaleY: [1, 0.92, 1.07, 1] }
        : pose === 'walk'
          ? { y: [0, -7, 0, -7, 0], rotate: [-2.5, 2.5, -2.5] }
          : pose === 'alert'
            ? { x: [0, -5, 5, -4, 4, 0], rotate: [0, -4, 4, -3, 0] }
            : pose === 'counting'
              ? { y: [0, -8, 0], rotate: [0, 3, 0] }
              : { y: [0, -4, 0], rotate: [-1.5, 2, -1.5] };

  const bodyDuration = isPurring
    ? 0.85
    : pose === 'cheer'
      ? 1.15
      : pose === 'pounce'
        ? 1.6
        : pose === 'walk'
          ? 0.75
          : pose === 'alert'
            ? 1.25
            : pose === 'counting'
              ? 1.05
              : 2.3;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${dimClass} ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      onClick={handlePet}
      title={interactive ? `Tap ${design.name} for a high-paw!` : undefined}
    >
      {/* Floating Heart & Star Burst when the 7-year-old taps the cat! */}
      <AnimatePresence>
        {petBurstId > 0 && isPurring && (
          <motion.div
            key={petBurstId}
            initial={{ opacity: 1, y: 0, scale: 0.6 }}
            animate={{ opacity: 0, y: -38, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="absolute -top-3 inset-x-0 flex flex-col items-center pointer-events-none z-30"
          >
            <span className="px-2 py-0.5 rounded-full bg-[#FEF3C7] border border-[#F59E0B] text-[10px] font-bold text-[#92400E] shadow-xs whitespace-nowrap">
              {PET_PHRASES[petBurstId % PET_PHRASES.length]}
            </span>
            <div className="flex gap-2 text-sm mt-0.5">
              <span className="text-[#F43F5E]">♥</span>
              <span className="text-[#F59E0B]">★</span>
              <span className="text-[#F43F5E]">♥</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Articulated Animated Cat SVG */}
      <motion.svg
        viewBox="0 0 160 160"
        className={`w-full h-full overflow-visible drop-shadow-[0_6px_10px_rgba(22,43,32,0.22)] ${
          facing === 'left' ? '-scale-x-100' : ''
        }`}
        animate={bodyMotion}
        transition={{
          repeat: isPurring ? 0 : Infinity,
          duration: bodyDuration,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <radialGradient id={`fur_${uid}`} cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor={design.bodyLight} />
            <stop offset="70%" stopColor={design.bodyMain} />
            <stop offset="100%" stopColor={design.stripes} />
          </radialGradient>
          <radialGradient id={`head_${uid}`} cx="48%" cy="40%" r="62%">
            <stop offset="0%" stopColor={design.bodyLight} />
            <stop offset="78%" stopColor={design.bodyMain} />
            <stop offset="100%" stopColor={design.stripes} />
          </radialGradient>
          <linearGradient id={`eye_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={design.eyeRing} />
            <stop offset="55%" stopColor={design.eyeColor} />
            <stop offset="100%" stopColor="#ECFDF5" />
          </linearGradient>
        </defs>

        {/* Soft Moss Shadow Under Paws */}
        <motion.ellipse
          cx="82"
          cy="146"
          rx="38"
          ry="7"
          fill="#162B20"
          opacity="0.16"
          animate={
            pose === 'cheer' || isPurring
              ? { rx: [38, 26, 38], opacity: [0.16, 0.08, 0.16] }
              : { rx: [38, 34, 38] }
          }
          transition={{ repeat: Infinity, duration: bodyDuration }}
        />

        {/* UNLOCKABLE BACK GEAR: StarClan Hero Cape & Starlight Fairy Wings */}
        {equippedAccessory === 'rainbow_cape' && (
          <motion.g
            style={{ originX: '76px', originY: '98px' }}
            animate={{ rotate: [-3, 5, -3] }}
            transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
          >
            <path
              d="M 58 96 Q 34 114 26 138 Q 52 146 82 134 L 94 98 Z"
              fill="#10B981"
              stroke="#047857"
              strokeWidth="2.2"
            />
            <path
              d="M 58 98 Q 40 116 34 134 Q 52 138 72 130"
              fill="none"
              stroke="#FDE047"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </motion.g>
        )}

        {equippedAccessory === 'heart_wings' && (
          <motion.g
            style={{ originX: '72px', originY: '108px' }}
            animate={{ scaleY: [1, 1.14, 0.94, 1], rotate: [-4, 6, -4] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <path
              d="M 60 108 C 28 74, 14 96, 32 114 C 18 122, 34 136, 58 118 Z"
              fill="#E9D5FF"
              fillOpacity="0.82"
              stroke="#A855F7"
              strokeWidth="2"
            />
            <path
              d="M 102 108 C 134 74, 146 96, 128 114 C 142 122, 126 136, 102 118 Z"
              fill="#FBCFE8"
              fillOpacity="0.8"
              stroke="#EC4899"
              strokeWidth="2"
            />
          </motion.g>
        )}

        {/* 1. ARTICULATED WAGGLING FLUFFY STRIPED TAIL */}
        <motion.g
          style={{ originX: '48px', originY: '124px' }}
          animate={{
            rotate:
              pose === 'cheer' || isPurring
                ? [-22, 26, -22]
                : pose === 'alert'
                  ? [-6, 8, -6]
                  : [-14, 16, -14],
          }}
          transition={{
            repeat: Infinity,
            duration: pose === 'cheer' || isPurring ? 0.55 : 1.45,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M 48 124 C 24 122, 10 102, 17 82 C 21 71, 31 71, 32 80 C 33 90, 27 104, 52 114 Z"
            fill={`url(#fur_${uid})`}
            stroke={design.stripes}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Cute Tail Stripes + Fluffy White Tip */}
          <path d="M 22 104 Q 28 102 31 108" stroke={design.stripes} strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M 18 92 Q 24 90 27 96" stroke={design.stripes} strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="77" r="6" fill={design.belly} />
        </motion.g>

        {/* 2. PLUMP 3D-SHADED CAT BODY */}
        <ellipse
          cx="80"
          cy="118"
          rx="32"
          ry="27"
          fill={`url(#fur_${uid})`}
          stroke={design.stripes}
          strokeWidth="2.2"
        />
        {/* Cozy Fluffy Belly Patch */}
        <ellipse cx="86" cy="121" rx="18" ry="18" fill={design.belly} opacity="0.92" />
        {/* Brightheart's iconic warm ginger coat patches OR Cloudtail pure white OR Tabby stripes */}
        {design.isWhiteAndGinger ? (
          <g>
            <ellipse cx="63" cy="116" rx="14" ry="11" fill="#F28C38" opacity="0.92" />
            <ellipse cx="98" cy="111" rx="10" ry="8" fill="#F28C38" opacity="0.88" />
          </g>
        ) : design.isSolidWhite ? null : (
          <>
            {/* Side Tabby Stripes */}
            <path d="M 55 112 Q 63 114 60 120" stroke={design.stripes} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
            <path d="M 54 122 Q 62 124 60 130" stroke={design.stripes} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
          </>
        )}

        {/* Back Paw */}
        <motion.ellipse
          cx="62"
          cy="141"
          rx="11"
          ry="7.5"
          fill={design.belly}
          stroke={design.stripes}
          strokeWidth="2"
          animate={pose === 'walk' ? { x: [-5, 5, -5], y: [0, -4, 0] } : {}}
          transition={{ repeat: Infinity, duration: 0.7 }}
        />

        {/* 3. LEFT FRONT PAW (Steps, Waves, or Cheers!) */}
        <motion.g
          style={{ originX: '72px', originY: '124px' }}
          animate={
            pose === 'cheer' || isPurring
              ? { rotate: [-42, -62, -38], y: [-6, -12, -6] }
              : pose === 'walk'
                ? { x: [4, -5, 4], y: [0, -5, 0] }
                : pose === 'alert'
                  ? { rotate: [-28, -36, -28], y: [-4, -6, -4] }
                  : { rotate: [0, -4, 0] }
          }
          transition={{ repeat: Infinity, duration: 0.85, ease: 'easeInOut' }}
        >
          <rect
            x="64"
            y="120"
            width="14"
            height="22"
            rx="7"
            fill={design.bodyLight}
            stroke={design.stripes}
            strokeWidth="2"
          />
          <ellipse cx="71" cy="141" rx="9" ry="6.5" fill={design.belly} stroke={design.stripes} strokeWidth="2" />
        </motion.g>

        {/* 4. RIGHT FRONT PAW (Reaches Out to Point, Count, Pounce, or High-Paw!) */}
        <motion.g
          style={{ originX: '98px', originY: '118px' }}
          animate={
            pose === 'cheer' || isPurring
              ? { rotate: [-52, -78, -48], y: [-10, -18, -10] }
              : pose === 'counting'
                ? { rotate: [-24, -48, -18], x: [0, 7, 0], y: [-2, -8, -2] }
                : pose === 'pounce'
                  ? { rotate: [-38, -12, -45], x: [0, 12, 0], y: [-6, -14, -4] }
                  : pose === 'alert'
                    ? { rotate: [-35, -45, -35], y: [-6, -9, -6] }
                    : pose === 'walk'
                      ? { x: [-5, 5, -5], y: [-4, 0, -4] }
                      : { rotate: [-14, -28, -14], x: [0, 5, 0] }
          }
          transition={{
            repeat: Infinity,
            duration: pose === 'counting' ? 0.8 : pose === 'cheer' ? 0.65 : 1.35,
            ease: 'easeInOut',
          }}
        >
          <rect
            x="92"
            y="116"
            width="15"
            height="24"
            rx="7.5"
            fill={design.hasWhiteRightPaw ? '#FFFFFF' : design.bodyLight}
            stroke={design.stripes}
            strokeWidth="2"
          />
          <ellipse
            cx="100"
            cy="139"
            rx="9.5"
            ry="7"
            fill={design.hasWhiteRightPaw ? '#FFFFFF' : design.belly}
            stroke={design.stripes}
            strokeWidth="2"
          />
          {/* Cute Pink Paw Pads Visible When Waving/Counting */}
          {(pose === 'cheer' || pose === 'counting' || pose === 'pounce' || isPurring) && (
            <g opacity="0.85">
              <circle cx="97" cy="138" r="1.8" fill="#F9A8D4" />
              <circle cx="101" cy="136.5" r="1.8" fill="#F9A8D4" />
              <circle cx="104" cy="138.5" r="1.8" fill="#F9A8D4" />
            </g>
          )}
        </motion.g>

        {/* 5. COLLAR / GARLAND ACCESSORIES AROUND NECK */}
        {design.accessory === 'fern_bell' && (
          <g>
            {/* Lush Green Fern Collar (Flamepaw from Reference Video!) */}
            {[-26, -16, -6, 6, 16, 26].map((ang, i) => (
              <motion.path
                key={i}
                d="M 82 95 L 77 109 L 82 113 L 87 109 Z"
                fill={i % 2 === 0 ? '#22C55E' : '#16A34A'}
                stroke="#14532D"
                strokeWidth="1.2"
                transform={`rotate(${ang} 82 95)`}
              />
            ))}
            <path d="M 56 96 Q 82 104 108 96" stroke="#78350F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            {/* Jingling Tiny Silver Bell! */}
            <motion.g
              style={{ originX: '82px', originY: '101px' }}
              animate={talking || pose === 'cheer' || pose === 'counting' ? { rotate: [-14, 14, -14] } : { rotate: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 0.7 }}
            >
              <circle cx="82" cy="107" r="6.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
              <circle cx="80" cy="105" r="1.8" fill="#FFFFFF" />
              <line x1="82" y1="109" x2="82" y2="113" stroke="#334155" strokeWidth="1.8" />
            </motion.g>
          </g>
        )}

        {design.accessory === 'marigold' && (
          <g>
            {/* Fernleaf's Green Herb & Golden Marigold Garland */}
            <path d="M 54 96 Q 82 108 110 96" stroke="#15803D" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="64" cy="102" r="6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.4" />
            <circle cx="64" cy="102" r="2.2" fill="#FEF08A" />
            <circle cx="82" cy="106" r="7" fill="#FBBF24" stroke="#B45309" strokeWidth="1.4" />
            <circle cx="82" cy="106" r="2.6" fill="#FEF08A" />
            <circle cx="100" cy="101" r="6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.4" />
            <circle cx="100" cy="101" r="2.2" fill="#FEF08A" />
            <ellipse cx="73" cy="106" rx="5" ry="2.6" fill="#22C55E" transform="rotate(-20 73 106)" />
            <ellipse cx="92" cy="105" rx="5" ry="2.6" fill="#22C55E" transform="rotate(20 92 105)" />
          </g>
        )}

        {design.accessory === 'dawn_crown' && (
          <g>
            {/* Sandstorm's Braided Fern & Golden Sunrise Garland */}
            <path d="M 55 96 Q 82 106 109 96" stroke="#16A34A" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <circle cx="82" cy="105" r="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
            <circle cx="82" cy="105" r="2.2" fill="#FEF9C3" />
            <circle cx="71" cy="103" r="3.2" fill="#FB923C" stroke="#C2410C" strokeWidth="1.1" />
            <circle cx="93" cy="103" r="3.2" fill="#FB923C" stroke="#C2410C" strokeWidth="1.1" />
          </g>
        )}

        {design.accessory === 'bluebell_herbs' && (
          <g>
            {/* Jayfeather's Healing Mint & Bluebell Neck Bundle */}
            <path d="M 56 96 Q 82 106 108 96" stroke="#15803D" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <ellipse cx="76" cy="106" rx="6" ry="3.2" fill="#22C55E" transform="rotate(-24 76 106)" />
            <ellipse cx="88" cy="106" rx="6" ry="3.2" fill="#16A34A" transform="rotate(24 88 106)" />
            <circle cx="82" cy="109" r="4.5" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.2" />
            <circle cx="77" cy="112" r="3.4" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1" />
            <circle cx="87" cy="112" r="3.4" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1" />
          </g>
        )}

        {/* UNLOCKABLE NECK GEAR: Cozy Berry Scarf */}
        {equippedAccessory === 'berry_scarf' && (
          <g>
            <path d="M 52 94 Q 82 109 112 94" stroke="#E11D48" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M 54 94 Q 82 108 110 94" stroke="#FDA4AF" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
            <path d="M 92 101 L 103 122 L 91 124 L 83 104 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.4" />
            <circle cx="82" cy="106" r="4.2" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
          </g>
        )}

        {/* 6. ARTICULATED EXPRESSIVE CAT HEAD (Tilts & Nods!) */}
        <motion.g
          style={{ originX: '82px', originY: '88px' }}
          animate={
            talking
              ? { rotate: [-2.5, 3, -2, 2.5, -2.5], y: [0, -1.5, 0] }
              : pose === 'curious'
                ? { rotate: [-4, 5, -4] }
                : pose === 'alert'
                  ? { rotate: [-6, 6, -6] }
                  : { rotate: [-1.5, 2, -1.5] }
          }
          transition={{
            repeat: Infinity,
            duration: talking ? 1.1 : 2.2,
            ease: 'easeInOut',
          }}
        >
          {/* Left Ear (Independent Twitch!) */}
          <motion.g
            style={{ originX: '54px', originY: '48px' }}
            animate={
              isAlert
                ? { rotate: -18 }
                : { rotate: [0, -9, 2, 0, 0, 0] }
            }
            transition={{ repeat: Infinity, duration: 3.1, ease: 'easeInOut' }}
          >
            <path
              d="M 46 54 L 40 20 Q 41 14 48 18 L 70 36 Z"
              fill={`url(#head_${uid})`}
              stroke={design.stripes}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M 48 48 L 45 25 L 62 37 Z" fill={design.earInner} />
          </motion.g>

          {/* Right Ear (Independent Twitch!) */}
          <motion.g
            style={{ originX: '110px', originY: '48px' }}
            animate={
              isAlert
                ? { rotate: 18 }
                : { rotate: [0, 0, 0, 10, -2, 0] }
            }
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          >
            <path
              d="M 118 54 L 124 20 Q 123 14 116 18 L 94 36 Z"
              fill={`url(#head_${uid})`}
              stroke={design.stripes}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M 116 48 L 119 25 L 102 37 Z" fill={design.earInner} />
          </motion.g>

          {/* Ear Accessories (Silvermist's Purple Berries / Starshadow's White Blossoms!) */}
          {design.accessory === 'purple_berries' && (
            <g>
              {/* Left & Right Ear Purple Forest Berries + Green Leaves */}
              <ellipse cx="42" cy="40" rx="7" ry="3.5" fill="#22C55E" stroke="#15803D" strokeWidth="1.2" transform="rotate(-35 42 40)" />
              <circle cx="46" cy="44" r="4" fill="#6D28D9" stroke="#4C1D95" strokeWidth="1.2" />
              <circle cx="44.8" cy="42.8" r="1.1" fill="#DDD6FE" />
              <circle cx="51" cy="39" r="3.6" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.2" />
              <ellipse cx="122" cy="40" rx="7" ry="3.5" fill="#22C55E" stroke="#15803D" strokeWidth="1.2" transform="rotate(35 122 40)" />
              <circle cx="118" cy="44" r="4" fill="#6D28D9" stroke="#4C1D95" strokeWidth="1.2" />
              <circle cx="116.8" cy="42.8" r="1.1" fill="#DDD6FE" />
            </g>
          )}

          {design.accessory === 'star_blossoms' && (
            <g>
              {/* Starshadow's White Star-Shaped Woodland Blossoms */}
              <g transform="translate(46, 42)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.5" rx="2.3" ry="4.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.7" transform={`rotate(${a})`} />
                ))}
                <circle cx="0" cy="0" r="2.2" fill="#FBBF24" />
              </g>
              <g transform="translate(56, 34) scale(0.75)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.5" rx="2.3" ry="4.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.7" transform={`rotate(${a})`} />
                ))}
                <circle cx="0" cy="0" r="2.2" fill="#FBBF24" />
              </g>
            </g>
          )}

          {/* Round Fluffy Cat Head */}
          <ellipse
            cx="82"
            cy="64"
            rx="38"
            ry="32"
            fill={`url(#head_${uid})`}
            stroke={design.stripes}
            strokeWidth="2.2"
          />

          {/* Brightheart's signature warm ginger forehead & side patches OR Cloudtail white OR Tabby stripes */}
          {design.isWhiteAndGinger ? (
            <g>
              <path
                d="M 46 56 Q 54 34 78 34 Q 70 50 56 64 Q 46 65 46 56 Z"
                fill="#F28C38"
                opacity="0.92"
              />
              <path
                d="M 92 35 Q 112 38 118 57 Q 108 62 96 54 Q 90 45 92 35 Z"
                fill="#F28C38"
                opacity="0.9"
              />
            </g>
          ) : design.isSolidWhite ? null : (
            <>
              {/* Cute Forehead Tabby "M" Stripes */}
              <path d="M 73 36 L 76 46" stroke={design.stripes} strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
              <path d="M 82 34 L 82 47" stroke={design.stripes} strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
              <path d="M 91 36 L 88 46" stroke={design.stripes} strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />

              {/* Cheek Fur Tuft Stripes */}
              <path d="M 46 66 L 54 67" stroke={design.stripes} strokeWidth="2.3" strokeLinecap="round" opacity="0.7" />
              <path d="M 47 73 L 55 72" stroke={design.stripes} strokeWidth="2.3" strokeLinecap="round" opacity="0.7" />
              <path d="M 118 66 L 110 67" stroke={design.stripes} strokeWidth="2.3" strokeLinecap="round" opacity="0.7" />
              <path d="M 117 73 L 109 72" stroke={design.stripes} strokeWidth="2.3" strokeLinecap="round" opacity="0.7" />
            </>
          )}

          {/* Character-native head/ear flora */}
          {design.accessory === 'clover_daisy' && (
            <g>
              <circle cx="106" cy="40" r="4.5" fill="#4ADE80" stroke="#15803D" strokeWidth="1" />
              <circle cx="112" cy="44" r="4" fill="#22C55E" stroke="#15803D" strokeWidth="1" />
              <g transform="translate(101, 41)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.2" rx="2.2" ry="4.2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.6" transform={`rotate(${a})`} />
                ))}
                <circle cx="0" cy="0" r="2.2" fill="#FACC15" />
              </g>
            </g>
          )}

          {design.accessory === 'maple_leaf' && (
            <g transform="translate(109, 41) rotate(22)">
              <path d="M 0 -8 L 3 -2 L 9 -3 L 4 2 L 6 8 L 0 4 L -6 8 L -4 2 L -9 -3 L -3 -2 Z" fill="#F97316" stroke="#9A3412" strokeWidth="1.1" />
              <circle cx="-6" cy="4" r="2.4" fill="#FBBF24" />
            </g>
          )}

          {design.accessory === 'bluestar_circlet' && (
            <g>
              <path d="M 55 37 Q 82 31 109 37" stroke="#22C55E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <circle cx="82" cy="33" r="4" fill="#E0F2FE" stroke="#3B82F6" strokeWidth="1.2" />
              <circle cx="67" cy="35" r="2.5" fill="#FDE047" />
              <circle cx="97" cy="35" r="2.5" fill="#FDE047" />
            </g>
          )}

          {/* UNLOCKABLE HEAD GEAR: Starflower Crown, Starlight Tiara, StarClan Halo */}
          {equippedAccessory === 'flower_crown' && (
            <g>
              <path d="M 54 35 Q 82 26 110 35" stroke="#16A34A" strokeWidth="4" fill="none" strokeLinecap="round" />
              {[
                { x: 62, y: 33, c: '#F472B6' },
                { x: 75, y: 29, c: '#FFFFFF' },
                { x: 89, y: 29, c: '#FB7185' },
                { x: 102, y: 33, c: '#FDE047' },
              ].map((fl, i) => (
                <g key={i} transform={`translate(${fl.x}, ${fl.y})`}>
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse key={a} cx="0" cy="-4.2" rx="2.4" ry="4.2" fill={fl.c} stroke="#BE185D" strokeWidth="0.5" transform={`rotate(${a})`} />
                  ))}
                  <circle cx="0" cy="0" r="2.2" fill="#F59E0B" />
                </g>
              ))}
            </g>
          )}

          {equippedAccessory === 'crystal_tiara' && (
            <g transform="translate(82, 24)">
              <path
                d="M -22 10 L -16 -3 L -7 5 L 0 -9 L 7 5 L 16 -3 L 22 10 Z"
                fill="#FDE047"
                stroke="#B45309"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="-1" r="3.4" fill="#38BDF8" stroke="#1D4ED8" strokeWidth="1" />
              <circle cx="-12" cy="4" r="2.2" fill="#F472B6" />
              <circle cx="12" cy="4" r="2.2" fill="#F472B6" />
            </g>
          )}

          {equippedAccessory === 'golden_star_halo' && (
            <motion.g
              animate={{ y: [-2, -6, -2] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ellipse cx="82" cy="14" rx="24" ry="6" fill="none" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="5 4" />
              <text x="56" y="17" fontSize="10" fill="#F59E0B">★</text>
              <text x="77" y="12" fontSize="13" fill="#FDE047">★</text>
              <text x="100" y="17" fontSize="10" fill="#F59E0B">★</text>
            </motion.g>
          )}

          {/* Brightheart's sweet fern, marigold & white star-blossom wreath over her right brow! */}
          {design.accessory === 'brightheart_wreath' && (
            <g>
              <ellipse cx="101" cy="36" rx="10" ry="3.8" fill="#22C55E" stroke="#15803D" strokeWidth="1.2" transform="rotate(28 101 36)" />
              <ellipse cx="115" cy="48" rx="9" ry="3.5" fill="#16A34A" stroke="#14532D" strokeWidth="1.2" transform="rotate(52 115 48)" />
              {/* White star blossom */}
              <g transform="translate(98, 41)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.5" rx="2.4" ry="4.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.7" transform={`rotate(${a})`} />
                ))}
                <circle cx="0" cy="0" r="2.3" fill="#FBBF24" />
              </g>
              {/* Golden marigold blossom */}
              <circle cx="109" cy="48" r="5.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
              <circle cx="109" cy="48" r="2.2" fill="#FEF08A" />
              {/* Second tiny star blossom */}
              <g transform="translate(115, 57) scale(0.72)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.5" rx="2.4" ry="4.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.7" transform={`rotate(${a})`} />
                ))}
                <circle cx="0" cy="0" r="2.3" fill="#FBBF24" />
              </g>
            </g>
          )}

          {/* Soft Cream Muzzle Cheeks */}
          <ellipse cx="75" cy="77" rx="11" ry="8" fill={design.belly} />
          <ellipse cx="89" cy="77" rx="11" ry="8" fill={design.belly} />
          {/* Rosy Kid-Friendly Cheek Blush */}
          <ellipse cx="57" cy="74" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.55" />
          <ellipse cx="107" cy="74" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.55" />

          {/* 7. BIG GLOSSY PIXAR EYES WITH REAL BLINKING! */}
          {isHappyEyes ? (
            <g>
              {/* Happy Purring ^ ^ Crescent Eyes */}
              <path d="M 58 63 Q 66 52 74 63" stroke="#1E293B" strokeWidth="3.6" strokeLinecap="round" fill="none" />
              <path d="M 90 63 Q 98 52 106 63" stroke="#1E293B" strokeWidth="3.6" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <motion.g
              style={{ originX: '82px', originY: '61px' }}
              animate={{ scaleY: [1, 1, 1, 1, 0.06, 1] }}
              transition={{
                repeat: Infinity,
                duration: 3.4,
                times: [0, 0.72, 0.86, 0.91, 0.95, 1],
                ease: 'easeInOut',
              }}
            >
              {/* Left Eye */}
              <circle cx="66" cy="61" r="10.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
              <circle cx={66 + lookOffsetX} cy="61" r="8.2" fill={`url(#eye_${uid})`} />
              <circle cx={66 + lookOffsetX} cy="61" r="5" fill="#0F172A" />
              <circle cx={63 + lookOffsetX} cy="57.5" r="2.6" fill="#FFFFFF" />
              <circle cx={69 + lookOffsetX} cy="64" r="1.2" fill="#FFFFFF" />

              {/* Right Eye */}
              <circle cx="98" cy="61" r="10.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
              <circle cx={98 + lookOffsetX} cy="61" r="8.2" fill={`url(#eye_${uid})`} />
              <circle cx={98 + lookOffsetX} cy="61" r="5" fill="#0F172A" />
              <circle cx={95 + lookOffsetX} cy="57.5" r="2.6" fill="#FFFFFF" />
              <circle cx={101 + lookOffsetX} cy="64" r="1.2" fill="#FFFFFF" />
            </motion.g>
          )}

          {/* Tiny Pink Triangle Nose */}
          <path d="M 78 71 Q 82 69 86 71 L 82 76 Z" fill={design.nose} stroke="#9D174D" strokeWidth="1" />

          {/* 8. LIVE LIP-SYNC TALKING / SMILING / GASPING MOUTH */}
          {isAlert ? (
            <motion.ellipse
              cx="82"
              cy="82"
              rx="4.5"
              ry="5.5"
              fill="#9F1239"
              stroke="#4C0519"
              strokeWidth="1.5"
              animate={{ scale: [0.9, 1.15, 0.9] }}
              transition={{ repeat: Infinity, duration: 0.55 }}
            />
          ) : talking ? (
            <g>
              {/* Classic W cat smile + animated opening mouth while speaking! */}
              <path d="M 73 79 Q 77.5 83 82 78 Q 86.5 83 91 79" stroke="#451A03" strokeWidth="2.1" strokeLinecap="round" fill="none" />
              <motion.ellipse
                cx="82"
                cy="82.5"
                rx="5.5"
                ry="4.2"
                fill="#BE123C"
                stroke="#451A03"
                strokeWidth="1.4"
                animate={{ ry: [1.5, 5.2, 2.2, 4.8, 1.5] }}
                transition={{ repeat: Infinity, duration: 0.48, ease: 'easeInOut' }}
              />
              <motion.ellipse
                cx="82"
                cy="84.5"
                rx="3.2"
                ry="1.8"
                fill="#FDA4AF"
                animate={{ opacity: [0.3, 1, 0.4, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 0.48 }}
              />
            </g>
          ) : (
            <g>
              <path d="M 72 79 Q 77 84 82 78 Q 87 84 92 79" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              {isHappyEyes && (
                <ellipse cx="82" cy="83" rx="3.8" ry="2.8" fill="#FB7185" stroke="#451A03" strokeWidth="1.2" />
              )}
            </g>
          )}

          {/* Crisp Whiskers */}
          <g stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.9">
            <line x1="42" y1="72" x2="58" y2="75" />
            <line x1="40" y1="78" x2="58" y2="78" />
            <line x1="43" y1="84" x2="58" y2="81" />
            <line x1="122" y1="72" x2="106" y2="75" />
            <line x1="124" y1="78" x2="106" y2="78" />
            <line x1="121" y1="84" x2="106" y2="81" />
          </g>
        </motion.g>
        {/* UNLOCKABLE MAGIC COMPANIONS: Woodland Butterfly Buddy & Firefly Aura */}
        {equippedAccessory === 'butterfly_buddy' && (
          <motion.g
            animate={{ x: [0, 8, -4, 0], y: [0, -10, -4, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            transform="translate(132, 34)"
          >
            <motion.ellipse
              cx="-6"
              cy="-3"
              rx="7"
              ry="5"
              fill="#60A5FA"
              stroke="#1D4ED8"
              strokeWidth="1"
              animate={{ scaleX: [1, 0.35, 1] }}
              transition={{ repeat: Infinity, duration: 0.45 }}
            />
            <motion.ellipse
              cx="6"
              cy="-3"
              rx="7"
              ry="5"
              fill="#F472B6"
              stroke="#BE185D"
              strokeWidth="1"
              animate={{ scaleX: [1, 0.35, 1] }}
              transition={{ repeat: Infinity, duration: 0.45 }}
            />
            <ellipse cx="0" cy="0" rx="1.6" ry="5" fill="#1E293B" />
          </motion.g>
        )}

        {equippedAccessory === 'firefly_aura' && (
          <g>
            {[
              { x: 24, y: 42, d: 0 },
              { x: 138, y: 52, d: 0.5 },
              { x: 30, y: 108, d: 1.0 },
              { x: 136, y: 112, d: 1.4 },
              { x: 82, y: 12, d: 0.8 },
            ].map((ff, idx) => (
              <motion.circle
                key={idx}
                cx={ff.x}
                cy={ff.y}
                r="4"
                fill="#FEF08A"
                stroke="#F59E0B"
                strokeWidth="1"
                animate={{ opacity: [0.25, 1, 0.25], y: [0, -8, 0], scale: [0.8, 1.25, 0.8] }}
                transition={{ repeat: Infinity, duration: 2.1, delay: ff.d }}
              />
            ))}
          </g>
        )}
      </motion.svg>
    </div>
  );
}
