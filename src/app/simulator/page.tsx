'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Award, Clock, Play, RotateCcw } from 'lucide-react';
import { ALL_MODULES } from '@/data';
import { OptionKey, Question } from '@/types/skd';
import { MathText } from '@/components/study/MathText';
import { ParametricSvgRenderer } from '@/components/figural/ParametricSvgRenderer';
import { loadProgress, saveProgress, SimulatorAttempt } from '@/lib/storage';

export default function SimulatorPage() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [secondsLeft, setSecondsLeft] = useState(100 * 60);
  const [history, setHistory] = useState<SimulatorAttempt[]>([]);

  useEffect(() => {
    setHistory(loadProgress().simulatorHistory);
  }, []);

  // Ambil soal dari seluruh modul (target CAT: 30 TWK, 35 TIU, 45 TKP)
  const examQuestions: Question[] = useMemo(() => {
    const twk = ALL_MODULES.filter((m) => m.category === 'TWK')
      .flatMap((m) => [...m.hotsQuestions, ...m.microDrills])
      .slice(0, 30);
    const tiu = ALL_MODULES.filter((m) => m.category === 'TIU')
      .flatMap((m) => [...m.hotsQuestions, ...m.microDrills])
      .slice(0, 35);
    const tkp = ALL_MODULES.filter((m) => m.category === 'TKP')
      .flatMap((m) => [...m.hotsQuestions, ...m.microDrills])
      .slice(0, 45);
    return [...twk, ...tiu, ...tkp];
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, finished]);

  const startExam = () => {
    // Sesuaikan waktu proporsional jika jumlah soal belum penuh 110
    const proportionalSeconds = Math.max(
      600,
      Math.round((examQuestions.length / 110) * 100 * 60)
    );
    setSecondsLeft(proportionalSeconds);
    setAnswers({});
    setCurrentIndex(0);
    setFinished(false);
    setStarted(true);
  };

  const handleFinish = () => {
    let twkScore = 0;
    let tiuScore = 0;
    let tkpScore = 0;

    examQuestions.forEach((q) => {
      const chosen = answers[q.id];
      if (!chosen) return;
      if (q.category === 'TWK' && chosen === q.correctAnswer) twkScore += 5;
      if (q.category === 'TIU' && chosen === q.correctAnswer) tiuScore += 5;
      if (q.category === 'TKP') {
        const opt = q.options.find((o) => o.key === chosen);
        tkpScore += opt?.tkpScore ?? 0;
      }
    });

    const totalScore = twkScore + tiuScore + tkpScore;
    const passedAllThresholds =
      twkScore >= 65 && tiuScore >= 80 && tkpScore >= 166;

    const attempt: SimulatorAttempt = {
      id: `CAT-${Date.now()}`,
      date: new Date().toLocaleDateString('id-ID'),
      twkScore,
      tiuScore,
      tkpScore,
      totalScore,
      passedAllThresholds,
      durationSeconds: 100 * 60 - secondsLeft,
    };

    const p = loadProgress();
    const updated = {
      ...p,
      simulatorHistory: [attempt, ...p.simulatorHistory],
    };
    saveProgress(updated);
    setHistory(updated.simulatorHistory);
    setFinished(true);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!started) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
          <h1 className="text-2xl font-bold">CAT SKD Benchmark Simulator</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Simulasi ujian berbasis waktu dengan standar penilaian BKN: TWK &amp; TIU (+5 benar, 0 salah/kosong; Passing Grade <strong>65</strong> &amp; <strong>80</strong>), serta TKP (skala 1–5; Passing Grade <strong>166</strong>).
          </p>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-sm space-y-1">
            <div>
              <strong>Bank Soal Tersedia Saat Ini:</strong> {examQuestions.length} dari 110 soal target penuh
            </div>
            <div className="text-xs text-slate-500">
              *Seiring bertambahnya modul yang di-generate oleh Antigravity (`agy`), simulator ini otomatis menarik hingga 110 soal penuh (30 TWK + 35 TIU + 45 TKP).
            </div>
          </div>
          <button
            type="button"
            disabled={examQuestions.length === 0}
            onClick={startExam}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <Play className="h-4 w-4" /> Mulai Simulasi CAT
          </button>
        </div>

        {history.length > 0 && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <h2 className="font-bold mb-3">Riwayat Skor Simulasi</h2>
            <div className="space-y-2 text-sm">
              {history.map((h) => (
                <div
                  key={h.id}
                  className="flex flex-wrap items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 p-3"
                >
                  <span className="text-slate-500">{h.date}</span>
                  <div className="flex gap-3 font-mono text-xs sm:text-sm">
                    <span>TWK: {h.twkScore}</span>
                    <span>TIU: {h.tiuScore}</span>
                    <span>TKP: {h.tkpScore}</span>
                    <strong className="text-indigo-600">Total: {h.totalScore}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (finished) {
    const latest = history[0];
    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-5">
        <Award className="h-12 w-12 text-indigo-600 mx-auto" />
        <h1 className="text-2xl font-bold">Hasil Simulasi CAT</h1>
        {latest && (
          <>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
                <div className="text-xs text-slate-500">TWK (PG: 65)</div>
                <div className="text-2xl font-bold mt-1">{latest.twkScore}</div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
                <div className="text-xs text-slate-500">TIU (PG: 80)</div>
                <div className="text-2xl font-bold mt-1">{latest.tiuScore}</div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
                <div className="text-xs text-slate-500">TKP (PG: 166)</div>
                <div className="text-2xl font-bold mt-1">{latest.tkpScore}</div>
              </div>
            </div>
            <div className="text-3xl font-extrabold text-indigo-600">
              Total Skor: {latest.totalScore} / 550
            </div>
          </>
        )}
        <button
          type="button"
          onClick={() => setStarted(false)}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <RotateCcw className="h-4 w-4" /> Kembali ke Ringkasan
        </button>
      </div>
    );
  }

  const currentQ = examQuestions[currentIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Soal {currentIndex + 1} dari {examQuestions.length} • {currentQ.category}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 dark:bg-rose-950 px-3 py-1 font-mono text-sm font-bold text-rose-600">
            <Clock className="h-4 w-4" /> {formatTime(secondsLeft)}
          </span>
        </div>

        <div className="text-sm sm:text-base leading-relaxed">
          <MathText text={currentQ.stem} />
        </div>

        {currentQ.tableData && (
          <div className="overflow-x-auto">
            <table className="border-collapse border border-slate-300 dark:border-slate-700 text-center text-sm">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  {currentQ.tableData.headers.map((h, i) => (
                    <th key={i} className="border border-slate-300 dark:border-slate-700 px-3 py-2">
                      <MathText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentQ.tableData.rows.map((r, rI) => (
                  <tr key={rI}>
                    {r.map((c, cI) => (
                      <td key={cI} className="border border-slate-300 dark:border-slate-700 px-3 py-2">
                        <MathText text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {currentQ.figural && <ParametricSvgRenderer graphic={currentQ.figural} />}

        <div className="space-y-2 pt-2">
          {currentQ.options.map((opt) => {
            const chosen = answers[currentQ.id] === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, [currentQ.id]: opt.key }))
                }
                className={`w-full text-left rounded-xl border p-3.5 flex items-start gap-3 transition-colors ${
                  chosen
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <span className="font-bold text-xs mt-0.5">{opt.key}.</span>
                <div className="text-sm">
                  {opt.text && <MathText text={opt.text} />}
                  {opt.figural && (
                    <ParametricSvgRenderer graphic={opt.figural} compact />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-between pt-4">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => i - 1)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm disabled:opacity-40"
          >
            ← Sebelumnya
          </button>
          {currentIndex < examQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => i + 1)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Selanjutnya →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-bold text-white"
            >
              Selesai &amp; Hitung Skor
            </button>
          )}
        </div>
      </div>

      {/* Navigasi Nomor Soal */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 h-fit space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold">Navigasi Nomor</h3>
          <span className="text-xs text-slate-500">
            {Object.keys(answers).length}/{examQuestions.length} dijawab
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {examQuestions.map((q, idx) => {
            const answered = Boolean(answers[q.id]);
            const active = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-9 rounded-lg text-xs font-bold border ${
                  active
                    ? 'border-indigo-600 ring-2 ring-indigo-300'
                    : answered
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={handleFinish}
          className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white hover:bg-rose-700"
        >
          Kumpulkan Ujian Sekarang
        </button>
      </div>
    </div>
  );
}
