import { ALL_TOPIC_IDS } from '../data/metadata';
import type { TopicId, TopicMasteryStatus, UserProgress } from '../types';

const STORAGE_KEY = 'avancati_limeira_progress_v1';

export function getTodayStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultProgress(): UserProgress {
  const topicStatus = {} as Record<TopicId, TopicMasteryStatus>;
  for (const id of ALL_TOPIC_IDS) {
    topicStatus[id] = 'nao_iniciado';
  }
  return {
    attempts: {},
    wrongBook: [],
    bookmarks: [],
    simuladoHistory: [],
    flashcards: {},
    topicStatus,
    studyStreak: {
      count: 1,
      lastDate: getTodayStr(),
    },
    totalQuestionsAnsweredCount: 0,
    theme: 'light',
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const defaults = createDefaultProgress();
    return {
      ...defaults,
      ...parsed,
      topicStatus: {
        ...defaults.topicStatus,
        ...(parsed.topicStatus || {}),
      },
      studyStreak: parsed.studyStreak || defaults.studyStreak,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function updateStreak(streak: { count: number; lastDate: string }): { count: number; lastDate: string } {
  const today = getTodayStr();
  if (streak.lastDate === today) return streak;

  const last = new Date(streak.lastDate + 'T00:00:00');
  const now = new Date(today + 'T00:00:00');
  const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { count: streak.count + 1, lastDate: today };
  }
  return { count: 1, lastDate: today };
}
