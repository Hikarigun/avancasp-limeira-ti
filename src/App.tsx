import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react';
import { PomodoroTimer } from './components/PomodoroTimer';
import { FLASHCARDS } from './data/flashcards';
import { ALL_QUESTIONS } from './data/questions';
import type { Question, SimuladoResult, SubjectId, TopicId, TopicMasteryStatus, UserProgress } from './types';
import { calculateSm2, type Sm2Rating } from './utils/sm2';
import { createDefaultProgress, loadProgress, saveProgress, updateStreak } from './utils/storage';
import { DashboardView } from './views/DashboardView';
import { FlashcardsView } from './views/FlashcardsView';
import { LabView } from './views/LabView';
import { QuestionBankView } from './views/QuestionBankView';
import { SimuladosView } from './views/SimuladosView';
import { StudyGuideView } from './views/StudyGuideView';

type TabId = 'dashboard' | 'teoria' | 'simulados' | 'questoes' | 'flashcards' | 'lab';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>('esp-redes-protocolos');
  const [bankFilter, setBankFilter] = useState<{
    subject: SubjectId | 'all';
    topic: TopicId | 'all';
    onlyWrong: boolean;
  }>({ subject: 'all', topic: 'all', onlyWrong: false });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  };

  const dueFlashcardsCount = useMemo(() => {
    const now = Date.now();
    return FLASHCARDS.filter((c) => {
      const st = progress.flashcards[c.id];
      return !st || st.nextReview <= now;
    }).length;
  }, [progress.flashcards]);

  const handleRecordAnswer = (question: Question, selectedIndex: number) => {
    const isCorrect = question.annulled ? true : selectedIndex === question.correctIndex;
    setProgress((prev) => {
      const nextWrong = new Set(prev.wrongBook);
      if (!question.annulled) {
        if (isCorrect) {
          nextWrong.delete(question.id);
        } else {
          nextWrong.add(question.id);
        }
      }
      return {
        ...prev,
        attempts: {
          ...prev.attempts,
          [question.id]: {
            questionId: question.id,
            selectedIndex,
            isCorrect,
            timestamp: Date.now(),
          },
        },
        wrongBook: Array.from(nextWrong),
        studyStreak: updateStreak(prev.studyStreak),
        totalQuestionsAnsweredCount: prev.totalQuestionsAnsweredCount + 1,
      };
    });
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((id) => id !== questionId) : [...prev.bookmarks, questionId],
      };
    });
  };

  const handleSaveSimulado = (result: SimuladoResult) => {
    setProgress((prev) => ({
      ...prev,
      simuladoHistory: [result, ...prev.simuladoHistory],
      studyStreak: updateStreak(prev.studyStreak),
    }));
  };

  const handleRateCard = (cardId: string, rating: Sm2Rating) => {
    setProgress((prev) => ({
      ...prev,
      flashcards: {
        ...prev.flashcards,
        [cardId]: calculateSm2(prev.flashcards[cardId], rating),
      },
      studyStreak: updateStreak(prev.studyStreak),
    }));
  };

  const handleUpdateTopicStatus = (topicId: TopicId, status: TopicMasteryStatus) => {
    setProgress((prev) => ({
      ...prev,
      topicStatus: {
        ...prev.topicStatus,
        [topicId]: status,
      },
      studyStreak: updateStreak(prev.studyStreak),
    }));
  };

  const handleNavigate = (
    tab: string,
    payload?: { topicId?: TopicId; subject?: SubjectId; onlyWrong?: boolean },
  ) => {
    const target = tab as TabId;
    if (target === 'teoria' && payload?.topicId) {
      setSelectedTopicId(payload.topicId);
    }
    if (target === 'questoes') {
      setBankFilter({
        subject: payload?.subject ?? 'all',
        topic: payload?.topicId ?? 'all',
        onlyWrong: payload?.onlyWrong ?? false,
      });
    }
    setActiveTab(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `avancati-limeira-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup do progresso exportado com sucesso!');
  };

  const handleImportProgress = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<UserProgress>;
        const defaults = createDefaultProgress();
        setProgress({
          ...defaults,
          ...parsed,
          topicStatus: { ...defaults.topicStatus, ...(parsed.topicStatus || {}) },
        });
        showToast('Progresso restaurado a partir do backup!');
      } catch {
        showToast('Arquivo de backup inválido. Verifique o JSON selecionado.');
      }
    };
    reader.readAsText(file);
  };

  const navItems: { id: TabId; label: string; shortLabel: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'dashboard', label: 'Painel', shortLabel: 'Painel', icon: LayoutDashboard },
    { id: 'teoria', label: 'Apostila (18)', shortLabel: 'Apostila', icon: BookOpen },
    { id: 'simulados', label: 'Simulados', shortLabel: 'Simulados', icon: ClipboardList },
    { id: 'questoes', label: `Questões (${ALL_QUESTIONS.length})`, shortLabel: 'Questões', icon: HelpCircle },
    { id: 'flashcards', label: 'Flashcards', shortLabel: 'Cards', icon: Layers, badge: dueFlashcardsCount },
    { id: 'lab', label: 'Lab & Cola', shortLabel: 'Lab', icon: Terminal },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 text-slate-900 transition-colors lg:pb-10 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-indigo-700 font-mono text-sm font-extrabold text-white shadow-sm">
              TI
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5 text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                <span>AvançaTI</span>
                <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">LIMEIRA</span>
              </div>
              <div className="hidden whitespace-nowrap text-[11px] font-medium text-slate-500 xl:block dark:text-slate-400">
                Suporte em Informática • Avança SP
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 xl:gap-1 lg:flex" aria-label="Navegação Principal">
            {navItems.map(({ id, label, shortLabel, icon: Icon, badge }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigate(id)}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-bold transition xl:px-3 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="xl:hidden">{shortLabel}</span>
                  <span className="hidden xl:inline">{label}</span>
                  {badge !== undefined && badge > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-extrabold ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Tools */}
          <div className="flex items-center gap-2">
            <PomodoroTimer />
            <button
              type="button"
              onClick={() =>
                setProgress((prev) => ({
                  ...prev,
                  theme: prev.theme === 'dark' ? 'light' : 'dark',
                }))
              }
              title={progress.theme === 'dark' ? 'Ativar Modo Claro' : 'Ativar Modo Escuro'}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {progress.theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Toast Feedback */}
      {toast && (
        <div className="no-print fixed right-4 bottom-20 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-lg lg:bottom-6 dark:bg-indigo-600">
          {toast}
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            questions={ALL_QUESTIONS}
            flashcardCount={FLASHCARDS.length}
            dueFlashcardsCount={dueFlashcardsCount}
            progress={progress}
            onNavigate={handleNavigate}
            onUpdateTopicStatus={handleUpdateTopicStatus}
            onExportProgress={handleExportProgress}
            onImportProgress={handleImportProgress}
          />
        )}

        {activeTab === 'teoria' && (
          <StudyGuideView
            questions={ALL_QUESTIONS}
            selectedTopicId={selectedTopicId}
            topicStatus={progress.topicStatus}
            onSelectTopic={(id) => {
              setSelectedTopicId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdateTopicStatus={handleUpdateTopicStatus}
            onPracticeTopic={(topicId) => handleNavigate('questoes', { topicId })}
          />
        )}

        {activeTab === 'simulados' && (
          <SimuladosView
            questions={ALL_QUESTIONS}
            history={progress.simuladoHistory}
            bookmarks={progress.bookmarks}
            onRecordAnswer={handleRecordAnswer}
            onSaveSimulado={handleSaveSimulado}
            onToggleBookmark={handleToggleBookmark}
            onOpenTopicGuide={(topicId) => handleNavigate('teoria', { topicId })}
          />
        )}

        {activeTab === 'questoes' && (
          <QuestionBankView
            questions={ALL_QUESTIONS}
            progress={progress}
            initialSubject={bankFilter.subject}
            initialTopic={bankFilter.topic}
            initialOnlyWrong={bankFilter.onlyWrong}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
            onOpenTopicGuide={(topicId) => handleNavigate('teoria', { topicId })}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            cards={FLASHCARDS}
            cardStates={progress.flashcards}
            onRateCard={handleRateCard}
          />
        )}

        {activeTab === 'lab' && <LabView />}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="no-print fixed right-0 bottom-0 left-0 z-30 grid grid-cols-6 border-t border-slate-200 bg-white/95 px-1 py-1.5 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-900/95"
        aria-label="Navegação Mobile"
      >
        {navItems.map(({ id, shortLabel, icon: Icon, badge }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavigate(id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-[10px] font-bold transition ${
                active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{shortLabel}</span>
              {badge !== undefined && badge > 0 && (
                <span className="absolute top-0.5 right-2 h-2 w-2 rounded-full bg-amber-500" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
