import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  Flag,
  History,
  Play,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { EXAMS, LIMEIRA_CONCURSO_INFO, SUBJECTS } from '../data/metadata';
import type { ExamMeta, Question, SimuladoResult, TopicId } from '../types';

interface SimuladosViewProps {
  questions: Question[];
  history: SimuladoResult[];
  bookmarks: string[];
  onRecordAnswer: (question: Question, selectedIndex: number) => void;
  onSaveSimulado: (result: SimuladoResult) => void;
  onToggleBookmark: (questionId: string) => void;
  onOpenTopicGuide: (topicId: TopicId) => void;
}

interface ActiveExamSession {
  exam: ExamMeta;
  items: Question[];
  mode: 'real' | 'treino';
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  currentIndex: number;
  startedAt: number;
  secondsRemaining: number;
  finished: boolean;
  result?: SimuladoResult;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTimer(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function SimuladosView({
  questions,
  history,
  bookmarks,
  onRecordAnswer,
  onSaveSimulado,
  onToggleBookmark,
  onOpenTopicGuide,
}: SimuladosViewProps) {
  const [session, setSession] = useState<ActiveExamSession | null>(null);
  const [selectedMode, setSelectedMode] = useState<'real' | 'treino'>('real');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  useEffect(() => {
    if (!session || session.finished || session.mode !== 'real') return;
    const id = window.setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.finished) return prev;
        if (prev.secondsRemaining <= 1) {
          return prev;
        }
        return { ...prev, secondsRemaining: prev.secondsRemaining - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [session?.finished, session?.mode]);

  const startExam = (exam: ExamMeta) => {
    const items = questions
      .filter((q) => q.examId === exam.id)
      .sort((a, b) => a.number - b.number);
    if (items.length === 0) return;
    setSession({
      exam,
      items,
      mode: selectedMode,
      answers: {},
      flagged: {},
      currentIndex: 0,
      startedAt: Date.now(),
      secondsRemaining: exam.durationMinutes * 60,
      finished: false,
    });
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startCustomLimeiraSimulado = () => {
    const lp = shuffle(questions.filter((q) => q.subject === 'portugues' && !q.annulled)).slice(0, 10);
    const mat = shuffle(questions.filter((q) => q.subject === 'matematica' && !q.annulled)).slice(0, 10);
    const esp = shuffle(questions.filter((q) => q.subject === 'especificos' && !q.annulled)).slice(0, 20);
    const items = [...lp, ...mat, ...esp];
    const customMeta: ExamMeta = {
      id: `custom-limeira-${Date.now()}`,
      title: 'Simulado Aleatório — Grade Exata Limeira 01/2026',
      subtitle: '40 questões sorteadas (10 LP • 10 Mat/RL • 20 Específicos TI)',
      organization: 'Gerador Inteligente AvançaTI',
      year: 2026,
      isOfficial: false,
      durationMinutes: 180,
      questionCount: items.length,
      description: 'Prova montada dinamicamente respeitando exatamente a grade oficial da pág. 30 do Edital de Limeira/SP.',
      badge: 'Gerador • 10/10/20',
    };
    setSession({
      exam: customMeta,
      items,
      mode: selectedMode,
      answers: {},
      flagged: {},
      currentIndex: 0,
      startedAt: Date.now(),
      secondsRemaining: 180 * 60,
      finished: false,
    });
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (question: Question, optIdx: number) => {
    if (!session || session.finished) return;
    if (session.mode === 'treino' && session.answers[question.id] !== undefined) return;
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        answers: { ...prev.answers, [question.id]: optIdx },
      };
    });
    if (session.mode === 'treino') {
      onRecordAnswer(question, optIdx);
    }
  };

  const finishExam = () => {
    if (!session) return;
    const durationSeconds = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    let correctCount = 0;
    let annulledCount = 0;
    const bySubject: Record<string, { correct: number; total: number }> = {};

    for (const q of session.items) {
      const sel = session.answers[q.id];
      if (!bySubject[q.subject]) {
        bySubject[q.subject] = { correct: 0, total: 0 };
      }
      bySubject[q.subject].total += 1;

      if (q.annulled) {
        annulledCount += 1;
        correctCount += 1; // In Brazilian concursos, annulled questions grant full point to all candidates
        bySubject[q.subject].correct += 1;
      } else if (sel !== undefined) {
        onRecordAnswer(q, sel);
        if (sel === q.correctIndex) {
          correctCount += 1;
          bySubject[q.subject].correct += 1;
        }
      }
    }

    const percentage = Math.round((correctCount / session.items.length) * 100);
    const result: SimuladoResult = {
      id: `sim-${Date.now()}`,
      examId: session.exam.id,
      examTitle: session.exam.title,
      date: Date.now(),
      durationSeconds,
      totalQuestions: session.items.length,
      correctCount,
      annulledCount,
      percentage,
      answers: session.answers,
      bySubject,
    };

    onSaveSimulado(result);
    setSession((prev) => (prev ? { ...prev, finished: true, result } : prev));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const officialExams = useMemo(() => EXAMS.filter((e) => e.isOfficial), []);
  const newExams = useMemo(() => EXAMS.filter((e) => !e.isOfficial), []);

  // =========================================================================
  // ACTIVE EXAM RUNNER / RESULTS SCREEN
  // =========================================================================
  if (session) {
    if (session.finished && session.result) {
      const res = session.result;
      const reviewItems =
        reviewFilter === 'wrong'
          ? session.items.filter((q) => !q.annulled && session.answers[q.id] !== q.correctIndex)
          : session.items;

      return (
        <div className="space-y-6">
          {/* Score Summary Banner */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  <Trophy className="h-3.5 w-3.5" />
                  Simulado Finalizado
                </span>
                <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">{session.exam.title}</h1>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Tempo total: {formatTimer(res.durationSeconds)}
                  {res.annulledCount > 0 ? ` • ${res.annulledCount} questão anulada (ponto atribuído)` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSession(null)}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                ← Voltar aos Simulados
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-800/60">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Aproveitamento Geral</p>
                <p
                  className={`mt-1 text-4xl font-extrabold ${
                    res.percentage >= 75
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : res.percentage >= 50
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {res.percentage}%
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {res.percentage >= 80
                    ? 'Excelente! Nível competitivo para vagas imediatas!'
                    : res.percentage >= 60
                      ? 'Bom caminho! Revise os erros abaixo para passar dos 80%.'
                      : 'Hora de reforçar a apostila teórica nos tópicos com erro!'}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-800/60">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Acertos / Nota (Escala 0–10)</p>
                <p className="mt-1 text-4xl font-extrabold text-slate-900 dark:text-white">
                  {res.correctCount}
                  <span className="text-xl text-slate-400">/{res.totalQuestions}</span>
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Nota: {((10 / res.totalQuestions) * res.correctCount).toFixed(2).replace('.', ',')} •{' '}
                  {res.percentage >= 50 ? (
                    <span className="text-emerald-600 dark:text-emerald-400">Habilitado (corte ≥ 5,0)</span>
                  ) : (
                    <span className="text-rose-600 dark:text-rose-400">Abaixo do corte (5,0)</span>
                  )}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">Por Disciplina</p>
                <div className="space-y-1.5 text-xs">
                  {Object.entries(res.bySubject).map(([subId, st]) => {
                    const p = Math.round((st.correct / st.total) * 100);
                    return (
                      <div key={subId} className="flex items-center justify-between">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {SUBJECTS[subId as keyof typeof SUBJECTS]?.shortName ?? subId}
                        </span>
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          {st.correct}/{st.total} ({p}%)
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Gabarito Review */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Correção Comentada ({reviewItems.length} questões)
              </h2>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    reviewFilter === 'all'
                      ? 'bg-slate-900 text-white dark:bg-indigo-600'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                  }`}
                >
                  Todas ({session.items.length})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('wrong')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    reviewFilter === 'wrong'
                      ? 'bg-rose-600 text-white'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                  }`}
                >
                  Apenas Erros / Em Branco ({session.items.length - res.correctCount})
                </button>
              </div>
            </div>

            {reviewItems.map((q) => {
              const origIndex = session.items.findIndex((item) => item.id === q.id);
              return (
                <QuestionCard
                  key={q.id}
                  question={q}
                  displayNumber={origIndex + 1}
                  selectedIndex={session.answers[q.id]}
                  showFeedback={true}
                  isBookmarked={bookmarks.includes(q.id)}
                  onSelect={() => {}}
                  onToggleBookmark={() => onToggleBookmark(q.id)}
                  onOpenTopicGuide={onOpenTopicGuide}
                />
              );
            })}
          </section>
        </div>
      );
    }

    // LIVE EXAM IN PROGRESS
    const currentQuestion = session.items[session.currentIndex];
    const answeredCount = Object.keys(session.answers).length;
    const showImmediateFeedback =
      session.mode === 'treino' && session.answers[currentQuestion.id] !== undefined;

    return (
      <div className="space-y-4">
        {/* Top Exam Status Bar */}
        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
          <div className="min-w-0">
            <h2 className="truncate text-sm font-extrabold text-slate-900 dark:text-white">{session.exam.title}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Questão {session.currentIndex + 1} de {session.items.length} • Respondidas: {answeredCount}/
              {session.items.length} • {session.mode === 'real' ? 'Modo Prova Real' : 'Modo Treino Guiado'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {session.mode === 'real' && (
              <div
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-bold ${
                  session.secondsRemaining < 600
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                    : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                {formatTimer(session.secondsRemaining)}
              </div>
            )}
            <button
              type="button"
              onClick={finishExam}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
            >
              <FileCheck2 className="h-4 w-4" />
              Entregar Prova
            </button>
            <button
              type="button"
              onClick={() => setSession(null)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Sair
            </button>
          </div>
        </div>

        {/* Main 2-column Layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8 xl:col-span-9">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              displayNumber={session.currentIndex + 1}
              selectedIndex={session.answers[currentQuestion.id]}
              showFeedback={showImmediateFeedback}
              isBookmarked={bookmarks.includes(currentQuestion.id)}
              isFlagged={!!session.flagged[currentQuestion.id]}
              onSelect={(idx) => handleSelectOption(currentQuestion, idx)}
              onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
              onToggleFlag={() =>
                setSession((prev) =>
                  prev
                    ? {
                        ...prev,
                        flagged: {
                          ...prev.flagged,
                          [currentQuestion.id]: !prev.flagged[currentQuestion.id],
                        },
                      }
                    : prev,
                )
              }
              onOpenTopicGuide={onOpenTopicGuide}
            />

            {/* Bottom Nav */}
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                disabled={session.currentIndex === 0}
                onClick={() =>
                  setSession((prev) => (prev ? { ...prev, currentIndex: Math.max(0, prev.currentIndex - 1) } : prev))
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
                Anterior
              </button>

              <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                {session.currentIndex + 1} / {session.items.length}
              </span>

              {session.currentIndex < session.items.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setSession((prev) =>
                      prev ? { ...prev, currentIndex: Math.min(prev.items.length - 1, prev.currentIndex + 1) } : prev,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-700"
                >
                  Próxima
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishExam}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  Finalizar e Corrigir
                  <CheckCircle2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Cartão-Resposta Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-36 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Cartão-Resposta
              </h3>
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
                {session.items.map((q, idx) => {
                  const ans = session.answers[q.id];
                  const isCurr = idx === session.currentIndex;
                  const isFl = !!session.flagged[q.id];

                  let cls =
                    'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
                  if (ans !== undefined) {
                    if (session.mode === 'treino') {
                      cls =
                        q.annulled
                          ? 'bg-amber-500 text-white border-amber-500'
                          : ans === q.correctIndex
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-rose-600 text-white border-rose-600';
                    } else {
                      cls = 'bg-indigo-600 text-white border-indigo-600';
                    }
                  }
                  if (isFl) {
                    cls += ' ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-900';
                  }
                  if (isCurr) {
                    cls += ' scale-105 outline-2 outline-slate-900 dark:outline-white';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSession((prev) => (prev ? { ...prev, currentIndex: idx } : prev))}
                      className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${cls}`}
                    >
                      {idx + 1}
                      {isFl && <Flag className="absolute -top-1 -right-1 h-2.5 w-2.5 fill-amber-400 text-amber-500" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-indigo-600" />
                  <span>Respondida ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-slate-200 dark:bg-slate-700" />
                  <span>Em branco ({session.items.length - answeredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border-2 border-amber-400" />
                  <span>Marcada para revisão ({Object.values(session.flagged).filter(Boolean).length})</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SIMULADOS CATALOG HUB
  // =========================================================================
  return (
    <div className="space-y-6">
      {/* Mode Selector Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Central de Simulados — Provas Anteriores & Inéditos Limeira
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Escolha entre o <strong>Modo Prova Real</strong> (cronômetro de 3h e correção só no final) ou o{' '}
              <strong>Modo Treino Guiado</strong> (gabarito comentado imediatamente após cada questão).
            </p>
          </div>

          <div className="flex shrink-0 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSelectedMode('real')}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                selectedMode === 'real'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-indigo-600 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              ⏱ Modo Prova Real
            </button>
            <button
              type="button"
              onClick={() => setSelectedMode('treino')}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                selectedMode === 'treino'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-indigo-600 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              💡 Modo Treino Guiado
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Limeira Generator CTA */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-600 to-blue-700 p-5 text-white shadow-sm sm:flex-row sm:items-center dark:border-indigo-800">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white/15 p-2.5">
            <Shuffle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-extrabold">Gerador de Simulado Padrão Limeira 01/2026</h2>
            <p className="mt-0.5 text-xs text-blue-100 sm:text-sm">
              Sorteia 40 questões inéditas + oficiais na proporção exata do edital ({LIMEIRA_CONCURSO_INFO.distribuicao.map((d) => `${d.count} ${SUBJECTS[d.subject].shortName}`).join(' · ')}).
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={startCustomLimeiraSimulado}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-indigo-700 shadow-xs transition hover:bg-blue-50"
        >
          <Sparkles className="h-4 w-4" />
          Gerar Prova Agora
        </button>
      </section>

      {/* New Limeira Simulados */}
      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
          Simulados Inéditos — Calibrados para Prefeitura de Limeira/SP (01/2026)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {newExams.map((exam) => {
            const count = questions.filter((q) => q.examId === exam.id).length;
            const best = history
              .filter((h) => h.examId === exam.id)
              .reduce<number | null>((acc, cur) => (acc === null ? cur.percentage : Math.max(acc, cur.percentage)), null);
            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-xs transition hover:shadow-md dark:border-indigo-900/50 dark:bg-slate-900"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      {exam.badge}
                    </span>
                    {best !== null && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <Award className="h-3.5 w-3.5" /> Melhor: {best}%
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{exam.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">{exam.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{exam.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {count} q. • {exam.durationMinutes / 60}h
                  </span>
                  <button
                    type="button"
                    onClick={() => startExam(exam)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-indigo-700"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Iniciar Simulado
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Past Avança SP Exams */}
      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
          Provas Oficiais Anteriores da Banca Avança SP (150 Questões Reais)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {officialExams.map((exam) => {
            const count = questions.filter((q) => q.examId === exam.id).length;
            const best = history
              .filter((h) => h.examId === exam.id)
              .reduce<number | null>((acc, cur) => (acc === null ? cur.percentage : Math.max(acc, cur.percentage)), null);
            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {exam.badge}
                    </span>
                    {best !== null && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <Award className="h-3.5 w-3.5" /> Melhor: {best}%
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{exam.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">{exam.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{exam.description}</p>
                  {exam.highlightNote && (
                    <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2.5 text-[11px] text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{exam.highlightNote}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {count} questões oficiais • {Math.floor(exam.durationMinutes / 60)}h
                    {exam.durationMinutes % 60 > 0 ? `${exam.durationMinutes % 60}m` : '00'}
                  </span>
                  <button
                    type="button"
                    onClick={() => startExam(exam)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Resolver Prova
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Simulado History */}
      {history.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <History className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            Histórico de Simulados Realizados ({history.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="py-2 pr-4">Simulado</th>
                  <th className="py-2 pr-4">Data</th>
                  <th className="py-2 pr-4">Tempo</th>
                  <th className="py-2 pr-4">Acertos</th>
                  <th className="py-2">Nota</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {history.slice(0, 15).map((h) => (
                  <tr key={h.id}>
                    <td className="py-2.5 pr-4 font-semibold text-slate-800 dark:text-slate-200">{h.examTitle}</td>
                    <td className="py-2.5 pr-4 text-slate-500 dark:text-slate-400">
                      {new Date(h.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-slate-600 dark:text-slate-300">
                      {formatTimer(h.durationSeconds)}
                    </td>
                    <td className="py-2.5 pr-4 font-mono">
                      {h.correctCount}/{h.totalQuestions}
                    </td>
                    <td className="py-2.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                          h.percentage >= 75
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : h.percentage >= 50
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {h.percentage >= 75 ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                        {h.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
