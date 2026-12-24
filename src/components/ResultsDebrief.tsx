import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Home,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AnswerRecord, QuestionDomain, QuizQuestion } from '../types/quiz';
import { CertificateCard } from './CertificateCard';

interface ResultsDebriefProps {
  studentName: string;
  onNameChange: (name: string) => void;
  questions: QuizQuestion[];
  answers: AnswerRecord[];
  elapsedSeconds: number;
  bestStreak: number;
  onRetryAll: (shuffle: boolean) => void;
  onRetryMissed: (missedQuestions: QuizQuestion[]) => void;
  onBackHome: () => void;
}

const ALL_DOMAINS: QuestionDomain[] = [
  'Europe',
  'Asia',
  'Americas',
  'Lucky Symbols',
  'Food Facts',
];

export const ResultsDebrief: React.FC<ResultsDebriefProps> = ({
  studentName,
  onNameChange,
  questions,
  answers,
  elapsedSeconds,
  bestStreak,
  onRetryAll,
  onRetryMissed,
  onBackHome,
}) => {
  const [filter, setFilter] = useState<'all' | 'missed' | 'correct'>('all');

  const totalQuestions = questions.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const missedQuestions = useMemo(() => {
    return questions.filter((q) => {
      const rec = answers.find((a) => a.questionId === q.id);
      return !rec?.isCorrect;
    });
  }, [questions, answers]);

  const domainBreakdown = useMemo(() => {
    return ALL_DOMAINS.map((domain) => {
      const domainQuestions = questions.filter((q) => q.domain === domain);
      const domainCorrect = domainQuestions.filter((q) => {
        const rec = answers.find((a) => a.questionId === q.id);
        return rec?.isCorrect;
      }).length;
      return {
        domain,
        total: domainQuestions.length,
        correct: domainCorrect,
        pct:
          domainQuestions.length > 0
            ? Math.round((domainCorrect / domainQuestions.length) * 100)
            : 0,
      };
    }).filter((d) => d.total > 0);
  }, [questions, answers]);

  const strongestDomain = useMemo(() => {
    if (domainBreakdown.length === 0) return 'World Feasts';
    return [...domainBreakdown].sort((a, b) => b.pct - a.pct)[0].domain;
  }, [domainBreakdown]);

  const getRank = (pct: number) => {
    if (pct >= 90) {
      return {
        title: 'Grand Feast Master',
        subtitle:
          'Outstanding! You know the New Year food traditions of many countries like a true global chef.',
      };
    }
    if (pct >= 70) {
      return {
        title: 'Master Chef of the New Year',
        subtitle:
          'Impressive! You know many lucky foods and the stories behind them.',
      };
    }
    if (pct >= 50) {
      return {
        title: 'Holiday Cook',
        subtitle:
          'Great job! Read the Food Facts below to learn a few more festive secrets.',
      };
    }
    return {
      title: 'Festive Taster',
      subtitle:
        'Every chef starts somewhere! Review the Food Facts and try the feast again.',
    };
  };

  const rank = getRank(percentage);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${String(s).padStart(2, '0')}s`;
  };

  const filteredItems = questions.filter((q) => {
    const rec = answers.find((a) => a.questionId === q.id);
    if (filter === 'missed') return !rec?.isCorrect;
    if (filter === 'correct') return Boolean(rec?.isCorrect);
    return true;
  });

  return (
    <div className="min-h-screen bg-[#030712] atlas-grid-bg py-6 px-4 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Top bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-2 rounded-xl bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-rose-400 hover:text-white transition cursor-pointer"
          >
            <Home className="h-4 w-4 text-rose-400" />
            Back to the Start
          </button>
        </div>

        {/* Downloadable completion certificate */}
        <CertificateCard
          studentName={studentName}
          onNameChange={onNameChange}
          rankTitle={rank.title}
          rankSubtitle={rank.subtitle}
          score={correctCount}
          totalQuestions={totalQuestions}
          percentage={percentage}
          bestStreak={bestStreak}
          elapsedTimeText={formatTime(elapsedSeconds)}
          topDomain={strongestDomain}
        />

        {/* Action buttons */}
        <div className="no-print flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onRetryAll(false)}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-400 to-amber-400 px-5 py-3 font-display text-sm font-bold text-slate-950 shadow-lg shadow-rose-500/20 hover:brightness-110 transition cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Replay Full 20-Question Quiz
          </button>

          <button
            type="button"
            onClick={() => onRetryAll(true)}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 border border-slate-700 hover:border-rose-400 hover:text-white transition cursor-pointer"
          >
            <Shuffle className="h-4 w-4 text-rose-400" />
            Shuffle Questions
          </button>

          {missedQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryMissed(missedQuestions)}
              className="flex items-center gap-2 rounded-xl bg-amber-500/15 px-4 py-3 text-sm font-semibold text-amber-300 border border-amber-400/40 hover:bg-amber-500/25 transition cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Practice Missed Only ({missedQuestions.length})
            </button>
          )}
        </div>

        {/* Topic breakdown */}
        <section className="no-print rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-rose-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Topic Breakdown
            </h2>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {domainBreakdown.map((item) => (
              <div
                key={item.domain}
                className="rounded-2xl bg-slate-950/70 p-3.5 border border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-200">{item.domain}</span>
                  <span className="font-mono-tech text-rose-300">
                    {item.correct}/{item.total} ({item.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.pct >= 75
                        ? 'bg-emerald-400'
                        : item.pct >= 50
                        ? 'bg-amber-400'
                        : 'bg-rose-400'
                    }`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Question review */}
        <section className="no-print rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Recipe Card Review
              </h2>
              <p className="text-xs text-slate-400">
                Review every question, the correct answer, and the food fact.
              </p>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-slate-950 p-1 border border-slate-800">
              {[
                { id: 'all', label: `All (${questions.length})` },
                { id: 'missed', label: `Missed (${missedQuestions.length})` },
                { id: 'correct', label: `Correct (${correctCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as 'all' | 'missed' | 'correct')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    filter === tab.id
                      ? 'bg-rose-400 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-slate-950/60 p-6 text-center text-sm text-slate-400 border border-slate-800">
              No questions in this filter—awesome work!
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((q) => {
                const rec = answers.find((a) => a.questionId === q.id);
                const isCorrect = Boolean(rec?.isCorrect);
                const userAnswerText =
                  rec !== undefined ? q.options[rec.selectedIndex] : '—';
                const correctText = q.options[q.correctIndex];

                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border p-4 space-y-2.5 ${
                      isCorrect
                        ? 'bg-slate-950/60 border-emerald-500/25'
                        : 'bg-slate-950/80 border-rose-500/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                        )}
                        <span className="font-mono-tech text-xs text-slate-400">
                          Q{String(q.id).padStart(2, '0')} • {q.location}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[11px] text-rose-300">
                        {q.funFactTag}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-white">
                      {q.question}
                    </p>

                    <div className="grid gap-2 text-xs sm:grid-cols-2">
                      <div
                        className={`rounded-xl px-3 py-2 border ${
                          isCorrect
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                            : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        }`}
                      >
                        <span className="font-semibold">Your Answer: </span>
                        {userAnswerText}
                      </div>

                      {!isCorrect && (
                        <div className="rounded-xl bg-emerald-500/10 px-3 py-2 border border-emerald-500/30 text-emerald-200">
                          <span className="font-semibold">Correct Answer: </span>
                          {correctText}
                        </div>
                      )}
                    </div>

                    <p className="text-xs leading-relaxed text-slate-300 bg-slate-900/70 rounded-xl px-3 py-2 border border-slate-800/80">
                      <span className="font-semibold text-amber-300">
                        Food Fact:{' '}
                      </span>
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
