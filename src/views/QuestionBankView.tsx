import { useEffect, useMemo, useState } from 'react';
import { Filter, RotateCcw, Search, Shuffle } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ALL_TOPIC_IDS, EXAMS, SUBJECTS, SUBJECT_ORDER, TOPICS } from '../data/metadata';
import type { Question, SubjectId, TopicId, UserProgress } from '../types';

interface QuestionBankViewProps {
  questions: Question[];
  progress: UserProgress;
  initialSubject?: SubjectId | 'all';
  initialTopic?: TopicId | 'all';
  initialOnlyWrong?: boolean;
  onRecordAnswer: (question: Question, selectedIndex: number) => void;
  onToggleBookmark: (questionId: string) => void;
  onOpenTopicGuide: (topicId: TopicId) => void;
}

export function QuestionBankView({
  questions,
  progress,
  initialSubject = 'all',
  initialTopic = 'all',
  initialOnlyWrong = false,
  onRecordAnswer,
  onToggleBookmark,
  onOpenTopicGuide,
}: QuestionBankViewProps) {
  const [subject, setSubject] = useState<SubjectId | 'all'>(initialSubject);
  const [topic, setTopic] = useState<TopicId | 'all'>(initialTopic);
  const [origin, setOrigin] = useState<'all' | 'official' | 'new' | string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'wrong' | 'bookmarked'>(
    initialOnlyWrong ? 'wrong' : 'all',
  );
  const [search, setSearch] = useState('');
  const [localSelections, setLocalSelections] = useState<Record<string, number>>({});
  const [page, setPage] = useState(1);
  const [shuffledSeed, setShuffledSeed] = useState(0);

  useEffect(() => {
    setSubject(initialSubject);
    setTopic(initialTopic);
    setStatusFilter(initialOnlyWrong ? 'wrong' : 'all');
    setPage(1);
  }, [initialSubject, initialTopic, initialOnlyWrong]);

  const officialCount = useMemo(() => questions.filter((q) => q.isOfficial).length, [questions]);
  const newCount = useMemo(() => questions.filter((q) => !q.isOfficial).length, [questions]);
  const extrasCount = useMemo(() => questions.filter((q) => q.examId === 'extras-limeira').length, [questions]);

  const availableTopics = useMemo(() => {
    if (subject === 'all') return ALL_TOPIC_IDS;
    return ALL_TOPIC_IDS.filter((id) => TOPICS[id].subject === subject);
  }, [subject]);

  const filtered = useMemo(() => {
    const kw = search.trim().toLowerCase();
    let list = questions.filter((q) => {
      if (subject !== 'all' && q.subject !== subject) return false;
      if (topic !== 'all' && q.topic !== topic) return false;
      if (origin === 'official' && !q.isOfficial) return false;
      if (origin === 'new' && q.isOfficial) return false;
      if (origin !== 'all' && origin !== 'official' && origin !== 'new' && q.examId !== origin) return false;

      if (statusFilter === 'unanswered' && progress.attempts[q.id]) return false;
      if (statusFilter === 'wrong' && !progress.wrongBook.includes(q.id)) return false;
      if (statusFilter === 'bookmarked' && !progress.bookmarks.includes(q.id)) return false;

      if (kw) {
        const hay = `${q.statement} ${q.options.join(' ')} ${q.explanation} ${q.tags.join(' ')} ${q.examName}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    if (shuffledSeed > 0) {
      list = [...list].sort((a, b) => {
        const ha = ((a.id.charCodeAt(0) * 31 + a.number * 17 + shuffledSeed * 13) % 997);
        const hb = ((b.id.charCodeAt(0) * 31 + b.number * 17 + shuffledSeed * 13) % 997);
        return ha - hb;
      });
    }
    return list;
  }, [questions, subject, topic, origin, statusFilter, search, progress.attempts, progress.wrongBook, progress.bookmarks, shuffledSeed]);

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetFilters = () => {
    setSubject('all');
    setTopic('all');
    setOrigin('all');
    setStatusFilter('all');
    setSearch('');
    setShuffledSeed(0);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Banco Inteligente de Questões ({filtered.length} de {questions.length})
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShuffledSeed((s) => s + 1);
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Embaralhar
            </button>
            <button
              type="button"
              onClick={() => setLocalSelections({})}
              title="Limpa as marcações da tela atual para refazer questões"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Refazer Tela
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            >
              Limpar Filtros
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Buscar termo (ex: DHCP, crase)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          {/* Subject */}
          <select
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value as SubjectId | 'all');
              setTopic('all');
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="all">Todas as Disciplinas</option>
            {SUBJECT_ORDER.map((id) => (
              <option key={id} value={id}>
                {SUBJECTS[id].name}
              </option>
            ))}
          </select>

          {/* Topic */}
          <select
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value as TopicId | 'all');
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="all">Todos os Tópicos (18)</option>
            {availableTopics.map((id) => (
              <option key={id} value={id}>
                {TOPICS[id].shortName}
              </option>
            ))}
          </select>

          {/* Origin */}
          <select
            value={origin}
            onChange={(e) => {
              setOrigin(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="all">Todas as Origens</option>
            <option value="official">Somente Oficiais Avança SP ({officialCount})</option>
            <option value="new">Somente Inéditas Limeira ({newCount})</option>
            {EXAMS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.title}
              </option>
            ))}
            <option value="extras-limeira">Banco Extra Direcionado ({extrasCount})</option>
          </select>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as typeof statusFilter);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="all">Qualquer Status</option>
            <option value="unanswered">Ainda Não Respondidas</option>
            <option value="wrong">Caderno de Erros ({progress.wrongBook.length})</option>
            <option value="bookmarked">Favoritadas ({progress.bookmarks.length})</option>
          </select>
        </div>
      </section>

      {/* Questions List */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-bold text-slate-800 dark:text-slate-100">
            Nenhuma questão encontrada com esses filtros.
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Experimente limpar os filtros ou escolher outro tópico.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            Ver Todas as {questions.length} Questões
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((q, idx) => {
            const sel = localSelections[q.id];
            const answeredNow = sel !== undefined;
            return (
              <QuestionCard
                key={q.id}
                question={q}
                displayNumber={(safePage - 1) * pageSize + idx + 1}
                selectedIndex={sel}
                showFeedback={answeredNow}
                isBookmarked={progress.bookmarks.includes(q.id)}
                onSelect={(optIdx) => {
                  if (answeredNow) return;
                  setLocalSelections((prev) => ({ ...prev, [q.id]: optIdx }));
                  onRecordAnswer(q, optIdx);
                }}
                onToggleBookmark={() => onToggleBookmark(q.id)}
                onOpenTopicGuide={onOpenTopicGuide}
              />
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            ← Página Anterior
          </button>
          <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
            Página {safePage} de {totalPages} ({filtered.length} questões)
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            Próxima Página →
          </button>
        </div>
      )}
    </div>
  );
}
