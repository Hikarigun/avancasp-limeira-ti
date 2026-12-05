import { useRef } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Download,
  Flame,
  Layers,
  Target,
  Terminal,
  Upload,
} from 'lucide-react';
import { ALL_TOPIC_IDS, LIMEIRA_CONCURSO_INFO, SUBJECTS, SUBJECT_ORDER, TOPICS } from '../data/metadata';
import type { Question, SubjectId, TopicId, TopicMasteryStatus, UserProgress } from '../types';

interface DashboardViewProps {
  questions: Question[];
  flashcardCount: number;
  dueFlashcardsCount: number;
  progress: UserProgress;
  onNavigate: (tab: string, payload?: { topicId?: TopicId; subject?: SubjectId; onlyWrong?: boolean }) => void;
  onUpdateTopicStatus: (topicId: TopicId, status: TopicMasteryStatus) => void;
  onExportProgress: () => void;
  onImportProgress: (file: File) => void;
}

const STATUS_OPTIONS: { value: TopicMasteryStatus; label: string; badge: string }[] = [
  { value: 'nao_iniciado', label: 'Não iniciado', badge: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' },
  { value: 'estudando', label: 'Estudando', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' },
  { value: 'revisado', label: 'Revisado', badge: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' },
  { value: 'dominado', label: 'Dominado', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
];

export function DashboardView({
  questions,
  flashcardCount,
  dueFlashcardsCount,
  progress,
  onNavigate,
  onUpdateTopicStatus,
  onExportProgress,
  onImportProgress,
}: DashboardViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const attemptedEntries = Object.values(progress.attempts);
  const answeredUnique = attemptedEntries.length;
  const correctUnique = attemptedEntries.filter((a) => a.isCorrect).length;
  const accuracy = answeredUnique > 0 ? Math.round((correctUnique / answeredUnique) * 100) : 0;

  const masteredTopics = ALL_TOPIC_IDS.filter((id) => progress.topicStatus[id] === 'dominado').length;
  const officialCount = questions.filter((q) => q.isOfficial).length;
  const newCount = questions.filter((q) => !q.isOfficial).length;

  // Per-subject stats
  const subjectStats = SUBJECT_ORDER.map((subId) => {
    const subQuestions = questions.filter((q) => q.subject === subId && !q.annulled);
    const subAttempts = subQuestions
      .map((q) => progress.attempts[q.id])
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
    const subCorrect = subAttempts.filter((a) => a.isCorrect).length;
    const pct = subAttempts.length > 0 ? Math.round((subCorrect / subAttempts.length) * 100) : null;
    return {
      info: SUBJECTS[subId],
      total: subQuestions.length,
      answered: subAttempts.length,
      correct: subCorrect,
      pct,
    };
  });

  // Real Avança SP official question topic incidence
  const officialByTopic = ALL_TOPIC_IDS.map((topicId) => ({
    topicId,
    info: TOPICS[topicId],
    officialQty: questions.filter((q) => q.isOfficial && q.topic === topicId).length,
    totalQty: questions.filter((q) => q.topic === topicId).length,
  }))
    .filter((item) => item.officialQty > 0)
    .sort((a, b) => b.officialQty - a.officialQty)
    .slice(0, 8);

  const maxOfficialQty = Math.max(...officialByTopic.map((x) => x.officialQty), 1);

  // Weak topics diagnostic
  const weakTopics = ALL_TOPIC_IDS.map((topicId) => {
    const topicQs = questions.filter((q) => q.topic === topicId && !q.annulled);
    const atts = topicQs.map((q) => progress.attempts[q.id]).filter((a): a is NonNullable<typeof a> => Boolean(a));
    const errs = atts.filter((a) => !a.isCorrect).length;
    const acc = atts.length > 0 ? Math.round(((atts.length - errs) / atts.length) * 100) : null;
    return { topicId, info: TOPICS[topicId], answered: atts.length, errs, acc };
  })
    .filter((t) => t.answered > 0 && t.errs > 0)
    .sort((a, b) => (a.acc ?? 100) - (b.acc ?? 100))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-rose-500/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200 ring-1 ring-rose-400/30">
                <Target className="h-3.5 w-3.5" />
                {LIMEIRA_CONCURSO_INFO.banca}
              </span>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                {LIMEIRA_CONCURSO_INFO.edital}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {LIMEIRA_CONCURSO_INFO.cargo} — Limeira/SP
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Plataforma completa construída a partir das provas oficiais da Avança SP (Francisco Morato 2025, Potim
              2025, Varginha 2025 e Morungaba 2024):{' '}
              <strong className="text-white">{questions.length} questões comentadas</strong> ({officialCount} oficiais +{' '}
              {newCount} inéditas), <strong className="text-white">18 módulos teóricos</strong>,{' '}
              <strong className="text-white">{flashcardCount} flashcards SM-2</strong> e{' '}
              <strong className="text-white">laboratório prático de TI</strong>.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('simulados')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition hover:bg-blue-50"
              >
                <ClipboardList className="h-4 w-4 text-indigo-600" />
                Fazer Simulado Oficial / Inédito
              </button>
              <button
                type="button"
                onClick={() => onNavigate('teoria')}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600/90 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-indigo-500"
              >
                <BookOpen className="h-4 w-4" />
                Estudar Apostila (18 Módulos)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('lab')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
              >
                <Terminal className="h-4 w-4 text-sky-300" />
                Lab CIDR & Terminal
              </button>
            </div>
          </div>

          {/* Exam Blueprint Mini-Card */}
          <div className="w-full shrink-0 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm lg:w-80">
            <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-blue-200">
              Edital Oficial • Limeira 01/2026
            </h2>
            <div className="space-y-2 text-xs">
              {LIMEIRA_CONCURSO_INFO.distribuicao.map((d) => (
                <div key={d.subject} className="flex items-center justify-between">
                  <span className="text-slate-200">{SUBJECTS[d.subject].name}</span>
                  <span className="font-mono font-bold text-white">
                    {d.count} q. <span className="text-slate-400">({d.pct}%)</span>
                  </span>
                </div>
              ))}
              <div className="mt-2.5 space-y-1 border-t border-white/10 pt-2.5 text-[11px] text-slate-300">
                <div className="flex justify-between gap-2">
                  <span>Prova (Período 1):</span>
                  <span className="font-semibold text-amber-300">06/12/2026 • 09h00</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Total / Duração:</span>
                  <span className="font-semibold text-white">40 questões • 3h00</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Corte (Habilitado):</span>
                  <span className="font-semibold text-white">Nota ≥ 5,0 (20/40)</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Salário / Vagas:</span>
                  <span className="font-semibold text-emerald-300">R$ 3.418 + VA • 4 + CR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Questões Resolvidas</span>
            <CheckCircle2 className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{answeredUnique}</span>
            <span className="text-xs font-medium text-slate-400">/ {questions.length}</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${Math.min(100, Math.round((answeredUnique / questions.length) * 100))}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Taxa de Acerto</span>
            <Award className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {answeredUnique > 0 ? `${accuracy}%` : '—'}
            </span>
            <span className="text-xs font-medium text-slate-400">
              {answeredUnique > 0 ? `(${correctUnique} acertos)` : 'Meta: ≥ 80%'}
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            {progress.wrongBook.length > 0
              ? `${progress.wrongBook.length} no Caderno de Erros`
              : 'Caderno de erros zerado'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Flashcards SM-2</span>
            <Layers className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{dueFlashcardsCount}</span>
            <span className="text-xs font-medium text-slate-400">para revisar hoje</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('flashcards')}
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Abrir revisão <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Edital Dominado</span>
            <Flame className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {masteredTopics}/{ALL_TOPIC_IDS.length}
            </span>
            <span className="text-xs font-medium text-slate-400">módulos</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            Ofensiva: <strong className="text-slate-700 dark:text-slate-200">{progress.studyStreak.count} dia(s)</strong> •{' '}
            {progress.simuladoHistory.length} simulado(s)
          </p>
        </div>
      </section>

      {/* Performance by Subject + Avança SP Raio-X */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Subject Accuracy */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Desempenho por Disciplina</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Clique para treinar diretamente cada bloco</p>
            </div>
            {progress.wrongBook.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('questoes', { onlyWrong: true })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Revisar {progress.wrongBook.length} Erros
              </button>
            )}
          </div>

          <div className="space-y-3.5">
            {subjectStats.map(({ info, total, answered, correct, pct }) => (
              <button
                key={info.id}
                type="button"
                onClick={() => onNavigate('questoes', { subject: info.id })}
                className="block w-full rounded-xl border border-slate-100 p-3 text-left transition hover:border-indigo-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-indigo-800 dark:hover:bg-slate-800/50"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-800 dark:text-slate-100">{info.name}</span>
                  <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                    {pct !== null ? `${pct}% acerto` : 'Não iniciado'}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {answered}/{total} respondidas {answered > 0 ? `(${correct} certas)` : ''}
                  </span>
                  <span>Peso Limeira: {info.limeiraQuestions} q.</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${pct ?? 0}%`,
                      backgroundColor: info.color,
                    }}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Weak spots alert */}
          {weakTopics.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/20">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                Prioridade de Reforço (Seus Pontos Fracos)
              </h3>
              <div className="space-y-1.5">
                {weakTopics.map((wt) => (
                  <div key={wt.topicId} className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {wt.info.shortName} ({wt.acc}% • {wt.errs} erro(s))
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('teoria', { topicId: wt.topicId })}
                      className="font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      Revisar guia →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Raio-X da Banca Avança SP */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-rose-600 dark:text-rose-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Raio-X Real da Banca Avança SP (2024–2025)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Temas com maior incidência nas {officialCount} questões oficiais analisadas
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {officialByTopic.map((item) => {
              const widthPct = Math.round((item.officialQty / maxOfficialQty) * 100);
              const subColor = SUBJECTS[item.info.subject].color;
              return (
                <div key={item.topicId}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate('teoria', { topicId: item.topicId })}
                      className="font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
                    >
                      {item.info.shortName}
                    </button>
                    <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
                      {item.officialQty} oficiais ({item.totalQty} no banco)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${widthPct}%`, backgroundColor: subColor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
            <p>
              <strong className="text-slate-900 dark:text-white">Diagnóstico Estratégico (Edital Oficial):</strong>{' '}
              Não há disciplina separada de Noções de Informática — Office, LibreOffice, navegadores e e-mail entram nos{' '}
              <strong>20 Conhecimentos Específicos (50% da prova + 1º critério técnico de desempate)</strong>, ao lado de{' '}
              <strong>Redes/TCP-IP/CIDR</strong>, <strong>Hardware/Lógica Digital</strong>,{' '}
              <strong>Windows/Linux</strong>, <strong>Segurança/Virtualização/LGPD</strong>,{' '}
              <strong>Programação/Git</strong>, <strong>MER/SQL/PostgreSQL</strong> e <strong>ITIL/Ética</strong>.
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              <strong>Regras do dia (06/12/2026 às 09h):</strong> levar documento físico original (documentos digitais NÃO são aceitos), caneta azul ou preta; caderno de questões liberado após 2h de prova.
            </p>
          </div>
        </div>
      </section>

      {/* Edital Checklist / Plano de Estudos */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Edital Verticalizado & Controle de Domínio (18 Módulos)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Acompanhe seu avanço em cada tópico do edital de Limeira/SP e salve backup do progresso entre dispositivos
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExportProgress}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5" />
              Exportar Backup
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Upload className="h-3.5 w-3.5" />
              Importar Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onImportProgress(f);
                e.target.value = '';
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {ALL_TOPIC_IDS.map((topicId) => {
            const info = TOPICS[topicId];
            const sub = SUBJECTS[info.subject];
            const currentStatus = progress.topicStatus[topicId] ?? 'nao_iniciado';
            const statusMeta = STATUS_OPTIONS.find((s) => s.value === currentStatus) ?? STATUS_OPTIONS[0];
            return (
              <div
                key={topicId}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: sub.color }}
                      title={sub.name}
                    />
                    <button
                      type="button"
                      onClick={() => onNavigate('teoria', { topicId })}
                      className="truncate text-left text-sm font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                    >
                      {info.shortName}
                    </button>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 pl-4 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{sub.shortName}</span>
                    <span>•</span>
                    <span>Incidência: {info.weight}</span>
                  </div>
                </div>

                <select
                  value={currentStatus}
                  onChange={(e) => onUpdateTopicStatus(topicId, e.target.value as TopicMasteryStatus)}
                  aria-label={`Status do tópico ${info.shortName}`}
                  className={`rounded-lg border-0 px-2.5 py-1 text-xs font-bold outline-none ring-1 ring-slate-200 dark:ring-slate-700 ${statusMeta.badge}`}
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
