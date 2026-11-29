import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';

export function PomodoroTimer() {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          const nextMode = mode === 'focus' ? 'break' : 'focus';
          setMode(nextMode);
          return nextMode === 'focus' ? 25 * 60 : 5 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const toggleMode = () => {
    const next = mode === 'focus' ? 'break' : 'focus';
    setMode(next);
    setRunning(false);
    setSecondsLeft(next === 'focus' ? 25 * 60 : 5 * 60);
  };

  return (
    <div className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-700 md:flex dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
      <button
        type="button"
        onClick={toggleMode}
        title="Alternar Foco (25m) / Pausa (5m)"
        className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
          mode === 'focus'
            ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300'
            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
        }`}
      >
        <Timer className="h-3 w-3" />
        {mode === 'focus' ? 'Foco' : 'Pausa'}
      </button>
      <span className="font-mono text-xs font-bold tabular-nums">
        {mins}:{secs}
      </span>
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        title={running ? 'Pausar Pomodoro' : 'Iniciar Pomodoro'}
        className="rounded-md p-1 hover:bg-slate-200 dark:hover:bg-slate-700"
      >
        {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>
      <button
        type="button"
        onClick={() => {
          setRunning(false);
          setSecondsLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
        }}
        title="Resetar Pomodoro"
        className="rounded-md p-1 hover:bg-slate-200 dark:hover:bg-slate-700"
      >
        <RotateCcw className="h-3 w-3" />
      </button>
    </div>
  );
}
