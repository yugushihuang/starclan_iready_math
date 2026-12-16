import React, { useState } from 'react';
import { RotateCcw, Trash2, Check, Sparkles } from 'lucide-react';
import {
  BoxEquationVisualData,
  FractionChoiceVisualData,
  FractionValue,
  MultTableVisualData,
  NumberLineConfig,
  PackageVisualData,
  PlatesVisualData,
  QuestionVisualData,
  SaveBarVisualData,
} from '../types';
import {
  EquivalentBarsVisual,
  HorizontalTablePlotVisual,
  LeafLinePlotVisual,
  ObjectIllustrationVisual,
  RoundingBarVisual,
  Shape2DVisual,
  Shapes3DVisual,
  TriangleSetVisual,
  VerticalTablePlotVisual,
} from './ExtraMathVisuals';

export function StackedFraction({
  fraction,
  size = 'md',
  className = '',
}: {
  fraction: FractionValue;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const textSize =
    size === 'sm' ? 'text-xs leading-tight' : size === 'lg' ? 'text-xl leading-tight' : 'text-base leading-tight';
  const minW = size === 'sm' ? 'min-w-[1.25rem]' : size === 'lg' ? 'min-w-[2rem]' : 'min-w-[1.5rem]';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center font-math font-semibold tabular-nums ${textSize} ${minW} ${className}`}
      aria-label={`${fraction.numerator} over ${fraction.denominator}`}
    >
      <span className="px-0.5">{fraction.numerator}</span>
      <span className="w-full h-[1.5px] bg-current my-[1px]" aria-hidden="true" />
      <span className="px-0.5">{fraction.denominator}</span>
    </span>
  );
}

interface InteractiveNumberLineProps {
  config: NumberLineConfig;
  selectedNumerator: number | null;
  onSelect: (num: number | null) => void;
  disabled?: boolean;
  showWholeHops?: boolean;
  revealed?: boolean;
  isMockMode?: boolean;
}

export function InteractiveNumberLine({
  config,
  selectedNumerator,
  onSelect,
  disabled = false,
  showWholeHops = false,
  revealed = false,
  isMockMode = false,
}: InteractiveNumberLineProps) {
  const [history, setHistory] = useState<Array<number | null>>([]);
  const ticks = Array.from({ length: config.maxNumerator + 1 }, (_, i) => i);
  const wholeCount = Math.floor(config.maxNumerator / config.denominator);

  const handlePick = (num: number) => {
    if (disabled) return;
    setHistory((prev) => [...prev, selectedNumerator]);
    onSelect(num);
  };

  const handleUndo = () => {
    if (disabled || history.length === 0) return;
    const prevVal = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    onSelect(prevVal);
  };

  const handleClear = () => {
    if (disabled || selectedNumerator === null) return;
    setHistory((prev) => [...prev, selectedNumerator]);
    onSelect(null);
  };

  const markerBg = isMockMode ? 'bg-[#1D4ED8]' : 'bg-[#1F6F4A]';

  // Percentage position of tick i across the inner track
  const pct = (n: number) => (n / config.maxNumerator) * 100;

  return (
    <div className="w-full bg-white border border-[#D8E0D5] rounded-xl p-4 sm:p-6">
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[600px] pt-10 pb-2 px-6 relative select-none">
          {/* 1-Whole Jump Arches (Hint / Review Overlay) */}
          {showWholeHops && (
            <div className="absolute left-6 right-6 top-1 h-12 pointer-events-none">
              <svg
                viewBox="0 0 1000 60"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {Array.from({ length: Math.min(wholeCount, config.targetWhole) }, (_, idx) => {
                  const startN = idx * config.denominator;
                  const endN = (idx + 1) * config.denominator;
                  const x1 = (startN / config.maxNumerator) * 1000;
                  const x2 = (endN / config.maxNumerator) * 1000;
                  const midX = (x1 + x2) / 2;
                  return (
                    <g key={idx}>
                      <path
                        d={`M ${x1} 52 Q ${midX} 4 ${x2} 52`}
                        fill="none"
                        stroke="#D97706"
                        strokeWidth="3"
                        strokeDasharray="6 4"
                      />
                      <text
                        x={midX}
                        y="18"
                        textAnchor="middle"
                        fill="#B45309"
                        fontSize="13"
                        fontWeight="700"
                      >
                        {idx + 1} whole
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Number Line Axis + Arrows */}
          <div className="relative h-28 flex items-center">
            {/* Left Arrow */}
            <div
              className="w-0 h-0 border-y-[6px] border-y-transparent border-r-[10px] border-r-[#162B20] -ml-3 shrink-0"
              aria-hidden="true"
            />
            {/* Main Track */}
            <div className="relative flex-1 h-[2px] bg-[#162B20]">
              {ticks.map((n) => {
                const isSelected = selectedNumerator === n;
                const isTarget = revealed && n === config.targetNumerator;
                const isWrongSelected =
                  revealed && isSelected && n !== config.targetNumerator;
                const isWhole = n > 0 && n % config.denominator === 0;
                const leftPct = pct(n);

                return (
                  <button
                    key={n}
                    type="button"
                    disabled={disabled}
                    onClick={() => handlePick(n)}
                    style={{ left: `${leftPct}%` }}
                    aria-label={
                      n === 0 ? '0' : `${n} over ${config.denominator}`
                    }
                    className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 sm:w-9 h-28 flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6F4A] rounded-md cursor-pointer disabled:cursor-default"
                  >
                    {/* Dot Marker Above Tick */}
                    <div className="h-9 flex items-end justify-center pb-1.5">
                      {isTarget ? (
                        <span className="w-6 h-6 rounded-full bg-[#059669] text-white flex items-center justify-center shadow-sm">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : isWrongSelected ? (
                        <span className="w-5 h-5 rounded-full bg-[#DC2626] text-white text-[11px] font-bold flex items-center justify-center">
                          ×
                        </span>
                      ) : isSelected ? (
                        <span
                          className={`w-5 h-5 rounded-full ${markerBg} ring-4 ring-[#1F6F4A]/20 transition-transform duration-150 scale-100`}
                        />
                      ) : (
                        <span className="w-3.5 h-3.5 rounded-full bg-[#1F6F4A]/0 group-hover:bg-[#1F6F4A]/25 transition-colors duration-150" />
                      )}
                    </div>

                    {/* Vertical Tick Mark */}
                    <span
                      className={`w-[2px] ${
                        isWhole && (showWholeHops || revealed)
                          ? 'h-5 bg-[#D97706]'
                          : 'h-3.5 bg-[#162B20]'
                      }`}
                    />

                    {/* Fraction Label Below Tick */}
                    <div className="h-12 flex flex-col items-center justify-start pt-1.5">
                      {n === 0 ? (
                        <span className="font-math text-sm font-semibold text-[#162B20]">
                          0
                        </span>
                      ) : (
                        <StackedFraction
                          fraction={{ numerator: n, denominator: config.denominator }}
                          size="sm"
                          className={
                            isTarget
                              ? 'text-[#059669] font-bold'
                              : isSelected
                                ? 'text-[#1F6F4A] font-bold'
                                : 'text-[#283B30]'
                          }
                        />
                      )}
                      {isWhole && (showWholeHops || revealed) && (
                        <span className="text-[10px] font-bold text-[#B45309] mt-0.5 tabular-nums">
                          ={n / config.denominator}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            {/* Right Arrow */}
            <div
              className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-[#162B20] -mr-3 shrink-0"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Bottom-left i-Ready style Undo & Clear controls + Selection Readout */}
      <div className="flex items-center justify-between pt-3 border-t border-[#EEF2EC] mt-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={disabled || history.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4A6154] bg-[#F7F8F5] hover:bg-[#EEF2EC] rounded-lg disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Undo
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={disabled || selectedNumerator === null}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4A6154] bg-[#F7F8F5] hover:bg-[#EEF2EC] rounded-lg disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>

        <div className="text-xs text-[#4A6154] font-medium tabular-nums">
          {selectedNumerator === null ? (
            <span>Tap above a fraction on the number line</span>
          ) : (
            <span>
              Selected:{' '}
              <strong className="font-math text-[#162B20]">
                {selectedNumerator === 0
                  ? '0'
                  : `${selectedNumerator}/${config.denominator}`}
              </strong>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function MultiplicationPatternGrid({
  data,
  showHintOverlay,
  isMockMode,
}: {
  data: MultTableVisualData;
  showHintOverlay: boolean;
  isMockMode: boolean;
}) {
  const factors = Array.from({ length: data.maxFactor + 1 }, (_, i) => i);
  const shadedSet = new Set(data.shadedCells.map((c) => `${c.row}-${c.col}`));
  const headerBg = isMockMode ? 'bg-[#6D2878]' : 'bg-[#2D5A43]';
  const shadedBg = isMockMode ? 'bg-[#D6D3D1]' : 'bg-[#D6E8DC]';

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="overflow-x-auto max-w-full">
        <table className="border-collapse text-center font-math tabular-nums text-sm sm:text-base shadow-xs">
          <thead>
            <tr>
              <th
                className={`w-10 h-10 sm:w-11 sm:h-11 ${headerBg} text-white font-bold border border-white/25`}
              >
                ×
              </th>
              {factors.map((col) => (
                <th
                  key={col}
                  className={`w-10 h-10 sm:w-11 sm:h-11 ${headerBg} text-white font-bold border border-white/25`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {factors.map((row) => (
              <tr key={row}>
                <th
                  className={`w-10 h-10 sm:w-11 sm:h-11 ${headerBg} text-white font-bold border border-white/25`}
                >
                  {row}
                </th>
                {factors.map((col) => {
                  const isShaded = shadedSet.has(`${row}-${col}`);
                  return (
                    <td
                      key={col}
                      className={`w-10 h-10 sm:w-11 sm:h-11 border border-[#CBD5CE] transition-colors ${
                        isShaded
                          ? `${shadedBg} text-[#162B20] font-bold`
                          : 'bg-white text-[#33463B]'
                      }`}
                    >
                      {row * col}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Hint Jump Strip: shows +3, +5, +7, +9 -> next! */}
      {showHintOverlay && (
        <div className="w-full max-w-lg bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3.5">
          <div className="text-xs font-semibold text-[#92400E] mb-2">
            Pattern jumps between shaded numbers:
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 font-math text-sm">
            {data.shadedCells.map((cell, idx) => (
              <React.Fragment key={`${cell.row}-${cell.col}`}>
                <span className="px-2 py-1 bg-white border border-[#FCD34D] rounded-md font-bold text-[#162B20]">
                  {cell.value}
                </span>
                {idx < data.patternSteps.length && (
                  <span className="text-xs font-semibold text-[#B45309] px-1">
                    +{data.patternSteps[idx]} →
                  </span>
                )}
              </React.Fragment>
            ))}
            <span className="text-xs font-bold text-[#1F6F4A] px-1">
              +? → ?
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function PackageVisual({
  data,
  showHintOverlay,
}: {
  data: PackageVisualData;
  showHintOverlay: boolean;
}) {
  const stillNeed = data.targetTotal - data.alreadyHave;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Classic i-Ready Yellow Package Pouch Graphic */}
      <div className="w-36 h-40 rounded-lg bg-[#F5B041] border-2 border-[#78350F] flex flex-col items-center justify-between p-3 relative shadow-xs">
        <div className="w-full h-1.5 border-b-2 border-dashed border-[#78350F]/40" />
        <svg
          viewBox="0 0 64 64"
          className="w-16 h-16"
          aria-hidden="true"
        >
          <circle
            cx="26"
            cy="26"
            r="16"
            fill="#ECFCCB"
            stroke="#365314"
            strokeWidth="3.5"
          />
          <circle cx="21" cy="21" r="4" fill="#FFFFFF" opacity="0.7" />
          <line
            x1="38"
            y1="38"
            x2="54"
            y2="54"
            stroke="#57534E"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        <div className="font-bold text-[#451A03] text-sm tracking-tight bg-white/80 px-2.5 py-0.5 rounded tabular-nums">
          Quantity {data.quantityPerPack}
        </div>
      </div>

      {showHintOverlay && (
        <div className="w-full max-w-md bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#92400E]">
            <span>Step 1: Subtract what is already here</span>
            <span className="font-math">
              {data.targetTotal} − {data.alreadyHave} = {stillNeed}
            </span>
          </div>
          <div className="w-full h-7 rounded-lg overflow-hidden flex border border-[#D97706]/30 text-xs font-semibold">
            <div
              className="bg-[#DCFCE7] text-[#166534] flex items-center justify-center tabular-nums"
              style={{ width: `${(data.alreadyHave / data.targetTotal) * 100}%` }}
            >
              Have {data.alreadyHave}
            </div>
            <div
              className="bg-[#FEF3C7] text-[#92400E] flex items-center justify-center tabular-nums border-l border-[#D97706]/40"
              style={{ width: `${(stillNeed / data.targetTotal) * 100}%` }}
            >
              Need {stillNeed}
            </div>
          </div>
          <div className="text-xs text-[#4A6154] font-medium">
            Step 2: Put <strong className="font-math text-[#162B20]">{stillNeed}</strong> into packs of{' '}
            <strong className="font-math text-[#162B20]">{data.quantityPerPack}</strong>:{' '}
            <strong className="font-math text-[#1F6F4A]">
              {stillNeed} ÷ {data.quantityPerPack} = {data.packsNeeded}
            </strong>
          </div>
        </div>
      )}
    </div>
  );
}

function SharingPlatesVisual({
  data,
  showHintOverlay,
  isMockMode,
}: {
  data: PlatesVisualData;
  showHintOverlay: boolean;
  isMockMode: boolean;
}) {
  const [dealt, setDealt] = useState(false);
  const showDealt = showHintOverlay || dealt;
  const plates = Array.from({ length: data.groups }, (_, i) => i);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Row of Ceramic Plates (just like Screenshot 5!) */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {plates.map((idx) => (
          <div
            key={idx}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white border-2 border-[#D6A692] shadow-xs flex flex-col items-center justify-center relative"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-dashed border-[#E2B9A8] flex flex-col items-center justify-center">
              {showDealt ? (
                <span className="font-math text-lg font-bold text-[#1F6F4A] tabular-nums">
                  {data.perGroup}
                </span>
              ) : (
                <span className="text-[11px] text-[#94A39B] font-medium">
                  #{idx + 1}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bag / Basket of Items */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="px-5 py-3 rounded-lg bg-[#1F4E35] border border-[#143523] text-white text-center shadow-xs">
          <div className="text-xs text-[#D1FAE5] font-medium capitalize">
            {data.itemName}
          </div>
          <div className="font-math text-lg font-bold tabular-nums">
            Total: {data.totalItems}
          </div>
        </div>

        {showDealt && (
          <div className="px-4 py-3 rounded-lg bg-[#FFFBEB] border border-[#F59E0B] text-center">
            <div className="text-xs font-semibold text-[#92400E]">
              Left over
            </div>
            <div className="font-math text-lg font-bold text-[#B45309] tabular-nums">
              {data.remainder}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Deal Button in Practice Mode */}
      {!isMockMode && !showHintOverlay && (
        <button
          type="button"
          onClick={() => setDealt((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#1F6F4A] bg-[#EEF6F0] hover:bg-[#DCF0E2] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {dealt ? 'Hide Equal Sharing' : 'Deal Equally onto Plates'}
        </button>
      )}

      {showDealt && (
        <div className="text-xs text-[#4A6154] font-medium text-center">
          <span className="font-math font-semibold text-[#162B20]">
            {data.groups} × {data.perGroup} = {data.groups * data.perGroup}
          </span>{' '}
          shared equally ·{' '}
          <span className="font-math font-semibold text-[#B45309]">
            {data.totalItems} − {data.groups * data.perGroup} = {data.remainder} left over
          </span>
        </div>
      )}
    </div>
  );
}

function SaveBarVisual({ data }: { data: SaveBarVisualData }) {
  const added = data.ratePerStep * data.stepsCount;
  const steps = Array.from({ length: data.stepsCount }, (_, i) => i);

  return (
    <div className="w-full max-w-xl mx-auto bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-3">
      <div className="text-xs font-semibold text-[#92400E]">
        Two-Step Visual Tape Model:
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <div className="px-3 py-2 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] font-math text-sm font-bold tabular-nums">
          Start: {data.unitPrefix}
          {data.startAmount}
        </div>
        <span className="font-bold text-[#92400E] px-1">+</span>
        {steps.map((i) => (
          <div
            key={i}
            className="px-2.5 py-2 rounded-lg bg-white border border-[#FCD34D] text-[#162B20] font-math text-xs font-semibold tabular-nums"
          >
            {data.unitPrefix}
            {data.ratePerStep}
          </div>
        ))}
      </div>
      <div className="text-xs text-[#4A6154] font-medium">
        Step 1:{' '}
        <strong className="font-math text-[#162B20]">
          {data.ratePerStep} × {data.stepsCount} = {added}
        </strong>{' '}
        · Step 2:{' '}
        <strong className="font-math text-[#1F6F4A]">
          {data.startAmount} + {added} = {data.unitPrefix}
          {data.total}
          {data.unitSuffix}
        </strong>
      </div>
    </div>
  );
}

function BoxEquationVisual({ data }: { data: BoxEquationVisualData }) {
  const boxes = Array.from({ length: data.outerCount }, (_, i) => i);
  const packs = Array.from({ length: data.innerCount }, (_, i) => i);

  return (
    <div className="w-full max-w-xl mx-auto bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-3">
      <div className="text-xs font-semibold text-[#92400E]">
        Group Model ({data.outerCount} {data.outerLabel}s × {data.innerCount}{' '}
        {data.innerLabel}s = {data.outerCount * data.innerCount} total{' '}
        {data.innerLabel}s):
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {boxes.map((b) => (
          <div
            key={b}
            className="p-2.5 rounded-lg bg-white border border-[#D8E0D5]"
          >
            <div className="text-[11px] font-semibold text-[#4A6154] mb-1.5 capitalize">
              {data.outerLabel} {b + 1}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {packs.map((p) => (
                <div
                  key={p}
                  className="px-2.5 py-1 rounded bg-[#EEF6F0] border border-[#BBDFC7] font-math text-xs font-bold text-[#1F6F4A] tabular-nums"
                >
                  {data.perInner}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="text-xs text-[#4A6154] font-medium">
        Equation:{' '}
        <strong className="font-math text-[#162B20]">
          {data.innerCount} × {data.outerCount} × {data.perInner} = {data.totalItems}
        </strong>
      </div>
    </div>
  );
}

function FractionGroupVisual({ data }: { data: FractionChoiceVisualData }) {
  const wholes = Array.from({ length: data.targetWhole }, (_, i) => i);
  const slices = Array.from({ length: data.correctDenominator }, (_, i) => i);

  return (
    <div className="w-full max-w-lg mx-auto bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-3">
      <div className="text-xs font-semibold text-[#92400E]">
        Fraction = Division (Top ÷ Bottom):
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {wholes.map((w) => (
          <div
            key={w}
            className="flex items-center gap-1 px-2.5 py-2 bg-white border border-[#FCD34D] rounded-lg"
          >
            {slices.map((s) => (
              <span
                key={s}
                className="px-1.5 py-0.5 rounded bg-[#EEF6F0] text-[#1F6F4A] font-math text-xs font-semibold"
              >
                1/{data.correctDenominator}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="text-xs text-center text-[#4A6154] font-medium">
        <strong className="font-math text-[#162B20]">
          {data.correctNumerator}
        </strong>{' '}
        pieces of{' '}
        <strong className="font-math text-[#162B20]">
          1/{data.correctDenominator}
        </strong>{' '}
        make{' '}
        <strong className="font-math text-[#1F6F4A]">
          {data.targetWhole} wholes
        </strong>{' '}
        ({data.correctNumerator} ÷ {data.correctDenominator} = {data.targetWhole})
      </div>
    </div>
  );
}

export function QuestionVisualStage({
  visual,
  showHintOverlay,
  isMockMode,
}: {
  visual?: QuestionVisualData;
  showHintOverlay: boolean;
  isMockMode: boolean;
}) {
  if (!visual) return null;

  switch (visual.kind) {
    case 'mult_table':
      return (
        <MultiplicationPatternGrid
          data={visual}
          showHintOverlay={showHintOverlay}
          isMockMode={isMockMode}
        />
      );
    case 'package_visual':
      return (
        <PackageVisual data={visual} showHintOverlay={showHintOverlay} />
      );
    case 'plates_visual':
      return (
        <SharingPlatesVisual
          data={visual}
          showHintOverlay={showHintOverlay}
          isMockMode={isMockMode}
        />
      );
    case 'save_bar':
      return showHintOverlay ? <SaveBarVisual data={visual} /> : null;
    case 'box_equation':
      return showHintOverlay ? <BoxEquationVisual data={visual} /> : null;
    case 'fraction_groups':
      return showHintOverlay ? <FractionGroupVisual data={visual} /> : null;
    case 'triangle_set':
      return (
        <TriangleSetVisual data={visual} showHintOverlay={showHintOverlay} />
      );
    case 'equivalent_bars':
      return <EquivalentBarsVisual data={visual} />;
    case 'shape_2d':
      return <Shape2DVisual data={visual} showHintOverlay={showHintOverlay} />;
    case 'shapes_3d':
      return <Shapes3DVisual data={visual} showHintOverlay={showHintOverlay} />;
    case 'vertical_table_plot':
      return <VerticalTablePlotVisual data={visual} />;
    case 'horizontal_table_plot':
      return <HorizontalTablePlotVisual data={visual} />;
    case 'leaf_line_plot':
      return (
        <LeafLinePlotVisual data={visual} showHintOverlay={showHintOverlay} />
      );
    case 'object_illustration':
      return <ObjectIllustrationVisual data={visual} />;
    case 'rounding_bar':
      return showHintOverlay ? <RoundingBarVisual data={visual} /> : null;
  }
}
