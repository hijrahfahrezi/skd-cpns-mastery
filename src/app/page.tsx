'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  Download,
  Flame,
  Lock,
  Sparkles,
  Upload,
} from 'lucide-react';
import { ALL_MODULES, CURRICULUM_CATALOG } from '@/data';
import {
  exportProgressJson,
  importProgressJson,
  loadProgress,
  UserProgress,
} from '@/lib/storage';
import { CategoryType } from '@/types/skd';

export default function DashboardPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | CategoryType>('ALL');

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const [daysUntilFeb2027, setDaysUntilFeb2027] = useState<number | null>(null);

  useEffect(() => {
    const diff = Math.ceil(
      (new Date('2027-02-01T00:00:00').getTime() - Date.now()) /
        (1000 * 60 * 60 * 24)
    );
    setDaysUntilFeb2027(Math.max(0, diff));
  }, []);

  const loadedIds = new Set(ALL_MODULES.map((m) => m.id));
  const totalQuestionsAvailable = ALL_MODULES.reduce(
    (acc, m) => acc + m.microDrills.length + m.hotsQuestions.length,
    0
  );
  const totalAnswered = Object.keys(progress?.answeredQuestions ?? {}).length;

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skd-cpns-2027-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && importProgressJson(reader.result)) {
        setProgress(loadProgress());
        alert('Progres berhasil dipulihkan!');
      } else {
        alert('File backup tidak valid.');
      }
    };
    reader.readAsText(file);
  };

  const visibleCatalog = CURRICULUM_CATALOG.filter(
    (item) => selectedCategory === 'ALL' || item.category === selectedCategory
  );

  return (
    <div className="space-y-8">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Target Februari 2027</span>
            <Calendar className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold">{daysUntilFeb2027 ?? '--'} Hari</div>
          <p className="text-xs text-slate-500 mt-1">Ritme ideal: 1 modul / 2 hari</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Hari Aktif Belajar</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold">
            {progress?.studyDates.length ?? 0} Hari
          </div>
          <p className="text-xs text-slate-500 mt-1">Target harian: 1–2 jam fokus</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Modul Siap Dipelajari</span>
            <Sparkles className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold">
            {ALL_MODULES.length} / {CURRICULUM_CATALOG.length}
          </div>
          <p className="text-xs text-slate-500 mt-1">Ekspansi bertahap via `agy`</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Soal Terkuasai</span>
            <CheckCircle2 className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold">
            {totalAnswered} / {totalQuestionsAvailable}
          </div>
          <p className="text-xs text-slate-500 mt-1">Kurasi pola HOTS &amp; dasar</p>
        </div>
      </div>

      {/* Filter & Backup */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(['ALL', 'TWK', 'TIU', 'TKP'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              {cat === 'ALL' ? 'Semua (27 Modul)' : cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" /> Backup JSON
          </button>
          <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold hover:bg-slate-50 cursor-pointer">
            <Upload className="h-3.5 w-3.5" /> Restore
            <input
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* 27-Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleCatalog.map((item) => {
          const isReady = loadedIds.has(item.id);
          const isCompleted =
            progress?.completedBlueprints.includes(item.id) ?? false;

          return (
            <Link
              key={item.id}
              href={`/study/${item.id.toLowerCase()}`}
              className={`group rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                isReady
                  ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 shadow-xs'
                  : 'border-dashed border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 opacity-80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                      item.category === 'TWK'
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : item.category === 'TIU'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {item.id}
                  </span>

                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Selesai
                    </span>
                  ) : isReady ? (
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      Siap Belajar →
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Lock className="h-3 w-3" /> Antigravity Queue
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                  {item.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>Blueprint + 20 Soal + 12 Kartu</span>
                <span>~{item.estimatedMinutes} mnt</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
