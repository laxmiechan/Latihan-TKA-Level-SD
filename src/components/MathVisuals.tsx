import React from 'react';
import type { CubeGrid, UnitName, VisualConfig } from '../types';
import {
  UNIT_ORDER,
  calculateUnitConversion,
  computeCubeProjection,
  computeTallyGroups,
} from '../utils/quizLogic';

export const MiniProjectionBar: React.FC<{ heights: number[]; active?: boolean }> = ({
  heights,
  active = false,
}) => {
  const maxH = Math.max(1, ...heights);
  return (
    <div className="inline-flex items-end gap-0.5 h-8 px-1.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0">
      {heights.map((h, i) => (
        <div key={i} className="flex flex-col-reverse gap-0.5">
          {Array.from({ length: h }).map((_, rowIdx) => (
            <span
              key={rowIdx}
              className={`block w-2.5 rounded-[2px] ${
                active ? 'bg-blue-600' : 'bg-sky-500 dark:bg-sky-400'
              }`}
              style={{ height: `${Math.max(5, Math.floor(20 / maxH))}px` }}
            />
          ))}
          {h === 0 && <span className="block w-2.5 h-1 rounded-sm bg-slate-300 dark:bg-slate-600" />}
        </div>
      ))}
    </div>
  );
};

export const ChalkboardVisual: React.FC<{
  title: string;
  subtitle?: string;
  expression: string;
  teacherNote: string;
  highlightLine?: string;
}> = ({ title, subtitle, expression, teacherNote, highlightLine }) => (
  <div className="rounded-2xl border-2 border-amber-200 dark:border-amber-700/60 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 dark:from-slate-800 dark:to-slate-900 p-4 sm:p-6 h-full flex flex-col justify-between gap-4">
    <div className="flex justify-center">
      <div className="bg-amber-700 text-white font-display font-bold text-sm sm:text-base px-5 py-1.5 rounded-full shadow-sm">
        {title}
      </div>
    </div>

    <div className="relative rounded-2xl border-[9px] border-amber-800 dark:border-amber-900 shadow-lg chalkboard-surface px-4 py-8 sm:py-10 text-center">
      {subtitle && (
        <p className="text-amber-200 text-xs sm:text-sm font-semibold mb-2 tracking-wide">
          {subtitle}
        </p>
      )}
      <div className="font-display font-extrabold text-white text-2xl sm:text-4xl tracking-wide tabular-nums drop-shadow-sm">
        {expression}
      </div>
      {highlightLine && (
        <p className="mt-3 text-emerald-200 font-mono text-sm sm:text-base font-semibold">
          {highlightLine}
        </p>
      )}
      {/* Chalk tray decorations */}
      <div className="absolute -bottom-[9px] left-6 w-12 h-2 bg-slate-100 rounded-t-sm" />
      <div className="absolute -bottom-[9px] left-20 w-8 h-2 bg-amber-300 rounded-t-sm" />
    </div>

    <div className="flex items-center gap-3">
      {/* Mini friendly teacher SVG avatar */}
      <svg width="42" height="42" viewBox="0 0 48 48" className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
        <path d="M12 42 C14 31, 34 31, 36 42" fill="#0F766E" />
        <circle cx="24" cy="21" r="10" fill="#FDE68A" />
        <path d="M14 19 C15 10, 33 10, 34 19" fill="#334155" />
        <circle cx="20" cy="21" r="2" fill="#1E293B" />
        <circle cx="28" cy="21" r="2" fill="#1E293B" />
        <path d="M21 26 Q24 29 27 26" stroke="#92400E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
      <div className="flex-1 rounded-xl border-2 border-amber-300 dark:border-amber-600/60 bg-white/95 dark:bg-slate-800 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200 leading-snug">
        {teacherNote}
      </div>
    </div>
  </div>
);

export const UnitStairsVisual: React.FC<{
  fromValue: number;
  fromUnit: UnitName;
  toUnit: UnitName;
  extraText?: string;
  note?: string;
  interactive?: boolean;
  onSelectUnits?: (from: UnitName, to: UnitName) => void;
}> = ({
  fromValue,
  fromUnit,
  toUnit,
  extraText,
  note,
  interactive = false,
  onSelectUnits,
}) => {
  const info = calculateUnitConversion(fromValue, fromUnit, toUnit);
  const fromIdx = UNIT_ORDER.indexOf(fromUnit);
  const toIdx = UNIT_ORDER.indexOf(toUnit);
  const minIdx = Math.min(fromIdx, toIdx);
  const maxIdx = Math.max(fromIdx, toIdx);

  return (
    <div className="rounded-2xl border-2 border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-slate-800/80 p-4 sm:p-5 h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display font-bold text-sm text-sky-900 dark:text-sky-200">
          Tangga Satuan Panjang
        </span>
        <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
          {interactive ? 'Klik satuan untuk mencoba lompatan' : `Turun ×10 · Naik :10`}
        </span>
      </div>

      {extraText && (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 px-4 py-2.5 text-center font-display font-bold text-lg text-slate-800 dark:text-white tabular-nums">
          {extraText}
        </div>
      )}

      {/* Staircase grid */}
      <div className="relative flex flex-col gap-1.5 py-1">
        {UNIT_ORDER.map((unit, idx) => {
          const isStart = unit === fromUnit;
          const isEnd = unit === toUnit;
          const inPath = idx >= minIdx && idx <= maxIdx && fromIdx !== toIdx;
          const bgClass = isStart
            ? 'bg-amber-400 text-slate-900 border-amber-500 shadow-sm'
            : isEnd
              ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm'
              : inPath
                ? 'bg-sky-200 text-sky-950 border-sky-300 dark:bg-sky-800 dark:text-sky-100 dark:border-sky-600'
                : 'bg-white text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-700';

          return (
            <div
              key={unit}
              className="flex items-center gap-2"
              style={{ paddingLeft: `${idx * 11}%` }}
            >
              <button
                type="button"
                disabled={!interactive}
                onClick={() => {
                  if (!interactive || !onSelectUnits) return;
                  if (unit === fromUnit) return;
                  onSelectUnits(fromUnit, unit);
                }}
                className={`px-3.5 py-1.5 rounded-lg border-2 font-display font-bold text-sm tabular-nums transition-transform ${bgClass} ${
                  interactive ? 'cursor-pointer hover:scale-[1.04]' : 'cursor-default'
                }`}
              >
                {unit}
              </button>
              {isStart && (
                <span className="text-xs font-bold text-amber-800 dark:text-amber-300 whitespace-nowrap">
                  Asal ({fromValue} {fromUnit})
                </span>
              )}
              {isEnd && !isStart && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                  Tujuan
                </span>
              )}
            </div>
          );
        })}
      </div>

      {interactive ? (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            {info.direction === 'turun'
              ? `Turun ${info.steps} tangga → × ${info.factor.toLocaleString('id-ID')}`
              : info.direction === 'naik'
                ? `Naik ${Math.abs(info.steps)} tangga → : ${info.factor.toLocaleString('id-ID')}`
                : 'Pilih satuan tujuan yang berbeda'}
          </span>
          <span className="font-display font-extrabold text-sky-700 dark:text-sky-300 tabular-nums">
            {info.formulaText}
          </span>
        </div>
      ) : (
        note && (
          <p className="text-xs sm:text-sm font-medium text-sky-900 dark:text-sky-200 bg-white/80 dark:bg-slate-900/70 rounded-xl px-3.5 py-2 border border-sky-200 dark:border-slate-700">
            {note}
          </p>
        )
      )}
    </div>
  );
};

export const QuadShapeSvg: React.FC<{
  shapeId: 'persegi' | 'persegi_panjang' | 'jajar_genjang' | 'trapesium' | 'belah_ketupat' | 'layang_layang';
  size?: number;
}> = ({ shapeId, size = 160 }) => {
  const stroke = '#0F766E';
  const fill = '#CCFBF1';

  return (
    <svg width={size} height={size * 0.78} viewBox="0 0 220 170" aria-label={`Bangun datar ${shapeId}`}>
      {shapeId === 'persegi' && (
        <>
          <rect x="55" y="25" width="110" height="110" fill={fill} stroke={stroke} strokeWidth="4" rx="4" />
          {/* Right angle marks */}
          <path d="M55 41 H71 V25" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M149 25 V41 H165" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M55 119 H71 V135" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M149 135 V119 H165" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          {/* Equal side ticks */}
          <line x1="110" y1="18" x2="110" y2="32" stroke="#0F766E" strokeWidth="3" />
          <line x1="110" y1="128" x2="110" y2="142" stroke="#0F766E" strokeWidth="3" />
          <line x1="48" y1="80" x2="62" y2="80" stroke="#0F766E" strokeWidth="3" />
          <line x1="158" y1="80" x2="172" y2="80" stroke="#0F766E" strokeWidth="3" />
        </>
      )}
      {shapeId === 'persegi_panjang' && (
        <>
          <rect x="30" y="38" width="160" height="90" fill={fill} stroke={stroke} strokeWidth="4" rx="4" />
          <path d="M30 54 H46 V38" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M174 38 V54 H190" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M30 112 H46 V128" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M174 128 V112 H190" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <line x1="106" y1="31" x2="106" y2="45" stroke="#0F766E" strokeWidth="3" />
          <line x1="114" y1="31" x2="114" y2="45" stroke="#0F766E" strokeWidth="3" />
          <line x1="106" y1="121" x2="106" y2="135" stroke="#0F766E" strokeWidth="3" />
          <line x1="114" y1="121" x2="114" y2="135" stroke="#0F766E" strokeWidth="3" />
        </>
      )}
      {shapeId === 'jajar_genjang' && (
        <>
          <polygon points="62,38 195,38 158,128 25,128" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <path d="M122 33 L132 38 L122 43" fill="none" stroke="#EA580C" strokeWidth="3" />
          <path d="M88 123 L98 128 L88 133" fill="none" stroke="#EA580C" strokeWidth="3" />
        </>
      )}
      {shapeId === 'trapesium' && (
        <>
          <polygon points="68,38 152,38 192,130 28,130" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          {/* Single pair parallel arrows */}
          <path d="M106 33 L116 38 L106 43" fill="none" stroke="#EA580C" strokeWidth="3" />
          <path d="M106 125 L116 130 L106 135" fill="none" stroke="#EA580C" strokeWidth="3" />
        </>
      )}
      {shapeId === 'belah_ketupat' && (
        <>
          <polygon points="110,18 182,84 110,150 38,84" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <line x1="110" y1="18" x2="110" y2="150" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="38" y1="84" x2="182" y2="84" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M110 74 H120 V84" fill="none" stroke="#EA580C" strokeWidth="2.5" />
        </>
      )}
      {shapeId === 'layang_layang' && (
        <>
          <polygon points="110,14 170,66 110,156 50,66" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <line x1="110" y1="14" x2="110" y2="156" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="50" y1="66" x2="170" y2="66" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 4" />
        </>
      )}
    </svg>
  );
};

export const ShapeClueVisual: React.FC<{
  label: string;
  clues: string[];
}> = ({ label, clues }) => (
  <div className="rounded-2xl border-2 border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-slate-800/80 p-5 h-full flex flex-col justify-between gap-4">
    <div className="text-center">
      <span className="inline-block bg-teal-700 text-white font-display font-bold text-sm px-4 py-1.5 rounded-full">
        {label}
      </span>
    </div>
    <div className="flex flex-col items-center justify-center py-2">
      <div className="w-28 h-28 rounded-2xl bg-white dark:bg-slate-900 border-2 border-dashed border-teal-400 flex items-center justify-center">
        <span className="font-display font-extrabold text-5xl text-teal-600 dark:text-teal-300">?</span>
      </div>
    </div>
    <ul className="space-y-2">
      {clues.map((clue, idx) => (
        <li
          key={idx}
          className="rounded-xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-slate-700 px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 flex items-start gap-2.5"
        >
          <span className="font-display font-bold text-teal-600 dark:text-teal-400 tabular-nums shrink-0">
            {idx + 1}.
          </span>
          <span>{clue}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const IsometricCubesVisual: React.FC<{
  grid: CubeGrid;
  activeView: 'front' | 'top' | 'right';
  showProjection?: boolean;
  onChangeView?: (view: 'front' | 'top' | 'right') => void;
  note?: string;
}> = ({ grid, activeView, showProjection = true, onChangeView, note }) => {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const projections = computeCubeProjection(grid);

  // Isometric projection helper
  const tileW = 36;
  const tileH = 19;
  const cubeH = 32;
  const originX = 128;
  const originY = 152;

  const project = (r: number, c: number, z: number) => ({
    x: originX + (c - r) * tileW,
    y: originY + (c + r) * tileH - z * cubeH,
  });

  // Painter's algorithm: back-to-front, left-to-right, bottom-to-top
  const cubes: { r: number; c: number; z: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const h = grid[r][c] ?? 0;
      for (let z = 0; z < h; z++) {
        cubes.push({ r, c, z });
      }
    }
  }

  return (
    <div className="flex flex-col md:flex-row items-stretch gap-4 w-full">
      {/* Left: Isometric 3D stack */}
      <div className="flex-1 rounded-2xl border-2 border-violet-200/80 dark:border-violet-800/70 bg-sky-50/50 dark:bg-slate-900/60 p-3 flex flex-col items-center justify-center relative">
        <svg viewBox="0 0 300 280" className="w-full max-w-[300px] h-auto" role="img" aria-label="Susunan kubus 3D">
          {/* Top direction arrow */}
          <g>
            <text x="148" y="20" textAnchor="middle" fill="#7C3AED" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Atas
            </text>
            <line
              x1="148"
              y1="26"
              x2="148"
              y2="64"
              stroke={activeView === 'top' ? '#7C3AED' : '#A78BFA'}
              strokeWidth={activeView === 'top' ? 4 : 3}
              strokeLinecap="round"
            />
            <polygon points="142,60 154,60 148,72" fill={activeView === 'top' ? '#7C3AED' : '#A78BFA'} />
          </g>

          {/* Base floor grid */}
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const p1 = project(r, c, 0);
              const p2 = project(r, c + 1, 0);
              const p3 = project(r + 1, c + 1, 0);
              const p4 = project(r + 1, c, 0);
              return (
                <polygon
                  key={`base-${r}-${c}`}
                  points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}`}
                  fill="#F1F5F9"
                  stroke="#94A3B8"
                  strokeWidth="1.3"
                />
              );
            })
          )}

          {/* Stacked cubes */}
          {cubes.map(({ r, c, z }) => {
            const p010 = project(r, c + 1, z);
            const p110 = project(r + 1, c + 1, z);
            const p100 = project(r + 1, c, z);
            const p001 = project(r, c, z + 1);
            const p011 = project(r, c + 1, z + 1);
            const p111 = project(r + 1, c + 1, z + 1);
            const p101 = project(r + 1, c, z + 1);

            const isTop = activeView === 'top';
            const isFront = activeView === 'front';
            const isRight = activeView === 'right';

            return (
              <g key={`${r}-${c}-${z}`}>
                {/* Left / Front-left face */}
                <polygon
                  points={`${p100.x},${p100.y} ${p110.x},${p110.y} ${p111.x},${p111.y} ${p101.x},${p101.y}`}
                  fill={isFront ? '#60A5FA' : '#93C5FD'}
                  stroke="#334155"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Right / Side face */}
                <polygon
                  points={`${p110.x},${p110.y} ${p010.x},${p010.y} ${p011.x},${p011.y} ${p111.x},${p111.y}`}
                  fill={isRight ? '#34D399' : '#60A5FA'}
                  stroke="#334155"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Top face */}
                <polygon
                  points={`${p001.x},${p001.y} ${p011.x},${p011.y} ${p111.x},${p111.y} ${p101.x},${p101.y}`}
                  fill={isTop ? '#C4B5FD' : '#DBEAFE'}
                  stroke="#334155"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          {/* Front arrow (Depan) */}
          <g>
            <line
              x1="58"
              y1="242"
              x2="96"
              y2="216"
              stroke={activeView === 'front' ? '#EA580C' : '#FB923C'}
              strokeWidth={activeView === 'front' ? 4 : 3}
              strokeLinecap="round"
            />
            <polygon points="90,213 102,212 97,223" fill={activeView === 'front' ? '#EA580C' : '#FB923C'} />
            <text x="50" y="264" textAnchor="middle" fill="#EA580C" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Depan
            </text>
          </g>

          {/* Right arrow (Kanan) */}
          <g>
            <line
              x1="242"
              y1="242"
              x2="206"
              y2="216"
              stroke={activeView === 'right' ? '#059669' : '#34D399'}
              strokeWidth={activeView === 'right' ? 4 : 3}
              strokeLinecap="round"
            />
            <polygon points="200,212 212,213 205,223" fill={activeView === 'right' ? '#059669' : '#34D399'} />
            <text x="248" y="264" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Kanan
            </text>
          </g>
        </svg>

        {onChangeView && (
          <div className="flex items-center gap-1.5 mt-2 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {(['front', 'top', 'right'] as const).map((v) => {
              const label = v === 'front' ? 'Depan' : v === 'top' ? 'Atas' : 'Kanan';
              const active = activeView === v;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => onChangeView(v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Right: Orthographic projection preview OR note */}
      {showProjection ? (
        <div className="w-full md:w-48 rounded-2xl border-2 border-amber-300 dark:border-amber-600/70 bg-amber-50/60 dark:bg-slate-800 p-4 flex flex-col items-center justify-center gap-3">
          <p className="font-display font-bold text-sm text-amber-800 dark:text-amber-300 text-center">
            {activeView === 'front'
              ? 'Tampak depan'
              : activeView === 'top'
                ? 'Tampak atas'
                : 'Tampak kanan'}
          </p>

          {activeView === 'top' ? (
            <div className="grid gap-1 p-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700">
              {projections.top.map((row, ri) => (
                <div key={ri} className="flex gap-1">
                  {row.map((filled, ci) => (
                    <div
                      key={ci}
                      className={`w-9 h-9 rounded-md border-2 ${
                        filled
                          ? 'bg-violet-500 border-violet-800'
                          : 'bg-slate-100 dark:bg-slate-800 border-dashed border-slate-300 dark:border-slate-600'
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-end gap-1 pt-2 px-3 pb-2 border-b-4 border-slate-800 dark:border-slate-300">
              {(activeView === 'front' ? projections.front : projections.right).map((h, i) => (
                <div key={i} className="flex flex-col-reverse gap-0.5">
                  {Array.from({ length: h }).map((_, bi) => (
                    <div
                      key={bi}
                      className={`w-9 h-9 rounded-sm border-2 ${
                        activeView === 'front'
                          ? 'bg-sky-500 border-slate-800'
                          : 'bg-emerald-500 border-slate-800'
                      }`}
                    />
                  ))}
                  {h === 0 && <div className="w-9 h-2 bg-slate-200 rounded-sm" />}
                </div>
              ))}
            </div>
          )}

          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 text-center tabular-nums">
            {activeView === 'top'
              ? `Total: ${projections.totalCubes} kubus`
              : `Tinggi: ${(activeView === 'front' ? projections.front : projections.right).join(' · ')}`}
          </p>
        </div>
      ) : (
        note && (
          <div className="md:w-40 rounded-2xl border border-violet-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 p-3.5 flex items-center text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
            {note}
          </div>
        )
      )}
    </div>
  );
};

export const TallyMarksSvg: React.FC<{ count: number; color?: string }> = ({
  count,
  color = '#0F172A',
}) => {
  const { fullGroups, remainder } = computeTallyGroups(count);
  return (
    <div className="flex flex-wrap items-center gap-3">
      {Array.from({ length: fullGroups }).map((_, gi) => (
        <svg key={gi} width="36" height="24" viewBox="0 0 36 24" aria-hidden="true">
          <line x1="4" y1="3" x2="4" y2="21" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="12" y1="3" x2="12" y2="21" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="20" y1="3" x2="20" y2="21" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="28" y1="3" x2="28" y2="21" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="1" y1="18" x2="31" y2="6" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      ))}
      {remainder > 0 && (
        <svg width={remainder * 9 + 4} height="24" viewBox={`0 0 ${remainder * 9 + 4} 24`} aria-hidden="true">
          {Array.from({ length: remainder }).map((_, ri) => (
            <line
              key={ri}
              x1={4 + ri * 8}
              y1="3"
              x2={4 + ri * 8}
              y2="21"
              stroke={color}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}
    </div>
  );
};

export const TallyTableVisual: React.FC<{
  title: string;
  rows: { label: string; count: number; color: string }[];
  interactive?: boolean;
  onAdjust?: (index: number, delta: number) => void;
}> = ({ title, rows, interactive = false, onAdjust }) => (
  <div className="rounded-2xl border-2 border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-slate-800/80 p-4 sm:p-5 h-full flex flex-col gap-3">
    <div className="flex items-center justify-between gap-2">
      <h4 className="font-display font-bold text-base text-emerald-900 dark:text-emerald-200">
        {title}
      </h4>
      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        1 ikat = 5
      </span>
    </div>

    <div className="overflow-hidden rounded-xl border border-emerald-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-emerald-600 text-white text-xs sm:text-sm font-bold">
            <th className="px-3.5 py-2.5">Kategori</th>
            <th className="px-3.5 py-2.5">Turus</th>
            <th className="px-3.5 py-2.5 text-right">{interactive ? 'Jumlah' : 'Aksi / Jml'}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-emerald-100 dark:divide-slate-800">
          {rows.map((row, idx) => (
            <tr key={row.label} className="text-sm">
              <td className="px-3.5 py-3 font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                {row.label}
              </td>
              <td className="px-3.5 py-3">
                <TallyMarksSvg count={row.count} color="#334155" />
              </td>
              <td className="px-3.5 py-3 text-right">
                {interactive && onAdjust ? (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAdjust(idx, -1)}
                      aria-label={`Kurangi ${row.label}`}
                      className="w-7 h-7 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-7 text-center font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                      {row.count}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdjust(idx, 1)}
                      aria-label={`Tambah ${row.label}`}
                      className="w-7 h-7 rounded-md bg-emerald-600 hover:bg-emerald-700 font-bold text-white cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <span className="font-mono font-bold tabular-nums text-slate-700 dark:text-slate-200">
                    {row.count}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const PASSAGE_ACCENTS = {
  rose: {
    box: 'border-rose-200 dark:border-rose-900/60 bg-gradient-to-br from-rose-50 via-white to-amber-50/40 dark:from-[#16221e] dark:to-[#111b18]',
    divider: 'border-rose-200/80 dark:border-emerald-950',
    cat: 'text-rose-700 dark:text-rose-300',
  },
  teal: {
    box: 'border-teal-200 dark:border-teal-900/60 bg-gradient-to-br from-teal-50/80 via-white to-emerald-50/40 dark:from-[#16221e] dark:to-[#111b18]',
    divider: 'border-teal-200/80 dark:border-emerald-950',
    cat: 'text-teal-700 dark:text-teal-300',
  },
  emerald: {
    box: 'border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/40 dark:from-[#16221e] dark:to-[#111b18]',
    divider: 'border-emerald-200/80 dark:border-emerald-950',
    cat: 'text-emerald-700 dark:text-emerald-300',
  },
  amber: {
    box: 'border-amber-200 dark:border-amber-900/60 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/30 dark:from-[#16221e] dark:to-[#111b18]',
    divider: 'border-amber-200/80 dark:border-emerald-950',
    cat: 'text-amber-800 dark:text-amber-300',
  },
  indigo: {
    box: 'border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/75 via-white to-slate-50/60 dark:from-[#16221e] dark:to-[#111b18]',
    divider: 'border-indigo-200/80 dark:border-emerald-950',
    cat: 'text-indigo-700 dark:text-indigo-300',
  },
};

export const PassageCardVisual: React.FC<{
  title: string;
  category: string;
  paragraphs: string[];
  highlightSentence?: string;
  accent?: 'rose' | 'teal' | 'emerald' | 'amber' | 'indigo';
}> = ({ title, category, paragraphs, highlightSentence, accent = 'rose' }) => {
  const theme = PASSAGE_ACCENTS[accent];
  return (
    <div className={`rounded-2xl border-2 p-5 sm:p-6 h-full flex flex-col gap-4 justify-center ${theme.box}`}>
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${theme.divider}`}>
        <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">{title}</h4>
        <span className={`text-xs font-semibold ${theme.cat}`}>{category}</span>
      </div>
      <div className="space-y-3 text-[15px] sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
        {paragraphs.map((p, idx) => {
          if (!highlightSentence || !p.includes(highlightSentence)) {
            return <p key={idx}>{p}</p>;
          }
          const parts = p.split(highlightSentence);
          return (
            <p key={idx}>
              {parts[0]}
              <mark className="bg-amber-200 dark:bg-amber-500/40 text-slate-900 dark:text-white font-bold px-1 rounded">
                {highlightSentence}
              </mark>
              {parts.slice(1).join(highlightSentence)}
            </p>
          );
        })}
      </div>
    </div>
  );
};

export const FractionBarVisual: React.FC<{
  title: string;
  bars: { label: string; numerator: number; denominator: number; color: string }[];
}> = ({ title, bars }) => (
  <div className="rounded-2xl border-2 border-teal-200 dark:border-emerald-900/70 bg-gradient-to-br from-teal-50/70 via-white to-emerald-50/40 dark:from-[#16221e] dark:to-[#111b18] p-5 sm:p-6 h-full flex flex-col justify-center gap-5">
    <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">{title}</h4>
    <div className="space-y-4">
      {bars.map((bar) => (
        <div key={bar.label} className="space-y-1.5">
          <div className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-200">
            <span>{bar.label}</span>
            <span className="font-mono text-xs text-teal-700 dark:text-teal-300 tabular-nums">
              {bar.numerator}/{bar.denominator}
            </span>
          </div>
          <div
            className="grid gap-1"
            style={{ gridTemplateColumns: `repeat(${bar.denominator}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: bar.denominator }).map((_, i) => (
              <div
                key={i}
                className="h-7 rounded-md border border-slate-200 dark:border-emerald-900 transition-colors"
                style={{
                  backgroundColor: i < bar.numerator ? bar.color : 'rgba(148, 163, 184, 0.14)',
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const QuestionVisualRenderer: React.FC<{ visual: VisualConfig }> = ({ visual }) => {
  switch (visual.type) {
    case 'chalkboard':
      return (
        <ChalkboardVisual
          title={visual.title}
          subtitle={visual.subtitle}
          expression={visual.expression}
          teacherNote={visual.teacherNote}
        />
      );
    case 'stairs':
      return (
        <UnitStairsVisual
          fromValue={visual.fromValue}
          fromUnit={visual.fromUnit}
          toUnit={visual.toUnit}
          extraText={visual.extraText}
          note={visual.note}
        />
      );
    case 'shape':
      return <ShapeClueVisual label={visual.label} clues={visual.clues} />;
    case 'cubes':
      return (
        <IsometricCubesVisual
          grid={visual.grid}
          activeView={visual.askView}
          showProjection={false}
          note={visual.note}
        />
      );
    case 'tally':
      return <TallyTableVisual title={visual.title} rows={visual.rows} />;
    case 'passage':
      return (
        <PassageCardVisual
          title={visual.title}
          category={visual.category}
          paragraphs={visual.paragraphs}
          highlightSentence={visual.highlightSentence}
          accent={visual.accent}
        />
      );
    case 'fraction_bar':
      return <FractionBarVisual title={visual.title} bars={visual.bars} />;
    default:
      return null;
  }
};
