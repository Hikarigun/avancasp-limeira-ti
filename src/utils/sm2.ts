import type { Sm2CardState } from '../types';

export type Sm2Rating = 1 | 2 | 3 | 4; // 1=Errei, 2=Difícil, 3=Bom, 4=Fácil

const DAY_MS = 24 * 60 * 60 * 1000;

export function calculateSm2(prev: Sm2CardState | undefined, rating: Sm2Rating): Sm2CardState {
  const now = Date.now();
  const quality = rating === 1 ? 1 : rating === 2 ? 3 : rating === 3 ? 4 : 5;

  let repetitions = prev?.repetitions ?? 0;
  let interval = prev?.interval ?? 0;
  let easeFactor = prev?.easeFactor ?? 2.5;

  if (quality < 3) {
    repetitions = 0;
    interval = 0; // review again in same session (5 min)
  } else {
    if (repetitions === 0) {
      interval = rating === 4 ? 4 : 1;
    } else if (repetitions === 1) {
      interval = rating === 2 ? 3 : rating === 4 ? 8 : 6;
    } else {
      const mult = rating === 2 ? 1.2 : rating === 4 ? easeFactor * 1.3 : easeFactor;
      interval = Math.max(1, Math.round(interval * mult));
    }
    repetitions += 1;
  }

  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

  const nextReview = interval === 0 ? now + 5 * 60 * 1000 : now + interval * DAY_MS;

  return {
    repetitions,
    interval,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReview,
    lastReview: now,
  };
}

export function formatIntervalLabel(rating: Sm2Rating, prev?: Sm2CardState): string {
  const next = calculateSm2(prev, rating);
  if (next.interval === 0) return '5 min';
  if (next.interval === 1) return '1 dia';
  return `${next.interval} dias`;
}
