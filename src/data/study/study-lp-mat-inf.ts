import type { StudyModule } from '../../types';

export const STUDY_MODULES_GERAIS: StudyModule[] = [
  // =========================================================================
  // LÍNGUA PORTUGUESA (Módulos 1 a 4)
  // =========================================================================
  {
    id: 'lp-interpretacao',
    subject: 'portugues',
    order: 1,
    title: 'Interpretação de Textos, Semântica e Figuras de Linguagem',
    shortTitle: 'Interpretação & Semântica',
    subtitle: 'Como a Avança SP cobra leitura de crônicas, charges, sinônimos contextuais, ambiguidade e figuras de linguagem.',
    incidence: 'Altíssima',
    estimatedMinutes: 35,
    avancaSpProfile:
      'Em 100% das provas analisadas (Francisco Morato, Potim, Varginha e Morungaba), a prova abre com uma crônica ou reportagem seguida de 3 a 7 questões diretas de compreensão, sinonímia contextual e figuras de linguagem — além de uma questão com charge ou cartaz publicitário.',
    keyTakeaways: [
      'Compreensão = o que está explícito no texto; Interpretação = conclusão logicamente sustentada sem extrapolar.',
      'Denotação (D de Dicionário) = sentido literal; Conotação (C de Criativo) = sentido figurado.',
      'Figuras queridinhas da banca: Metáfora, Prosopopeia (Personificação), Antítese, Metonímia, Pleonasmo e Hipérbato.',
      'Ambiguidade ocorre muito com o pronome relativo "que" ou possessivo "seu/sua" podendo retomar dois antecedentes.',
    ],
    sections: [
      {
        title: '1. Compreensão vs. Interpretação no Estilo Avança SP',
        body: `A banca Avança SP evita interpretações filosóficas obscuras e prefere verificar se o candidato leu com atenção cada parágrafo.

• Identifique o foco narrativo: 1ª pessoa ("minha infância", "salivei" — como em Francisco Morato e Potim) versus 3ª pessoa expositiva/argumentativa (como em Varginha, "Saudade do televizinho").
• Cuidado com os 3 erros clássicos das alternativas incorretas:
  1) Extrapolação: afirma algo que vai além do que o texto disse (ex.: dizer que o AVC de Da Vinci causou sua procrastinação — erro cobrado em Morungaba 2024!).
  2) Redução: toma um exemplo secundário (como o professor citado em um parágrafo de "Entrando pela cozinha") como tema principal do texto inteiro.
  3) Contradição direta: inverte a relação de causa/efeito ou o aumento/diminuição citado no texto.`,
        callout: {
          type: 'tip',
          title: 'Técnica de Ouro na Prova',
          text: 'Em questões de afirmações I, II e III, volte ao parágrafo exato do texto e marque a linha que comprova ou refuta cada item. A Avança SP costuma alterar apenas um detalhe sutil (como "diminuindo" por "aumentando" ou "não está no dicionário" quando o texto diz "ali está").',
        },
      },
      {
        title: '2. Denotação, Conotação e Sinônimos Contextuais',
        body: `A banca adora cobrar o significado de uma palavra destacada dentro da frase — ex.: "perseverando" = persistindo (F. Morato), "imperiosa" = irresistível (Potim), "exótico / graça" = excêntrico / brincadeira (Varginha).

• Sentido Denotativo (próprio/literal): significado objetivo do dicionário. Ex.: "Uma lata existe para conter algo." (Varginha 2025).
• Sentido Conotativo (figurado/metafórico): significado ampliado ou poético dependente do contexto. Ex.: "as flores soluçam no vento, e choram gotas" (Potim 2025).
• Regra para sinônimos: substitua a palavra original pela alternativa na frase inteira e verifique se o sentido global e a classe gramatical permanecem idênticos.`,
      },
      {
        title: '3. Figuras de Linguagem Mais Cobradas pela Avança SP',
        body: 'Domine a tabela comparativa abaixo — várias destas caíram literalmente nas últimas provas da banca:',
        table: {
          headers: ['Figura', 'Conceito Essencial', 'Exemplo (Estilo Avança SP)'],
          rows: [
            ['Metáfora', 'Comparação implícita (sem "como") por semelhança.', '"características que BATEM com o diagnóstico" (Morungaba 2024)'],
            ['Prosopopeia (Personificação)', 'Atribuir ações/sentimentos humanos a seres inanimados.', '"a poesia DIZ mais que a prosa" (F. Morato 2025); "plantas choram" (Potim 2025)'],
            ['Metonímia', 'Substituição por proximidade lógica (autor pela obra, parte pelo todo).', '"Li Machado de Assis"; "Tomou dois copos de água."'],
            ['Antítese', 'Aproximação de palavras/ideias opostas.', '"tão sagrado... tão profano"; "mais ideias em menos palavras."'],
            ['Pleonasmo', 'Repetição enfática (literário) ou redundante (vicioso).', '"Subir para cima"; "Vi com meus próprios olhos."'],
            ['Hipérbato', 'Inversão brusca da ordem direta da frase.', '"Ouviram do Ipiranga as margens plácidas..."'],
            ['Elipse / Zeugma', 'Omissão de termo subentendido (Zeugma = já dito antes).', '"Na sala, apenas dois alunos" (omitiu "havia").'],
            ['Sinestesia', 'Mistura de sentidos físicos (visão, olfato, paladar, audição, tato).', '"Um cheiro doce e colorido invadia a cozinha."'],
          ],
        },
      },
      {
        title: '4. Ambiguidade e Leitura de Charges / Cartazes',
        body: `Ambiguidade é a dupla possibilidade de leitura causada geralmente por má colocação de pronomes ou termos:
• Pronome relativo "que": "Eis aqui a filha da minha vizinha, que é muito inteligente." Quem é inteligente: a filha ou a vizinha? (Caiu em Francisco Morato 2025!). Se fossem gêneros diferentes, "o qual / a qual" desfaz a ambiguidade: "A chave do armário, a qual estava perdida" -> só pode ser "a chave".
• Possessivo "seu/sua": "Pedro encontrou Lucas em sua casa." Casa de Pedro ou de Lucas? Prefira "na casa dele / deste".
• Em charges e cartazes: analise sempre o diálogo entre o texto verbal e a imagem (ironia, crítica social ou comando no modo imperativo, como "Não ande descalço" em Varginha 2025).`,
      },
    ],
  },

  {
    id: 'lp-morfologia',
    subject: 'portugues',
    order: 2,
    title: 'Morfologia, Classes de Palavras e Flexão Verbal',
    shortTitle: 'Morfologia & Verbos',
    subtitle: 'Substantivos, adjetivos (graus), advérbios, preposições, pronomes e verbos irregulares que derrubam candidatos.',
    incidence: 'Alta',
    estimatedMinutes: 40,
    avancaSpProfile:
      'A Avança SP cobra identificação direta de classes gramaticais em frases curtas (adjetivo, pronome, advérbio, preposição), substantivação, sentidos da preposição "de" e conjugação de verbos irregulares derivados no futuro do subjuntivo.',
    keyTakeaways: [
      'Derivação imprópria (substantivação): qualquer palavra precedida de artigo vira substantivo ("o azul" — Varginha 2025).',
      'Pronome relativo "cujo" indica POSSE e nunca aceita artigo depois.',
      'Verbos derivados seguem o primitivo: VER -> vir (revir, previr); VIR -> vier (intervier); PÔR -> puser (depuser, compusermos).',
      '"Segundo" antes de substantivo sem verbo ("segundo biógrafos") é PREPOSIÇÃO acidental; com verbo é conjunção conformativa.',
    ],
    sections: [
      {
        title: '1. Classes de Palavras Essenciais e Pegadinhas',
        body: `• Substantivo: nomeia seres, objetos, sentimentos, ações. Atenção à SUBSTANTIVAÇÃO: um adjetivo precedido de artigo ("o azul", "o bom") passa a exercer papel de substantivo (cobrado em Varginha 2025!).
• Adjetivo: qualifica ou caracteriza o substantivo ("rua vazia", "portas escancaradas" — Potim 2025).
  — Graus do Adjetivo (caiu em Morungaba 2024!):
    * Comparativo: mais ... que (superioridade), tão ... quanto (igualdade), menos ... que (inferioridade).
    * Superlativo RELATIVO: destaca em relação a um grupo -> "o maior procrastinador DA HISTÓRIA" (superlativo relativo de superioridade!).
    * Superlativo ABSOLUTO: sem comparação -> Analítico ("muito inteligente") ou Sintético ("inteligentíssimo").
• Advérbio: palavra INVARIÁVEL que modifica verbo, adjetivo ou outro advérbio (ex.: talvez, apenas, demais, hoje, jamais, só = somente).
• Pronomes: substituem ou acompanham o substantivo.
  — Possessivos: meu, minha, teu, seu, nosso (caiu em Potim 2025: "minha avó").
  — Relativos: que, quem, onde, o qual, cujo (= posse! Caiu em F. Morato 2025).
  — Indefinidos: alguém, ninguém, nada, tudo, algum, vários.`,
      },
      {
        title: '2. Preposições e Valores Semânticos (Foco no "DE" e "SEGUNDO")',
        body: `Preposições essenciais: a, ante, até, após, com, contra, de, desde, em, entre, para, per, perante, por, sem, sob, sobre, trás.
(Em Potim 2025, 4 das 5 alternativas eram preposições — com, contra, até, após — para você achar o único pronome: "minha"!)

Principais sentidos da preposição "de" (caiu em Francisco Morato 2025!):`,
        table: {
          headers: ['Valor Semântico', 'Exemplo'],
          rows: [
            ['Assunto', 'Estamos falando DE astronomia.'],
            ['Causa', 'Estava morrendo DE rir / chorando DE dor.'],
            ['Meio / Instrumento', 'Vim para cá DE patinete / viajou DE trem.'],
            ['Origem / Procedência', 'Meus primos virão DE uma bela fazenda.'],
            ['Posse', 'O servidor DE Limeira está online.'],
            ['Matéria', 'Cabo DE cobre / mesa DE madeira.'],
          ],
        },
        callout: {
          type: 'trap',
          title: 'Pegadinha de Morungaba 2024: "segundo"',
          text: 'Em "segundo biógrafos, ele alternava cochilos", NÃO há verbo ligado a "segundo" — logo, "segundo" atua como PREPOSIÇÃO acidental (equivale a "conforme"). Só será conjunção se introduzir uma oração com verbo ("segundo afirmam os biógrafos").',
        },
      },
      {
        title: '3. Verbos Irregulares no Futuro do Subjuntivo (Campeão de Erros!)',
        body: 'A Avança SP ama testar verbos derivados de VER, VIR, PÔR e TER no futuro do subjuntivo ("Quando..." / "Se..."). Decore esta tabela:',
        table: {
          headers: ['Verbo Primitivo', 'Futuro do Subjuntivo', 'Derivados Corretos', 'Erro Comum (NÃO marque!)'],
          rows: [
            ['VER', 'quando eu VIR / eles VIREM', 'se ela REVIR / quando eles PREVIREM', 'se ela rever / preverem ❌'],
            ['VIR', 'quando eu VIER / eles VIEREM', 'quando você VIER / se ele INTERVIER', 'quando você vir à escola ❌'],
            ['PÔR', 'se eu PUSER / nós PUSERMOS', 'se você DEPUSER / se nós COMPUSERMOS', 'se nós compormos ❌'],
            ['TER', 'se eu TIVER / nós TIVERMOS', 'se ele MANTIVER / se eles RETIVEREM', 'se ele manter ❌'],
          ],
        },
      },
    ],
  },

  {
    id: 'lp-sintaxe-crase',
    subject: 'portugues',
    order: 3,
    title: 'Crase, Concordância, Colocação Pronominal e Pontuação',
    shortTitle: 'Crase, Concord. & Sintaxe',
    subtitle: 'O quarteto de ouro da gramática da Avança SP — presente em todas as provas de 2024 e 2025.',
    incidence: 'Altíssima',
    estimatedMinutes: 45,
    avancaSpProfile:
      'Praticamente GARANTIDO na prova de Limeira: Crase caiu em Morungaba, Potim e Varginha; Colocação Pronominal caiu em Potim e Varginha; Concordância Verbal caiu em Morungaba e Potim; Pontuação caiu em Morungaba, Potim e Varginha!',
    keyTakeaways: [
      'Crase = preposição "a" + artigo "a(s)" (ou "a" inicial de aquele/aquela/aquilo). Teste prático: troque por palavra masculina -> se virar "ao", TEM crase!',
      'Crase PROIBIDA: antes de verbo, palavra masculina, pronomes (exceto possessivo fem. sing. que é facultativo), "a" singular antes de plural.',
      'Palavras atrativas (NÃO, NUNCA, JAMAIS, NINGUÉM, NADA, QUE, SE, QUANDO) exigem PRÓCLISE obrigatória!',
      'NUNCA use ênclise em verbos no futuro do presente/pretérito ("aumentaria-se" ❌) nem comece frase com pronome átono ("Se ligue" ❌).',
      'HAVER (existir) e FAZER (tempo decorrido) são impessoais -> ficam sempre no SINGULAR ("haja indícios", "faz muitos anos").',
    ],
    sections: [
      {
        title: '1. Manual Definitivo da Crase',
        body: `A crase é a fusão da preposição "a" (exigida por um verbo ou nome) com o artigo feminino "a(s)" ou com o "a" de aquele(s), aquela(s), aquilo.`,
        table: {
          headers: ['Categoria', 'Quando Ocorre', 'Exemplos de Prova'],
          rows: [
            ['OBRIGATÓRIA', 'Preposição "a" + substantivo feminino definido; locuções adverbiais/prepositivas/conjuntivas femininas; horas exatas; "àquele(a)" quando o termo pede "a".', '"obedeceram à ordem"; "garantem coesão à escrita"; "às pressas"; "àquela hora da noite"; "às 14h".'],
            ['PROIBIDA', 'Antes de verbo; antes de palavra masculina; antes de pronome indefinido/demonstrativo (essa/esta/alguém); "a" singular + plural; palavras repetidas.', '"levaram a alterar"; "a lugares"; "a seu pai"; "a essa cidade"; "a diversas associações"; "a todo vapor"; "frente a frente".'],
            ['FACULTATIVA', '1) Antes de nome próprio feminino; 2) Antes de pronome possessivo feminino singular; 3) Depois da preposição "até".', '"agradeceu a/à Paula"; "lembranças a/à sua mãe"; "foi até a/à porta".'],
          ],
        },
        callout: {
          type: 'mnemonic',
          title: 'Macete de Ouro da Crase Facultativa: "ATÉ SUA MARIA"',
          text: 'Só há 3 casos de crase facultativa em concursos: depois de ATÉ, antes de pronome possessivo feminino singular (SUA/MINHA/TUA) e antes de nome próprio feminino (MARIA/PAULA). Caiu literalmente em Morungaba 2024!',
        },
      },
      {
        title: '2. Colocação Pronominal (Próclise, Ênclise e Mesóclise)',
        body: `• PRÓCLISE (pronome ANTES do verbo — ex.: "Nada se compra", "Ela jamais me perdoaria"): OBRIGATÓRIA quando houver palavra atrativa sem pausa (vírgula):
  1) Palavras negativas: não, nunca, jamais, nada, ninguém, nem.
  2) Advérbios sem vírgula: sempre, já, ainda, talvez, aqui, hoje.
  3) Pronomes relativos (que, qual, onde, cujo), indefinidos (tudo, alguém, ninguém) e interrogativos (quem, qual).
  4) Conjunções subordinativas (quando, se, porque, embora, conforme).

• ÊNCLISE (pronome DEPOIS do verbo — ex.: "Ligue-se", "Os convidados presentearam-me"):
  — Obrigatória no início de oração (NUNCA inicie frase com pronome oblíquo átono: "Me empresta" / "Se ligue" ❌!).
  — PROIBIDA com verbos no Futuro do Presente ("farei-o" ❌) ou Futuro do Pretérito ("aumentaria-se" ❌ — caiu em Potim 2025!). Use próclise (se houver atrativo) ou mesóclise ("aumentar-se-ia").`,
      },
      {
        title: '3. Concordância Verbal (Casos Favoritos da Avança SP)',
        body: `• Verbo HAVER no sentido de existir/ocorrer: IMPESSOAL -> sempre na 3ª pessoa do singular ("Embora não HAJA indícios" — Morungaba 2024; "Deve haver soluções"). Cuidado: o verbo EXISTIR tem sujeito e concorda normalmente ("Existem indícios")!
• Verbo FAZER indicando tempo decorrido ou clima: IMPESSOAL -> sempre no singular ("Já FAZ muitos anos" — Morungaba 2024).
• Verbos TER e VIR no presente do indicativo: singular sem acento ("ele tem / vem"), plural COM acento circunflexo ("muitas pessoas TÊM / vêm").
• Indicação de horas (ser, dar, bater, passar de): concorda com o número da hora! "PASSA de 01h00" (singular! Caiu em Potim 2025!), "Passam de 02h00" (plural).
• "Mais de um / Mais de dois": concorda com o numeral ("Mais de dois mil produtos foram vendidos").
• Partícula "se":
  — Apassivadora (VTD): concorda com o sujeito paciente ("Alugam-se casas" = Casas são alugadas).
  — Índice de indeterminação (VTI / VI / VL): fica SEMPRE no singular ("Precisa-se de técnicos").`,
      },
      {
        title: '4. Pontuação e Orações Reduzidas',
        body: `• REGRA DE OURO DA VÍRGULA: NUNCA separe por vírgula única:
  — Sujeito do Verbo ("O que ela requer de todo mundo, é coragem" ❌ — Varginha 2025!).
  — Verbo do seu Complemento ("O que ela requer, de todo mundo" ❌).
• Quando USAR vírgula / travessão / dois-pontos:
  — Separar APOSTO explicativo ("até 1519, ano de sua morte" — Morungaba 2024).
  — Separar VOCATIVO ("Feche, por favor, os olhos").
  — Introduzir explicação/enumeração: dois-pontos e travessão podem se substituir mutuamente (Potim 2025!).
  — Separar adjunto adverbial deslocado ou oração subordinada adverbial anteposta ("Estudando todos os dias, terá notas mais altas" -> oração reduzida de gerúndio com valor CONDICIONAL = "Se estudar..." — Morungaba 2024!).`,
      },
    ],
  },

  {
    id: 'lp-ortografia-redacao',
    subject: 'portugues',
    order: 4,
    title: 'Ortografia Oficial, Uso dos Porquês e Coesão (Bônus: Redação Oficial)',
    shortTitle: 'Ortografia & Porquês',
    subtitle: 'Grafias oficiais, os 4 porquês, "a fim de" vs "afim", homônimos/parônimos e bônus de Redação Oficial.',
    incidence: 'Alta',
    estimatedMinutes: 30,
    avancaSpProfile:
      'No Edital Oficial de Limeira 01/2026 (pág. 83 — Ensino Médio/Técnico), Língua Portuguesa cobra Ortografia Oficial, Sinônimos/Antônimos, Pontuação, Classes de Palavras, Concordância, Regência, Colocação e Crase (NÃO cobra Redação Oficial — mantida abaixo apenas como bônus da prova de Francisco Morato 2025).',
    keyTakeaways: [
      'A FIM DE (separado, sem crase) = finalidade ("para"); AFIM (junto) = afinidade/semelhança.',
      'Os 4 Porquês: por que (pergunta / pelo qual), por quê (fim de frase), porque (resposta/pois), porquê (substantivo com artigo).',
      'Parônimos campeões: sessão (reunião) / seção (setor) / cessão (ceder); ratificar (confirmar) / retificar (corrigir); mal (≠ bem) / mau (≠ bom).',
      'Bônus F. Morato 2025: Relatório registra fatos/resultados; Ata registra reunião; Ofício é o padrão oficial do MRPR.',
    ],
    sections: [
      {
        title: '1. Os 4 Porquês e "A fim de" vs. "Afim"',
        body: 'Decorando esta tabela você nunca mais erra preenchimento de lacunas como a Questão 06 de Varginha 2025:',
        table: {
          headers: ['Forma', 'Quando Usar', 'Exemplo'],
          rows: [
            ['por que', 'Pergunta direta/indireta ("por qual razão") OU pronome relativo ("pelo qual / pela qual").', '"Por que o servidor caiu?"; "O motivo por que vim."'],
            ['por quê', 'No final de frase ou imediatamente antes de pontuação (., ?, !).', '"O backup falhou por quê?"'],
            ['porque', 'Conjunção causal ou explicativa (= "pois", "já que").', '"Estude, porque a prova se aproxima."'],
            ['porquê', 'Substantivo (= "o motivo"), sempre precedido de artigo/pronome.', '"Não entendi o porquê da falha."'],
            ['a fim de (que)', 'Finalidade (= "para" / "para que"). NUNCA leva crase!', '"Acompanhadas a fim de que aprendam."'],
            ['afim', 'Adjetivo (= semelhante, com afinidade).', '"Áreas afins de TI"; "Ideias afins."'],
          ],
        },
      },
      {
        title: '2. Ortografia Clássica de Concursos (X, SS, SC, XC, Ç)',
        body: `Palavras de altíssima incidência na Avança SP (várias caíram em Potim 2025):
• Com XC: EXCETO, EXCEDENTE, EXCELÊNCIA, EXCESSIVO, EXCEPCIONAL, EXCERTO.
• Com S / SS: ASSIM, CESSÃO (ato de ceder), SESSÃO (reunião/tempo), SEÇÃO/SECÇÃO (setor/divisão), ESCASSEZ, OBSESSÃO, CONCESSÃO, ACESSÍVEL, IMPRESCINDÍVEL (SC!).
• Com Z vs S: ANALISAR, PESQUISAR, PARALISAR, ATUALIZAR, PADRONIZAR, AGILIZAR.
• Com G vs J: PRIVILÉGIO, ESTÁGIO, TRAJETÓRIA, JEITO, REJEITAR, VIAJEM (verbo) vs VIAGEM (substantivo).`,
      },
      {
        title: '3. Redação Técnica Oficial (Manual da Presidência — MRPR)',
        body: `A linguagem oficial da Administração Pública deve obedecer aos princípios constitucionais (especialmente impessoalidade e publicidade):

• Atributos da Redação Oficial (caiu em F. Morato Q10!):
  — Clareza e Precisão: texto compreensível de imediato, sem ambiguidade.
  — Objetividade: ir direto ao assunto, sem rodeios nem subjetividade.
  — Concisão: transmitir o máximo de informação com o mínimo de palavras.
  — Coesão e Coerência: ideias bem ligadas e lógicas.
  — Impessoalidade: foco no interesse público, sem marcas pessoais.
  — Formalidade, Padronização e Correção Gramatical (uso da norma-padrão).
  — EVITAR: ambiguidade, subjetividade, períodos excessivamente longos, excesso de intercalações, jargões obscuros.

• Principais Documentos Oficiais (caiu em F. Morato Q08!):`,
        table: {
          headers: ['Documento', 'Finalidade Principal'],
          rows: [
            ['Relatório', 'Registra fatos, procedimentos, atividades e resultados para informar e subsidiar decisões administrativas.'],
            ['Ata', 'Registra de forma fiel e resumida as ocorrências, deliberações e decisões de uma reunião/assembleia.'],
            ['Ofício', 'Expediente padrão de comunicação oficial (no MRPR 3ª ed., o Padrão Ofício unificou Ofício, Memorando e Aviso).'],
            ['Memorando', 'Tradicionalmente, comunicação interna rápida entre unidades administrativas do mesmo órgão.'],
            ['Declaração / Atestado', 'Documento no qual uma autoridade afirma a veracidade de um fato, situação ou direito.'],
            ['Parecer', 'Manifestação técnica ou jurídica fundamentada emitida por especialista para orientar decisão.'],
          ],
        },
      },
    ],
  },

  // =========================================================================
  // MATEMÁTICA E RACIOCÍNIO LÓGICO (Módulos 5 a 8)
  // =========================================================================
  {
    id: 'mat-aritmetica',
    subject: 'matematica',
    order: 5,
    title: 'Porcentagem, Razão, Regra de Três e Unidades de Medida',
    shortTitle: 'Porcentagem, Razão & Regra 3',
    subtitle: 'A base matemática que aparece em praticamente toda prova da Avança SP, incluindo conversões de MB/GB.',
    incidence: 'Altíssima',
    estimatedMinutes: 40,
    avancaSpProfile:
      'Responsável por cerca de 40% das questões de Matemática nas provas analisadas! A banca adora cobrar razão simplificada (13:10, 1:2), descontos sucessivos, regra de três composta e conversão de unidades (1 GB = 1024 MB, horas/minutos, nós->km/h).',
    keyTakeaways: [
      'Descontos/aumentos sucessivos NÃO se somam! Multiplique os fatores: desconto de 15% = ×0,85; desconto de 40% = ×0,60.',
      'Atenção à ORDEM da razão ("razão entre A e B" = A / B) e sempre simplifique até a forma irredutível!',
      'Em Informática (base binária IEC/usual de concurso): 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB; e 1 Byte = 8 bits.',
      'Regra de Três Composta: fixe a grandeza da incógnita e compare cada outra grandeza separadamente (direta mantém a fração, inversa inverte!).',
    ],
    sections: [
      {
        title: '1. Porcentagem e Fatores Multiplicativos',
        body: `Transforme sempre porcentagem em número decimal para ganhar velocidade e evitar erros:
• p% de X = (p / 100) × X. Ex.: 0,1% de 1000 = 0,001 × 1000 = 1; 118% de 150 = 1,18 × 150 = 177 (Francisco Morato 2025).
• Aumento de p%: multiplique por (1 + p/100). Ex.: aumento de 20% => × 1,20.
• Desconto de p%: multiplique por (1 − p/100). Ex.: desconto de 15% => × 0,85.
• Variações Sucessivas (Potim 2025): Produto de R$ 200 com 15% de desconto e depois 40% menor:
  200 × 0,85 × 0,60 = 200 × 0,51 = R$ 102,00 (equivalente a 49% de desconto total, e NÃO 55%!).`,
      },
      {
        title: '2. Razão, Proporção e Regra de Três Simples e Composta',
        body: `• Razão entre A e B = A / B = A : B.
  — Sempre respeite a ordem exata do enunciado! Em F. Morato Q13: "razão entre 2024 (6.240) e 2023 (4.800)" = 6240/4800 = 13:10 (a alternativa A era a pegadinha invertida 10:13!).
• Regra de Três Composta (Método das Causas e Efeitos / Frações):
  Exemplo real (Varginha 2025): 10 funcionários fazem 1.500 embalagens em 6 dias. Quantos funcionários fazem 1.800 embalagens em 4 dias?
  1) Isole a incógnita: x / 10
  2) Embalagens (mais embalagens -> mais funcionários = DIRETA): 1800 / 1500 = 6 / 5
  3) Dias (menos dias -> mais funcionários = INVERSA): 6 / 4 = 3 / 2
  4) Multiplique: x = 10 × (6/5) × (3/2) = 18 funcionários!`,
      },
      {
        title: '3. Potenciação, Frações e Conversão de Unidades (TI e Cotidiano)',
        body: `• Propriedades essenciais de potências:
  — a^m × a^n = a^(m+n)
  — (a^m)^n = a^(m·n) -> Caiu em F. Morato Q11: (8^(1/6))² = 8^(1/3) = (2³)^(1/3) = 2!
• Unidades de Armazenamento em TI (fator 1024 = 2¹⁰):`,
        table: {
          headers: ['Unidade', 'Equivalência Usual em Provas', 'Potência de 2'],
          rows: [
            ['1 Byte (B)', '8 bits (b)', '2³ bits'],
            ['1 Kilobyte (KB)', '1.024 Bytes', '2¹⁰ B'],
            ['1 Megabyte (MB)', '1.024 KB', '2²⁰ B'],
            ['1 Gigabyte (GB)', '1.024 MB (ex.: 3.072 MB = 3 GB)', '2³⁰ B'],
            ['1 Terabyte (TB)', '1.024 GB', '2⁴⁰ B'],
          ],
        },
        callout: {
          type: 'trap',
          title: 'Cuidado com Horas e Minutos!',
          text: 'O sistema de horas é sexagesimal (1 hora = 60 minutos), e NÃO decimal! 2,5 horas = 2h30min (e não 2h50min). Para somar/subtrair horários (como em Potim Q15), opere horas com horas e minutos com minutos, trocando 60 min por 1 h.',
        },
      },
    ],
  },

  {
    id: 'mat-mmc-media-juros',
    subject: 'matematica',
    order: 6,
    title: 'MMC, MDC, Médias e Juros Simples',
    shortTitle: 'MMC/MDC, Médias & Juros',
    subtitle: 'Os 4 problemas matemáticos mais previsíveis da Avança SP — fórmulas simples que garantem acertos rápidos.',
    incidence: 'Altíssima',
    estimatedMinutes: 35,
    avancaSpProfile:
      'MMC/MDC caiu nas 4 provas analisadas! Média Aritmética caiu em 3 das 4 provas! Juros Simples caiu em Francisco Morato e Varginha. É conteúdo obrigatório de gabaritar.',
    keyTakeaways: [
      'MMC (Mínimo Múltiplo Comum) = eventos periódicos que voltam a coincidir / cruzar ao mesmo tempo no futuro (Potim Q12).',
      'MDC (Máximo Divisor Comum) = dividir quantidades diferentes no MAIOR número de kits/grupos iguais SEM SOBRAS (Morungaba Q15 e Varginha Q12).',
      'Média Aritmética: Soma = Média × Quantidade. Essencial quando o problema adiciona ou remove um elemento (Potim Q11)!',
      'Juros Simples: J = C · i · t e M = C + J = C · (1 + i · t). Taxa (i) e tempo (t) devem estar na MESMA unidade!',
    ],
    sections: [
      {
        title: '1. Como Saber Instantaneamente se é MMC ou MDC',
        body: 'Leia as palavras-chave do enunciado:',
        table: {
          headers: ['Conceito', 'Palavras-Chave no Enunciado', 'Exemplo Real Avança SP'],
          rows: [
            ['MMC (Mínimo Múltiplo Comum)', '"voltarão a se encontrar/cruzar", "acontecerão juntos novamente", "a cada X minutos e Y minutos", "menor múltiplo".', 'Pilotos a cada 3 min e 7 min -> MMC(3,7) = 21 min (Potim 2025).'],
            ['MDC (Máximo Divisor Comum)', '"maior número de kits/pacotes", "dividir igualmente", "sem sobras", "maior tamanho possível".', '42 lápis e 28 cadernos -> MDC = 14 kits (Morungaba 2024); 840 balas e 1080 pirulitos -> MDC = 120 kits (Varginha 2025).'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Propriedade Relâmpago',
          text: 'Se B é múltiplo exato de A (ex.: 6561 = 729 × 9 em F. Morato Q15), então MMC(A, B) = B (o maior) e MDC(A, B) = A (o menor). E se A e B são primos entre si (sem divisor comum > 1), MMC(A, B) = A × B e MDC(A, B) = 1.',
        },
      },
      {
        title: '2. Média Aritmética (Simples, Ponderada e Inclusão de Valor)',
        body: `• Média Simples: M = (x₁ + x₂ + ... + xₙ) / n.
• Relação de ouro: SOMA TOTAL = MÉDIA × QUANTIDADE.
• Problema clássico da Avança SP (Potim Q11): "A média de 41 números é 12. Ao incluir mais 1 número, a média sobe para 16. Qual número foi incluído?"
  1) Soma antiga = 41 × 12 = 492
  2) Nova soma (42 números) = 42 × 16 = 672
  3) Número incluído = 672 − 492 = 180!
• Média Aritmética Ponderada (explicitamente no Edital de Limeira, pág. 83!):
  — Fórmula: Mp = (x₁·p₁ + x₂·p₂ + ... + xₙ·pₙ) / (p₁ + p₂ + ... + pₙ)
  — Exemplo prático: notas 7,0 (peso 2), 6,0 (peso 3) e 8,6 (peso 5) -> Mp = (14 + 18 + 43) / (2 + 3 + 5) = 75 / 10 = 7,5.
  — Pegadinha: divida SEMPRE pela SOMA DOS PESOS, nunca pela quantidade de provas!`,
      },
      {
        title: '3. Juros Simples (e Diferença para Compostos)',
        body: `Fórmulas fundamentais de Juros Simples:
• J = C × i × t
• M = C + J = C × (1 + i × t)
Onde: C = Capital inicial; i = taxa unitária (ex.: 11% = 0,11); t = tempo; J = juros; M = montante final.

Regra obrigatória: taxa (i) e tempo (t) devem estar na MESMA unidade!
• Se a taxa é 2% ao mês (a.m.) e o tempo é 1 ano -> converta t = 12 meses.
• Se a taxa é 12% ao ano (a.a.) e o tempo é 6 meses -> converta t = 0,5 ano (ou i = 1% a.m.).
(Nos Juros Compostos, caso apareça: M = C × (1 + i)^t.)`,
      },
    ],
  },

  {
    id: 'mat-algebra-geometria',
    subject: 'matematica',
    order: 7,
    title: 'Sistemas, Funções, PA/PG e Geometria (Pitágoras)',
    shortTitle: 'Álgebra, PA/PG & Geometria',
    subtitle: 'Equações de 1º e 2º grau, gráficos de reta, progressões aritmética/geométrica, áreas, perímetros e polígonos.',
    incidence: 'Alta',
    estimatedMinutes: 40,
    avancaSpProfile:
      'Todas as 4 provas trouxeram geometria ou álgebra! Destaques reais: Sistema 2×2 (F. Morato), Teorema de Pitágoras (F. Morato e Varginha), Gráfico de Função Afim (Potim), PA (Potim), PG (Varginha) e Ângulo Central do Hexágono (Morungaba).',
    keyTakeaways: [
      'Sistema 2×2: prefira o Método da Adição quando os coeficientes de uma incógnita forem opostos (−y e +y).',
      'Função Afim f(x) = ax + b: "a" é inclinação (a>0 crescente, a<0 decrescente) e "b" é onde corta o eixo Y (f(0) = b).',
      'PA: aₙ = a₁ + (n−1)·r. PG: aₙ = a₁ · q^(n−1).',
      'Pitágoras: hipotenusa² = cateto₁² + cateto₂². Decore os ternos: (3, 4, 5), (6, 8, 10), (5, 12, 13) e (15, 20, 25)!',
      'Polígono regular de n lados: ângulo central = 360° / n.',
    ],
    sections: [
      {
        title: '1. Sistemas Lineares e Equação do 2º Grau',
        body: `• Sistema do 1º Grau: some as equações para eliminar uma incógnita (como em F. Morato Q18: 1,5x − y = 9 e 3,5x + y = 21 => 5x = 30 => x = 6; y = 0).
• Equação do 2º Grau (ax² + bx + c = 0):
  — Delta: Δ = b² − 4ac
  — Bhaskara: x = (−b ± √Δ) / (2a)
  — Atalho (Soma e Produto quando a = 1): x₁ + x₂ = −b e x₁ · x₂ = c.`,
      },
      {
        title: '2. Função Afim (1º Grau), PA e PG',
        body: `• Função Afim: f(x) = ax + b (gráfico é sempre uma RETA!).
  — Dados dois pontos (x₁, y₁) e (x₂, y₂): a = (y₂ − y₁) / (x₂ − x₁).
  — Dica de prova (Potim Q18): basta testar os pontos dados (` + '`f(-1) = -1`' + ` e ` + '`f(1) = 3`' + `) diretamente nas alternativas!

• Progressão Aritmética (PA — soma constante r):
  — Termo geral: aₙ = a₁ + (n − 1) · r
  — Relação entre quaisquer dois termos: aₙ = aₖ + (n − k) · r (muito útil quando dão a₁₅ e pedem a₁₁, como em Potim Q19!).
  — Soma dos n termos: Sₙ = (a₁ + aₙ) · n / 2.

• Progressão Geométrica (PG — multiplicação constante q):
  — Termo geral: aₙ = a₁ · q^(n − 1) (caiu em Varginha Q19: a₁ = 4, q = 2, n = 7 => 4 × 2⁶ = 256!).

• Sequências Numéricas e Figurais/Cíclicas (Edital de Limeira, pág. 83!):
  — Sequências recursivas: observe as diferenças entre termos consecutivos (ex.: 3, 7, 15, 31, 63 -> diferenças +4, +8, +16, +32 ou regra aₙ = 2·aₙ₋₁ + 1).
  — Sequências cíclicas/figurais (ex.: "Qual a 98ª figura de um ciclo de 5 símbolos?"): divida a posição desejada pelo tamanho do ciclo e olhe o RESTO! Resto 1 = 1ª figura; Resto 2 = 2ª; ...; Resto 0 = ÚLTIMA figura do ciclo!`,
      },
      {
        title: '3. Geometria Plana e Espacial (Áreas, Volumes e Ângulos)',
        body: 'Fórmulas obrigatórias previstas no Edital de Limeira (forma, perímetro, área, volume, ângulo e Pitágoras):',
        table: {
          headers: ['Figura / Conceito', 'Fórmula', 'Observação'],
          rows: [
            ['Quadrado (lado L)', 'Área = L²  |  Perímetro = 4L', 'No plano cartesiano, L = diferença das coordenadas (Potim Q17).'],
            ['Retângulo (base b, altura h)', 'Área = b · h  |  Perímetro = 2(b + h)', 'Diagonal d = √(b² + h²).'],
            ['Triângulo', 'Área = (b · h) / 2', 'Soma dos ângulos internos = 180°.'],
            ['Triângulo Retângulo (Pitágoras)', 'c² = a² + b²', 'Ternos famosos: (3,4,5), (5,12,13), (8,15,17).'],
            ['Círculo (raio r)', 'Área = π · r²  |  Comprimento = 2πr', 'Diâmetro = 2r.'],
            ['Polígono Regular (n lados)', 'Ângulo Central = 360° / n', 'Hexágono (n=6): 360°/6 = 60° (Morungaba Q13).'],
            ['Cubo / Paralelepípedo (Volume)', 'V = a³  |  V = c · l · h', 'Conversão de ouro: 1 m³ = 1.000 litros | 1 dm³ = 1 litro!'],
            ['Cilindro Reto (Volume)', 'V = π · r² · h', 'Área da base circular × altura.'],
          ],
        },
      },
    ],
  },

  {
    id: 'mat-logica',
    subject: 'matematica',
    order: 8,
    title: 'Raciocínio Lógico Formal, Proposições e Associação',
    shortTitle: 'Raciocínio Lógico',
    subtitle: 'Tabelas-verdade, negações, equivalências, tautologias, diagramas lógicos e problemas de ordenação.',
    incidence: 'Alta',
    estimatedMinutes: 35,
    avancaSpProfile:
      'O edital de Limeira lista expressamente Estruturas Lógicas, Lógica de Argumentação, Diagramas Lógicos e Tautologias/Contradições/Contingências — além de problemas práticos de ordenação lógica (como Varginha Q11).',
    keyTakeaways: [
      'A Condicional (P → Q) SÓ É FALSA quando P é Verdadeira e Q é Falsa ("Vera Fischer = Falsa").',
      'Negação da Condicional ~(P → Q) = P ∧ ~Q ("MANÉ": Mantém a primeira E Nega a segunda).',
      'Equivalências da Condicional (P → Q): Contrapositiva (~Q → ~P) e Disjunção (~P ∨ Q — "NEyMA": Nega a 1ª OU Mantém a 2ª).',
      'Leis de De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q  |  ~(P ∨ Q) ≡ ~P ∧ ~Q.',
    ],
    sections: [
      {
        title: '1. Proposições e Tabela-Verdade dos 5 Conectivos',
        body: `Proposição é toda frase declarativa que pode ser julgada como Verdadeira (V) ou Falsa (F). NÃO são proposições: perguntas, exclamações, ordens (imperativo) e sentenças abertas (ex.: "x + 2 = 5").`,
        table: {
          headers: ['Conectivo', 'Símbolo', 'Nome', 'Regra de Ouro (Quando é V ou F)'],
          rows: [
            ['E', 'P ∧ Q', 'Conjunção', 'Só é V se AMBAS forem V (basta uma F para dar F).'],
            ['OU', 'P ∨ Q', 'Disjunção Inclusiva', 'Só é F se AMBAS forem F (basta uma V para dar V).'],
            ['OU... OU...', 'P ⊻ Q', 'Disjunção Exclusiva', 'É V quando os valores são DIFERENTES (V/F ou F/V).'],
            ['SE... ENTÃO...', 'P → Q', 'Condicional', 'Só é F no caso V → F ("Vera Fischer é Falsa").'],
            ['SE E SOMENTE SE', 'P ↔ Q', 'Bicondicional', 'É V quando os valores são IGUAIS (V/V ou F/F).'],
          ],
        },
      },
      {
        title: '2. Negações, Equivalências e Classificação',
        body: `• Negação de "P e Q": troca E por OU e nega tudo -> ~P ∨ ~Q (De Morgan).
• Negação de "P ou Q": troca OU por E e nega tudo -> ~P ∧ ~Q (De Morgan).
• Negação de "Se P, então Q": MANTÉM a 1ª, troca por E, NEGA a 2ª -> P ∧ ~Q (NUNCA continue usando "Se... então" na negação da condicional!).
• Equivalências de "Se P, então Q":
  1) Contrapositiva (inverte e nega ambas): ~Q → ~P. Ex.: "Se chove, molha" ≡ "Se não molha, não chove".
  2) Regra do NEyMA: ~P ∨ Q. Ex.: "Se estuda, passa" ≡ "Não estuda ou passa".
• Tautologia: tabela-verdade resulta em 100% V (ex.: P ∨ ~P).
• Contradição: tabela-verdade resulta em 100% F (ex.: P ∧ ~P).
• Contingência: mistura resultados V e F.
• Quantificadores (negações):
  — Negação de "TODO A é B" = "ALGUM A não é B" (ou "Pelo menos um A não é B").
  — Negação de "NENHUM A é B" = "ALGUM A é B".`,
        callout: {
          type: 'mnemonic',
          title: 'Tabela de Resgate em 10 Segundos',
          text: 'Negou SE→ENTÃO? Use MANÉ (MAntém E NEga). Quer EQUIVALENTE do SE→ENTÃO? Use Contrapositiva (volta negando) ou NEyMA (NEga 1ª OU MAntém 2ª)!',
        },
      },
      {
        title: '3. Relações Arbitrárias (Associação Lógica), Ordenação e Diagramas Lógicos',
        body: `• Relações Arbitrárias (Edital de Limeira, pág. 83 — pessoas, lugares, cargos, sistemas):
  1) Monte uma tabela/matriz ligando pessoas × atributos.
  2) Marque ✓ nas certezas diretas e ✗ nas negações ("Bruno não trabalha em Redes").
  3) Sempre que marcar um ✓, preencha toda a linha e toda a coluna correspondente com ✗ — as demais associações aparecem por eliminação!
• Ordenação (ex.: Varginha Q11): comece pelas pistas determinísticas ou de distância fixa e elimine rapidamente as alternativas que violam qualquer pista.
• Diagramas Lógicos (Silogismos):
  — "Todo A é B": desenhe o círculo A totalmente DENTRO de B (A ⊆ B). Atenção: isso NÃO garante que "Todo B é A"!
  — "Algum C não é B": marque um ponto x dentro de C e FORA de B — logo, x também está obrigatoriamente FORA de A!`,
      },
    ],
  },

  // =========================================================================
  // CONHECIMENTOS ESPECÍFICOS: PRODUTIVIDADE (OFFICE/LIBREOFFICE), WEB E E-MAIL
  // (No Edital Oficial de Limeira 01/2026, pág. 92, integram Conhecimentos Específicos!)
  // =========================================================================
  {
    id: 'inf-office',
    subject: 'especificos',
    order: 9,
    title: 'Ferramentas de Produtividade: Microsoft Office e LibreOffice',
    shortTitle: 'Office & LibreOffice',
    subtitle: 'Atalhos mais cobrados do Word/Writer, funções essenciais do Excel/Calc e tabela completa de extensões.',
    incidence: 'Alta',
    estimatedMinutes: 35,
    avancaSpProfile:
      'No Edital Oficial de Limeira 01/2026 (pág. 92), "ferramentas de produtividade (Microsoft Office e LibreOffice)" faz parte dos 20 itens de Conhecimentos Específicos (bloco Sistemas Operacionais e Software) — não há matéria separada de Noções de Informática! Em Morungaba 2024 a banca cobrou Ctrl+End no Word e ARRUMAR no Excel; em F. Morato cobrou extensão PDF.',
    keyTakeaways: [
      'Word (PT-BR): Ctrl+B = Salvar; Ctrl+N = Negrito; Ctrl+S = Sublinhado; Ctrl+I = Itálico; Ctrl+Home = Início do doc; Ctrl+End = Fim do doc.',
      'Excel: fórmulas começam com `=`; `:` significa ATÉ (intervalo contínuo `A1:A5`); `;` significa E (células isoladas `A1;A5`).',
      'Referência Absoluta usa cifrão `$` (`$A$1` trava coluna e linha ao arrastar a fórmula).',
      'Extensões padrão: Word (.docx), Excel (.xlsx), PowerPoint (.pptx), LibreOffice Writer (.odt), Calc (.ods), Impress (.odp), PDF (.pdf).',
    ],
    sections: [
      {
        title: '1. Atalhos Essenciais do Microsoft Word (PT-BR)',
        body: 'Atenção: os atalhos de formatação no Word em Português mudam em relação ao inglês (ex.: Salvar é Ctrl+B, NÃO Ctrl+S!):',
        table: {
          headers: ['Atalho (Word PT-BR)', 'Função', 'Pegadinha Frequente'],
          rows: [
            ['Ctrl + Home / Ctrl + End', 'Início do documento / Final do documento', 'Caiu em Morungaba 2024! Sem Ctrl vai só ao início/fim da LINHA.'],
            ['Ctrl + B', 'Salvar documento', 'No Word PT-BR, Ctrl+S é SUBLINHADO!'],
            ['Ctrl + N / Ctrl + I / Ctrl + S', 'Negrito / Itálico / Sublinhado', 'No LibreOffice Writer PT-BR, Novo = Ctrl+N e Negrito = Ctrl+B (ou Ctrl+N conforme versão).'],
            ['Ctrl + T', 'Selecionar TUDO', 'No navegador/Windows é Ctrl+A; no Word PT-BR é Ctrl+T!'],
            ['Ctrl + O', 'Criar NOVO documento em branco', 'Abrir arquivo no Word PT-BR é Ctrl+A!'],
            ['Ctrl + L / Ctrl + U', 'Localizar / Substituir', 'Ctrl+P imprime; Ctrl+Z desfaz; Ctrl+R refaz.'],
            ['Ctrl + Enter', 'Inserir Quebra de Página', 'Shift+Enter insere quebra de linha no mesmo parágrafo.'],
            ['Shift + F3', 'Alternar MAIÚSCULAS / minúsculas', 'F7 verifica ortografia e gramática.'],
          ],
        },
      },
      {
        title: '2. Funções Essenciais do Microsoft Excel / Calc',
        body: 'Domine a sintaxe e o comportamento das funções que mais caem na Avança SP:',
        table: {
          headers: ['Função', 'Sintaxe', 'O que faz'],
          rows: [
            ['ARRUMAR', '=ARRUMAR(texto)', 'Remove espaços extras no início, fim e múltiplos espaços entre palavras, deixando só 1 espaço (Morungaba 2024!).'],
            ['SOMA / MÉDIA', '=SOMA(A1:A5) / =MÉDIA(A1:A5)', 'Soma ou calcula média aritmética das células numéricas do intervalo.'],
            ['MÁXIMO / MÍNIMO', '=MÁXIMO(A1:A10)', 'Retorna o maior / menor valor numérico. Já MAIOR(A1:A10;2) retorna o 2º maior!'],
            ['SE', '=SE(teste; se_verdadeiro; se_falso)', 'Testa condição lógica. Ex.: =SE(A1>=7;"Aprovado";"Reprovado").'],
            ['CONT.NÚM / CONT.VALORES', '=CONT.NÚM(A1:A10)', 'CONT.NÚM conta só números; CONT.VALORES conta todas as células NÃO vazias (inclusive texto).'],
            ['CONT.SE / SOMASE', '=CONT.SE(intervalo; critério)', 'Conta ou soma apenas células que atendem ao critério (ex.: ">10").'],
            ['PROCV', '=PROCV(valor; matriz; col; [exato])', 'Busca na 1ª coluna à esquerda de uma tabela e retorna o valor da coluna informada (0/FALSO = busca exata).'],
            ['CONCAT / CONCATENAR', '=CONCAT(A1;" ";B1)', 'Une textos de diferentes células (também pode usar o operador `&`).'],
          ],
        },
        callout: {
          type: 'trap',
          title: 'Cuidado com `:` versus `;` no Excel!',
          text: '`=SOMA(A1:A3)` soma A1 + A2 + A3 (intervalo contínuo). Já `=SOMA(A1;A3)` soma APENAS A1 + A3 (ignora A2)! Sempre confira o separador na prova.',
        },
      },
      {
        title: '3. Extensões de Arquivos Mais Cobradas',
        body: `• PDF (.pdf — Portable Document Format): mantém formatação fixa (fontes, imagens, layout) em qualquer computador, difícil edição direta, ótimo para distribuição/impressão (F. Morato Q40!).
• Microsoft Office (XML desde 2007): .docx (Word), .xlsx (Excel), .pptx (PowerPoint), .accdb (Access). Versões antigas: .doc, .xls, .ppt, .mdb.
• LibreOffice (OpenDocument — padrão aberto): .odt (Writer), .ods (Calc), .odp (Impress).
• Texto simples vs formatado: .txt (texto puro sem formatação), .rtf (Rich Text Format — texto com formatação básica compatível entre editores), .csv (valores separados por vírgula/ponto-e-vírgula).
• Compactados: .zip, .rar, .7z, .tar.gz. Executáveis/Scripts: .exe, .msi, .bat, .ps1, .sh.`,
      },
    ],
  },

  {
    id: 'inf-windows-web',
    subject: 'especificos',
    order: 10,
    title: 'Navegação Web, Navegadores, Correio Eletrônico e Rotinas Windows',
    shortTitle: 'Navegadores, E-mail & Web',
    subtitle: 'Navegadores modernos, navegação segura/anônima, cookies/cache, e-mail (CC/CCO, IMAP/POP3/SMTP), nuvem e rotinas Windows.',
    incidence: 'Alta',
    estimatedMinutes: 30,
    avancaSpProfile:
      'Previsto explicitamente no bloco de Conhecimentos Específicos — Sistemas Operacionais e Software (Edital Limeira 01/2026, pág. 92: "navegação na internet, navegadores e correio eletrônico"). Cobrado em Morungaba 2024, Francisco Morato 2025 e Potim 2025.',
    keyTakeaways: [
      'Conta Administrador: controle total (instala programas/drivers, altera configs do sistema e outras contas). Conta Padrão: uso cotidiano seguro.',
      'Delete envia para a Lixeira (local -> pode Restaurar); Shift+Delete exclui permanentemente sem passar pela Lixeira (arquivos de pendrive/rede também não vão à Lixeira!).',
      'Navegação Anônima (Ctrl+Shift+N no Chrome/Edge; Ctrl+Shift+P no Firefox): não salva histórico/cookies localmente, MAS NÃO torna o usuário invisível ao provedor, rede da empresa ou sites visitados!',
      'E-mail: Para (destinatário principal), CC (Cópia visível a todos), CCO (Cópia Oculta — destinatários não veem quem está em CCO).',
    ],
    sections: [
      {
        title: '1. Interface e Operações Essenciais do Windows 10/11',
        body: `• Barra de Tarefas: barra horizontal inferior contendo Botão Iniciar, Pesquisa, Visão de Tarefas, apps fixados/abertos e Área de Notificação (relógio, rede, som, bateria).
• Lixeira: armazena arquivos excluídos de discos locais. Clicar com botão direito > Restaurar devolve o arquivo exatamente à pasta de origem (F. Morato Q34!).
  — Excluir permanentemente: Shift + Del.
• Contas de Usuário (Morungaba Q16):
  — Administrador: instala/remove dispositivos e programas, ajusta configurações globais e modifica contas de terceiros.
  — Usuário Padrão: usa softwares já instalados e altera apenas suas preferências pessoais (princípio do menor privilégio!).
• Atalhos campeões do Windows 10/11:`,
        table: {
          headers: ['Atalho Windows', 'Ação'],
          rows: [
            ['Win + E', 'Abre o Explorador de Arquivos'],
            ['Win + I', 'Abre as Configurações do Windows'],
            ['Win + L', 'Bloqueia a sessão do computador (Lock)'],
            ['Win + D', 'Mostra / oculta a Área de Trabalho (Desktop)'],
            ['Ctrl + Shift + Esc', 'Abre diretamente o Gerenciador de Tarefas'],
            ['Alt + Tab / Win + Tab', 'Alterna janelas abertas / Visão de Tarefas e Áreas Virtuais'],
            ['Win + Shift + S', 'Ferramenta de Captura de Tela (recorte)'],
            ['F2 / Alt + F4', 'Renomeia item selecionado / Fecha janela ativa'],
          ],
        },
      },
      {
        title: '2. Navegadores, URLs, Cookies, Cache e Webmail',
        body: `• URL (Uniform Resource Locator): endereço completo de um recurso na web. Ex.: https://www.limeira.sp.gov.br:443/servicos?id=10 (esquema + domínio + porta + caminho + consulta).
• Hiperlink: elemento clicável que conecta partes de um site ou leva a outro site.
• Cookies: pequenos arquivos de texto salvos pelo site no navegador para manter sessão logada, carrinho ou preferências.
• Cache do navegador: cópia local temporária de imagens/scripts para acelerar carregamentos futuros.
• Atalhos universais de navegadores (Chrome/Edge/Firefox): Ctrl+T (nova aba), Ctrl+W (fecha aba), Ctrl+Shift+T (reabre última aba fechada!), Ctrl+H (histórico), Ctrl+J (downloads), Ctrl+D (favorito), F5 / Ctrl+F5 (recarrega / força recarga sem cache).
• E-mail corporativo:
  — CC (Com Cópia): todos os destinatários veem os endereços em Para e CC.
  — CCO (Com Cópia Oculta): protege a privacidade dos endereços — ninguém vê quem recebeu em CCO.
• Computação em Nuvem (modelos de serviço):
  — SaaS (Software como Serviço): apps prontos no navegador (Gmail, Google Docs, Microsoft 365).
  — PaaS (Plataforma como Serviço): ambiente pronto para desenvolvedores hospedarem código sem gerenciar SO.
  — IaaS (Infraestrutura como Serviço): máquinas virtuais, redes e discos sob demanda (AWS EC2, Azure VMs).`,
      },
    ],
  },
];
