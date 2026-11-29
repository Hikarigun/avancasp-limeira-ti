import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  PlayCircle,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import { SUBJECTS, SUBJECT_ORDER } from '../data/metadata';
import { STUDY_MODULES } from '../data/study';
import type { Question, SubjectId, TopicId, TopicMasteryStatus } from '../types';

interface StudyGuideViewProps {
  questions: Question[];
  selectedTopicId: TopicId;
  topicStatus: Record<TopicId, TopicMasteryStatus>;
  onSelectTopic: (topicId: TopicId) => void;
  onUpdateTopicStatus: (topicId: TopicId, status: TopicMasteryStatus) => void;
  onPracticeTopic: (topicId: TopicId) => void;
}

const STATUS_BUTTONS: { value: TopicMasteryStatus; label: string; activeClass: string }[] = [
  { value: 'nao_iniciado', label: 'Não iniciado', activeClass: 'bg-slate-700 text-white' },
  { value: 'estudando', label: 'Estudando', activeClass: 'bg-blue-600 text-white' },
  { value: 'revisado', label: 'Revisado', activeClass: 'bg-amber-600 text-white' },
  { value: 'dominado', label: 'Dominado', activeClass: 'bg-emerald-600 text-white' },
];

export function StudyGuideView({
  questions,
  selectedTopicId,
  topicStatus,
  onSelectTopic,
  onUpdateTopicStatus,
  onPracticeTopic,
}: StudyGuideViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [search, setSearch] = useState('');

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STUDY_MODULES.filter((m) => {
      if (subjectFilter !== 'all' && m.subject !== subjectFilter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.sections.some((s) => s.title.toLowerCase().includes(q) || s.body.toLowerCase().includes(q))
      );
    });
  }, [subjectFilter, search]);

  const activeModule = STUDY_MODULES.find((m) => m.id === selectedTopicId) ?? STUDY_MODULES[0];
  const activeSubject = SUBJECTS[activeModule.subject];
  const topicQuestionsCount = questions.filter((q) => q.topic === activeModule.id).length;
  const officialTopicQuestionsCount = questions.filter((q) => q.topic === activeModule.id && q.isOfficial).length;
  const currentStatus = topicStatus[activeModule.id] ?? 'nao_iniciado';

  const currentIdx = STUDY_MODULES.findIndex((m) => m.id === activeModule.id);
  const prevMod = currentIdx > 0 ? STUDY_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < STUDY_MODULES.length - 1 ? STUDY_MODULES[currentIdx + 1] : null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Modules Navigation */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Apostila Definitiva (18 Módulos)</h2>
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar conteúdo (ex: crase, CIDR)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-8 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          {/* Subject Pills */}
          <div className="mb-3 flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                subjectFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-indigo-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Todos
            </button>
            {SUBJECT_ORDER.map((subId) => (
              <button
                key={subId}
                type="button"
                onClick={() => setSubjectFilter(subId)}
                className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                  subjectFilter === subId
                    ? 'bg-slate-900 text-white dark:bg-indigo-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {SUBJECTS[subId].shortName}
              </button>
            ))}
          </div>

          {/* List of Modules */}
          <div className="max-h-[58vh] space-y-1.5 overflow-y-auto pr-1">
            {filteredModules.map((mod) => {
              const isActive = mod.id === activeModule.id;
              const status = topicStatus[mod.id] ?? 'nao_iniciado';
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectTopic(mod.id)}
                  className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition ${
                    isActive
                      ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-500/70 dark:bg-indigo-950/40'
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white"
                    style={{ backgroundColor: SUBJECTS[mod.subject].color }}
                  >
                    {mod.order}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-xs font-bold ${
                        isActive ? 'text-indigo-900 dark:text-indigo-200' : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {mod.shortTitle}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                      <span>{SUBJECTS[mod.subject].shortName}</span>
                      {status === 'dominado' && (
                        <span className="inline-flex items-center gap-0.5 font-bold text-emerald-600 dark:text-emerald-400">
                          • <CheckCircle2 className="h-3 w-3" /> Dominado
                        </span>
                      )}
                      {status === 'revisado' && <span className="font-semibold text-amber-600">• Revisado</span>}
                      {status === 'estudando' && <span className="font-semibold text-blue-600">• Estudando</span>}
                    </div>
                  </div>
                </button>
              );
            })}
            {filteredModules.length === 0 && (
              <p className="py-6 text-center text-xs text-slate-500">Nenhum módulo encontrado para “{search}”.</p>
            )}
          </div>
        </div>
      </aside>

      {/* Right Module Reader */}
      <div className="space-y-5 lg:col-span-8 xl:col-span-9">
        {/* Header Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold ${activeSubject.bgLight} ${activeSubject.textLight} ${activeSubject.borderLight}`}
            >
              Módulo {String(activeModule.order).padStart(2, '0')} • {activeSubject.name}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
              <Flame className="h-3.5 w-3.5" />
              Incidência: {activeModule.incidence}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5" />~{activeModule.estimatedMinutes} min
            </span>
          </div>

          <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {activeModule.title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{activeModule.subtitle}</p>

          {/* Profile box */}
          <div className="mt-4 rounded-xl border border-indigo-200/80 bg-indigo-50/60 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <div className="flex items-start gap-2.5">
              <Target className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong className="text-indigo-900 dark:text-indigo-200">Como a Avança SP cobra: </strong>
                {activeModule.avancaSpProfile}
              </div>
            </div>
          </div>

          {/* Mastery controls + Practice CTA */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">Seu nível:</span>
              {STATUS_BUTTONS.map((btn) => (
                <button
                  key={btn.value}
                  type="button"
                  onClick={() => onUpdateTopicStatus(activeModule.id, btn.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    currentStatus === btn.value
                      ? btn.activeClass
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onPracticeTopic(activeModule.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700"
            >
              <PlayCircle className="h-4 w-4" />
              Praticar {topicQuestionsCount} Questões ({officialTopicQuestionsCount} oficiais)
            </button>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <h2 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-emerald-900 dark:text-emerald-200">
            <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Pontos-Chave para Levar para a Prova (Resumo Relâmpago)
          </h2>
          <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
            {activeModule.keyTakeaways.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sections */}
        {activeModule.sections.map((section, idx) => (
          <section
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">{section.title}</h2>

            <div className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {section.body}
            </div>

            {section.code && (
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                <div className="border-b border-slate-800 bg-slate-900 px-3.5 py-1.5 font-mono text-xs font-semibold text-sky-300">
                  {section.code.label}
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
                  <code>{section.code.content}</code>
                </pre>
              </div>
            )}

            {section.table && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 text-xs font-bold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <tr>
                      {section.table.headers.map((h, hi) => (
                        <th key={hi} className="px-3.5 py-2.5">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
                    {section.table.rows.map((row, ri) => (
                      <tr key={ri} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-3.5 py-2.5 align-top leading-relaxed ${
                              ci === 0
                                ? 'font-bold text-slate-900 dark:text-white'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.callout && (
              <div
                className={`mt-4 rounded-xl border p-4 ${
                  section.callout.type === 'trap'
                    ? 'border-rose-300 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'
                    : section.callout.type === 'mnemonic'
                      ? 'border-violet-300 bg-violet-50/70 dark:border-violet-900/60 dark:bg-violet-950/30'
                      : section.callout.type === 'important'
                        ? 'border-amber-300 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30'
                        : 'border-sky-300 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/30'
                }`}
              >
                <div className="mb-1 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide">
                  {section.callout.type === 'trap' ? (
                    <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  ) : (
                    <Lightbulb className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  )}
                  <span className="text-slate-900 dark:text-white">{section.callout.title}</span>
                </div>
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {section.callout.text}
                </p>
              </div>
            )}
          </section>
        ))}

        {/* Bottom Prev / Practice / Next bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          {prevMod ? (
            <button
              type="button"
              onClick={() => onSelectTopic(prevMod.id)}
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              ← Módulo {prevMod.order}: {prevMod.shortTitle}
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => onPracticeTopic(activeModule.id)}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
          >
            <PlayCircle className="h-4 w-4" />
            Testar Conhecimento ({topicQuestionsCount} questões)
          </button>

          {nextMod ? (
            <button
              type="button"
              onClick={() => onSelectTopic(nextMod.id)}
              className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              Módulo {nextMod.order}: {nextMod.shortTitle} →
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}
