# AvançaTI Limeira — Plataforma Definitiva de Estudos (Avança SP)

Aplicação web completa e responsiva de estudos direcionada ao concurso público da **Prefeitura Municipal de Limeira/SP (Edital nº 01/2026)**, organizado pelo **Instituto Avança São Paulo (Avança SP)**, para o cargo de **Técnico de Suporte em Informática**.

## O que a plataforma inclui

- **Painel Estratégico & Raio-X da Banca Avança SP**:
  - Estrutura 100% fiel ao Edital Oficial de Limeira/SP (Pág. 30): **40 questões — 10 Língua Portuguesa (25%), 10 Matemática e Raciocínio Lógico (25%) e 20 Conhecimentos Específicos (50%) • 3h00 • Prova em 06/12/2026 às 09h00 • Nota mínima ≥ 5,0 (20 acertos)**.
  - Gráfico real de incidência dos tópicos mais cobrados nas provas oficiais de 2024–2025.
  - Diagnóstico automático de pontos fracos, Edital Verticalizado com controle de domínio e **Exportação/Importação de backup JSON** para estudar no PC ou celular sem perder progresso.
- **Apostila Interativa Definitiva (18 Módulos Teóricos)**:
  - Explicação esquematizada de todo o conteúdo programático oficial (págs. 83, 91 e 92), incluindo Hardware & Lógica Digital, Windows/Linux/Office/LibreOffice/Web, Redes OSI/TCP-IP/CIDR/Wi-Fi, Segurança/Backup/Virtualização/LGPD, Programação (.NET/C#/PHP/Java/JS, Estruturas de Dados, Git), Modelagem MER/SQL/MS SQL Server/MySQL/PostgreSQL, Help Desk/ITIL e Ética Profissional.
- **Central de Simulados (7 Provas Completas + Gerador Dinâmico)**:
  - **4 Provas Oficiais Anteriores da Avança SP (150 questões reais com gabarito oficial definitivo verificado e comentário questão por questão)**:
    1. Câmara Municipal de Francisco Morato/SP (01/2025) — Técnico em Informática (50 questões, incluindo a Q35 oficialmente anulada `X` comentada).
    2. Prefeitura Municipal de Potim/SP (01/2025) — Técnico em Informática (40 questões — mesma grade 10/10/20).
    3. Prefeitura Municipal de Varginha/MG (01/2025) — Técnico em Informática (40 questões — mesma grade 10/10/20).
    4. Prefeitura Municipal de Morungaba/SP (01/2024) — Base Comum Técnico em Informática + Software/Office/Web (20 questões).
  - **3 Simulados Inéditos Completos na Grade Exata Oficial de Limeira/SP (120 questões inéditas)** — rigorosamente **10 LP + 10 Mat/RL + 20 Específicos** cada.
  - **Gerador Aleatório Padrão Limeira (10/10/20)** com Modo Prova Real (cronômetro 3h, cartão-resposta lateral, risco de alternativas, marcação de revisão, cálculo automático da nota 0–10 e corte 5,0) e Modo Treino Guiado.
- **Banco Inteligente de Questões (342 Questões Comentadas)**:
  - 150 oficiais + 120 dos simulados inéditos + 72 extras direcionadas (Lógica Digital, Virtualização, Estruturas de Dados, Git, Java/JS, MER/DER, PostgreSQL, ITIL v4, LGPD, Ética, Backup, RAID, CIDR, Média Ponderada, Volume, Sequências e Relações Arbitrárias).
  - Filtros combináveis por disciplina, tópico, origem, palavra-chave, favoritadas e **Caderno de Erros Automático**.
- **125 Flashcards com Repetição Espaçada (Algoritmo SM-2)** cobrindo todos os 18 tópicos do Edital.
- **Laboratório Prático de TI & Folha de Cola de Véspera**:
  - Calculadora & Mini-Desafio Interativo de Sub-redes IPv4/CIDR.
  - Simulador de Terminal CLI (Windows CMD, Linux Bash & Git).
  - Treino Relâmpago de Portas TCP/UDP, Camadas OSI, Lógica Digital, Virtualização, Estruturas de Dados e Git.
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
