'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { BrainCircuit, CheckCircle, RotateCw } from 'lucide-react';
import { ALL_MODULES } from '@/data';
import { MathText } from '@/components/study/MathText';
import { loadProgress, saveProgress, UserProgress } from '@/lib/storage';
import { calculateNextReview, ReviewRating } from '@/lib/sm2';
import { CategoryType } from '@/types/skd';

export default function FlashcardsPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | CategoryType>('ALL');
  const [dueOnly, setDueOnly] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const allCards = useMemo(
    () => ALL_MODULES.flatMap((m) => m.flashcards),
    []
  );

  const [today, setToday] = useState<string>('');

  useEffect(() => {
    setToday(new Date().toISOString().split('T')[0]);
  }, []);

  const queue = useMemo(() => {
    if (!today) return [];
    return allCards.filter((card) => {
      if (categoryFilter !== 'ALL' && card.category !== categoryFilter) {
        return false;
      }
      if (!dueOnly || !progress) return true;
      const state = progress.flashcardStates[card.id];
      if (!state) return true;
      return state.nextReviewDate <= today;
    });
  }, [allCards, categoryFilter, dueOnly, progress, today]);

  const current = queue[idx % Math.max(queue.length, 1)];

  const handleRate = (rating: ReviewRating) => {
    if (!progress || !current) return;
    const nextState = calculateNextReview(
      progress.flashcardStates[current.id],
      rating,
      current.id
    );
    const updated: UserProgress = {
      ...progress,
      flashcardStates: {
        ...progress.flashcardStates,
        [current.id]: nextState,
      },
    };
    setProgress(updated);
    saveProgress(updated);
    setFlipped(false);
    setIdx((prev) => (prev + 1 >= queue.length ? 0 : prev + 1));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BrainCircuit className="h-6 w-6 text-indigo-600" />
            Flashcard Active Recall (SM-2)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Pengulangan terjadwal otomatis untuk pasal UUD, sejarah, rumus TIU, dan kata kunci TKP.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={dueOnly}
            onChange={(e) => {
              setDueOnly(e.target.checked);
              setIdx(0);
              setFlipped(false);
            }}
            className="rounded border-slate-300 text-indigo-600"
          />
          Hanya kartu jatuh tempo hari ini
        </label>
      </div>

      <div className="flex gap-2">
        {(['ALL', 'TWK', 'TIU', 'TKP'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategoryFilter(cat);
              setIdx(0);
              setFlipped(false);
            }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
              categoryFilter === cat
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {queue.length === 0 ? (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 p-8 text-center space-y-3">
          <CheckCircle className="h-10 w-10 text-emerald-600 mx-auto" />
          <h2 className="text-lg font-bold">Target Hafalan Hari Ini Tuntas!</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Semua kartu yang dijadwalkan hari ini sudah kamu ulas. Matikan filter &ldquo;Hanya kartu jatuh tempo&rdquo; jika ingin mengulang bebas.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between text-xs text-slate-500">
            <span>
              Antrean: {(idx % queue.length) + 1} / {queue.length} kartu
            </span>
            <span>Modul: {current.moduleId}</span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[260px] cursor-pointer rounded-2xl border-2 border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 p-7 flex flex-col items-center justify-center text-center shadow-sm hover:border-indigo-500 transition-all"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
              {flipped ? 'Jawaban' : `${current.category} • Pemantik`}
            </span>
            <div className="text-lg font-semibold leading-relaxed">
              <MathText text={flipped ? current.back : current.front} />
            </div>
            {flipped && current.memoryHook && (
              <div className="mt-4 rounded-lg bg-amber-50 dark:bg-amber-950/50 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-200">
                <strong>Jembatan Keledai:</strong>{' '}
                <MathText text={current.memoryHook} />
              </div>
            )}
            <span className="mt-6 inline-flex items-center gap-1 text-xs text-slate-400">
              <RotateCw className="h-3.5 w-3.5" /> Klik untuk membalik
            </span>
          </div>

          {flipped && (
            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  { rating: 1, label: 'Lupa (1h)', color: 'bg-rose-600' },
                  { rating: 2, label: 'Sulit', color: 'bg-amber-600' },
                  { rating: 3, label: 'Ingat', color: 'bg-blue-600' },
                  { rating: 4, label: 'Mudah', color: 'bg-emerald-600' },
                ] as { rating: ReviewRating; label: string; color: string }[]
              ).map((btn) => (
                <button
                  key={btn.rating}
                  type="button"
                  onClick={() => handleRate(btn.rating)}
                  className={`${btn.color} rounded-xl py-3 text-xs font-bold text-white hover:opacity-90`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
