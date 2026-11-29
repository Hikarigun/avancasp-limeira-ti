import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Flag,
  HelpCircle,
  Scissors,
  XCircle,
} from 'lucide-react';
import { SUBJECTS, TOPICS } from '../data/metadata';
import { PASSAGES } from '../data/passages';
import type { Question, TopicId } from '../types';
import { QuestionDiagram } from './QuestionDiagram';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

interface QuestionCardProps {
  question: Question;
  displayNumber?: number;
  selectedIndex: number | undefined;
  showFeedback: boolean;
  isBookmarked?: boolean;
  isFlagged?: boolean;
  onSelect: (optionIndex: number) => void;
  onToggleBookmark?: () => void;
  onToggleFlag?: () => void;
  onOpenTopicGuide?: (topicId: TopicId) => void;
}

export function QuestionCard({
  question,
  displayNumber,
  selectedIndex,
  showFeedback,
  isBookmarked,
  isFlagged,
  onSelect,
  onToggleBookmark,
  onToggleFlag,
  onOpenTopicGuide,
}: QuestionCardProps) {
  const [eliminated, setEliminated] = useState<Record<number, boolean>>({});
  const [passageOpen, setPassageOpen] = useState(true);

  const passage = question.passageId ? PASSAGES[question.passageId] : undefined;
  const subjectInfo = SUBJECTS[question.subject];
  const topicInfo = TOPICS[question.topic];

  const toggleEliminate = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setEliminated((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const diffLabel =
    question.difficulty === 'basico'
      ? 'Básico'
      : question.difficulty === 'intermediario'
        ? 'Intermediário'
        : 'Avançado';

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      {/* Header Metadata */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-indigo-600">
            Q{String(displayNumber ?? question.number).padStart(2, '0')}
          </span>
          <span
            className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-semibold ${subjectInfo.bgLight} ${subjectInfo.textLight} ${subjectInfo.borderLight}`}
          >
            {subjectInfo.shortName}
          </span>
          <span
            className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${
              question.isOfficial
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
            }`}
          >
            {question.isOfficial ? 'Oficial Avança SP' : 'Inédita Limeira'}
          </span>
          <span className="hidden rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 sm:inline-flex dark:bg-slate-800 dark:text-slate-300">
            {diffLabel}
          </span>
          {question.annulled && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
              <AlertTriangle className="h-3.5 w-3.5" />
              Anulada (X)
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              title="Marcar para revisar antes de entregar"
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isFlagged ? 'Revisar' : 'Marcar'}</span>
            </button>
          )}
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              title="Salvar nos favoritos"
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isBookmarked
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-700 dark:border-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300'
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{isBookmarked ? 'Salva' : 'Salvar'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Exam & Topic subtitle */}
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {question.examName} • Questão {question.number}
        </span>
        <span>•</span>
        <span>{topicInfo.name}</span>
      </div>

      {/* Reading Passage if applicable */}
      {passage && (
        <div className="mb-4 overflow-hidden rounded-xl border border-blue-200/80 bg-blue-50/40 dark:border-blue-900/60 dark:bg-blue-950/20">
          <button
            type="button"
            onClick={() => setPassageOpen((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wide text-blue-800 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-950/40"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Texto de Apoio: “{passage.title}”
            </span>
            {passageOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {passageOpen && (
            <div className="max-h-72 overflow-y-auto border-t border-blue-200/60 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:border-blue-900/50 dark:text-slate-300">
              {passage.subtitle && (
                <p className="mb-3 font-semibold italic text-slate-800 dark:text-slate-200">{passage.subtitle}</p>
              )}
              {passage.content.split('\n\n').map((para, i) => (
                <p key={i} className="mb-2.5 last:mb-0">
                  {para}
                </p>
              ))}
              {passage.source && (
                <p className="mt-3 text-xs italic text-slate-500 dark:text-slate-400">Fonte: {passage.source}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Code Block if applicable */}
      {question.codeBlock && (
        <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1.5 font-mono uppercase">
              <Code2 className="h-3.5 w-3.5 text-sky-400" />
              {question.codeBlock.language}
            </span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-sky-100 sm:text-sm">
            <code>{question.codeBlock.code}</code>
          </pre>
        </div>
      )}

      {/* Diagram if applicable */}
      {question.diagram && <QuestionDiagram type={question.diagram} />}

      {/* Question Statement */}
      <div className="mb-5 whitespace-pre-line text-sm leading-relaxed font-medium text-slate-900 sm:text-[15px] dark:text-slate-100">
        {question.statement}
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {question.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrectOption = !question.annulled && question.correctIndex === idx;
          const isEliminated = !!eliminated[idx];

          let containerClasses =
            'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/30 dark:border-slate-700/80 dark:bg-slate-900 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/20';
          let badgeClasses =
            'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';

          if (showFeedback) {
            if (isCorrectOption) {
              containerClasses =
                'border-emerald-500 bg-emerald-50/70 dark:border-emerald-500/80 dark:bg-emerald-950/35';
              badgeClasses = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isSelected && !isCorrectOption && !question.annulled) {
              containerClasses = 'border-rose-500 bg-rose-50/70 dark:border-rose-500/80 dark:bg-rose-950/35';
              badgeClasses = 'bg-rose-600 text-white border-rose-600';
            } else {
              containerClasses = 'border-slate-200/70 bg-slate-50/40 opacity-75 dark:border-slate-800 dark:bg-slate-900/50';
            }
          } else if (isSelected) {
            containerClasses =
              'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600/30 dark:border-indigo-500 dark:bg-indigo-950/40';
            badgeClasses = 'bg-indigo-600 text-white border-indigo-600';
          }

          return (
            <div
              key={idx}
              role="button"
              tabIndex={0}
              onClick={() => onSelect(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
              className={`group flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${containerClasses}`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${badgeClasses}`}
              >
                {LETTERS[idx]}
              </span>
              <span
                className={`flex-1 text-sm leading-relaxed ${
                  isEliminated && !showFeedback
                    ? 'text-slate-400 line-through dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {opt}
              </span>

              <div className="flex shrink-0 items-center gap-1.5">
                {showFeedback && isCorrectOption && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                )}
                {showFeedback && isSelected && !isCorrectOption && !question.annulled && (
                  <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                )}
                {!showFeedback && (
                  <button
                    type="button"
                    onClick={(e) => toggleEliminate(idx, e)}
                    title={isEliminated ? 'Restaurar alternativa' : 'Riscar / eliminar alternativa'}
                    className={`rounded-md p-1.5 text-slate-400 opacity-70 transition hover:bg-slate-200/70 hover:text-slate-700 hover:opacity-100 dark:hover:bg-slate-700 dark:hover:text-slate-200 ${
                      isEliminated ? 'bg-slate-200 text-slate-700 opacity-100 dark:bg-slate-700 dark:text-slate-200' : ''
                    }`}
                  >
                    <Scissors className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feedback & Commentary */}
      {showFeedback && (
        <div
          className={`mt-5 rounded-xl border p-4 ${
            question.annulled
              ? 'border-amber-300 bg-amber-50/80 dark:border-amber-700/60 dark:bg-amber-950/30'
              : selectedIndex === question.correctIndex
                ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                : 'border-rose-300 bg-rose-50/60 dark:border-rose-800 dark:bg-rose-950/30'
          }`}
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              {question.annulled ? (
                <>
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <span className="text-amber-900 dark:text-amber-200">Questão Oficialmente Anulada (X)</span>
                </>
              ) : selectedIndex === question.correctIndex ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-900 dark:text-emerald-200">
                    Resposta Correta! Gabarito: {LETTERS[question.correctIndex]}
                  </span>
                </>
              ) : (
                <>
                  <HelpCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  <span className="text-rose-900 dark:text-rose-200">
                    {selectedIndex === undefined
                      ? `Não respondida — Gabarito Oficial: ${LETTERS[question.correctIndex]}`
                      : `Você marcou ${LETTERS[selectedIndex]} — Gabarito Oficial: ${LETTERS[question.correctIndex]}`}
                  </span>
                </>
              )}
            </div>

            {onOpenTopicGuide && (
              <button
                type="button"
                onClick={() => onOpenTopicGuide(question.topic)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-xs ring-1 ring-slate-200 transition hover:bg-indigo-50 dark:bg-slate-800 dark:text-indigo-300 dark:ring-slate-700 dark:hover:bg-slate-700"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Revisar Teoria: {topicInfo.shortName}
              </button>
            )}
          </div>

          {question.annulledReason && (
            <p className="mb-2 text-xs font-medium text-amber-800 dark:text-amber-200">{question.annulledReason}</p>
          )}

          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {question.explanation}
          </p>
        </div>
      )}
    </article>
  );
}
