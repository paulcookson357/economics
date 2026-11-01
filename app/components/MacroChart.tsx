'use client';

import React, { useState, useId } from 'react';

export interface DataPoint {
  label: string;
  [key: string]: string | number | undefined;
  annotation?: string;
}

export interface SeriesConfig {
  key: string;
  name: string;
  color: string; // hex color e.g. "#6366f1"
  fillColor?: string;
  unit?: string;
  dashed?: boolean;
}

export interface StatCallout {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: string;
}

export interface MacroChartProps {
  title: string;
  subtitle?: string;
  type?: 'line' | 'area' | 'bar' | 'divergence';
  data: DataPoint[];
  series: SeriesConfig[];
  yAxisLabel?: string;
  xAxisLabel?: string;
  source: string;
  sourceUrl?: string;
  statCallouts?: StatCallout[];
  annotationLine?: {
    label: string;
    text: string;
    color?: string;
  };
  gapAnnotation?: {
    seriesA: string;
    seriesB: string;
    label: string;
  };
  themeColor?: string;
}

/**
 * Calculates human-friendly round numbers for chart Y-axes
 */
function getNiceScale(rawMin: number, rawMax: number, isBar: boolean, desiredTicks = 5) {
  const min = isBar ? 0 : (rawMin < 0 ? Math.floor(rawMin * 1.1) : Math.max(0, Math.floor(rawMin * 0.95)));
  const max = Math.max(min + 1, rawMax);
  const range = max - min;
  const rawStep = range / (desiredTicks - 1);

  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const frac = rawStep / mag;

  let niceStep = mag;
  if (frac <= 1.4) niceStep = 1 * mag;
  else if (frac <= 2.8) niceStep = 2 * mag;
  else if (frac <= 4.0) niceStep = 2.5 * mag;
  else if (frac <= 7.0) niceStep = 5 * mag;
  else niceStep = 10 * mag;

  const niceMin = Math.floor(min / niceStep) * niceStep;
  const niceMax = Math.ceil(max / niceStep) * niceStep;

  const ticks: number[] = [];
  for (let val = niceMin; val <= niceMax + niceStep * 0.1; val += niceStep) {
    ticks.push(Math.round(val * 100) / 100);
  }

  return { niceMin, niceMax, ticks };
}

export default function MacroChart({
  title,
  subtitle,
  type = 'line',
  data,
  series,
  yAxisLabel,
  xAxisLabel,
  source,
  sourceUrl,
  statCallouts,
  annotationLine,
  gapAnnotation,
  themeColor = 'indigo',
}: MacroChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const chartId = useId();

  // Dimensions
  const svgWidth = 740;
  const svgHeight = type === 'bar' ? 370 : 350;
  const padding = { 
    top: 36, 
    right: 40, 
    bottom: type === 'bar' ? 65 : 45, 
    left: 65 
  };
  const chartWidth = svgWidth - padding.left - padding.right;
  const chartHeight = svgHeight - padding.top - padding.bottom;

  // Extract all numeric values across all configured series
  const allValues: number[] = [];
  data.forEach((d) => {
    series.forEach((s) => {
      const val = d[s.key];
      if (typeof val === 'number' && !isNaN(val)) {
        allValues.push(val);
      }
    });
  });

  const rawMin = allValues.length ? Math.min(...allValues) : 0;
  const rawMax = allValues.length ? Math.max(...allValues) : 100;

  // Calculate clean, human-friendly Y scale
  const { niceMin: minY, niceMax: maxY, ticks: yTicks } = getNiceScale(rawMin, rawMax, type === 'bar', 5);
  const yRange = maxY - minY || 1;

  // Coordinate mappers
  // For Bar charts, each category gets a slot, and getX returns the slot center
  const getX = (index: number) => {
    if (type === 'bar') {
      const slotWidth = chartWidth / data.length;
      return padding.left + (index + 0.5) * slotWidth;
    }
    if (data.length <= 1) return padding.left + chartWidth / 2;
    return padding.left + (index / (data.length - 1)) * chartWidth;
  };

  const getY = (value: number) => {
    const clamped = Math.max(minY, Math.min(maxY, value));
    return padding.top + chartHeight - ((clamped - minY) / yRange) * chartHeight;
  };

  // Build SVG path strings
  const getLinePath = (seriesKey: string) => {
    return data
      .map((d, i) => {
        const val = d[seriesKey];
        if (typeof val !== 'number') return '';
        const x = getX(i);
        const y = getY(val);
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .filter(Boolean)
      .join(' ');
  };

  const getAreaPath = (seriesKey: string) => {
    const linePath = getLinePath(seriesKey);
    if (!linePath) return '';
    const lastX = getX(data.length - 1);
    const firstX = getX(0);
    const baseY = getY(minY);
    return `${linePath} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  // Gap path for divergence charts (area between two series)
  const getGapAreaPath = (seriesAKey: string, seriesBKey: string) => {
    const pointsA = data.map((d, i) => ({
      x: getX(i),
      y: getY(typeof d[seriesAKey] === 'number' ? (d[seriesAKey] as number) : minY),
    }));
    const pointsB = data
      .map((d, i) => ({
        x: getX(i),
        y: getY(typeof d[seriesBKey] === 'number' ? (d[seriesBKey] as number) : minY),
      }))
      .reverse();

    if (!pointsA.length || !pointsB.length) return '';
    const forward = pointsA.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const backward = pointsB.map((p) => `L ${p.x} ${p.y}`).join(' ');
    return `${forward} ${backward} Z`;
  };

  // Active point information for tooltip
  const activePoint = activeIndex !== null ? data[activeIndex] : null;

  // Handle pointer tracking
  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const scaledX = (clientX / rect.width) * svgWidth;
    
    // Find closest data point
    let closestIndex = 0;
    let minDistance = Infinity;
    
    data.forEach((_, i) => {
      const x = getX(i);
      const dist = Math.abs(x - scaledX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = i;
      }
    });

    setActiveIndex(closestIndex);
  };

  const handlePointerLeave = () => {
    setActiveIndex(null);
  };

  // Annotation X index and safe pill positioning
  const annotationIndex = annotationLine 
    ? data.findIndex((d) => d.label === annotationLine.label)
    : -1;

  let pillLeft = 0;
  let textAnchor: 'start' | 'middle' | 'end' = 'middle';
  let textX = 0;
  let pillWidth = 120;

  if (annotationIndex !== -1 && annotationLine) {
    const rawX = getX(annotationIndex);
    const textLen = annotationLine.text.length;
    pillWidth = Math.min(230, Math.max(90, textLen * 5.8 + 18));
    
    // Clamp pillLeft strictly within chart boundaries so it never overflows left or right borders
    const minPillLeft = padding.left + 2;
    const maxPillLeft = svgWidth - padding.right - pillWidth - 2;
    
    pillLeft = Math.max(minPillLeft, Math.min(maxPillLeft, rawX - pillWidth / 2));
    textX = pillLeft + pillWidth / 2;
  }

  return (
    <div className="w-full my-8 rounded-2xl bg-zinc-950/80 border border-white/10 p-5 sm:p-7 md:p-8 backdrop-blur-xl shadow-2xl overflow-hidden relative group">
      {/* Ambient spotlight */}
      <div 
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-10 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: series[0]?.color || '#6366f1' }}
      />

      {/* Header & Meta */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full animate-pulse shrink-0" style={{ backgroundColor: series[0]?.color || '#6366f1' }} />
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">Macro Empirical Evidence</span>
        </div>
        
        <h3 className="text-xl sm:text-2xl font-semibold text-white font-outfit tracking-tight leading-snug">
          {title}
        </h3>

        {subtitle && (
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-4xl">
            {subtitle}
          </p>
        )}

        {/* Dedicated Legend Bar - Wrapped cleanly underneath without competing horizontally */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-3 border-t border-white/5">
          {series.map((s) => (
            <div 
              key={s.key} 
              className="flex items-center gap-2 bg-white/[0.03] border border-white/5 rounded-lg px-2.5 py-1.5 text-xs text-zinc-300"
            >
              <span
                className="w-3 h-1 rounded-sm shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span className="font-medium whitespace-nowrap">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stat Callouts - Vertical Stacking layout that guarantees zero border collision */}
      {statCallouts && statCallouts.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-6">
          {statCallouts.map((stat, i) => (
            <div 
              key={i} 
              className="flex flex-col justify-between p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden min-w-0"
            >
              <div 
                className="text-[10px] sm:text-[11px] text-zinc-400 font-mono tracking-tight truncate mb-1" 
                title={stat.label}
              >
                {stat.label}
              </div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold font-outfit text-white tracking-tight my-0.5 truncate">
                {stat.value}
              </div>
              {stat.change && (
                <div className="mt-1 pt-1 border-t border-white/[0.04]">
                  <span 
                    className={`inline-block text-[10px] sm:text-[11px] font-mono font-medium px-1.5 py-0.5 rounded leading-tight max-w-full truncate ${
                      stat.trend === 'up' ? 'text-emerald-400 bg-emerald-400/10' :
                      stat.trend === 'down' ? 'text-rose-400 bg-rose-400/10' : 'text-zinc-400 bg-zinc-400/10'
                    }`} 
                    title={stat.change}
                  >
                    {stat.change}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Main SVG Chart Container */}
      <div className="relative w-full aspect-[2.05/1] min-h-[280px] select-none overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-full overflow-hidden"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <defs>
            {series.map((s) => (
              <linearGradient
                key={`${chartId}-grad-${s.key}`}
                id={`${chartId}-grad-${s.key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.color} stopOpacity="0.25" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.0" />
              </linearGradient>
            ))}
            {gapAnnotation && (
              <linearGradient
                id={`${chartId}-gap-grad`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.04" />
              </linearGradient>
            )}
          </defs>

          {/* Horizontal Grid lines & Y-Axis Labels */}
          {yTicks.map((tick, i) => {
            const y = getY(tick);
            return (
              <g key={i}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={svgWidth - padding.right}
                  y2={y}
                  stroke={tick === 0 ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.06)"}
                  strokeDasharray={tick === 0 ? undefined : "3 3"}
                  strokeWidth={tick === 0 ? 1.2 : 1}
                />
                <text
                  x={padding.left - 12}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-zinc-400 text-[10.5px] font-mono select-none"
                >
                  {tick}{series[0]?.unit && !['x', '$'].includes(series[0].unit) ? series[0].unit : ''}
                </text>
              </g>
            );
          })}

          {/* Divergence Gap Fill (if enabled) */}
          {type === 'divergence' && gapAnnotation && (
            <path
              d={getGapAreaPath(gapAnnotation.seriesA, gapAnnotation.seriesB)}
              fill={`url(#${chartId}-gap-grad)`}
            />
          )}

          {/* Area Fills */}
          {(type === 'area' || type === 'divergence') &&
            series.map((s) => (
              <path
                key={`area-${s.key}`}
                d={getAreaPath(s.key)}
                fill={`url(#${chartId}-grad-${s.key})`}
              />
            ))}

          {/* Line paths */}
          {(type === 'line' || type === 'area' || type === 'divergence') &&
            series.map((s) => (
              <path
                key={`line-${s.key}`}
                d={getLinePath(s.key)}
                fill="none"
                stroke={s.color}
                strokeWidth={s.dashed ? 2 : 2.5}
                strokeDasharray={s.dashed ? '5 5' : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-300"
              />
            ))}

          {/* Bar rendering (if type is bar) */}
          {type === 'bar' &&
            data.map((d, i) => {
              const groupCenterX = getX(i);
              const slotWidth = chartWidth / data.length;
              // Clean proportional group width that never touches slot boundaries
              const groupWidth = Math.min(170, slotWidth * 0.54);
              const barWidth = groupWidth / series.length;
              const startX = groupCenterX - groupWidth / 2;

              return (
                <g key={`bar-group-${i}`}>
                  {series.map((s, sIdx) => {
                    const val = typeof d[s.key] === 'number' ? (d[s.key] as number) : 0;
                    const barX = startX + sIdx * barWidth;
                    const barY = getY(val);
                    const barHeight = Math.max(0, getY(minY) - barY);

                    return (
                      <g key={`bar-${s.key}-${i}`}>
                        <rect
                          x={barX}
                          y={barY}
                          width={Math.max(4, barWidth - 3)}
                          height={barHeight}
                          rx="4"
                          fill={s.color}
                          opacity={activeIndex === null || activeIndex === i ? 0.95 : 0.4}
                          className="transition-all duration-200"
                        />
                        {/* Direct value label on top of bar */}
                        {barHeight > 10 && (
                          <text
                            x={barX + (barWidth - 3) / 2}
                            y={barY - 6}
                            textAnchor="middle"
                            className="fill-zinc-300 text-[10.5px] font-mono font-medium select-none"
                          >
                            {val}{s.unit === '%' ? '%' : ''}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}

          {/* Solid Baseline */}
          <line
            x1={padding.left}
            y1={getY(minY)}
            x2={svgWidth - padding.right}
            y2={getY(minY)}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.2"
          />

          {/* Annotation Vertical Line & Border-Safe Pill */}
          {annotationIndex !== -1 && annotationLine && (
            <g>
              <line
                x1={getX(annotationIndex)}
                y1={padding.top}
                x2={getX(annotationIndex)}
                y2={padding.top + chartHeight}
                stroke={annotationLine?.color || '#f43f5e'}
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <rect
                x={pillLeft}
                y={padding.top - 20}
                width={pillWidth}
                height="20"
                rx="5"
                fill="#18181b"
                stroke={annotationLine?.color || '#f43f5e'}
                strokeWidth="1"
              />
              <text
                x={textX}
                y={padding.top - 6.5}
                textAnchor={textAnchor}
                className="fill-zinc-200 text-[9.5px] font-mono font-medium tracking-tight select-none"
              >
                {annotationLine?.text}
              </text>
            </g>
          )}

          {/* X-Axis Labels */}
          {data.map((d, i) => {
            if (type === 'bar') {
              const labelX = getX(i);
              // Split labels that have parentheses into title + subtitle
              const hasParen = d.label.includes('(');
              const mainLabel = hasParen ? d.label.split('(')[0].trim() : d.label;
              const subLabel = hasParen ? `(${d.label.split('(')[1]}` : null;
              const baseY = getY(minY);

              return (
                <g key={`x-bar-label-${i}`}>
                  <text
                    x={labelX}
                    y={baseY + 18}
                    textAnchor="middle"
                    className={`text-[11px] font-mono transition-colors select-none ${
                      activeIndex === i ? 'fill-white font-semibold' : 'fill-zinc-200'
                    }`}
                  >
                    {mainLabel}
                  </text>
                  {subLabel && (
                    <text
                      x={labelX}
                      y={baseY + 32}
                      textAnchor="middle"
                      className="fill-zinc-500 text-[10px] font-mono select-none"
                    >
                      {subLabel}
                    </text>
                  )}
                </g>
              );
            }

            // Line chart step sampling
            const step = Math.ceil(data.length / 8);
            const isLast = i === data.length - 1;
            const isFirst = i === 0;
            const isAnnotated = i === annotationIndex;
            const shouldRender = isFirst || isLast || isAnnotated || i % step === 0;

            if (!shouldRender) return null;

            return (
              <text
                key={`x-axis-${i}`}
                x={getX(i)}
                y={svgHeight - 12}
                textAnchor="middle"
                className={`text-[10px] font-mono transition-colors select-none ${
                  activeIndex === i ? 'fill-white font-semibold' : 'fill-zinc-400'
                }`}
              >
                {d.label}
              </text>
            );
          })}

          {/* Active Hover / Crosshair */}
          {activeIndex !== null && (
            <g>
              <line
                x1={getX(activeIndex)}
                y1={padding.top}
                x2={getX(activeIndex)}
                y2={padding.top + chartHeight}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {type !== 'bar' &&
                series.map((s) => {
                  const val = data[activeIndex][s.key];
                  if (typeof val !== 'number') return null;
                  const px = getX(activeIndex);
                  const py = getY(val);
                  return (
                    <circle
                      key={`point-${s.key}`}
                      cx={px}
                      cy={py}
                      r="4.5"
                      fill="#0a0a0f"
                      stroke={s.color}
                      strokeWidth="2.5"
                    />
                  );
                })}
            </g>
          )}
        </svg>

        {/* Floating Tooltip Card */}
        {activePoint && activeIndex !== null && (
          <div
            className="absolute top-2 pointer-events-none z-20 p-3 rounded-xl bg-zinc-900/95 border border-white/15 shadow-2xl backdrop-blur-md text-xs min-w-[150px] max-w-[240px] transition-all duration-150"
            style={{
              left: `${(getX(activeIndex) / svgWidth) * 100}%`,
              transform: activeIndex > data.length / 2 ? 'translateX(calc(-100% - 12px))' : 'translateX(12px)',
            }}
          >
            <div className="font-mono font-bold text-zinc-200 border-b border-white/10 pb-1.5 mb-2 flex items-center justify-between">
              <span className="truncate">{activePoint.label}</span>
              {activePoint.annotation && (
                <span className="text-[10px] text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded font-mono truncate max-w-[120px]">
                  {activePoint.annotation}
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              {series.map((s) => {
                const val = activePoint[s.key];
                return (
                  <div key={s.key} className="flex items-center justify-between gap-3">
                    <span className="text-zinc-400 flex items-center gap-1.5 truncate">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                      <span className="truncate">{s.name}:</span>
                    </span>
                    <span className="font-mono font-semibold text-white shrink-0">
                      {s.unit === '$' && '$'}
                      {typeof val === 'number' ? val.toLocaleString() : val}
                      {s.unit && s.unit !== '$' ? ` ${s.unit}` : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer / Attribution & Source */}
      <div className="mt-4 pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-zinc-400 font-mono">
        <div className="truncate">
          <span>Source: </span>
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-white underline decoration-zinc-600 hover:decoration-white transition-colors"
            >
              {source}
            </a>
          ) : (
            <span className="text-zinc-300">{source}</span>
          )}
        </div>
        <div className="text-zinc-500 text-[10px] sm:text-[11px] shrink-0">The Living Model Macroeconomic Database</div>
      </div>
    </div>
  );
}
