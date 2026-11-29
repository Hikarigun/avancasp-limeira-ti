import type { ExamMeta, SubjectId, TopicId } from '../types';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  limeiraQuestions: number;
  color: string;
  bgLight: string;
  textLight: string;
  borderLight: string;
  description: string;
}

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  portugues: {
    id: 'portugues',
    name: 'Língua Portuguesa',
    shortName: 'Português',
    limeiraQuestions: 10,
    color: '#2563eb',
    bgLight: 'bg-blue-50 dark:bg-blue-950/40',
    textLight: 'text-blue-700 dark:text-blue-300',
    borderLight: 'border-blue-200 dark:border-blue-800/60',
    description: 'Interpretação de textos, gramática normativa, crase, concordância, colocação pronominal e redação oficial.',
  },
  matematica: {
    id: 'matematica',
    name: 'Matemática e Raciocínio Lógico',
    shortName: 'Mat. & RL',
    limeiraQuestions: 5,
    color: '#7c3aed',
    bgLight: 'bg-violet-50 dark:bg-violet-950/40',
    textLight: 'text-violet-700 dark:text-violet-300',
    borderLight: 'border-violet-200 dark:border-violet-800/60',
    description: 'Porcentagem, razão e proporção, regra de três, MMC/MDC, médias, juros simples, PA/PG, Pitágoras e lógica.',
  },
  nocoes_info: {
    id: 'nocoes_info',
    name: 'Noções de Informática',
    shortName: 'Noções Info',
    limeiraQuestions: 5,
    color: '#0891b2',
    bgLight: 'bg-cyan-50 dark:bg-cyan-950/40',
    textLight: 'text-cyan-700 dark:text-cyan-300',
    borderLight: 'border-cyan-200 dark:border-cyan-800/60',
    description: 'Windows 10/11, pacote Office/LibreOffice (Word, Excel, atalhos e fórmulas), navegadores, e-mail e nuvem.',
  },
  especificos: {
    id: 'especificos',
    name: 'Conhecimentos Específicos (TI)',
    shortName: 'Específicos TI',
    limeiraQuestions: 20,
    color: '#dc2626',
    bgLight: 'bg-rose-50 dark:bg-rose-950/40',
    textLight: 'text-rose-700 dark:text-rose-300',
    borderLight: 'border-rose-200 dark:border-rose-800/60',
    description: 'Hardware, manutenção, Windows/Linux, Redes TCP/IP/OSI, CIDR, cabeamento, segurança, Help Desk/ITIL, SQL e programação.',
  },
};

export const SUBJECT_ORDER: SubjectId[] = ['especificos', 'portugues', 'matematica', 'nocoes_info'];

export interface TopicInfo {
  id: TopicId;
  subject: SubjectId;
  name: string;
  shortName: string;
  weight: 'Altíssima' | 'Alta' | 'Média';
}

export const TOPICS: Record<TopicId, TopicInfo> = {
  'lp-interpretacao': {
    id: 'lp-interpretacao',
    subject: 'portugues',
    name: 'Interpretação, Semântica e Figuras de Linguagem',
    shortName: 'Interpretação & Semântica',
    weight: 'Altíssima',
  },
  'lp-morfologia': {
    id: 'lp-morfologia',
    subject: 'portugues',
    name: 'Morfologia, Classes de Palavras e Flexão Verbal',
    shortName: 'Morfologia & Verbos',
    weight: 'Alta',
  },
  'lp-sintaxe-crase': {
    id: 'lp-sintaxe-crase',
    subject: 'portugues',
    name: 'Crase, Concordância, Colocação Pronominal e Pontuação',
    shortName: 'Crase, Concord. & Sintaxe',
    weight: 'Altíssima',
  },
  'lp-ortografia-redacao': {
    id: 'lp-ortografia-redacao',
    subject: 'portugues',
    name: 'Ortografia Oficial, Porquês e Redação Oficial',
    shortName: 'Ortografia & Redação Oficial',
    weight: 'Alta',
  },
  'mat-aritmetica': {
    id: 'mat-aritmetica',
    subject: 'matematica',
    name: 'Porcentagem, Razão, Regra de Três e Unidades',
    shortName: 'Porcentagem, Razão & Regra 3',
    weight: 'Altíssima',
  },
  'mat-mmc-media-juros': {
    id: 'mat-mmc-media-juros',
    subject: 'matematica',
    name: 'MMC, MDC, Médias e Juros Simples',
    shortName: 'MMC/MDC, Médias & Juros',
    weight: 'Altíssima',
  },
  'mat-algebra-geometria': {
    id: 'mat-algebra-geometria',
    subject: 'matematica',
    name: 'Sistemas, Funções, PA/PG e Geometria (Pitágoras)',
    shortName: 'Álgebra, PA/PG & Geometria',
    weight: 'Alta',
  },
  'mat-logica': {
    id: 'mat-logica',
    subject: 'matematica',
    name: 'Raciocínio Lógico Formal, Proposições e Associação',
    shortName: 'Raciocínio Lógico',
    weight: 'Alta',
  },
  'inf-office': {
    id: 'inf-office',
    subject: 'nocoes_info',
    name: 'Microsoft Office, LibreOffice, Atalhos e Excel',
    shortName: 'Word, Excel & Extensões',
    weight: 'Altíssima',
  },
  'inf-windows-web': {
    id: 'inf-windows-web',
    subject: 'nocoes_info',
    name: 'Windows 10/11 (Usuário), Navegadores e Nuvem',
    shortName: 'Windows, Web & E-mail',
    weight: 'Alta',
  },
  'esp-arquitetura-hw': {
    id: 'esp-arquitetura-hw',
    subject: 'especificos',
    name: 'Arquitetura de Computadores e Hardware',
    shortName: 'Arquitetura & Hardware',
    weight: 'Altíssima',
  },
  'esp-manutencao-perifericos': {
    id: 'esp-manutencao-perifericos',
    subject: 'especificos',
    name: 'Montagem, Manutenção Preventiva/Corretiva e Periféricos',
    shortName: 'Manutenção & Periféricos',
    weight: 'Altíssima',
  },
  'esp-so-windows': {
    id: 'esp-so-windows',
    subject: 'especificos',
    name: 'Sistemas Operacionais, Arquitetura de SO e Windows Admin',
    shortName: 'SO & Windows Server/11',
    weight: 'Altíssima',
  },
  'esp-linux-licencas': {
    id: 'esp-linux-licencas',
    subject: 'especificos',
    name: 'Linux (Shell, Comandos, Partições) e Licenças de Software',
    shortName: 'Linux & Licenças',
    weight: 'Altíssima',
  },
  'esp-redes-protocolos': {
    id: 'esp-redes-protocolos',
    subject: 'especificos',
    name: 'Redes: Modelo OSI, TCP/IP, Protocolos, Portas e Conceitos',
    shortName: 'Redes, OSI & Protocolos',
    weight: 'Altíssima',
  },
  'esp-ip-cidr-cabeamento': {
    id: 'esp-ip-cidr-cabeamento',
    subject: 'especificos',
    name: 'IPv4/IPv6, Sub-redes CIDR, NAT, Cabeamento e Equipamentos',
    shortName: 'IP, CIDR, Cabeamento & Equip.',
    weight: 'Altíssima',
  },
  'esp-seguranca-itil-lgpd': {
    id: 'esp-seguranca-itil-lgpd',
    subject: 'especificos',
    name: 'Segurança da Informação, Backup, Help Desk/ITIL e LGPD',
    shortName: 'Segurança, Backup & ITIL',
    weight: 'Altíssima',
  },
  'esp-bd-sql-prog': {
    id: 'esp-bd-sql-prog',
    subject: 'especificos',
    name: 'Bancos de Dados, SQL, Access e Programação (PHP, C#, .NET)',
    shortName: 'Banco de Dados, SQL & Prog.',
    weight: 'Alta',
  },
};

export const ALL_TOPIC_IDS: TopicId[] = Object.keys(TOPICS) as TopicId[];

export const EXAMS: ExamMeta[] = [
  {
    id: 'fmorato-2025',
    title: 'Câmara de Francisco Morato/SP (01/2025)',
    subtitle: 'Técnico em Informática — Prova Oficial Avança SP',
    organization: 'Instituto Avança São Paulo',
    year: 2025,
    isOfficial: true,
    durationMinutes: 180,
    questionCount: 50,
    description:
      'Prova completa com 50 questões: 10 Língua Portuguesa, 10 Matemática/RL e 30 Conhecimentos Específicos (Hardware, Manutenção, Cabeamento, Topologia, Windows 11, Linux, Segurança, C#, PHP, MySQL e Access).',
    highlightNote: 'A Questão 35 foi oficialmente anulada (X) no gabarito definitivo — incluída com explicação detalhada do motivo.',
    badge: 'Prova Oficial 2025',
  },
  {
    id: 'potim-2025',
    title: 'Prefeitura de Potim/SP (01/2025)',
    subtitle: 'Técnico em Informática — Prova Oficial Avança SP',
    organization: 'Instituto Avança São Paulo',
    year: 2025,
    isOfficial: true,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Prova completa com 40 questões: 10 Língua Portuguesa, 10 Matemática/RL e 20 Conhecimentos Específicos focados em Linux, Redes (SSH, DHCP, DNS, SMTP, OSPF, Switch, Roteador), Wi-Fi, SQL, PHP, C# e SGBDs.',
    badge: 'Prova Oficial 2025',
  },
  {
    id: 'varginha-2025',
    title: 'Prefeitura de Varginha/MG (01/2025)',
    subtitle: 'Técnico em Informática — Prova Oficial Avança SP',
    organization: 'Instituto Avança São Paulo',
    year: 2025,
    isOfficial: true,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Prova mais técnica da banca (40 questões): Arquitetura de Von Neumann, Barramentos, Clock, Kernel Monolítico, NAT, Cálculo CIDR /20, Modelo OSI, CRC, VPN, Stored Procedures, Triggers e PHP OOP.',
    highlightNote: 'As questões 39 e 40 cobram regras clássicas de Estatuto de Servidores (Varginha/MG), úteis também como referência constitucional (Art. 37 CF).',
    badge: 'Prova Oficial 2025',
  },
  {
    id: 'morungaba-2024',
    title: 'Prefeitura de Morungaba/SP (01/2024)',
    subtitle: 'Base Comum Téc. Informática + Noções de Informática — Avança SP',
    organization: 'Instituto Avança São Paulo',
    year: 2024,
    isOfficial: true,
    durationMinutes: 90,
    questionCount: 20,
    description:
      'Bloco oficial completo de Língua Portuguesa (Q01–10) e Matemática/RL (Q11–15) — idênticos à prova de Técnico em Informática de Morungaba 2024 — somados às 5 questões oficiais de Noções de Informática (Q16–20) da mesma banca.',
    highlightNote: 'Excelente treino para o bloco de Noções de Informática (5 questões) previsto no Edital 01/2026 de Limeira/SP.',
    badge: 'Prova Oficial 2024',
  },
  {
    id: 'simulado-limeira-1',
    title: 'Simulado Inédito #1 — Padrão Limeira 01/2026',
    subtitle: 'Grade Oficial Exata: 10 LP · 5 Mat/RL · 5 Noções Info · 20 Específicos',
    organization: 'AvançaTI — Estilo Avança SP',
    year: 2026,
    isOfficial: false,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Simulado inédito calibrado na grade exata do Edital 01/2026 de Limeira/SP: texto crônica, crase, concordância, porcentagem/MDC/lógica, Excel/Word, Hardware, Manutenção, Windows/Linux, Redes, Help Desk/ITIL, Backup e SQL.',
    badge: 'Inédito • Limeira',
  },
  {
    id: 'simulado-limeira-2',
    title: 'Simulado Inédito #2 — Foco Suporte, Redes & Segurança',
    subtitle: 'Grade Oficial Exata: 10 LP · 5 Mat/RL · 5 Noções Info · 20 Específicos',
    organization: 'AvançaTI — Estilo Avança SP',
    year: 2026,
    isOfficial: false,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Segundo simulado inédito focado nas rotinas reais do Técnico de Suporte em Informática: diagnósticos de hardware, RAID, Active Directory, comandos Linux/CMD, CIDR, Wi-Fi WPA3, cabeamento T568A/B, LGPD, ITIL v4 e PHP/SQL.',
    badge: 'Inédito • Suporte',
  },
  {
    id: 'simulado-limeira-3',
    title: 'Simulado Inédito #3 — Desafio Final (Nível Varginha + Limeira)',
    subtitle: 'Grade Oficial Exata: 10 LP · 5 Mat/RL · 5 Noções Info · 20 Específicos',
    organization: 'AvançaTI — Estilo Avança SP',
    year: 2026,
    isOfficial: false,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Simulado de reta final com nível intermediário-avançado para blindar contra pegadinhas da Avança SP: arquitetura Von Neumann, kernel, sub-redes, OSPF/NAT/CRC, triggers/stored procedures, lógica proposicional e sintaxe.',
    badge: 'Inédito • Desafio',
  },
];

export const LIMEIRA_CONCURSO_INFO = {
  orgao: 'Prefeitura Municipal de Limeira/SP',
  edital: 'Concurso Público — Edital nº 01/2026',
  banca: 'Instituto Avança São Paulo (Avança SP)',
  cargo: 'Técnico de Suporte em Informática',
  vagas: '4 vagas imediatas + Cadastro de Reserva (CR)',
  salario: 'R$ 3.418,00',
  cargaHoraria: '40 horas semanais',
  escolaridade: 'Ensino Médio Completo + Curso Técnico na área de Informática',
  duracaoProva: '3 horas (180 minutos)',
  totalQuestoes: 40,
  alternativas: 5,
  distribuicao: [
    { subject: 'portugues' as SubjectId, count: 10, pct: 25 },
    { subject: 'matematica' as SubjectId, count: 5, pct: 12.5 },
    { subject: 'nocoes_info' as SubjectId, count: 5, pct: 12.5 },
    { subject: 'especificos' as SubjectId, count: 20, pct: 50 },
  ],
};
