'use client';

import React from 'react';
import { FiguralElement, FiguralGraphic } from '@/types/skd';

function renderElement(el: FiguralElement, idx: number) {
  const {
    shape,
    x,
    y,
    size,
    rotation = 0,
    flipX = false,
    flipY = false,
    fill = 'none',
    strokeWidth = 2.2,
    dots = [],
  } = el;

  const fillMap: Record<NonNullable<FiguralElement['fill']>, string> = {
    solid: 'currentColor',
    none: 'transparent',
    gray: '#94a3b8',
    striped: 'url(#diagonalHatch)',
  };

  const transform = [
    `translate(${x}, ${y})`,
    `rotate(${rotation})`,
    `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
  ].join(' ');

  const fillValue = fillMap[fill];
  const half = size / 2;

  const polygonPoints = (sides: number, offsetAngle = -Math.PI / 2) =>
    Array.from({ length: sides })
      .map((_, i) => {
        const angle = offsetAngle + (i * 2 * Math.PI) / sides;
        return `${(half * Math.cos(angle)).toFixed(1)},${(
          half * Math.sin(angle)
        ).toFixed(1)}`;
      })
      .join(' ');

  return (
    <g key={idx} transform={transform}>
      {shape === 'circle' && (
        <circle
          cx={0}
          cy={0}
          r={half}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'square' && (
        <rect
          x={-half}
          y={-half}
          width={size}
          height={size}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'triangle' && (
        <polygon
          points={polygonPoints(3)}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'diamond' && (
        <polygon
          points={`0,${-half} ${half * 0.7},0 0,${half} ${-half * 0.7},0`}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'pentagon' && (
        <polygon
          points={polygonPoints(5)}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'hexagon' && (
        <polygon
          points={polygonPoints(6, 0)}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'arrow' && (
        <polygon
          points={`0,${-half} ${half * 0.65},0 ${half * 0.25},0 ${
            half * 0.25
          },${half} ${-half * 0.25},${half} ${-half * 0.25},0 ${
            -half * 0.65
          },0`}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'cross' && (
        <path
          d={`M ${-half * 0.3} ${-half} H ${half * 0.3} V ${-half * 0.3} H ${half} V ${half * 0.3} H ${half * 0.3} V ${half} H ${-half * 0.3} V ${half * 0.3} H ${-half} V ${-half * 0.3} H ${-half * 0.3} Z`}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {shape === 'star' && (
        <polygon
          points={Array.from({ length: 10 })
            .map((_, i) => {
              const r = i % 2 === 0 ? half : half * 0.42;
              const angle = -Math.PI / 2 + (i * Math.PI) / 5;
              return `${(r * Math.cos(angle)).toFixed(1)},${(
                r * Math.sin(angle)
              ).toFixed(1)}`;
            })
            .join(' ')}
          fill={fillValue}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      )}
      {dots.map((d, dIdx) => (
        <circle
          key={dIdx}
          cx={d.x}
          cy={d.y}
          r={3.2}
          fill={d.filled ? 'currentColor' : '#ffffff'}
          stroke="currentColor"
          strokeWidth={1.6}
        />
      ))}
    </g>
  );
}

export function ParametricSvgRenderer({
  graphic,
  compact = false,
}: {
  graphic: FiguralGraphic;
  compact?: boolean;
}) {
  const gridClass =
    graphic.kind === 'matrix3x3'
      ? 'grid-cols-3 max-w-sm'
      : graphic.kind === 'single'
      ? 'grid-cols-1 max-w-[110px]'
      : 'grid-cols-2 sm:grid-cols-4 max-w-xl';

  return (
    <div className={`grid gap-2.5 my-2 ${gridClass}`}>
      {graphic.panels.map((panel, pIdx) => (
        <div
          key={pIdx}
          className="relative flex flex-col items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 text-slate-800 dark:text-slate-100 shadow-xs"
        >
          {panel.label && (
            <span className="absolute top-1 left-2 text-[10px] font-semibold text-slate-400">
              {panel.label}
            </span>
          )}
          {panel.isQuestionMark ? (
            <div
              className={`flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400 ${
                compact ? 'h-16 w-16 text-xl' : 'h-24 w-24 text-3xl'
              }`}
            >
              ?
            </div>
          ) : (
            <svg
              viewBox="0 0 100 100"
              className={compact ? 'h-16 w-16' : 'h-24 w-24'}
            >
              <defs>
                <pattern
                  id="diagonalHatch"
                  width="8"
                  height="8"
                  patternTransform="rotate(45 0 0)"
                  patternUnits="userSpaceOnUse"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                </pattern>
              </defs>
              {panel.elements.map((el, eIdx) => renderElement(el, eIdx))}
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
