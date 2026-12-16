import React from 'react';
import { Delete, Trash2 } from 'lucide-react';
import {
  ChoiceVisual,
  CoinSpec,
  DropdownSentenceConfig,
  EquivalentBarsVisualData,
  HorizontalTablePlotVisualData,
  KeypadConfig,
  LeafLinePlotVisualData,
  ObjectIllustrationVisualData,
  RoundingVisualData,
  Shape2DVisualData,
  Shapes3DVisualData,
  TriangleSetVisualData,
  VerticalTablePlotVisualData,
} from '../types';
import { StackedFraction } from './MathVisuals';

/* ============================================================================
   1. QUESTION VISUAL RENDERERS (MATCHING ALL 12 NEW i-READY SCREENSHOTS)
   ============================================================================ */

export function TriangleSetVisual({
  data,
  showHintOverlay,
}: {
  data: TriangleSetVisualData;
  showHintOverlay: boolean;
}) {
  const total = data.rows * data.cols;
  const colsPerGroup = data.cols / data.simplifiedDenom;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="bg-white border border-[#D8E0D5] rounded-xl p-4 sm:p-5 shadow-xs">
        <div
          className="grid gap-2.5 sm:gap-3"
          style={{ gridTemplateColumns: `repeat(${data.cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: total }, (_, idx) => {
            const row = Math.floor(idx / data.cols);
            const col = idx % data.cols;
            const isShaded = col < colsPerGroup;
            const groupBorder =
              showHintOverlay && col % colsPerGroup === 0 && col > 0
                ? 'border-l-2 border-dashed border-[#D97706] pl-2.5'
                : '';
            return (
              <div
                key={`${row}_${col}`}
                className={`flex items-center justify-center ${groupBorder}`}
              >
                <svg viewBox="0 0 36 32" className="w-9 h-8 sm:w-10 sm:h-9">
                  <polygon
                    points="18,3 33,29 3,29"
                    fill={isShaded ? '#60A5FA' : '#FFFFFF'}
                    stroke="#1E293B"
                    strokeWidth="2.2"
                  />
                </svg>
              </div>
            );
          })}
        </div>
      </div>
      {showHintOverlay && (
        <div className="text-xs font-semibold text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-1.5 rounded-lg">
          {data.shadedCount} shaded out of {total} = {data.simplifiedNum} equal group out of{' '}
          {data.simplifiedDenom} ({data.simplifiedNum}/{data.simplifiedDenom})
        </div>
      )}
    </div>
  );
}

export function EquivalentBarsVisual({
  data,
}: {
  data: EquivalentBarsVisualData;
}) {
  const leftCols = data.rightParts;
  const leftRows = Math.max(1, Math.round(data.leftParts / data.rightParts));

  return (
    <div className="flex items-center justify-center gap-6 sm:gap-10 flex-wrap py-2">
      {/* Left shape (e.g. 2/6) */}
      <div className="flex flex-col items-center gap-2">
        <div
          className="w-40 h-28 border-2 border-[#1E293B] bg-white grid"
          style={{
            gridTemplateColumns: `repeat(${leftCols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${leftRows}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: data.leftParts }, (_, idx) => {
            const col = idx % leftCols;
            const shadedCols = Math.round(data.leftShaded / leftRows);
            const shaded = col < shadedCols;
            return (
              <div
                key={idx}
                className={`border border-[#1E293B]/70 ${
                  shaded ? 'bg-[#60A5FA]' : 'bg-white'
                }`}
              />
            );
          })}
        </div>
        <StackedFraction
          fraction={{ numerator: data.leftShaded, denominator: data.leftParts }}
          size="md"
          className="text-[#162B20]"
        />
      </div>

      {/* Right shape (e.g. 1/3) */}
      <div className="flex flex-col items-center gap-2">
        <div
          className="w-40 h-28 border-2 border-[#1E293B] bg-white grid"
          style={{
            gridTemplateColumns: `repeat(${data.rightParts}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: data.rightParts }, (_, idx) => (
            <div
              key={idx}
              className={`border border-[#1E293B]/70 ${
                idx < data.rightShaded ? 'bg-[#60A5FA]' : 'bg-white'
              }`}
            />
          ))}
        </div>
        <StackedFraction
          fraction={{ numerator: data.rightShaded, denominator: data.rightParts }}
          size="md"
          className="text-[#162B20]"
        />
      </div>
    </div>
  );
}

export function Shape2DVisual({
  data,
  showHintOverlay,
}: {
  data: Shape2DVisualData;
  showHintOverlay: boolean;
}) {
  if (data.shape === 'square') {
    return (
      <div className="flex flex-col items-center gap-2 py-2">
        <svg viewBox="0 0 180 180" className="w-40 h-40">
          <rect
            x="25"
            y="25"
            width="130"
            height="130"
            fill={data.color}
            stroke="#166534"
            strokeWidth="3"
          />
          {showHintOverlay && (
            <>
              <rect x="25" y="25" width="16" height="16" fill="none" stroke="#14532D" strokeWidth="2.2" />
              <rect x="139" y="25" width="16" height="16" fill="none" stroke="#14532D" strokeWidth="2.2" />
              <rect x="25" y="139" width="16" height="16" fill="none" stroke="#14532D" strokeWidth="2.2" />
              <rect x="139" y="139" width="16" height="16" fill="none" stroke="#14532D" strokeWidth="2.2" />
              <line x1="86" y1="18" x2="86" y2="32" stroke="#92400E" strokeWidth="3" />
              <line x1="86" y1="148" x2="86" y2="162" stroke="#92400E" strokeWidth="3" />
              <line x1="18" y1="90" x2="32" y2="90" stroke="#92400E" strokeWidth="3" />
              <line x1="148" y1="90" x2="162" y2="90" stroke="#92400E" strokeWidth="3" />
            </>
          )}
        </svg>
        {showHintOverlay && (
          <span className="text-xs font-semibold text-[#166534]">
            4 equal sides + 4 square corners
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2 py-2">
      <svg viewBox="0 0 280 140" className="w-64 h-32">
        <rect
          x="25"
          y="22"
          width="230"
          height="96"
          fill={data.color}
          stroke="#1E3A8A"
          strokeWidth="3"
        />
        {showHintOverlay && (
          <>
            <rect x="25" y="22" width="15" height="15" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
            <rect x="240" y="22" width="15" height="15" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
            <rect x="25" y="103" width="15" height="15" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
            <rect x="240" y="103" width="15" height="15" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          </>
        )}
      </svg>
      {showHintOverlay && (
        <span className="text-xs font-semibold text-[#1E3A8A]">
          2 pairs of parallel sides + 4 square corners (sides are NOT all equal)
        </span>
      )}
    </div>
  );
}

export function Shapes3DVisual({
  showHintOverlay,
}: {
  data: Shapes3DVisualData;
  showHintOverlay: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <div className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap">
        {/* Green Cube with dashed hidden edges */}
        <svg viewBox="0 0 130 130" className="w-32 h-32">
          <polygon points="22,42 84,42 106,20 44,20" fill="#BBF7D0" stroke="#166534" strokeWidth="2.6" />
          <rect x="22" y="42" width="62" height="62" fill="#86EFAC" stroke="#166534" strokeWidth="2.6" />
          <polygon points="84,42 106,20 106,82 84,104" fill="#4ADE80" stroke="#166534" strokeWidth="2.6" />
          <line x1="44" y1="20" x2="44" y2="82" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="44" y1="82" x2="22" y2="104" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="44" y1="82" x2="106" y2="82" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
        </svg>

        {/* Green Rectangular Prism with dashed hidden edges */}
        <svg viewBox="0 0 180 130" className="w-44 h-32">
          <polygon points="18,48 130,48 156,24 44,24" fill="#BBF7D0" stroke="#166534" strokeWidth="2.6" />
          <rect x="18" y="48" width="112" height="56" fill="#86EFAC" stroke="#166534" strokeWidth="2.6" />
          <polygon points="130,48 156,24 156,80 130,104" fill="#4ADE80" stroke="#166534" strokeWidth="2.6" />
          <line x1="44" y1="24" x2="44" y2="80" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="44" y1="80" x2="18" y2="104" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="44" y1="80" x2="156" y2="80" stroke="#166534" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      </div>
      {showHintOverlay && (
        <div className="text-xs font-semibold text-[#065F46] bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 py-1.5 rounded-lg">
          Both shapes have: 6 flat faces · 12 straight edges (4 top + 4 bottom + 4 upright) · 8 vertices
        </div>
      )}
    </div>
  );
}

export function VerticalTablePlotVisual({
  data,
}: {
  data: VerticalTablePlotVisualData;
}) {
  const ticks = Array.from(
    { length: data.maxVal - data.minVal + 1 },
    (_, i) => data.minVal + i,
  );

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 py-1 w-full">
      {/* Compact Vertical Table */}
      <div className="border border-[#94A3B8] rounded-lg overflow-hidden bg-white shadow-xs">
        <div className="bg-[#334155] text-white text-xs font-bold px-3 py-1.5 text-center">
          {data.title}
        </div>
        <table className="text-xs font-math tabular-nums border-collapse">
          <thead>
            <tr className="bg-[#F1F5F9] text-[#1E293B]">
              <th className="px-3 py-1 border-b border-r border-[#CBD5E1]">
                {data.col1Header}
              </th>
              <th className="px-3 py-1 border-b border-[#CBD5E1]">
                {data.col2Header}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.label} className="border-b border-[#E2E8F0] last:border-b-0">
                <td className="px-3 py-0.5 text-center font-semibold text-[#334155] border-r border-[#E2E8F0]">
                  {r.label}
                </td>
                <td className="px-3 py-0.5 text-center font-bold text-[#0F172A]">
                  {r.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Starter Line Plot */}
      <div className="flex flex-col items-center gap-2 min-w-[220px]">
        <div className="text-xs font-bold text-[#1E293B]">{data.title}</div>
        <div className="w-full px-4 pt-6 pb-2 border border-[#E2E8F0] rounded-xl bg-[#FAFBF9]">
          <div className="flex items-end justify-around pb-1.5 border-b-2 border-[#1E293B] min-h-[42px]">
            {ticks.map((t) => (
              <div key={t} className="flex flex-col items-center gap-1 w-8">
                {t === data.prefilledVal &&
                  Array.from({ length: data.prefilledDots }, (_, d) => (
                    <span
                      key={d}
                      className="w-3.5 h-3.5 rounded-full bg-[#2563EB]"
                    />
                  ))}
              </div>
            ))}
          </div>
          <div className="flex justify-around pt-1.5 font-math text-sm font-bold text-[#1E293B]">
            {ticks.map((t) => (
              <span key={t} className="w-8 text-center">
                {t}
              </span>
            ))}
          </div>
          <div className="text-[11px] text-[#475569] text-center mt-1.5 font-medium">
            {data.plotAxisLabel}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HorizontalTablePlotVisual({
  data,
}: {
  data: HorizontalTablePlotVisualData;
}) {
  const ticks = Array.from(
    { length: data.maxVal - data.minVal + 1 },
    (_, i) => data.minVal + i,
  );

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-lg mx-auto py-1">
      {/* Horizontal Data Strip */}
      <div className="w-full border border-[#94A3B8] rounded-xl overflow-hidden bg-white shadow-xs">
        <div className="bg-[#F1F5F9] border-b border-[#CBD5E1] py-1.5 text-center text-xs font-bold text-[#1E293B]">
          {data.title}
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-10 divide-x divide-[#CBD5E1]">
          {data.values.map((v, i) => (
            <div
              key={i}
              className="py-2 text-center font-math text-sm font-bold text-[#0F172A] border-b sm:border-b-0 border-[#E2E8F0]"
            >
              {v}
            </div>
          ))}
        </div>
      </div>

      {/* Empty Scale Line */}
      <div className="w-full px-4">
        <div className="border-b-2 border-[#1E293B] h-4" />
        <div className="flex justify-between pt-1.5 font-math text-sm font-bold text-[#1E293B]">
          {ticks.map((t) => (
            <span key={t} className="w-8 text-center">
              {t}
            </span>
          ))}
        </div>
        <div className="text-xs text-[#475569] text-center mt-1 font-medium">
          {data.axisLabel}
        </div>
      </div>
    </div>
  );
}

export function LeafLinePlotVisual({
  data,
  showHintOverlay,
}: {
  data: LeafLinePlotVisualData;
  showHintOverlay: boolean;
}) {
  const ticks = Array.from(
    { length: data.maxVal - data.minVal + 1 },
    (_, i) => data.minVal + i,
  );

  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-md mx-auto bg-white border border-[#D8E0D5] rounded-xl p-4 sm:p-5">
      <div className="text-sm font-bold text-[#1E293B]">{data.title}</div>
      <div className="w-full flex items-end justify-around pt-3 pb-1.5 border-b-2 border-[#1E293B]">
        {ticks.map((t) => {
          const count = data.counts[t] || 0;
          const highlight =
            showHintOverlay &&
            data.highlightFrom !== undefined &&
            t >= data.highlightFrom;

          return (
            <div
              key={t}
              className={`flex flex-col-reverse items-center gap-1 px-2 py-1 rounded-lg min-h-[96px] ${
                highlight ? 'bg-[#ECFDF5] ring-2 ring-[#059669]/40' : ''
              }`}
            >
              {Array.from({ length: count }, (_, idx) => (
                <span
                  key={idx}
                  className={`font-math text-base font-extrabold leading-none ${
                    highlight ? 'text-[#059669]' : 'text-[#1E293B]'
                  }`}
                >
                  ✕
                </span>
              ))}
            </div>
          );
        })}
      </div>
      <div className="w-full flex justify-around font-math text-sm font-bold text-[#1E293B]">
        {ticks.map((t) => (
          <span key={t} className="w-8 text-center">
            {t}
          </span>
        ))}
      </div>
      <div className="text-xs text-[#475569] font-medium">{data.axisLabel}</div>
    </div>
  );
}

export function ObjectIllustrationVisual({
  data,
}: {
  data: ObjectIllustrationVisualData;
}) {
  if (data.objectId === 'juice_box') {
    return (
      <div className="flex justify-center py-2">
        <svg viewBox="0 0 120 150" className="w-28 h-36">
          {/* Bent straw */}
          <polyline
            points="72,40 72,14 96,10"
            fill="none"
            stroke="#E11D48"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Box top */}
          <polygon points="28,42 78,42 90,32 40,32" fill="#C4B5FD" stroke="#4C1D95" strokeWidth="2.5" />
          {/* Box front */}
          <rect x="28" y="42" width="50" height="92" rx="4" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.5" />
          {/* Box side */}
          <polygon points="78,42 90,32 90,124 78,134" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2.5" />
          {/* Grape cluster on front */}
          <circle cx="53" cy="78" r="7" fill="#DDD6FE" />
          <circle cx="46" cy="88" r="6.5" fill="#DDD6FE" />
          <circle cx="60" cy="88" r="6.5" fill="#DDD6FE" />
          <circle cx="53" cy="98" r="6" fill="#DDD6FE" />
          <text x="53" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
            JUICE
          </text>
        </svg>
      </div>
    );
  }

  if (data.objectId === 'milk_jug') {
    return (
      <div className="flex justify-center py-2">
        <svg viewBox="0 0 130 150" className="w-28 h-36">
          <rect x="44" y="14" width="32" height="14" rx="4" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.5" />
          <path
            d="M44 28 L76 28 L96 58 L96 132 Q96 138 90 138 L30 138 Q24 138 24 132 L24 58 Z"
            fill="#EFF6FF"
            stroke="#1E3A8A"
            strokeWidth="3"
          />
          <rect x="74" y="54" width="12" height="28" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
          <rect x="30" y="88" width="60" height="28" rx="4" fill="#93C5FD" />
          <text x="60" y="106" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">
            MILK
          </text>
        </svg>
      </div>
    );
  }

  if (data.objectId === 'bicycle') {
    return (
      <div className="flex justify-center py-2">
        <svg viewBox="0 0 220 130" className="w-56 h-32">
          {/* Wheels */}
          <circle cx="55" cy="90" r="28" fill="none" stroke="#1E293B" strokeWidth="6" />
          <circle cx="55" cy="90" r="4" fill="#1E293B" />
          <circle cx="165" cy="90" r="28" fill="none" stroke="#1E293B" strokeWidth="6" />
          <circle cx="165" cy="90" r="4" fill="#1E293B" />
          {/* Red Frame */}
          <polyline
            points="55,90 95,48 152,48 105,90 55,90"
            fill="none"
            stroke="#DC2626"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <line x1="95" y1="48" x2="105" y2="90" stroke="#DC2626" strokeWidth="5" />
          <line x1="152" y1="48" x2="165" y2="90" stroke="#DC2626" strokeWidth="5" />
          {/* Seat & Handlebars */}
          <line x1="95" y1="48" x2="88" y2="34" stroke="#475569" strokeWidth="4" />
          <line x1="76" y1="34" x2="102" y2="34" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <polyline
            points="152,48 145,28 162,24"
            fill="none"
            stroke="#475569"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // Apple illustration
  return (
    <div className="flex justify-center py-2">
      <svg viewBox="0 0 110 110" className="w-24 h-24">
        <path d="M55 24 Q60 10 68 12" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="69" cy="20" rx="11" ry="6" fill="#22C55E" transform="rotate(-20 69 20)" />
        <path
          d="M55 30 C35 22 18 42 22 66 C26 90 42 98 55 92 C68 98 84 90 88 66 C92 42 75 22 55 30 Z"
          fill="#EF4444"
          stroke="#991B1B"
          strokeWidth="2.8"
        />
        <ellipse cx="38" cy="52" rx="5" ry="11" fill="#FFFFFF" opacity="0.35" transform="rotate(-18 38 52)" />
      </svg>
    </div>
  );
}

export function RoundingBarVisual({ data }: { data: RoundingVisualData }) {
  return (
    <div className="w-full max-w-md mx-auto bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-2 text-center">
      <div className="text-xs font-semibold text-[#92400E]">
        Round Both Numbers to Nearest 100 First:
      </div>
      <div className="font-math text-sm sm:text-base font-bold text-[#162B20]">
        {data.a} → <span className="text-[#059669]">{data.aRounded}</span> · {data.b} →{' '}
        <span className="text-[#059669]">{data.bRounded}</span>
      </div>
      <div className="font-math text-base font-bold text-[#1F6F4A]">
        {data.aRounded} {data.operation} {data.bRounded} = {data.result}
      </div>
    </div>
  );
}

/* ============================================================================
   2. VISUAL CHOICE RENDERERS (MINI NUMBER LINES, US COINS/BILLS, LIQUID OBJECTS)
   ============================================================================ */

function MiniNumberLineChoice({
  maxVal,
  divisions,
  dotTick,
  tickStyle,
}: {
  maxVal: number;
  divisions: number;
  dotTick: number;
  tickStyle: 'unit_0_to_1' | 'whole_0_to_n';
}) {
  const dotX = 24 + (dotTick / divisions) * 232;
  return (
    <svg viewBox="0 0 280 54" className="w-full max-w-[240px] h-12">
      {/* Main line + arrows */}
      <line x1="12" y1="24" x2="268" y2="24" stroke="#1E293B" strokeWidth="2.2" />
      <polygon points="10,24 18,19 18,29" fill="#1E293B" />
      <polygon points="270,24 262,19 262,29" fill="#1E293B" />

      {Array.from({ length: divisions + 1 }, (_, i) => {
        const x = 24 + (i / divisions) * 232;
        const showLabel =
          tickStyle === 'whole_0_to_n'
            ? true
            : i === 0 || i === divisions;
        const label =
          tickStyle === 'whole_0_to_n' ? String(i) : i === 0 ? '0' : String(maxVal);
        return (
          <g key={i}>
            <line
              x1={x}
              y1={i === 0 || i === divisions ? 16 : 19}
              x2={x}
              y2={i === 0 || i === divisions ? 32 : 29}
              stroke="#1E293B"
              strokeWidth={i === 0 || i === divisions ? 2.2 : 1.6}
            />
            {showLabel && (
              <text
                x={x}
                y="47"
                textAnchor="middle"
                fill="#1E293B"
                fontSize="11"
                fontWeight="700"
              >
                {label}
              </text>
            )}
          </g>
        );
      })}

      {/* Blue Dot */}
      <circle cx={dotX} cy="24" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

function MoneySetChoice({ coins }: { coins: CoinSpec }) {
  const bills = Array.from({ length: coins.bills1 ?? 0 });
  const quarters = Array.from({ length: coins.quarters ?? 0 });
  const dimes = Array.from({ length: coins.dimes ?? 0 });
  const nickels = Array.from({ length: coins.nickels ?? 0 });
  const pennies = Array.from({ length: coins.pennies ?? 0 });

  return (
    <div className="flex flex-wrap items-center gap-2 py-1">
      {bills.map((_, i) => (
        <div
          key={`b_${i}`}
          className="w-20 h-10 rounded-md bg-[#DCFCE7] border-2 border-[#166534] flex items-center justify-between px-2 shadow-xs"
        >
          <span className="font-math text-[10px] font-bold text-[#14532D]">1</span>
          <span className="font-math text-sm font-extrabold text-[#14532D] bg-[#BBF7D0] px-1.5 rounded-full">
            $1
          </span>
          <span className="font-math text-[10px] font-bold text-[#14532D]">1</span>
        </div>
      ))}
      {quarters.map((_, i) => (
        <div
          key={`q_${i}`}
          title="Quarter (25¢)"
          className="w-11 h-11 rounded-full bg-[#E2E8F0] border-2 border-[#64748B] flex flex-col items-center justify-center shadow-xs"
        >
          <span className="font-math text-[11px] font-extrabold text-[#1E293B] leading-none">
            25¢
          </span>
          <span className="text-[8px] font-bold text-[#475569] leading-none mt-0.5">
            Q
          </span>
        </div>
      ))}
      {dimes.map((_, i) => (
        <div
          key={`d_${i}`}
          title="Dime (10¢)"
          className="w-8 h-8 rounded-full bg-[#F1F5F9] border-2 border-[#64748B] flex items-center justify-center shadow-xs"
        >
          <span className="font-math text-[10px] font-extrabold text-[#1E293B]">
            10¢
          </span>
        </div>
      ))}
      {nickels.map((_, i) => (
        <div
          key={`n_${i}`}
          title="Nickel (5¢)"
          className="w-10 h-10 rounded-full bg-[#E5E7EB] border-2 border-[#6B7280] flex flex-col items-center justify-center shadow-xs"
        >
          <span className="font-math text-[11px] font-extrabold text-[#1E293B] leading-none">
            5¢
          </span>
          <span className="text-[8px] font-bold text-[#475569] leading-none mt-0.5">
            N
          </span>
        </div>
      ))}
      {pennies.map((_, i) => (
        <div
          key={`p_${i}`}
          title="Penny (1¢)"
          className="w-9 h-9 rounded-full bg-[#FDBA74] border-2 border-[#C2410C] flex items-center justify-center shadow-xs"
        >
          <span className="font-math text-[11px] font-extrabold text-[#7C2D12]">
            1¢
          </span>
        </div>
      ))}
    </div>
  );
}

function LiquidObjectChoice({
  objectId,
  caption,
}: {
  objectId: string;
  caption: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 80 64" className="w-16 h-14 shrink-0">
        {objectId === 'soup_bowl' && (
          <>
            <path d="M12 26 Q14 54 40 54 Q66 54 68 26 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
            <ellipse cx="40" cy="26" rx="28" ry="8" fill="#FB923C" stroke="#92400E" strokeWidth="2.5" />
            <path d="M30 12 Q32 6 30 3 M42 12 Q44 6 42 3 M52 12 Q54 6 52 3" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )}
        {objectId === 'birdbath' && (
          <>
            <rect x="33" y="28" width="14" height="24" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <rect x="22" y="52" width="36" height="6" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <path d="M12 18 Q40 34 68 18 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="40" cy="18" rx="28" ry="6" fill="#60A5FA" stroke="#475569" strokeWidth="2" />
          </>
        )}
        {objectId === 'kiddie_pool' && (
          <>
            <path d="M10 26 L14 50 Q40 58 66 50 L70 26 Z" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.5" />
            <ellipse cx="40" cy="26" rx="30" ry="9" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2.5" />
          </>
        )}
        {objectId === 'watering_can' && (
          <>
            <rect x="24" y="22" width="30" height="32" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
            <path d="M24 30 C10 30 10 46 24 46" fill="none" stroke="#14532D" strokeWidth="3.5" />
            <line x1="54" y1="42" x2="70" y2="26" stroke="#14532D" strokeWidth="4" strokeLinecap="round" />
            <circle cx="71" cy="24" r="4" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          </>
        )}
      </svg>
      <span className="text-sm font-bold text-[#162B20]">{caption}</span>
    </div>
  );
}

export function ChoiceVisualRenderer({ visual }: { visual: ChoiceVisual }) {
  if (visual.kind === 'mini_number_line') {
    return (
      <MiniNumberLineChoice
        maxVal={visual.maxVal}
        divisions={visual.divisions}
        dotTick={visual.dotTick}
        tickStyle={visual.tickStyle}
      />
    );
  }
  if (visual.kind === 'money_set') {
    return <MoneySetChoice coins={visual.coins} />;
  }
  return (
    <LiquidObjectChoice objectId={visual.objectId} caption={visual.caption} />
  );
}

/* ============================================================================
   3. AUTHENTIC i-READY KEYPAD WIDGET (Screenshot 45%)
   ============================================================================ */

export function KeypadInputWidget({
  config,
  value,
  onChange,
  disabled,
  revealed,
}: {
  config: KeypadConfig;
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  revealed?: boolean;
}) {
  const maxLen = config.maxLength ?? 5;

  const pushDigit = (d: string) => {
    if (disabled) return;
    if (value.length >= maxLen) return;
    onChange(value + d);
  };

  const handleBackspace = () => {
    if (disabled || !value) return;
    onChange(value.slice(0, -1));
  };

  const handleClear = () => {
    if (disabled) return;
    onChange('');
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto">
      <div className="text-xs font-semibold text-[#4A6154]">
        Type the answer in the box.
      </div>

      {/* Input Display Box (also supports physical keyboard typing!) */}
      <div className="w-full max-w-[230px] relative">
        <input
          type="text"
          inputMode="numeric"
          disabled={disabled}
          value={value}
          onChange={(e) => {
            const digitsOnly = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLen);
            onChange(digitsOnly);
          }}
          placeholder={config.placeholder ?? ''}
          aria-label="Type your numeric answer"
          className={`w-full h-14 px-4 rounded-xl border-2 font-math text-2xl font-bold text-center tracking-wider focus:outline-none transition-colors ${
            revealed
              ? value === config.correctAnswer
                ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                : 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]'
              : 'border-[#1F6F4A] bg-white text-[#162B20] focus:ring-4 focus:ring-[#1F6F4A]/15'
          }`}
        />
      </div>

      {/* Authentic 3×4 Touch-Friendly Number Keypad */}
      <div className="grid grid-cols-3 gap-2 w-full max-w-[230px] bg-[#EEF2EC] p-3 rounded-2xl border border-[#D8E0D5]">
        {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map((d) => (
          <button
            key={d}
            type="button"
            disabled={disabled}
            onClick={() => pushDigit(d)}
            className="h-12 rounded-xl bg-white hover:bg-[#F7F8F5] active:scale-95 border border-[#D8E0D5] font-math text-xl font-bold text-[#162B20] shadow-xs transition-all cursor-pointer disabled:opacity-50"
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          disabled={disabled}
          onClick={handleClear}
          className="h-12 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] active:scale-95 border border-[#F59E0B]/40 font-math text-base font-bold text-[#92400E] shadow-xs transition-all cursor-pointer disabled:opacity-50"
        >
          C
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => pushDigit('0')}
          className="h-12 rounded-xl bg-white hover:bg-[#F7F8F5] active:scale-95 border border-[#D8E0D5] font-math text-xl font-bold text-[#162B20] shadow-xs transition-all cursor-pointer disabled:opacity-50"
        >
          0
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={handleBackspace}
          aria-label="Backspace"
          className="h-12 rounded-xl bg-[#FEE2E2] hover:bg-[#FECACA] active:scale-95 border border-[#FCA5A5] text-[#991B1B] flex items-center justify-center shadow-xs transition-all cursor-pointer disabled:opacity-50"
        >
          <Delete className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   4. AUTHENTIC i-READY DROPDOWN SENTENCE WIDGET (Screenshots 63%, Eq, Compare!)
   ============================================================================ */

export function DropdownSentenceWidget({
  config,
  values,
  onChange,
  onClearAll,
  disabled,
  revealed,
}: {
  config: DropdownSentenceConfig;
  values: Record<string, string>;
  onChange: (id: string, val: string) => void;
  onClearAll: () => void;
  disabled?: boolean;
  revealed?: boolean;
}) {
  const hasAny = Object.values(values).some((v) => v.length > 0);

  return (
    <div className="bg-[#FAFBF9] border border-[#D8E0D5] rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-3 text-base sm:text-lg font-medium text-[#162B20] leading-loose">
        {config.segments.map((seg, idx) => {
          if (seg.kind === 'break') {
            return <div key={idx} className="basis-full h-1" />;
          }
          if (seg.kind === 'text') {
            return <span key={idx}>{seg.text}</span>;
          }
          if (seg.kind === 'fraction') {
            return (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 font-math font-bold text-[#162B20]"
              >
                {seg.fraction.whole !== undefined && (
                  <span className="text-xl">{seg.fraction.whole}</span>
                )}
                <StackedFraction fraction={seg.fraction} size="md" />
              </span>
            );
          }

          const val = values[seg.id] ?? '';
          const isRight = revealed && val === seg.correctValue;
          const isWrong = revealed && val !== seg.correctValue;

          return (
            <span key={seg.id} className="inline-flex items-center gap-1.5">
              <select
                disabled={disabled}
                value={val}
                onChange={(e) => onChange(seg.id, e.target.value)}
                aria-label={`Dropdown ${seg.id}`}
                className={`min-h-[44px] px-3 py-1.5 rounded-xl border-2 font-sans text-sm sm:text-base font-bold cursor-pointer focus:outline-none transition-colors ${
                  isRight
                    ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                    : isWrong
                      ? 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]'
                      : val
                        ? 'border-[#1F6F4A] bg-white text-[#162B20]'
                        : 'border-[#94A3B8] bg-white text-[#475569]'
                }`}
              >
                <option value="">{seg.placeholder ?? 'Choose...'}</option>
                {seg.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {isWrong && (
                <span className="text-xs font-bold text-[#059669]">
                  (→ {seg.correctValue})
                </span>
              )}
            </span>
          );
        })}
      </div>

      {!disabled && (
        <div className="flex items-center justify-between pt-3 border-t border-[#E6ECE3]">
          <button
            type="button"
            disabled={!hasAny}
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4A6154] bg-white border border-[#D8E0D5] hover:bg-[#EEF2EC] rounded-lg disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Choices
          </button>
          <span className="text-xs text-[#4A6154]">
            Pick an answer from every menu
          </span>
        </div>
      )}
    </div>
  );
}
