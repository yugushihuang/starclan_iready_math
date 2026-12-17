import React, { useId } from 'react';
import { CoinSpec } from '../types';

export type USCoinKind = 'quarter' | 'dime' | 'nickel' | 'penny';

const COIN_META: Record<
  USCoinKind,
  {
    src: string;
    name: string;
    valueText: string;
    sizeClass: Record<'sm' | 'md' | 'lg', string>;
  }
> = {
  quarter: {
    src: '/assets/money/quarter.png',
    name: 'Quarter',
    valueText: '25¢',
    // Real US diameter: 24.26 mm (largest)
    sizeClass: {
      sm: 'w-11 h-11',
      md: 'w-14 h-14',
      lg: 'w-16 h-16',
    },
  },
  nickel: {
    src: '/assets/money/nickel.png',
    name: 'Nickel',
    valueText: '5¢',
    // Real US diameter: 21.21 mm (2nd largest)
    sizeClass: {
      sm: 'w-10 h-10',
      md: 'w-12 h-12',
      lg: 'w-14 h-14',
    },
  },
  penny: {
    src: '/assets/money/penny.png',
    name: 'Penny',
    valueText: '1¢',
    // Real US diameter: 19.05 mm (3rd)
    sizeClass: {
      sm: 'w-9 h-9',
      md: 'w-11 h-11',
      lg: 'w-[52px] h-[52px]',
    },
  },
  dime: {
    src: '/assets/money/dime.png',
    name: 'Dime',
    valueText: '10¢',
    // Real US diameter: 17.91 mm (smallest!)
    sizeClass: {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
    },
  },
};

/**
 * Authentic photographic US Mint coin (Quarter, Dime, Nickel, Penny)
 * rendered at true proportional US coin sizes on a transparent cutout.
 */
export function RealUSCoin({
  kind,
  size = 'md',
  showCaption = false,
  className = '',
}: {
  kind: USCoinKind;
  size?: 'sm' | 'md' | 'lg';
  showCaption?: boolean;
  className?: string;
}) {
  const meta = COIN_META[kind];

  return (
    <span
      title={`${meta.name} (${meta.valueText})`}
      className={`inline-flex flex-col items-center select-none shrink-0 ${className}`}
    >
      <img
        src={meta.src}
        alt={`US ${meta.name} (${meta.valueText})`}
        referrerPolicy="no-referrer"
        className={`${meta.sizeClass[size]} object-contain drop-shadow-[0_2px_4px_rgba(15,23,42,0.32)]`}
      />
      {showCaption && (
        <span className="mt-1 text-xs font-bold text-[#163022] leading-tight">
          {meta.name}{' '}
          <span className="font-math text-[#B45309]">({meta.valueText})</span>
        </span>
      )}
    </span>
  );
}

/**
 * Authentic engraved US Federal Reserve $1 and $5 Banknote illustration
 * matching the classic sage-green Treasury note styling used on i-Ready Math.
 */
export function RealUSDollarBill({
  amount,
  size = 'md',
  className = '',
}: {
  amount: 1 | 5;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const uid = useId();
  const paperId = `billPaper_${amount}_${uid}`;
  const hatchId = `billHatch_${amount}_${uid}`;

  const sizeClass =
    size === 'sm'
      ? 'w-24 h-[44px]'
      : size === 'lg'
        ? 'w-36 h-[64px]'
        : 'w-28 h-[50px]';

  const isFive = amount === 5;
  const wordLabel = isFive ? 'FIVE DOLLARS' : 'ONE DOLLAR';
  const serial = isFive ? 'B 05128490 E' : 'F 20261216 A';
  const paperBg = isFive ? '#DCE3D3' : '#DDE6D4';
  const paperTint = isFive ? '#CBD6C2' : '#CDD9C2';
  const ink = '#244230';
  const sealGreen = '#2E7D45';

  return (
    <svg
      viewBox="0 0 220 96"
      role="img"
      aria-label={`US ${amount} Dollar Bill`}
      className={`${sizeClass} shrink-0 drop-shadow-[0_2px_4px_rgba(15,23,42,0.24)] select-none ${className}`}
    >
      <defs>
        <linearGradient id={paperId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6EDE0" />
          <stop offset="50%" stopColor={paperBg} />
          <stop offset="100%" stopColor={paperTint} />
        </linearGradient>
        <pattern
          id={hatchId}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 0 2 L 4 2"
            stroke="#244230"
            strokeWidth="0.35"
            opacity="0.14"
          />
        </pattern>
      </defs>

      {/* Outer cotton-linen paper border */}
      <rect
        x="1.5"
        y="1.5"
        width="217"
        height="93"
        rx="4"
        fill={`url(#${paperId})`}
        stroke="#46634F"
        strokeWidth="1.6"
      />

      {/* Fine banknote guilloche frame */}
      <rect
        x="7"
        y="7"
        width="206"
        height="82"
        rx="2"
        fill={`url(#${hatchId})`}
        stroke={ink}
        strokeWidth="2.4"
      />
      <rect
        x="11"
        y="11"
        width="198"
        height="74"
        rx="1.5"
        fill="none"
        stroke={ink}
        strokeWidth="0.9"
        strokeDasharray="3 1.5"
      />

      {/* Top Treasury Header */}
      <text
        x="110"
        y="19"
        textAnchor="middle"
        fill={ink}
        fontSize="7.4"
        fontWeight="800"
        letterSpacing="0.8"
        fontFamily="Georgia, serif"
      >
        THE UNITED STATES OF AMERICA
      </text>

      {/* Four Corner Medallions with Serif Numerals */}
      {[
        { cx: 22, cy: 22 },
        { cx: 198, cy: 22 },
        { cx: 22, cy: 74 },
        { cx: 198, cy: 74 },
      ].map((pt, idx) => (
        <g key={idx}>
          <ellipse
            cx={pt.cx}
            cy={pt.cy}
            rx="11"
            ry="10"
            fill="#E9EFE3"
            stroke={ink}
            strokeWidth="1.5"
          />
          <ellipse
            cx={pt.cx}
            cy={pt.cy}
            rx="8.4"
            ry="7.5"
            fill="none"
            stroke={ink}
            strokeWidth="0.6"
          />
          <text
            x={pt.cx}
            y={pt.cy + 4.5}
            textAnchor="middle"
            fill={ink}
            fontSize="13.5"
            fontWeight="900"
            fontFamily="Georgia, serif"
          >
            {amount}
          </text>
        </g>
      ))}

      {/* Left Federal Reserve Seal + Serial Number */}
      <circle
        cx="54"
        cy="48"
        r="12"
        fill="#E9EFE3"
        stroke="#273A2F"
        strokeWidth="1.6"
      />
      <circle
        cx="54"
        cy="48"
        r="9"
        fill="none"
        stroke="#273A2F"
        strokeWidth="0.7"
        strokeDasharray="1.8 1.2"
      />
      <text
        x="54"
        y="52.5"
        textAnchor="middle"
        fill="#1E2F25"
        fontSize="12"
        fontWeight="900"
        fontFamily="Georgia, serif"
      >
        {isFive ? 'L' : 'B'}
      </text>
      <text
        x="54"
        y="31"
        textAnchor="middle"
        fill={sealGreen}
        fontSize="5.4"
        fontWeight="700"
        fontFamily="monospace"
      >
        {serial}
      </text>

      {/* Right Green Department of the Treasury Seal */}
      <circle
        cx="166"
        cy="49"
        r="11.5"
        fill="none"
        stroke={sealGreen}
        strokeWidth="1.6"
        strokeDasharray="2.2 1.1"
      />
      <circle
        cx="166"
        cy="49"
        r="8.2"
        fill="#D6EAD6"
        stroke={sealGreen}
        strokeWidth="1"
      />
      <polygon
        points="166,43 171,48 166,55 161,48"
        fill={sealGreen}
        opacity="0.85"
      />
      <text
        x="166"
        y="71"
        textAnchor="middle"
        fill={sealGreen}
        fontSize="5.4"
        fontWeight="700"
        fontFamily="monospace"
      >
        {serial}
      </text>
      <text
        x="166"
        y="33"
        textAnchor="middle"
        fill={ink}
        fontSize="6.5"
        fontWeight="800"
        fontFamily="Georgia, serif"
      >
        {isFive ? 'FIVE' : 'ONE'}
      </text>

      {/* Center Engraved Oval Portrait Cameo (Washington $1 / Lincoln $5) */}
      <ellipse
        cx="110"
        cy="48"
        rx="24"
        ry="27"
        fill="#EEF2E8"
        stroke={ink}
        strokeWidth="2.2"
      />
      <ellipse
        cx="110"
        cy="48"
        rx="20.5"
        ry="23.5"
        fill="#C9D6BE"
        stroke={ink}
        strokeWidth="0.9"
      />
      {/* Engraved Portrait Bust */}
      {isFive ? (
        /* Abraham Lincoln Engraved Bust ($5) */
        <g fill="#2A4032">
          <path d="M 94 67 C 96 58 103 55 110 55 C 117 55 124 58 126 67 Z" />
          <path d="M 107 55 L 110 62 L 113 55 Z" fill="#EEF2E8" />
          <ellipse cx="110" cy="43" rx="7.5" ry="9.5" fill="#E3EADC" stroke="#2A4032" strokeWidth="1.2" />
          {/* Hair & iconic beard */}
          <path d="M 102 41 C 102 32 118 32 118 41 C 115 36 105 36 102 41 Z" />
          <path d="M 103 45 C 103 53 117 53 117 45 C 114 50 106 50 103 45 Z" />
          <circle cx="107.5" cy="42" r="1" />
          <circle cx="112.5" cy="42" r="1" />
        </g>
      ) : (
        /* George Washington Engraved Bust ($1) */
        <g fill="#2A4032">
          <path d="M 94 67 C 96 57 103 55 110 55 C 117 55 124 57 126 67 Z" />
          <path d="M 106 55 L 110 63 L 114 55 Z" fill="#EEF2E8" />
          {/* Powdered hair curls */}
          <path d="M 100 43 C 99 33 121 33 120 43 C 121 48 119 52 116 52 L 104 52 C 101 52 99 48 100 43 Z" fill="#5D7464" />
          <ellipse cx="110" cy="43.5" rx="7" ry="8.8" fill="#E6EDE0" stroke="#2A4032" strokeWidth="1.2" />
          <circle cx="107.5" cy="42.5" r="1" />
          <circle cx="112.5" cy="42.5" r="1" />
          <path d="M 108 47.5 Q 110 48.5 112 47.5" fill="none" stroke="#2A4032" strokeWidth="0.9" />
        </g>
      )}

      {/* Bottom Denomination Ribbon */}
      <rect
        x="62"
        y="74.5"
        width="96"
        height="11.5"
        rx="2"
        fill="#E9EFE3"
        stroke={ink}
        strokeWidth="1"
      />
      <text
        x="110"
        y="83"
        textAnchor="middle"
        fill={ink}
        fontSize="8.2"
        fontWeight="900"
        letterSpacing="1"
        fontFamily="Georgia, serif"
      >
        {wordLabel}
      </text>
    </svg>
  );
}

/**
 * Authentic i-Ready style Money Set display (stacking real US $1 bills neatly behind
 * real photographic Quarter / Dime / Nickel / Penny cutouts in crisp rows).
 */
export function RealUSMoneySet({
  coins,
  size = 'md',
}: {
  coins: CoinSpec;
  size?: 'sm' | 'md';
}) {
  const bills = Array.from({ length: coins.bills1 ?? 0 });
  const quarters = Array.from({ length: coins.quarters ?? 0 });
  const dimes = Array.from({ length: coins.dimes ?? 0 });
  const nickels = Array.from({ length: coins.nickels ?? 0 });
  const pennies = Array.from({ length: coins.pennies ?? 0 });

  const hasBills = bills.length > 0;

  return (
    <div className="flex flex-col items-center justify-center gap-1.5 py-1">
      {hasBills && (
        <div className="flex items-center justify-center -space-x-6">
          {bills.map((_, i) => (
            <div
              key={`b_${i}`}
              style={{ transform: i > 0 ? `translateY(${i * 4}px)` : undefined }}
            >
              <RealUSDollarBill amount={1} size={size === 'sm' ? 'sm' : 'md'} />
            </div>
          ))}
        </div>
      )}

      <div
        className={`flex flex-wrap items-center justify-center gap-1.5 ${
          hasBills ? '-mt-4 z-10' : ''
        }`}
      >
        {quarters.map((_, i) => (
          <RealUSCoin key={`q_${i}`} kind="quarter" size={size} />
        ))}
        {dimes.map((_, i) => (
          <RealUSCoin key={`d_${i}`} kind="dime" size={size} />
        ))}
        {nickels.map((_, i) => (
          <RealUSCoin key={`n_${i}`} kind="nickel" size={size} />
        ))}
        {pennies.map((_, i) => (
          <RealUSCoin key={`p_${i}`} kind="penny" size={size} />
        ))}
      </div>
    </div>
  );
}
