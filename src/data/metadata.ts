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
    description:
      'Interpretação de textos, sinônimos/antônimos, sentido próprio e figurado, pontuação, ortografia, classes de palavras, concordância, regência, colocação pronominal e crase.',
  },
  matematica: {
    id: 'matematica',
    name: 'Matemática e Raciocínio Lógico',
    shortName: 'Mat. & RL',
    limeiraQuestions: 10,
    color: '#7c3aed',
    bgLight: 'bg-violet-50 dark:bg-violet-950/40',
    textLight: 'text-violet-700 dark:text-violet-300',
    borderLight: 'border-violet-200 dark:border-violet-800/60',
    description:
      'Números reais, MMC/MDC, razão e proporção, porcentagem, regra de três, médias, juros simples, sistemas 1º grau, tabelas/gráficos, geometria/Pitágoras, sequências e lógica.',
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
    description:
      'Hardware e lógica digital, Windows/Linux/Office/Web, Redes OSI/TCP-IP/Wi-Fi, Segurança/Virtualização/LGPD, Programação (.NET/C#/PHP/Java/JS/Git), Banco de Dados (MER/SQL) e Suporte/ITIL/Ética.',
  },
};

export const SUBJECT_ORDER: SubjectId[] = ['especificos', 'portugues', 'matematica'];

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
    name: 'Interpretação, Semântica e Sentido Próprio/Figurado',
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
    name: 'Crase, Concordância, Regência, Colocação e Pontuação',
    shortName: 'Crase, Concord. & Sintaxe',
    weight: 'Altíssima',
  },
  'lp-ortografia-redacao': {
    id: 'lp-ortografia-redacao',
    subject: 'portugues',
    name: 'Ortografia Oficial, Porquês e Coesão Textual',
    shortName: 'Ortografia & Porquês',
    weight: 'Alta',
  },
  'mat-aritmetica': {
    id: 'mat-aritmetica',
    subject: 'matematica',
    name: 'Porcentagem, Razão, Regra de Três e Sistemas de Medidas',
    shortName: 'Porcentagem, Razão & Regra 3',
    weight: 'Altíssima',
  },
  'mat-mmc-media-juros': {
    id: 'mat-mmc-media-juros',
    subject: 'matematica',
    name: 'MMC, MDC, Médias (Simples/Ponderada) e Juros Simples',
    shortName: 'MMC/MDC, Médias & Juros',
    weight: 'Altíssima',
  },
  'mat-algebra-geometria': {
    id: 'mat-algebra-geometria',
    subject: 'matematica',
    name: 'Sistemas 1º Grau, Gráficos, Sequências e Geometria (Pitágoras)',
    shortName: 'Álgebra, Sequências & Geom.',
    weight: 'Altíssima',
  },
  'mat-logica': {
    id: 'mat-logica',
    subject: 'matematica',
    name: 'Estruturas Lógicas, Argumentação, Diagramas e Relações',
    shortName: 'Raciocínio Lógico',
    weight: 'Altíssima',
  },
  'esp-arquitetura-hw': {
    id: 'esp-arquitetura-hw',
    subject: 'especificos',
    name: 'Hardware, Arquitetura de Computadores e Lógica Digital',
    shortName: 'Hardware & Lógica Digital',
    weight: 'Altíssima',
  },
  'esp-manutencao-perifericos': {
    id: 'esp-manutencao-perifericos',
    subject: 'especificos',
    name: 'Montagem, Manutenção, Periféricos e Diagnóstico',
    shortName: 'Manutenção & Periféricos',
    weight: 'Altíssima',
  },
  'esp-so-windows': {
    id: 'esp-so-windows',
    subject: 'especificos',
    name: 'Sistemas Operacionais, Arquitetura de SO e Windows Admin',
    shortName: 'SO & Windows Admin',
    weight: 'Altíssima',
  },
  'esp-linux-licencas': {
    id: 'esp-linux-licencas',
    subject: 'especificos',
    name: 'Linux (Shell, Permissões, Discos) e Licenciamento de Softwares',
    shortName: 'Linux & Licenças',
    weight: 'Altíssima',
  },
  'inf-office': {
    id: 'inf-office',
    subject: 'especificos',
    name: 'Ferramentas de Produtividade (MS Office e LibreOffice)',
    shortName: 'Office & LibreOffice',
    weight: 'Alta',
  },
  'inf-windows-web': {
    id: 'inf-windows-web',
    subject: 'especificos',
    name: 'Navegação Web, Navegadores, E-mail e Rotinas Windows',
    shortName: 'Navegadores, E-mail & Web',
    weight: 'Alta',
  },
  'esp-redes-protocolos': {
    id: 'esp-redes-protocolos',
    subject: 'especificos',
    name: 'Redes: Modelos OSI/TCP-IP, Protocolos, Portas e LAN/Intranet/Extranet',
    shortName: 'Redes, OSI & Protocolos',
    weight: 'Altíssima',
  },
  'esp-ip-cidr-cabeamento': {
    id: 'esp-ip-cidr-cabeamento',
    subject: 'especificos',
    name: 'IPv4/CIDR, NAT, Elementos Ativos, Wi-Fi e Cabeamento',
    shortName: 'IP, CIDR, Wi-Fi & Equip.',
    weight: 'Altíssima',
  },
  'esp-seguranca-itil-lgpd': {
    id: 'esp-seguranca-itil-lgpd',
    subject: 'especificos',
    name: 'Segurança, Backup, Virtualização, LGPD, ITIL/Suporte e Ética',
    shortName: 'Segurança, Virt., ITIL & LGPD',
    weight: 'Altíssima',
  },
  'esp-bd-sql-prog': {
    id: 'esp-bd-sql-prog',
    subject: 'especificos',
    name: 'Programação (.NET/C#/PHP/Java/JS, Estruturas, Git) e BD (MER/SQL)',
    shortName: 'Prog., Git & Banco de Dados',
    weight: 'Altíssima',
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
    highlightNote:
      'A Questão 35 foi oficialmente anulada (X) no gabarito definitivo — incluída com explicação detalhada do motivo.',
    badge: 'Prova Oficial 2025',
  },
  {
    id: 'potim-2025',
    title: 'Prefeitura de Potim/SP (01/2025)',
    subtitle: 'Técnico em Informática — Prova Oficial Avança SP (Mesma grade 10/10/20!)',
    organization: 'Instituto Avança São Paulo',
    year: 2025,
    isOfficial: true,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Prova completa com a MESMA grade exata de Limeira (10 LP + 10 Mat/RL + 20 Específicos): Linux, Redes (SSH, DHCP, DNS, SMTP, OSPF, Switch, Roteador), Wi-Fi, SQL, PHP, C# e SGBDs.',
    badge: 'Prova Oficial 2025',
  },
  {
    id: 'varginha-2025',
    title: 'Prefeitura de Varginha/MG (01/2025)',
    subtitle: 'Técnico em Informática — Prova Oficial Avança SP (Grade 10/10/20!)',
    organization: 'Instituto Avança São Paulo',
    year: 2025,
    isOfficial: true,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Prova mais técnica da banca (10 LP + 10 Mat/RL + 20 Específicos): Von Neumann, Barramentos, Clock, Kernel Monolítico, NAT, Cálculo CIDR /20, Modelo OSI, CRC, VPN, Stored Procedures, Triggers e PHP OOP.',
    highlightNote:
      'As questões 39 e 40 cobram regras clássicas de Estatuto de Servidores (Varginha/MG), úteis também como referência constitucional (Art. 37 CF).',
    badge: 'Prova Oficial 2025',
  },
  {
    id: 'morungaba-2024',
    title: 'Prefeitura de Morungaba/SP (01/2024)',
    subtitle: 'Base Comum Téc. Informática + Software/Office/Web — Avança SP',
    organization: 'Instituto Avança São Paulo',
    year: 2024,
    isOfficial: true,
    durationMinutes: 90,
    questionCount: 20,
    description:
      'Bloco oficial completo de Língua Portuguesa (Q01–10) e Matemática/RL (Q11–15) — idênticos à prova de Técnico em Informática de Morungaba 2024 — somados a 5 questões oficiais de Windows, FTP, Word e Excel (Q16–20), temas previstos nos Específicos de Limeira.',
    badge: 'Prova Oficial 2024',
  },
  {
    id: 'simulado-limeira-1',
    title: 'Simulado Inédito #1 — Edital Oficial Limeira 01/2026',
    subtitle: 'Grade Oficial Exata (Pág. 30): 10 LP · 10 Mat/RL · 20 Específicos',
    organization: 'AvançaTI — Estilo Avança SP',
    year: 2026,
    isOfficial: false,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Simulado inédito 100% fiel ao Edital 01/2026 de Limeira (10 LP, 10 Mat/RL com sequências e lógica, e 20 Específicos cobrindo Hardware, Lógica Digital, Windows/Linux/Office, Redes, Segurança/Virtualização/LGPD, Programação/Git, MER/SQL e Help Desk/ITIL/Ética).',
    badge: 'Inédito • 10/10/20',
  },
  {
    id: 'simulado-limeira-2',
    title: 'Simulado Inédito #2 — Foco Suporte, Redes & Sistemas',
    subtitle: 'Grade Oficial Exata (Pág. 30): 10 LP · 10 Mat/RL · 20 Específicos',
    organization: 'AvançaTI — Estilo Avança SP',
    year: 2026,
    isOfficial: false,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Segundo simulado inédito na grade 10/10/20 com foco forte na prática do Técnico de Suporte: manutenção/diagnóstico, RAID, Windows/AD, Linux CLI, Office/LibreOffice, cabeamento/Wi-Fi/CIDR, Virtualização, Backup 3-2-1, LGPD, ITIL, PostgreSQL, JavaScript/PHP e Git.',
    badge: 'Inédito • Suporte',
  },
  {
    id: 'simulado-limeira-3',
    title: 'Simulado Inédito #3 — Desafio Final (Nível Varginha + Limeira)',
    subtitle: 'Grade Oficial Exata (Pág. 30): 10 LP · 10 Mat/RL · 20 Específicos',
    organization: 'AvançaTI — Estilo Avança SP',
    year: 2026,
    isOfficial: false,
    durationMinutes: 180,
    questionCount: 40,
    description:
      'Simulado de reta final nível intermediário-avançado na grade exata 10/10/20: Lógica Digital/Álgebra Booleana, Von Neumann, Kernel, OSI/CIDR/NAT/OSPF/CRC, Virtualização/Criptografia/LGPD, Estruturas de Dados (Pilha/Fila), Java/C#/PHP/Git, MER/Normalização/Triggers e Ética.',
    badge: 'Inédito • Desafio',
  },
];

export const LIMEIRA_CONCURSO_INFO = {
  orgao: 'Prefeitura Municipal de Limeira/SP',
  edital: 'Concurso Público — Edital nº 01/2026',
  banca: 'Instituto Avança São Paulo (Avança SP)',
  cargo: 'Técnico de Suporte em Informática',
  vagas: '4 vagas imediatas + Cadastro de Reserva (CR)',
  salario: 'R$ 3.418,00 + Benefícios (VA até R$ 715)',
  cargaHoraria: '40 horas semanais',
  escolaridade: 'Ensino Médio + Curso Técnico na Área + 6 meses de experiência',
  dataProva: '06/12/2026 às 09h00 (Período 1 — Manhã)',
  notaMinima: 'Nota ≥ 5,0 (mínimo 20 acertos de 40 • 0,25 pt/questão)',
  duracaoProva: '3 horas (180 minutos)',
  totalQuestoes: 40,
  alternativas: 5,
  distribuicao: [
    { subject: 'portugues' as SubjectId, count: 10, pct: 25 },
    { subject: 'matematica' as SubjectId, count: 10, pct: 25 },
    { subject: 'especificos' as SubjectId, count: 20, pct: 50 },
  ],
};
