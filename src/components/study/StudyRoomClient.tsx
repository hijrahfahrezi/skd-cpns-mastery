'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Flame,
  Layers,
  Lightbulb,
  RotateCw,
  ScrollText,
  ShieldAlert,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import { BlueprintSection, OptionKey, Question, StudyModule } from '@/types/skd';
import { getPrimaryCheatSheetAnchor } from '@/data/cheatsheet';
import { MathText } from './MathText';
import { ParametricSvgRenderer } from '@/components/figural/ParametricSvgRenderer';
import { loadProgress, saveProgress, UserProgress } from '@/lib/storage';
import { calculateNextReview, ReviewRating } from '@/lib/sm2';

type StageTab = 'blueprint' | 'micro' | 'hots' | 'flashcards';

export function StudyRoomClient({ module }: { module: StudyModule }) {
  const [activeTab, setActiveTab] = useState<StageTab>('blueprint');
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, OptionKey>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});
  const [explanationTab, setExplanationTab] = useState<
    Record<string, 'fundamental' | 'trick' | 'options'>
  >({});
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [exampleAnswers, setExampleAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    const prevSelections: Record<string, OptionKey> = {};
    const prevRevealed: Record<string, boolean> = {};
    Object.entries(p.answeredQuestions).forEach(([qId, val]) => {
      prevSelections[qId] = val.selectedOption as OptionKey;
      prevRevealed[qId] = true;
    });
    setSelectedAnswers(prevSelections);
    setRevealedQuestions(prevRevealed);
  }, []);

  const isBlueprintDone = progress?.completedBlueprints.includes(module.id) ?? false;

  const toggleBlueprintComplete = () => {
    if (!progress) return;
    const exists = progress.completedBlueprints.includes(module.id);
    const updated: UserProgress = {
      ...progress,
      completedBlueprints: exists
        ? progress.completedBlueprints.filter((id) => id !== module.id)
        : [...progress.completedBlueprints, module.id],
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleSelectOption = (question: Question, optKey: OptionKey) => {
    if (revealedQuestions[question.id]) return;
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: optKey }));
  };

  const handleResetQuestion = (questionId: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setRevealedQuestions((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    if (progress) {
      const nextAnswered = { ...progress.answeredQuestions };
      delete nextAnswered[questionId];
      const updated: UserProgress = { ...progress, answeredQuestions: nextAnswered };
      setProgress(updated);
      saveProgress(updated);
    }
  };

  const handleCheckAnswer = (question: Question) => {
    const chosen = selectedAnswers[question.id];
    if (!chosen || !progress) return;

    const chosenOpt = question.options.find((o) => o.key === chosen);
    const isOptimal =
      question.category === 'TKP'
        ? chosenOpt?.tkpScore === 5
        : chosen === question.correctAnswer;

    setRevealedQuestions((prev) => ({ ...prev, [question.id]: true }));

    const updated: UserProgress = {
      ...progress,
      answeredQuestions: {
        ...progress.answeredQuestions,
        [question.id]: {
          selectedOption: chosen,
          isOptimal,
          timestamp: new Date().toISOString(),
        },
      },
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleRateFlashcard = (rating: ReviewRating) => {
    if (!progress || module.flashcards.length === 0) return;
    const currentCard = module.flashcards[cardIndex];
    const nextState = calculateNextReview(
      progress.flashcardStates[currentCard.id],
      rating,
      currentCard.id
    );
    const updated: UserProgress = {
      ...progress,
      flashcardStates: {
        ...progress.flashcardStates,
        [currentCard.id]: nextState,
      },
    };
    setProgress(updated);
    saveProgress(updated);
    setCardFlipped(false);
    setCardIndex((prev) => (prev + 1) % module.flashcards.length);
  };

  const renderRichContent = (text: string, isOption = false) => {
    if (!/<svg[\s>]/i.test(text)) {
      return <MathText text={text} />;
    }

    const parts = text.split(/(<svg[\s\S]*?<\/svg>)/gi).filter(Boolean);
    return (
      <div
        className={
          isOption
            ? 'flex flex-wrap items-center justify-center gap-2'
            : 'flex flex-wrap items-center gap-2.5'
        }
      >
        {parts.map((part, i) => {
          if (/^<svg[\s>]/i.test(part.trim())) {
            return (
              <span
                key={i}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white p-1.5 shadow-2xs [&>svg]:block [&>svg]:max-w-full [&>svg]:h-auto"
                dangerouslySetInnerHTML={{ __html: part }}
              />
            );
          }
          const trimmed = part.trim();
          if (!trimmed) return null;
          return (
            <div key={i} className="w-full">
              <MathText text={trimmed} />
            </div>
          );
        })}
      </div>
    );
  };

  const renderWorkedExamples = (
    workedExamples?: BlueprintSection['workedExamples'],
    secIdx = 0
  ) => {
    if (!workedExamples || workedExamples.length === 0) return null;

    return (
      <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
        {workedExamples.map((ex, exIdx) => {
          const exKey = `${module.id}-${secIdx}-${exIdx}`;
          const chosen = exampleAnswers[exKey];
          const isAnswered = Boolean(chosen);
          const correctLetter =
            ex.answer.trim().match(/^([A-E])\b/i)?.[1]?.toUpperCase() ??
            ex.answer.trim().charAt(0).toUpperCase();
          const isCorrect = chosen === correctLetter;

          return (
            <div
              key={exKey}
              className="rounded-xl border border-indigo-200/80 dark:border-indigo-900/70 bg-slate-50/80 dark:bg-slate-950/50 p-4 sm:p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  <BookOpenCheck className="h-4 w-4" />
                  <span>
                    Contoh Soal SKD
                    {workedExamples.length > 1 ? ` #${exIdx + 1}` : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {ex.pattern && (
                    <span className="inline-flex items-center rounded-md bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:text-indigo-200">
                      <MathText text={ex.pattern} />
                    </span>
                  )}
                  {isAnswered && (
                    <button
                      type="button"
                      onClick={() =>
                        setExampleAnswers((prev) => {
                          const next = { ...prev };
                          delete next[exKey];
                          return next;
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      <RotateCw className="h-3 w-3" />
                      Ulangi
                    </button>
                  )}
                </div>
              </div>

              <div className="text-sm leading-relaxed text-slate-900 dark:text-slate-100 whitespace-pre-line">
                {renderRichContent(ex.question)}
              </div>

              {ex.options.length > 0 && (() => {
                const hasSvgOptions = ex.options.some((o) =>
                  /<svg[\s>]/i.test(o)
                );
                return (
                <div
                  className={
                    hasSvgOptions
                      ? 'grid grid-cols-2 sm:grid-cols-5 gap-2'
                      : 'space-y-1.5'
                  }
                >
                  {ex.options.map((rawOpt, optIdx) => {
                    const match = rawOpt.match(/^([A-E])[.)]\s+([\s\S]+)$/);
                    const label = match
                      ? match[1]
                      : String.fromCharCode(65 + optIdx);
                    const optText = match ? match[2] : rawOpt;

                    let cardCls =
                      'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-500/70 hover:bg-indigo-50/40 dark:hover:bg-slate-800/80 cursor-pointer';
                    let badgeCls =
                      'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200';

                    if (isAnswered) {
                      if (label === correctLetter) {
                        cardCls =
                          'border-emerald-500/80 dark:border-emerald-500/70 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 cursor-default';
                        badgeCls =
                          'border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300';
                      } else if (label === chosen) {
                        cardCls =
                          'border-rose-500/80 dark:border-rose-500/70 bg-rose-50/90 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 cursor-default';
                        badgeCls =
                          'border-rose-500 bg-rose-500/20 text-rose-700 dark:text-rose-300';
                      } else {
                        cardCls =
                          'border-slate-200/70 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500 opacity-65 cursor-default';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setExampleAnswers((prev) => ({
                            ...prev,
                            [exKey]: label,
                          }))
                        }
                        className={`w-full text-left flex ${
                          hasSvgOptions
                            ? 'flex-col items-center gap-2 p-2.5'
                            : 'items-start gap-2.5 px-3 py-2'
                        } rounded-lg border text-sm transition ${cardCls}`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[11px] font-bold ${
                            hasSvgOptions ? 'self-start' : 'mt-0.5'
                          } ${badgeCls}`}
                        >
                          {label}
                        </span>
                        <div className="flex-1 leading-relaxed flex items-center justify-center w-full">
                          {renderRichContent(optText, true)}
                        </div>
                      </button>
                    );
                  })}
                </div>
                );
              })()}

              {isAnswered && (
                <div
                  className={`rounded-lg border p-3.5 space-y-2 ${
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-900/80 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-amber-200 dark:border-amber-900/80 bg-amber-50/70 dark:bg-amber-950/25'
                  }`}
                >
                  <div
                    className={`flex items-start gap-2 text-xs sm:text-sm font-semibold ${
                      isCorrect
                        ? 'text-emerald-900 dark:text-emerald-200'
                        : 'text-amber-900 dark:text-amber-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span
                        className={`uppercase tracking-wider text-[11px] font-bold mr-1.5 ${
                          isCorrect
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {isCorrect
                          ? 'Benar — Jawaban:'
                          : `Kurang Tepat (Pilihanmu: ${chosen}) — Jawaban:`}
                      </span>
                      <MathText text={ex.answer} />
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 border-t border-slate-200/80 dark:border-slate-800/80 pt-2 whitespace-pre-line">
                    <span className="font-bold text-emerald-800 dark:text-emerald-300 mr-1">
                      Pembahasan:
                    </span>
                    {renderRichContent(ex.explanation)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderBlueprintContent = (sec: BlueprintSection) => {
    if (sec.type === 'summary') {
      return (
        <>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            <MathText text={sec.title} />
          </h3>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            <MathText text={sec.content} />
          </p>
          <div className="space-y-2">
            {sec.keyPoints.map((pt, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 text-sm text-slate-800 dark:text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <MathText text={pt} />
              </div>
            ))}
          </div>
        </>
      );
    }

    if (sec.type === 'comparison_table') {
      return (
        <>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
            <MathText text={sec.title} />
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                  {sec.headers.map((h, hIdx) => (
                    <th
                      key={hIdx}
                      className="p-3 font-semibold text-slate-900 dark:text-white"
                    >
                      <MathText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {sec.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="p-3 align-top text-slate-700 dark:text-slate-300"
                      >
                        <MathText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );
    }

    if (sec.type === 'timeline') {
      return (
        <>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            <MathText text={sec.title} />
          </h3>
          <div className="relative border-l-2 border-indigo-500 ml-3 space-y-5 pl-6">
            {sec.events.map((ev, eIdx) => (
              <div key={eIdx} className="relative">
                <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full bg-indigo-600 ring-4 ring-white dark:ring-slate-900" />
                <span className="inline-block rounded bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-1">
                  {ev.date}
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  {ev.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  <MathText text={ev.significance} />
                </p>
              </div>
            ))}
          </div>
        </>
      );
    }

    if (sec.type === 'formula_derivation') {
      return (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            <MathText text={sec.title} />
          </h3>
          <div className="rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-1.5">
              <Lightbulb className="h-4 w-4" /> 1. Konsep Fondasional (Dari Nol)
            </div>
            <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <MathText text={sec.fundamentalConcept} />
            </div>
          </div>

          <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">
              <Zap className="h-4 w-4" /> 2. Trik Cepat & Pola Pintas
            </div>
            <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <MathText text={sec.fastTrick} />
            </div>
          </div>

          <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1.5">
              <ShieldAlert className="h-4 w-4" /> 3. Jebakan Soal HOTS
            </div>
            <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <MathText text={sec.commonTrap} />
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  const renderBlueprintSection = (sec: BlueprintSection, idx: number) => {
    const content = renderBlueprintContent(sec);
    if (!content) return null;

    return (
      <div
        key={idx}
        className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs ${
          sec.type === 'comparison_table' ? 'overflow-hidden' : ''
        }`}
      >
        {content}
        {renderWorkedExamples(sec.workedExamples, idx)}
      </div>
    );
  };

  const renderQuestionList = (questions: Question[]) => (
    <div className="space-y-6">
      {questions.map((q, idx) => {
        const selected = selectedAnswers[q.id];
        const isRevealed = Boolean(revealedQuestions[q.id]);
        const activeExpTab = explanationTab[q.id] ?? 'fundamental';

        return (
          <div
            key={q.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {q.subTopicTag}
                </span>
              </div>
              <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">{q.id}</span>
                  {isRevealed && (
                    <button
                      type="button"
                      onClick={() => handleResetQuestion(q.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
                    >
                      <RotateCw className="h-3 w-3" />
                      Ulangi
                    </button>
                  )}
                </div>
            </div>

            <div className="text-sm sm:text-base leading-relaxed text-slate-900 dark:text-slate-100 mb-4">
              <MathText text={q.stem} />
            </div>

            {q.tableData && (
              <div className="overflow-x-auto my-4">
                <table className="min-w-[320px] border-collapse border border-slate-300 dark:border-slate-700 text-center text-sm">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800">
                      {q.tableData.headers.map((h, i) => (
                        <th
                          key={i}
                          className="border border-slate-300 dark:border-slate-700 px-3 py-2 font-semibold"
                        >
                          <MathText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {q.tableData.rows.map((r, rIdx) => (
                      <tr key={rIdx}>
                        {r.map((c, cIdx) => (
                          <td
                            key={cIdx}
                            className="border border-slate-300 dark:border-slate-700 px-3 py-2 font-medium"
                          >
                            <MathText text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {q.figural && <ParametricSvgRenderer graphic={q.figural} />}

            <div className="space-y-2.5 mt-4">
              {q.options.map((opt) => {
                const isSelected = selected === opt.key;
                const isCorrect =
                  q.category === 'TKP'
                    ? opt.tkpScore === 5
                    : opt.key === q.correctAnswer;

                let btnStyle =
                  'border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600';

                if (isRevealed) {
                  if (isCorrect) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                  } else if (isSelected && !isCorrect) {
                    btnStyle =
                      q.category === 'TKP'
                        ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30'
                        : 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40';
                  }
                } else if (isSelected) {
                  btnStyle =
                    'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectOption(q, opt.key)}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all flex items-start gap-3 ${btnStyle}`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current text-xs font-bold mt-0.5">
                      {opt.key}
                    </span>
                    <div className="flex-1 text-sm">
                      {opt.text && <MathText text={opt.text} />}
                      {opt.figural && (
                        <ParametricSvgRenderer graphic={opt.figural} compact />
                      )}
                      {isRevealed && q.category === 'TKP' && opt.tkpScore && (
                        <span
                          className={`ml-2 inline-block rounded px-2 py-0.5 text-xs font-bold ${
                            opt.tkpScore === 5
                              ? 'bg-emerald-600 text-white'
                              : opt.tkpScore === 4
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          Skor {opt.tkpScore}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {!isRevealed ? (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  disabled={!selected}
                  onClick={() => handleCheckAnswer(q)}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors"
                >
                  Periksa Jawaban & Bedah Konsep
                </button>
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
                <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 mb-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExplanationTab((p) => ({ ...p, [q.id]: 'fundamental' }))
                    }
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      activeExpTab === 'fundamental'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Konsep Fondasional
                  </button>
                  {q.explanation.fastTrick && (
                    <button
                      type="button"
                      onClick={() =>
                        setExplanationTab((p) => ({ ...p, [q.id]: 'trick' }))
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        activeExpTab === 'trick'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Trik Cepat
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setExplanationTab((p) => ({ ...p, [q.id]: 'options' }))
                    }
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      activeExpTab === 'options'
                        ? 'bg-slate-800 text-white dark:bg-slate-700'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Bedah Opsi A–E
                  </button>
                </div>

                {activeExpTab === 'fundamental' && (
                  <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <MathText text={q.explanation.fundamentalApproach} />
                    {q.explanation.trapWarning && (
                      <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 p-3 text-xs text-amber-900 dark:text-amber-200">
                        <strong>Catatan Jebakan:</strong>{' '}
                        <MathText text={q.explanation.trapWarning} />
                      </div>
                    )}
                  </div>
                )}

                {activeExpTab === 'trick' && q.explanation.fastTrick && (
                  <div className="text-sm leading-relaxed text-emerald-950 dark:text-emerald-200">
                    <MathText text={q.explanation.fastTrick} />
                  </div>
                )}

                {activeExpTab === 'options' && (
                  <div className="space-y-2 text-xs sm:text-sm">
                    {q.options.map((opt) => (
                      <div
                        key={opt.key}
                        className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-800"
                      >
                        <span className="font-bold mr-1.5">
                          Opsi {opt.key}
                          {q.category === 'TKP' && opt.tkpScore
                            ? ` (Skor ${opt.tkpScore})`
                            : ''}
                          :
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          <MathText
                            text={
                              opt.optionAnalysis ??
                              (opt.key === q.correctAnswer
                                ? 'Jawaban paling tepat sesuai konsep.'
                                : 'Opsi pengecoh.')
                            }
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const currentCard = module.flashcards[cardIndex];
  const cheatSheetAnchor = getPrimaryCheatSheetAnchor(module.id);
  const cheatSheetHref = cheatSheetAnchor
    ? `/cheatsheet#${cheatSheetAnchor}`
    : '/cheatsheet';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Peta Kurikulum
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
              {module.id}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {module.title}
            </h1>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {module.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href={cheatSheetHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/40 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-950/70 transition-colors"
          >
            <ScrollText className="h-4 w-4" />
            Buka Cheat Sheet Terkait
          </Link>

          <button
            type="button"
            onClick={toggleBlueprintComplete}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              isBlueprintDone
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            {isBlueprintDone ? 'Modul Selesai Dipelajari' : 'Tandai Materi Selesai'}
          </button>
        </div>
      </div>

      {/* 4-Stage Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          {
            id: 'blueprint',
            label: '1. Concept Blueprint',
            count: `${module.blueprint.length} Bagian`,
            icon: Layers,
          },
          {
            id: 'micro',
            label: '2. Micro-Drill Dasar',
            count: `${module.microDrills.length} Soal`,
            icon: Target,
          },
          {
            id: 'hots',
            label: '3. HOTS & Trik Cepat',
            count: `${module.hotsQuestions.length} Soal`,
            icon: Flame,
          },
          {
            id: 'flashcards',
            label: '4. Active Recall',
            count: `${module.flashcards.length} Kartu`,
            icon: Sparkles,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as StageTab)}
              className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <Icon className="h-4 w-4" />
                <span
                  className={`text-[11px] font-medium ${
                    active ? 'text-indigo-100' : 'text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </div>
              <span className="text-xs sm:text-sm font-bold">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Stage Content */}
      {activeTab === 'blueprint' && (
        <div className="space-y-5">
          {module.blueprint.map((sec, idx) => renderBlueprintSection(sec, idx))}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('micro')}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Lanjut ke Tahap 2: Micro-Drill Dasar →
            </button>
          </div>
        </div>
      )}

      {activeTab === 'micro' && (
        <div className="space-y-5">
          {renderQuestionList(module.microDrills)}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('hots')}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Lanjut ke Tahap 3: HOTS & Trik Cepat →
            </button>
          </div>
        </div>
      )}

      {activeTab === 'hots' && (
        <div className="space-y-5">
          {renderQuestionList(module.hotsQuestions)}
        </div>
      )}

      {activeTab === 'flashcards' && currentCard && (
        <div className="max-w-xl mx-auto space-y-4 py-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Kartu {cardIndex + 1} dari {module.flashcards.length}
            </span>
            <span>Klik kartu untuk membalik</span>
          </div>

          <div
            onClick={() => setCardFlipped((f) => !f)}
            className="min-h-[240px] cursor-pointer rounded-2xl border-2 border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 p-6 flex flex-col items-center justify-center text-center shadow-sm transition-all hover:border-indigo-500"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
              {cardFlipped ? 'Jawaban & Kunci Hafalan' : 'Pertanyaan / Pemantik'}
            </span>
            <div className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
              <MathText
                text={cardFlipped ? currentCard.back : currentCard.front}
              />
            </div>
            {cardFlipped && currentCard.memoryHook && (
              <div className="mt-4 rounded-lg bg-amber-50 dark:bg-amber-950/50 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
                <strong>Jembatan Keledai:</strong>{' '}
                <MathText text={currentCard.memoryHook} />
              </div>
            )}
            <div className="mt-5 inline-flex items-center gap-1 text-xs text-slate-400">
              <RotateCw className="h-3.5 w-3.5" /> Balik Kartu
            </div>
          </div>

          {cardFlipped && (
            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  { rating: 1, label: 'Lupa (1h)', color: 'bg-rose-600' },
                  { rating: 2, label: 'Sulit', color: 'bg-amber-600' },
                  { rating: 3, label: 'Ingat', color: 'bg-blue-600' },
                  { rating: 4, label: 'Sangat Mudah', color: 'bg-emerald-600' },
                ] as { rating: ReviewRating; label: string; color: string }[]
              ).map((btn) => (
                <button
                  key={btn.rating}
                  type="button"
                  onClick={() => handleRateFlashcard(btn.rating)}
                  className={`${btn.color} rounded-xl py-2.5 px-2 text-xs font-bold text-white hover:opacity-90`}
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
