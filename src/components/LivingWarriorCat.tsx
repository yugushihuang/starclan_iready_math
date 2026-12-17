import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CAT_COMPANIONS, CARTOON_CAT_CUTOUTS } from '../data/companions';
import { CatAccessoryId } from '../types';

export type CatActionPose =
  | 'idle'
  | 'walk'
  | 'pounce'
  | 'counting'
  | 'cheer'
  | 'alert'
  | 'curious';

interface LivingWarriorCatProps {
  catId: string;
  pose?: CatActionPose;
  facing?: 'right' | 'left';
  talking?: boolean;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  frameless?: boolean;
  equippedAccessory?: CatAccessoryId;
  className?: string;
}

const CLAN_RING_STYLE: Record<
  string,
  { border: string; glow: string; bg: string }
> = {
  ThunderClan: {
    border: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.36)',
    bg: '#FFFBEB',
  },
  RiverClan: {
    border: '#0EA5E9',
    glow: 'rgba(14, 165, 233, 0.36)',
    bg: '#F0F9FF',
  },
  WindClan: {
    border: '#10B981',
    glow: 'rgba(16, 185, 129, 0.36)',
    bg: '#ECFDF5',
  },
  StarClan: {
    border: '#818CF8',
    glow: 'rgba(129, 140, 248, 0.42)',
    bg: '#EEF2FF',
  },
};

/**
 * Living animated canonical Warrior Cat character using authentic Pixar-3D artwork
 * (complete full-body seated pose with all four paws cleanly illustrated — no hand-coded SVG blobs!)
 * plus lively Framer Motion choreography, tap-to-pet purr hearts, and live dress-up overlays.
 */
export function LivingWarriorCat({
  catId,
  pose = 'idle',
  facing = 'right',
  talking = false,
  size = 'md',
  interactive = true,
  frameless = false,
  equippedAccessory = 'none',
  className = '',
}: LivingWarriorCatProps) {
  const [purrCount, setPurrCount] = useState(0);
  const [isPurring, setIsPurring] = useState(false);

  const cat =
    CAT_COMPANIONS.find((c) => c.id === catId) ?? CAT_COMPANIONS[0];
  const ring = CLAN_RING_STYLE[cat.clan] ?? CLAN_RING_STYLE.ThunderClan;
  const cutoutSrc = CARTOON_CAT_CUTOUTS[cat.id];
  const useCutout = Boolean(frameless && cutoutSrc);

  const sizeClass =
    size === 'sm'
      ? 'w-20 h-20'
      : size === 'lg'
        ? 'w-44 h-44'
        : 'w-32 h-32';

  const handlePet = () => {
    if (!interactive) return;
    setPurrCount((c) => c + 1);
    setIsPurring(true);
    window.setTimeout(() => setIsPurring(false), 1200);
  };

  const motionAnim = isPurring
    ? {
        y: [0, -14, 0, -9, 0],
        scale: [1, 1.09, 0.96, 1.05, 1],
        rotate: [0, -5, 5, -3, 0],
      }
    : pose === 'cheer'
      ? {
          y: [0, -11, 0, -7, 0],
          scale: [1, 1.05, 0.97, 1.03, 1],
          rotate: [-2, 3, -2],
        }
      : pose === 'pounce'
        ? {
            y: [0, 4, -13, 0],
            scaleX: [1, 1.06, 0.95, 1],
            scaleY: [1, 0.94, 1.07, 1],
            rotate: [0, -4, 4, 0],
          }
        : pose === 'walk'
          ? {
              y: [0, -8, 0, -7, 0],
              rotate: [-4, 4, -3, 3, -4],
            }
          : pose === 'counting'
            ? {
                y: [0, -5, 0],
                rotate: [-3, 3, -3],
                scale: [1, 1.03, 1],
              }
            : pose === 'alert'
              ? {
                  rotate: [-5, 5, -5, 0],
                  scale: [1, 1.04, 1],
                }
              : pose === 'curious'
                ? {
                    rotate: [-3, 5, -2],
                    y: [0, -3, 0],
                  }
                : {
                    y: [0, -4, 0],
                    scale: [1, 1.02, 1],
                  };

  const motionDuration = isPurring
    ? 0.85
    : pose === 'walk'
      ? 0.85
      : pose === 'cheer'
        ? 1.25
        : pose === 'pounce'
          ? 1.5
          : pose === 'counting'
            ? 1.05
            : pose === 'alert'
              ? 0.9
              : 2.8;

  return (
    <motion.div
      onClick={handlePet}
      whileHover={interactive ? { scale: 1.06 } : undefined}
      whileTap={interactive ? { scale: 0.94 } : undefined}
      className={`relative select-none flex items-center justify-center ${
        interactive ? 'cursor-pointer' : ''
      } ${sizeClass} ${className}`}
      title={
        interactive ? `Tap to pet ${cat.name}!` : cat.name
      }
    >
      {/* Floating Purr Hearts when Jessica pets the cat! */}
      <AnimatePresence>
        {isPurring && (
          <motion.div
            key={`purr_${purrCount}`}
            initial={{ opacity: 0, y: 6, scale: 0.5 }}
            animate={{ opacity: [0, 1, 1, 0], y: -38, scale: [0.6, 1.15, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex items-center gap-1"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#FB7185] drop-shadow">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="px-2 py-0.5 rounded-full bg-white text-[#E11D48] text-[10px] font-black shadow-sm border border-[#FECDD3]">
              Purr!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Animated Character Container */}
      <motion.div
        animate={motionAnim}
        transition={{
          repeat: isPurring ? 0 : Infinity,
          duration: motionDuration,
          ease: 'easeInOut',
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* BACK LAYER DRESS-UP: Clan Hero Cape */}
        {equippedAccessory === 'rainbow_cape' && (
          <motion.svg
            viewBox="0 0 140 140"
            className="absolute -inset-3 w-[124%] h-[124%] pointer-events-none z-0"
            animate={{ rotate: [-2, 3, -2] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <path
              d="M 24 46 C 4 72 6 116 32 132 L 108 132 C 134 116 136 72 116 46 Z"
              fill="#059669"
              stroke="#FBBF24"
              strokeWidth="4"
            />
            <path
              d="M 32 62 C 18 82 22 112 42 124 L 98 124 C 118 112 122 82 108 62 Z"
              fill="#10B981"
              opacity="0.7"
            />
          </motion.svg>
        )}

        {/* BACK LAYER DRESS-UP: Starlight Fairy Wings */}
        {equippedAccessory === 'heart_wings' && (
          <motion.svg
            viewBox="0 0 180 140"
            className="absolute -inset-5 w-[138%] h-[124%] pointer-events-none z-0"
            animate={{ scaleX: [1, 0.88, 1], y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          >
            <path
              d="M 55 68 C 12 22 2 52 24 78 C 8 92 22 116 55 96 Z"
              fill="#E9D5FF"
              stroke="#A855F7"
              strokeWidth="3"
              opacity="0.92"
            />
            <path
              d="M 125 68 C 168 22 178 52 156 78 C 172 92 158 116 125 96 Z"
              fill="#E9D5FF"
              stroke="#A855F7"
              strokeWidth="3"
              opacity="0.92"
            />
            <circle cx="28" cy="60" r="5" fill="#FDE047" />
            <circle cx="152" cy="60" r="5" fill="#FDE047" />
          </motion.svg>
        )}

        {/* BACK LAYER DRESS-UP: ThunderClan Fern Cloak */}
        {equippedAccessory === 'leaf_cape' && (
          <motion.svg
            viewBox="0 0 140 140"
            className="absolute -inset-3 w-[124%] h-[124%] pointer-events-none z-0"
            animate={{ rotate: [-2, 2.5, -2] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
          >
            <path
              d="M 22 44 C 2 76 10 120 38 134 L 102 134 C 130 120 138 76 118 44 Z"
              fill="#15803D"
              stroke="#86EFAC"
              strokeWidth="4"
            />
            <path
              d="M 30 62 Q 70 76 110 62"
              stroke="#FACC15"
              strokeWidth="3.5"
              fill="none"
            />
          </motion.svg>
        )}

        {/* BACK LAYER DRESS-UP: StarClan Royal Wings */}
        {equippedAccessory === 'royal_wings' && (
          <motion.svg
            viewBox="0 0 190 146"
            className="absolute -inset-6 w-[146%] h-[128%] pointer-events-none z-0"
            animate={{ scaleX: [1, 0.9, 1], y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <path
              d="M 58 70 C 8 10 0 54 24 84 C 6 104 28 128 60 100 Z"
              fill="#FEF08A"
              stroke="#D97706"
              strokeWidth="3.5"
            />
            <path
              d="M 132 70 C 182 10 190 54 166 84 C 184 104 162 128 130 100 Z"
              fill="#FEF08A"
              stroke="#D97706"
              strokeWidth="3.5"
            />
            <circle cx="24" cy="54" r="5" fill="#38BDF8" />
            <circle cx="166" cy="54" r="5" fill="#38BDF8" />
          </motion.svg>
        )}

        {/* Talking / Active Magical Aura Pulse (card mode only; frameless uses drop-shadow glow) */}
        {!useCutout && (talking || isPurring) && (
          <motion.div
            animate={{ scale: [0.96, 1.09, 0.96], opacity: [0.45, 0.85, 0.45] }}
            transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-[28px] pointer-events-none z-0"
            style={{
              boxShadow: `0 0 22px 6px ${ring.glow}`,
            }}
          />
        )}

        {/* Authentic Pixar-3D Canonical Warrior Cat (Background-Free Cutout in Videos, or Framed Portrait) */}
        {useCutout ? (
          <img
            src={cutoutSrc}
            alt={cat.name}
            referrerPolicy="no-referrer"
            style={{
              filter:
                talking || isPurring
                  ? `drop-shadow(0 0 12px ${ring.glow}) drop-shadow(0 8px 12px rgba(22,48,34,0.24))`
                  : 'drop-shadow(0 8px 12px rgba(22,48,34,0.22))',
            }}
            className={`relative w-full h-full object-contain object-bottom z-10 transition-transform duration-300 ${
              facing === 'left' ? '-scale-x-100' : ''
            }`}
          />
        ) : (
          <div
            className="relative w-[92%] h-[92%] rounded-[26px] overflow-hidden border-[3.5px] shadow-[0_8px_18px_rgba(22,48,34,0.24)] z-10"
            style={{
              borderColor: ring.border,
              backgroundColor: ring.bg,
            }}
          >
            <img
              src={cat.image}
              alt={cat.name}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center transition-transform duration-300 ${
                facing === 'left' ? '-scale-x-100' : ''
              }`}
            />
            {/* Subtle storybook top sheen */}
            <div
              className="absolute inset-0 pointer-events-none rounded-[22px] ring-1 ring-inset ring-white/45"
              aria-hidden="true"
            />
          </div>
        )}

        {/* Soft Ground Shadow Beneath the Jumping Cat */}
        <motion.div
          animate={
            pose === 'cheer' || pose === 'pounce' || pose === 'walk'
              ? { scaleX: [1, 0.78, 1], opacity: [0.35, 0.18, 0.35] }
              : { scaleX: [1, 0.94, 1], opacity: [0.32, 0.25, 0.32] }
          }
          transition={{ repeat: Infinity, duration: motionDuration }}
          className={`absolute -bottom-1 w-[68%] h-2.5 rounded-full bg-[#163022]/30 blur-[2px] pointer-events-none z-0`}
        />

        {/* TOP DRESS-UP: Starflower Crown */}
        {equippedAccessory === 'flower_crown' && (
          <svg
            viewBox="0 0 120 44"
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-[82%] pointer-events-none z-30 drop-shadow-sm"
          >
            <path
              d="M 14 28 Q 60 12 106 28"
              stroke="#16A34A"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            {[
              { cx: 28, cy: 23, c: '#F472B6' },
              { cx: 48, cy: 17, c: '#FFFFFF' },
              { cx: 60, cy: 15, c: '#EC4899' },
              { cx: 74, cy: 17, c: '#FFFFFF' },
              { cx: 92, cy: 23, c: '#F472B6' },
            ].map((f, idx) => (
              <g key={idx}>
                <circle cx={f.cx} cy={f.cy} r="7.5" fill={f.c} stroke="#BE185D" strokeWidth="1.2" />
                <circle cx={f.cx} cy={f.cy} r="2.8" fill="#FDE047" />
              </g>
            ))}
          </svg>
        )}

        {/* TOP DRESS-UP: StarClan Star Halo */}
        {equippedAccessory === 'golden_star_halo' && (
          <motion.svg
            viewBox="0 0 120 42"
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-[84%] pointer-events-none z-30"
            animate={{ y: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ellipse
              cx="60"
              cy="22"
              rx="38"
              ry="9"
              fill="none"
              stroke="#FACC15"
              strokeWidth="3.5"
              strokeDasharray="6 4"
            />
            <polygon
              points="60,2 63,11 72,11 65,16 68,25 60,19 52,25 55,16 48,11 57,11"
              fill="#FDE047"
              stroke="#D97706"
              strokeWidth="1.2"
            />
            <circle cx="24" cy="20" r="3.5" fill="#FEF08A" />
            <circle cx="96" cy="20" r="3.5" fill="#FEF08A" />
          </motion.svg>
        )}

        {/* TOP DRESS-UP: Starlight Tiara */}
        {equippedAccessory === 'crystal_tiara' && (
          <svg
            viewBox="0 0 100 44"
            className="absolute -top-4 left-1/2 -translate-x-1/2 w-[66%] pointer-events-none z-30 drop-shadow-sm"
          >
            <path
              d="M 16 34 L 24 14 L 38 24 L 50 6 L 62 24 L 76 14 L 84 34 Z"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="50,14 55,22 50,29 45,22"
              fill="#38BDF8"
              stroke="#1D4ED8"
              strokeWidth="1.2"
            />
            <circle cx="30" cy="24" r="3" fill="#EC4899" />
            <circle cx="70" cy="24" r="3" fill="#EC4899" />
          </svg>
        )}

        {/* BOTTOM DRESS-UP: Cozy Berry Scarf Bow */}
        {equippedAccessory === 'berry_scarf' && (
          <svg
            viewBox="0 0 120 40"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[78%] pointer-events-none z-30 drop-shadow-sm"
          >
            <path
              d="M 16 14 Q 60 28 104 14"
              stroke="#E11D48"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 20 14 Q 60 27 100 14"
              stroke="#FDA4AF"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              fill="none"
            />
            <circle cx="60" cy="22" r="7" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />
          </svg>
        )}

        {/* SIDE DRESS-UP: Live Fluttering Butterfly Buddy */}
        {equippedAccessory === 'butterfly_buddy' && (
          <motion.svg
            viewBox="0 0 42 36"
            className="absolute -top-3 -right-3 w-10 h-9 pointer-events-none z-30 drop-shadow"
            animate={{
              x: [-4, 5, -2],
              y: [-4, 4, -5],
              rotate: [-10, 12, -8],
            }}
            transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
          >
            <motion.ellipse
              cx="13"
              cy="15"
              rx="10"
              ry="7.5"
              fill="#60A5FA"
              stroke="#1D4ED8"
              strokeWidth="1.4"
              animate={{ scaleY: [1, 0.35, 1] }}
              transition={{ repeat: Infinity, duration: 0.32 }}
            />
            <motion.ellipse
              cx="29"
              cy="15"
              rx="10"
              ry="7.5"
              fill="#93C5FD"
              stroke="#1D4ED8"
              strokeWidth="1.4"
              animate={{ scaleY: [1, 0.35, 1] }}
              transition={{ repeat: Infinity, duration: 0.32 }}
            />
            <ellipse cx="21" cy="18" rx="2.4" ry="8" fill="#1E3A8A" />
          </motion.svg>
        )}

        {/* ORBITING DRESS-UP: Firefly Magic Aura */}
        {equippedAccessory === 'firefly_aura' && (
          <div className="absolute -inset-3 pointer-events-none z-30">
            {[
              { top: '6%', left: '8%', d: 0 },
              { top: '12%', right: '6%', d: 0.45 },
              { bottom: '18%', left: '2%', d: 0.9 },
              { bottom: '12%', right: '4%', d: 1.3 },
              { top: '48%', left: '-4%', d: 0.7 },
              { top: '42%', right: '-4%', d: 1.1 },
            ].map(({ d, ...pos }, idx) => (
              <motion.span
                key={idx}
                style={pos}
                animate={{
                  scale: [0.5, 1.35, 0.5],
                  opacity: [0.35, 1, 0.35],
                  y: [0, -6, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.7 + idx * 0.18,
                  delay: d,
                }}
                className="absolute w-3 h-3 rounded-full bg-[#FDE047] shadow-[0_0_10px_#F59E0B]"
              />
            ))}
          </div>
        )}

        {/* TOP DRESS-UP: Silverpelt Moon Crown */}
        {equippedAccessory === 'moon_crown' && (
          <svg
            viewBox="0 0 120 48"
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-[78%] pointer-events-none z-30 drop-shadow-sm"
          >
            <path
              d="M 18 36 Q 60 22 102 36"
              stroke="#93C5FD"
              strokeWidth="4.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 64 8 A 12 12 0 1 0 64 30 A 9 9 0 1 1 64 8 Z"
              fill="#E0F2FE"
              stroke="#2563EB"
              strokeWidth="1.8"
            />
            <circle cx="34" cy="28" r="3.5" fill="#FDE047" />
            <circle cx="86" cy="28" r="3.5" fill="#FDE047" />
          </svg>
        )}

        {/* TOP DRESS-UP: Sunhigh Golden Crown */}
        {equippedAccessory === 'sunburst_halo' && (
          <motion.svg
            viewBox="0 0 120 48"
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-[82%] pointer-events-none z-30 drop-shadow"
            animate={{ scale: [0.97, 1.05, 0.97] }}
            transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
          >
            {[20, 38, 60, 82, 100].map((x, idx) => (
              <line
                key={idx}
                x1={x}
                y1={idx === 2 ? 4 : 12}
                x2={x}
                y2={30}
                stroke="#F59E0B"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
            <path
              d="M 18 34 Q 60 20 102 34"
              stroke="#FACC15"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
          </motion.svg>
        )}

        {/* ORBITING DRESS-UP: Rainbow Sparkle Trail */}
        {equippedAccessory === 'rainbow_aura' && (
          <div className="absolute -inset-3 pointer-events-none z-30">
            {[
              { top: '4%', left: '10%', bg: '#F472B6', d: 0 },
              { top: '10%', right: '8%', bg: '#60A5FA', d: 0.35 },
              { bottom: '18%', left: '0%', bg: '#FACC15', d: 0.7 },
              { bottom: '12%', right: '2%', bg: '#34D399', d: 1.05 },
              { top: '48%', left: '-5%', bg: '#C084FC', d: 0.5 },
              { top: '44%', right: '-5%', bg: '#FB923C', d: 0.9 },
            ].map(({ d, bg, ...pos }, idx) => (
              <motion.span
                key={idx}
                style={{ ...pos, backgroundColor: bg }}
                animate={{
                  scale: [0.6, 1.4, 0.6],
                  y: [0, -8, 0],
                  opacity: [0.45, 1, 0.45],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5 + idx * 0.15,
                  delay: d,
                }}
                className="absolute w-3.5 h-3.5 rounded-full shadow-sm border border-white/80"
              />
            ))}
          </div>
        )}

        {/* SIDE DRESS-UP: Floating Star Lanterns */}
        {equippedAccessory === 'star_lanterns' && (
          <>
            <motion.div
              animate={{ y: [-4, 5, -4] }}
              transition={{ repeat: Infinity, duration: 2.3, ease: 'easeInOut' }}
              className="absolute -top-2 -left-3 w-7 h-9 rounded-full bg-gradient-to-b from-[#FEF08A] to-[#F97316] border-2 border-[#FFFBEB] shadow-[0_0_12px_#F59E0B] pointer-events-none z-30"
            />
            <motion.div
              animate={{ y: [5, -4, 5] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="absolute -top-2 -right-3 w-7 h-9 rounded-full bg-gradient-to-b from-[#E0F2FE] to-[#38BDF8] border-2 border-[#FFFBEB] shadow-[0_0_12px_#38BDF8] pointer-events-none z-30"
            />
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
