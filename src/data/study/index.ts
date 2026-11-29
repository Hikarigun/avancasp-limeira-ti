import type { StudyModule } from '../../types';
import { STUDY_MODULES_ESPECIFICOS } from './study-especificos';
import { STUDY_MODULES_GERAIS } from './study-lp-mat-inf';

export const STUDY_MODULES: StudyModule[] = [...STUDY_MODULES_GERAIS, ...STUDY_MODULES_ESPECIFICOS].sort(
  (a, b) => a.order - b.order,
);
