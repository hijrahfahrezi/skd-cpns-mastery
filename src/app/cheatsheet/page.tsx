'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Eye,
  EyeOff,
  Hash,
  Lightbulb,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CHEAT_SHEET_SECTIONS, CheatSheetSection } from '@/data/cheatsheet';
import { CURRICULUM_CATALOG } from '@/data';
import { MathText } from '@/components/study/MathText';
import { CategoryType } from '@/types/skd';

const MODULE_TITLE_MAP = new Map(
  CURRICULUM_CATALOG.map((item) => [item.id.toUpperCase(), item.title])
);

const CATEGORY_BADGE_STYLES: Record<CategoryType, string> = {
  TIU: 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-200 dark:border-blue-900',
  TWK: 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-900',
  TKP: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900',
};

function stripLatexForSearch(text: string): string {
  return text
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/\\overline\{([^}]+)\}/g, '$1')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}$*,`]/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * Merender teks campuran LaTeX ($...$ / $$...$$), **bold**, dan `inline code`
 * tanpa merusak ekspresi matematika KaTeX.
 */
function RichMathCell({ text }: { text: string }) {
  if (!text) return null;
  const segments = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <span>
      {segments.map((seg, idx) => {
        if (
          (seg.startsWith('$$') && seg.endsWith('$$')) ||
          (seg.startsWith('$') && seg.endsWith('$'))
        ) {
          return <MathText key={idx} text={seg} />;
        }

        const inlineParts = seg.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return (
          <React.Fragment key={idx}>
            {inlineParts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong
                    key={pIdx}
                    className="font-semibold text-slate-900 dark:text-white"
                  >
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              if (part.startsWith('`') && part.endsWith('`')) {
                return (
                  <code
                    key={pIdx}
                    className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[11px] font-mono text-indigo-700 dark:text-indigo-300"
                  >
                    {part.slice(1, -1)}
                  </code>
                );
              }
              return <React.Fragment key={pIdx}>{part}</React.Fragment>;
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
}

export default function CheatSheetPage() {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | CategoryType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [recallMode, setRecallMode] = useState(false);
  const [peekedCells, setPeekedCells] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => {
    const tiu = CHEAT_SHEET_SECTIONS.filter((s) => s.category === 'TIU').length;
    const twk = CHEAT_SHEET_SECTIONS.filter((s) => s.category === 'TWK').length;
    const tkp = CHEAT_SHEET_SECTIONS.filter((s) => s.category === 'TKP').length;
    return { ALL: CHEAT_SHEET_SECTIONS.length, TIU: tiu, TWK: twk, TKP: tkp };
  }, []);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHEAT_SHEET_SECTIONS.filter((sec) => {
      if (selectedCategory !== 'ALL' && sec.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        sec.id,
        sec.title,
        sec.subtitle,
        sec.badge ?? '',
        sec.moduleIds.join(' '),
        sec.headers.join(' '),
        sec.rows.flat().join(' '),
        (sec.tips ?? []).join(' '),
      ].join(' ');

      return (
        haystack.toLowerCase().includes(q) ||
        stripLatexForSearch(haystack).includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalRecallTargets = useMemo(() => {
    return filteredSections.reduce(
      (sum, sec) => sum + sec.rows.length * sec.recallColumnIndices.length,
      0
    );
  }, [filteredSections]);

  const peekedCountInView = useMemo(() => {
    let count = 0;
    for (const sec of filteredSections) {
      for (let rIdx = 0; rIdx < sec.rows.length; rIdx++) {
        for (const cIdx of sec.recallColumnIndices) {
          if (peekedCells[`${sec.id}:${rIdx}:${cIdx}`]) {
            count++;
          }
        }
      }
    }
    return count;
  }, [filteredSections, peekedCells]);

  const toggleCellPeek = (sectionId: string, rowIdx: number, colIdx: number) => {
    const key = `${sectionId}:${rowIdx}:${colIdx}`;
    setPeekedCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAllPeeks = () => {
    setPeekedCells({});
  };

  const renderSectionCard = (sec: CheatSheetSection) => {
    const recallCols = new Set(sec.recallColumnIndices);

    return (
      <section
        key={sec.id}
        id={sec.id}
        className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden"
      >
        {/* Card Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                    CATEGORY_BADGE_STYLES[sec.category]
                  }`}
                >
                  {sec.category}
                </span>
                {sec.badge && (
                  <span className="rounded-md bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-900 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                    {sec.badge}
                  </span>
                )}
                <a
                  href={`#${sec.id}`}
                  title="Salin atau lompat ke bagian ini"
                  className="inline-flex items-center gap-0.5 text-[11px] font-mono text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <Hash className="h-3 w-3" />
                  {sec.id}
                </a>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                <RichMathCell text={sec.title} />
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                <RichMathCell text={sec.subtitle} />
              </p>
            </div>

            {recallMode && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600/10 dark:bg-indigo-500/20 border border-indigo-300 dark:border-indigo-700 px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 shrink-0">
                <EyeOff className="h-3.5 w-3.5" />
                Klik sel tertutup untuk mengintip
              </span>
            )}
          </div>

          {/* Tautan Balik ke Modul Terkait */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-1">
              <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
              Modul terkait:
            </span>
            {sec.moduleIds.map((modId) => {
              const title = MODULE_TITLE_MAP.get(modId.toUpperCase());
              return (
                <Link
                  key={modId}
                  href={`/study/${modId.toLowerCase()}`}
                  title={title ? `${modId}: ${title}` : modId}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <span>{modId}</span>
                  {title && (
                    <span className="hidden md:inline text-slate-400 dark:text-slate-400 font-normal truncate max-w-[160px]">
                      · {title}
                    </span>
                  )}
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-800/80">
                {sec.headers.map((header, hIdx) => {
                  const isRecallCol = recallCols.has(hIdx);
                  return (
                    <th
                      key={hIdx}
                      className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap"
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <RichMathCell text={header} />
                        {recallMode && isRecallCol && (
                          <span className="rounded bg-indigo-100 dark:bg-indigo-950 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                            Uji
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {sec.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-slate-50/90 dark:hover:bg-slate-800/35 transition-colors"
                >
                  {row.map((cell, cIdx) => {
                    const isRecallCol = recallCols.has(cIdx);
                    const cellKey = `${sec.id}:${rIdx}:${cIdx}`;
                    const isPeeked = Boolean(peekedCells[cellKey]);
                    const isHidden = recallMode && isRecallCol && !isPeeked;

                    if (recallMode && isRecallCol) {
                      return (
                        <td key={cIdx} className="px-4 py-3 align-top">
                          <button
                            type="button"
                            onClick={() => toggleCellPeek(sec.id, rIdx, cIdx)}
                            aria-label={
                              isHidden
                                ? 'Klik untuk mengintip isi hafalan'
                                : 'Klik untuk menutup kembali'
                            }
                            className={`group w-full text-left rounded-lg border px-3 py-2 transition-all ${
                              isHidden
                                ? 'border-dashed border-indigo-300 dark:border-indigo-700 bg-indigo-50/60 dark:bg-indigo-950/30 hover:bg-indigo-100/70 dark:hover:bg-indigo-950/60 cursor-pointer'
                                : 'border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20 hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer'
                            }`}
                          >
                            {isHidden ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 select-none">
                                <Eye className="h-3.5 w-3.5 shrink-0" />
                                <span>Klik untuk mengintip</span>
                              </span>
                            ) : (
                              <div className="flex items-start justify-between gap-2">
                                <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                                  <RichMathCell text={cell} />
                                </div>
                                <EyeOff className="h-3.5 w-3.5 text-slate-400 opacity-0 group-hover:opacity-100 shrink-0 mt-0.5 transition-opacity" />
                              </div>
                            )}
                          </button>
                        </td>
                      );
                    }

                    return (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top leading-relaxed ${
                          cIdx === 0
                            ? 'font-medium text-slate-900 dark:text-slate-100'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <RichMathCell text={cell} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Tips Footer */}
        {sec.tips && sec.tips.length > 0 && (
          <div className="border-t border-slate-200 dark:border-slate-800 bg-amber-50/50 dark:bg-amber-950/20 px-5 py-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <Lightbulb className="h-3.5 w-3.5" /> Trik Cepat & Anti-Jebakan
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {sec.tips.map((tip, tIdx) => (
                <li key={tIdx} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                  <RichMathCell text={tip} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-900 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Pusat Referensi Hafalan Cepat SKD CPNS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
              <ScrollText className="h-7 w-7 text-indigo-600 dark:text-indigo-400 shrink-0" />
              Cheat Sheet &amp; Mode Uji Hafalan
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Seluruh tabel wajib hafal TIU (pecahan istimewa, kuadrat/kubik, rumus pintas, logika),
              TWK (katalog UU, Pasal 1–37 UUD 1945, 45 butir Pancasila, sejarah), dan TKP (regulasi ASN &amp; kamus Skor 5).
            </p>
          </div>

          {/* Active Recall Mode Toggle */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setRecallMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                recallMode
                  ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-500/30'
                  : 'border border-indigo-300 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-950/70'
              }`}
            >
              {recallMode ? (
                <>
                  <Eye className="h-4 w-4" />
                  Mode Uji Hafalan: AKTIF
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4" />
                  Aktifkan Uji Hafalan (Active Recall)
                </>
              )}
            </button>

            {recallMode && peekedCountInView > 0 && (
              <button
                type="button"
                onClick={resetAllPeeks}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Tutup Ulang ({peekedCountInView}/{totalRecallTargets})
              </button>
            )}
          </div>
        </div>

        {/* Search + Category Filters */}
        <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pecahan (1/7, 142857), pasal, UU 20/2023, SWO..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-9 pr-9 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {(['ALL', 'TIU', 'TWK', 'TKP'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat === 'ALL' ? 'Semua' : cat} ({counts[cat]})
              </button>
            ))}
          </div>
        </div>

        {/* Quick Jump Index Pills */}
        {filteredSections.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">
              Lompat cepat:
            </span>
            {filteredSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <span className="font-bold mr-1">{sec.category}</span>
                {sec.badge ?? sec.id}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Sections List */}
      {filteredSections.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Tidak ada tabel Cheat Sheet yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
            }}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 transition-colors"
          >
            Reset Filter &amp; Pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-6">{filteredSections.map(renderSectionCard)}</div>
      )}
    </div>
  );
}
