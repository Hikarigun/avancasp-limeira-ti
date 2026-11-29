# AvançaTI Limeira — Plataforma Definitiva de Estudos (Avança SP)

Aplicação web completa e responsiva de estudos direcionada ao concurso público da **Prefeitura Municipal de Limeira/SP (Edital nº 01/2026)**, organizado pelo **Instituto Avança São Paulo (Avança SP)**, para o cargo de **Técnico de Suporte em Informática**.

## O que a plataforma inclui

- **Painel Estratégico & Raio-X da Banca Avança SP**:
  - Estrutura oficial da prova de Limeira/SP (40 questões: 10 Língua Portuguesa, 5 Matemática & RL, 5 Noções de Informática, 20 Conhecimentos Específicos • 3h00).
  - Gráfico real de incidência dos tópicos mais cobrados nas provas oficiais de 2024–2025.
  - Diagnóstico automático de pontos fracos, Edital Verticalizado com controle de domínio e **Exportação/Importação de backup JSON** para estudar no PC ou celular sem perder progresso.
- **Apostila Interativa Definitiva (18 Módulos Teóricos)**:
  - Explicação esquematizada de todo o conteúdo programático com tabelas comparativas, blocos de comandos (CMD, Linux, SQL, PHP, C#), mnemônicos, pegadinhas reais da Avança SP e botão direto para praticar questões do módulo.
- **Central de Simulados (7 Provas Completas + Gerador Dinâmico)**:
  - **4 Provas Oficiais Anteriores da Avança SP (150 questões reais com gabarito oficial definitivo verificado e comentário questão por questão)**:
    1. Câmara Municipal de Francisco Morato/SP (01/2025) — Técnico em Informática (50 questões, incluindo a Q35 oficialmente anulada `X` comentada).
    2. Prefeitura Municipal de Potim/SP (01/2025) — Técnico em Informática (40 questões).
    3. Prefeitura Municipal de Varginha/MG (01/2025) — Técnico em Informática (40 questões).
    4. Prefeitura Municipal de Morungaba/SP (01/2024) — Base Comum Técnico em Informática + Noções de Informática (20 questões).
  - **3 Simulados Inéditos Completos no Padrão Exato de Limeira/SP (120 questões inéditas)** — 10 LP + 5 Mat/RL + 5 Noções Info + 20 Específicos cada.
  - **Gerador Aleatório Padrão Limeira** com Modo Prova Real (cronômetro 3h, cartão-resposta lateral, risco de alternativas, marcação de revisão) e Modo Treino Guiado.
- **Banco Inteligente de Questões (330 Questões Comentadas)**:
  - 150 oficiais + 120 dos simulados inéditos + 60 extras direcionadas (ITIL v4, LGPD, Backup, RAID, CIDR, Linux, Windows, Excel, Lógica Formal, Redação Oficial).
  - Filtros combináveis por disciplina, tópico, origem, palavra-chave, favoritadas e **Caderno de Erros Automático**.
- **110 Flashcards com Repetição Espaçada (Algoritmo SM-2)** cobrindo todos os 18 tópicos.
- **Laboratório Prático de TI & Folha de Cola de Véspera**:
  - Calculadora & Mini-Desafio Interativo de Sub-redes IPv4/CIDR.
  - Simulador de Terminal CLI (Windows CMD & Linux Bash).
  - Treino Relâmpago de Portas TCP/UDP, Camadas OSI e Comandos.
  - Folha de Cola Definitiva imprimível em PDF.
- **Timer Pomodoro integrado**, **Modo Claro/Escuro** e suporte completo a dispositivos móveis.

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Validação de integridade dos dados e build

```bash
node scripts/validate-data.mjs
npm run build
```
