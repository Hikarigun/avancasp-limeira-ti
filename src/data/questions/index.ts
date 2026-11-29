import type { Question } from '../../types';
import { EXTRAS_LIMEIRA } from './extras-limeira';
import { OFFICIAL_FMORATO_2025 } from './official-fmorato-2025';
import { OFFICIAL_MORUNGABA_2024 } from './official-morungaba-2024';
import { OFFICIAL_POTIM_2025 } from './official-potim-2025';
import { OFFICIAL_VARGINHA_2025 } from './official-varginha-2025';
import { SIMULADO_LIMEIRA_1 } from './simulado-limeira-1';
import { SIMULADO_LIMEIRA_2 } from './simulado-limeira-2';
import { SIMULADO_LIMEIRA_3 } from './simulado-limeira-3';

export const ALL_QUESTIONS: Question[] = [
  ...OFFICIAL_FMORATO_2025,
  ...OFFICIAL_POTIM_2025,
  ...OFFICIAL_VARGINHA_2025,
  ...OFFICIAL_MORUNGABA_2024,
  ...SIMULADO_LIMEIRA_1,
  ...SIMULADO_LIMEIRA_2,
  ...SIMULADO_LIMEIRA_3,
  ...EXTRAS_LIMEIRA,
];
