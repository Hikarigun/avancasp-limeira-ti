export type SubjectId = 'portugues' | 'matematica' | 'nocoes_info' | 'especificos';

export type TopicId =
  | 'lp-interpretacao'
  | 'lp-morfologia'
  | 'lp-sintaxe-crase'
  | 'lp-ortografia-redacao'
  | 'mat-aritmetica'
  | 'mat-mmc-media-juros'
  | 'mat-algebra-geometria'
  | 'mat-logica'
  | 'inf-office'
  | 'inf-windows-web'
  | 'esp-arquitetura-hw'
  | 'esp-manutencao-perifericos'
  | 'esp-so-windows'
  | 'esp-linux-licencas'
  | 'esp-redes-protocolos'
  | 'esp-ip-cidr-cabeamento'
  | 'esp-seguranca-itil-lgpd'
  | 'esp-bd-sql-prog';

export interface QuestionPassage {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  source?: string;
}

export type QuestionDiagramType =
  | 'star-topology'
  | 'charge-planeta'
  | 'linear-graph'
  | 'hexagon-angle'
  | 'cartaz-pe'
  | 'planos-internet-table'
  | 'osi-layers'
  | 'bus-topology'
  | 'ring-topology'
  | 'mesh-topology';

export interface Question {
  id: string;
  examId: string;
  examName: string;
  year: number;
  number: number;
  isOfficial: boolean;
  subject: SubjectId;
  topic: TopicId;
  difficulty: 'basico' | 'intermediario' | 'avancado';
  passageId?: string;
  codeBlock?: {
    language: string;
    code: string;
  };
  diagram?: QuestionDiagramType;
  statement: string;
  options: [string, string, string, string, string];
  correctIndex: number; // 0..4, or -1 if officially annulled (X)
  annulled?: boolean;
  annulledReason?: string;
  explanation: string;
  tags: string[];
}

export interface ExamMeta {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  year: number;
  isOfficial: boolean;
  durationMinutes: number;
  questionCount: number;
  description: string;
  highlightNote?: string;
  badge: string;
}

export interface StudySection {
  title: string;
  body: string;
  code?: { label: string; content: string };
  table?: { headers: string[]; rows: string[][] };
  callout?: {
    type: 'tip' | 'trap' | 'important' | 'mnemonic';
    title: string;
    text: string;
  };
}

export interface StudyModule {
  id: TopicId;
  subject: SubjectId;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  incidence: 'Altíssima' | 'Alta' | 'Média';
  estimatedMinutes: number;
  keyTakeaways: string[];
  avancaSpProfile: string;
  sections: StudySection[];
}

export interface Flashcard {
  id: string;
  subject: SubjectId;
  topic: TopicId;
  front: string;
  back: string;
  hint?: string;
  tags: string[];
}

export interface Sm2CardState {
  repetitions: number;
  interval: number;
  easeFactor: number;
  nextReview: number;
  lastReview: number;
}

export interface QuestionAttempt {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  timestamp: number;
}

export interface SimuladoResult {
  id: string;
  examId: string;
  examTitle: string;
  date: number;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  annulledCount: number;
  percentage: number;
  answers: Record<string, number>;
  bySubject: Record<string, { correct: number; total: number }>;
}

export type TopicMasteryStatus = 'nao_iniciado' | 'estudando' | 'revisado' | 'dominado';

export interface UserProgress {
  attempts: Record<string, QuestionAttempt>;
  wrongBook: string[];
  bookmarks: string[];
  simuladoHistory: SimuladoResult[];
  flashcards: Record<string, Sm2CardState>;
  topicStatus: Record<TopicId, TopicMasteryStatus>;
  studyStreak: {
    count: number;
    lastDate: string;
  };
  totalQuestionsAnsweredCount: number;
  theme: 'light' | 'dark';
}
