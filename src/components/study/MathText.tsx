'use client';

import React from 'react';
import katex from 'katex';

const MATH_TOKEN_REGEX = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
const RICH_TOKEN_REGEX =
  /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*\*[\s\S]+?\*\*\*|\*\*[\s\S]+?\*\*)/g;

function renderKatexSpan(
  math: string,
  displayMode: boolean,
  key: React.Key
): React.ReactNode {
  const html = katex.renderToString(math, {
    displayMode,
    throwOnError: false,
  });

  return (
    <span
      key={key}
      className={displayMode ? 'block my-2 overflow-x-auto' : undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Merender ekspresi LaTeX ($...$ dan $$...$$) untuk teks biasa maupun isi <strong>.
 */
function renderMathSegments(text: string): React.ReactNode {
  const parts = text.split(MATH_TOKEN_REGEX);

  return parts.map((part, index) => {
    if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
      return renderKatexSpan(part.slice(2, -2), true, index);
    }
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      return renderKatexSpan(part.slice(1, -1), false, index);
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

/**
 * Mengubah pola **teks** (dan ***teks***) menjadi elemen <strong>
 * sambil mempertahankan ekspresi LaTeX ($...$ / $$...$$), termasuk rumus di dalam teks tebal.
 */
function renderRichMathSegments(text: string): React.ReactNode {
  const parts = text.split(RICH_TOKEN_REGEX);

  return parts.map((part, index) => {
    if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
      return renderKatexSpan(part.slice(2, -2), true, index);
    }
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      return renderKatexSpan(part.slice(1, -1), false, index);
    }
    if (part.startsWith('***') && part.endsWith('***') && part.length > 6) {
      return (
        <strong
          key={index}
          className="font-bold text-slate-900 dark:text-white"
        >
          <em>{renderMathSegments(part.slice(3, -3))}</em>
        </strong>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={index}
          className="font-bold text-slate-900 dark:text-white"
        >
          {renderMathSegments(part.slice(2, -2))}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function MathText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  if (!text) return null;

  return <span className={className}>{renderRichMathSegments(text)}</span>;
}
