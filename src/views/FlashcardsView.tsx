import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { SUBJECTS, SUBJECT_ORDER, TOPICS } from '../data/metadata';
import type { Flashcard, Sm2CardState, SubjectId } from '../types';
import { formatIntervalLabel, type Sm2Rating } from '../utils/sm2';

interface FlashcardsViewProps {
  cards: Flashcard[];
  cardStates: Record<string, Sm2CardState>;
  onRateCard: (cardId: string, rating: Sm2Rating) => void;
}

export function FlashcardsView({ cards, cardStates, onRateCard }: FlashcardsViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [onlyDue, setOnlyDue] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [reviewedToday, setReviewedToday] = useState(0);

  const now = Date.now();

  const deck = useMemo(() => {
    return cards.filter((c) => {
      if (subjectFilter !== 'all' && c.subject !== subjectFilter) return false;
      if (onlyDue) {
        const st = cardStates[c.id];
        if (st && st.nextReview > now) return false;
      }
      return true;
    });
  }, [cards, subjectFilter, onlyDue, cardStates, now]);

  const currentCard = deck[cursor % Math.max(1, deck.length)];

  useEffect(() => {
    setFlipped(false);
    setShowHint(false);
  }, [currentCard?.id, subjectFilter, onlyDue]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!currentCard) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        const r = Number(e.key) as Sm2Rating;
        handleRate(r);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentCard, flipped]);

  const handleRate = (rating: Sm2Rating) => {
    if (!currentCard) return;
    onRateCard(currentCard.id, rating);
    setReviewedToday((c) => c + 1);
    setFlipped(false);
    setShowHint(false);
    if (!onlyDue) {
      setCursor((idx) => (idx + 1) % Math.max(1, deck.length));
    }
  };

  const masteredCount = cards.filter((c) => (cardStates[c.id]?.repetitions ?? 0) >= 2).length;
  const dueTotal = cards.filter((c) => !cardStates[c.id] || cardStates[c.id].nextReview <= now).length;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Header & Controls */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <Layers className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              Flashcards SM-2 (Repetição Espaçada)
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {dueTotal} pendentes para revisão • {masteredCount}/{cards.length} consolidados • {reviewedToday} revisados nesta sessão
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <input
              type="checkbox"
              checked={onlyDue}
              onChange={(e) => {
                setOnlyDue(e.target.checked);
                setCursor(0);
              }}
              className="rounded text-indigo-600"
            />
            Apenas devidos hoje
          </label>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSubjectFilter('all');
              setCursor(0);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              subjectFilter === 'all'
                ? 'bg-slate-900 text-white dark:bg-indigo-600'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Todas ({cards.length})
          </button>
          {SUBJECT_ORDER.map((subId) => {
            const qty = cards.filter((c) => c.subject === subId).length;
            return (
              <button
                key={subId}
                type="button"
                onClick={() => {
                  setSubjectFilter(subId);
                  setCursor(0);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  subjectFilter === subId
                    ? 'bg-slate-900 text-white dark:bg-indigo-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {SUBJECTS[subId].shortName} ({qty})
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Flashcard Stage */}
      {!currentCard ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-10 text-center dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />
          <h2 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
            Revisão de hoje 100% concluída!
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Você zerou todos os cartões pendentes deste filtro. Desmarque “Apenas devidos hoje” se quiser praticar livremente.
          </p>
          <button
            type="button"
            onClick={() => setOnlyDue(false)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <RotateCcw className="h-4 w-4" />
            Praticar Todos os Cartões
          </button>
        </div>
      ) : (
        <section className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Cartão {(cursor % deck.length) + 1} de {deck.length} disponíveis
            </span>
            <span className="hidden sm:inline">Atalhos: [Espaço] virar • [1–4] avaliar</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
            className="flex min-h-[300px] cursor-pointer flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-md transition-all hover:border-indigo-300 sm:p-8 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-600"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${SUBJECTS[currentCard.subject].bgLight} ${SUBJECTS[currentCard.subject].textLight} ${SUBJECTS[currentCard.subject].borderLight}`}
                >
                  {SUBJECTS[currentCard.subject].shortName}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {TOPICS[currentCard.topic].shortName}
                </span>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                  flipped
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {flipped ? 'Resposta' : 'Pergunta'}
              </span>
            </div>

            <div className="my-6 text-center">
              {!flipped ? (
                <>
                  <p className="whitespace-pre-line text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
                    {currentCard.front}
                  </p>
                  {currentCard.hint && (
                    <div className="mt-5">
                      {showHint ? (
                        <p className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                          <Sparkles className="h-3.5 w-3.5" /> Dica: {currentCard.hint}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowHint(true);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          <HelpCircle className="h-3.5 w-3.5" /> Mostrar dica
                        </button>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-slate-400">{currentCard.front}</p>
                  <div className="h-px w-16 mx-auto bg-slate-200 dark:bg-slate-700" />
                  <p className="whitespace-pre-line text-base font-semibold leading-relaxed text-slate-800 sm:text-lg dark:text-slate-100">
                    {currentCard.back}
                  </p>
                </div>
              )}
            </div>

            <div className="text-center text-xs font-medium text-slate-400">
              {!flipped ? (
                <span className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                  <Eye className="h-4 w-4" /> Clique no cartão (ou aperte Espaço) para revelar a resposta
                </span>
              ) : (
                <span>Avalie o quão fácil você lembrou abaixo (algoritmo SM-2):</span>
              )}
            </div>
          </div>

          {flipped && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(
                [
                  { r: 1 as Sm2Rating, label: '1 • Errei', cls: 'bg-rose-600 hover:bg-rose-700 text-white' },
                  { r: 2 as Sm2Rating, label: '2 • Difícil', cls: 'bg-amber-500 hover:bg-amber-600 text-white' },
                  { r: 3 as Sm2Rating, label: '3 • Bom', cls: 'bg-indigo-600 hover:bg-indigo-700 text-white' },
                  { r: 4 as Sm2Rating, label: '4 • Fácil', cls: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
                ]
              ).map(({ r, label, cls }) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRate(r)}
                  className={`flex flex-col items-center rounded-2xl px-3 py-3 text-xs font-extrabold shadow-xs transition ${cls}`}
                >
                  <span>{label}</span>
                  <span className="mt-0.5 text-[11px] font-medium opacity-85">
                    {formatIntervalLabel(r, cardStates[currentCard.id])}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
