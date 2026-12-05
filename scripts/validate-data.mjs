import { OFFICIAL_FMORATO_2025 } from '../src/data/questions/official-fmorato-2025.ts';
import { OFFICIAL_POTIM_2025 } from '../src/data/questions/official-potim-2025.ts';
import { OFFICIAL_VARGINHA_2025 } from '../src/data/questions/official-varginha-2025.ts';
import { OFFICIAL_MORUNGABA_2024 } from '../src/data/questions/official-morungaba-2024.ts';
import { SIMULADO_LIMEIRA_1 } from '../src/data/questions/simulado-limeira-1.ts';
import { SIMULADO_LIMEIRA_2 } from '../src/data/questions/simulado-limeira-2.ts';
import { SIMULADO_LIMEIRA_3 } from '../src/data/questions/simulado-limeira-3.ts';
import { EXTRAS_LIMEIRA } from '../src/data/questions/extras-limeira.ts';
import { FLASHCARDS } from '../src/data/flashcards.ts';
import { STUDY_MODULES_GERAIS } from '../src/data/study/study-lp-mat-inf.ts';
import { STUDY_MODULES_ESPECIFICOS } from '../src/data/study/study-especificos.ts';
import { EXAMS, TOPICS } from '../src/data/metadata.ts';
import { PASSAGES } from '../src/data/passages.ts';

const ALL_QUESTIONS = [
  ...OFFICIAL_FMORATO_2025,
  ...OFFICIAL_POTIM_2025,
  ...OFFICIAL_VARGINHA_2025,
  ...OFFICIAL_MORUNGABA_2024,
  ...SIMULADO_LIMEIRA_1,
  ...SIMULADO_LIMEIRA_2,
  ...SIMULADO_LIMEIRA_3,
  ...EXTRAS_LIMEIRA,
];
const STUDY_MODULES = [...STUDY_MODULES_GERAIS, ...STUDY_MODULES_ESPECIFICOS];

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

// Official Avança SP Gabaritos verified directly from attached PDFs
const OFFICIAL_KEYS = {
  // Francisco Morato 01/2025 - Técnico em Informática (50q)
  'fmorato-2025':
    'BABCD ECEDA DEBCA CBDEC CAEEC CAABD BEBEX EDCAC BDADA ECBDB'.replace(/\s+/g, ''),
  // Potim 01/2025 - Técnico em Informática (40q)
  'potim-2025':
    'CDACA EBDBE BCACC CDDDB EDDAE CBCDD BEECE ABCCA'.replace(/\s+/g, ''),
  // Varginha 01/2025 - Técnico em Informática (40q)
  'varginha-2025':
    'DACDB AEBCE BBEDC CACBE DEBEA BAABA DDEBE BAEEB'.replace(/\s+/g, ''),
  // Morungaba 01/2024 - Base Comum Téc. Info (01-15) + Noções de Informática (16-20)
  'morungaba-2024':
    'ECABC DBABB AACED AEBDA'.replace(/\s+/g, ''),
};

let errors = 0;
function fail(msg) {
  console.error('❌', msg);
  errors++;
}

console.log(`📊 Total Questions: ${ALL_QUESTIONS.length}`);
console.log(`📚 Total Study Modules: ${STUDY_MODULES.length}`);
console.log(`🃏 Total Flashcards: ${FLASHCARDS.length}`);

const VALID_SUBJECTS = new Set(['portugues', 'matematica', 'especificos']);

// 1. Validate unique IDs & structural integrity of all questions
const seenQ = new Set();
for (const q of ALL_QUESTIONS) {
  if (seenQ.has(q.id)) fail(`Duplicate question id: ${q.id}`);
  seenQ.add(q.id);

  if (!VALID_SUBJECTS.has(q.subject)) {
    fail(`${q.id}: invalid subject "${q.subject}" (Edital Limeira 01/2026 has only portugues, matematica, especificos)`);
  }

  if (!Array.isArray(q.options) || q.options.length !== 5) {
    fail(`${q.id}: must have exactly 5 options`);
  }
  const uniqueOpts = new Set(q.options.map((o) => o.trim()));
  if (uniqueOpts.size !== 5) {
    fail(`${q.id}: has duplicate option text`);
  }

  if (q.annulled) {
    if (q.correctIndex !== -1) fail(`${q.id}: annulled question should have correctIndex = -1`);
  } else if (q.correctIndex < 0 || q.correctIndex > 4) {
    fail(`${q.id}: invalid correctIndex ${q.correctIndex}`);
  }

  const topicInfo = TOPICS[q.topic];
  if (!topicInfo) {
    fail(`${q.id}: unknown topic ${q.topic}`);
  } else if (topicInfo.subject !== q.subject) {
    fail(`${q.id}: subject "${q.subject}" does not match TOPICS["${q.topic}"].subject "${topicInfo.subject}"`);
  }

  if (q.passageId && !PASSAGES[q.passageId]) {
    fail(`${q.id}: missing passageId ${q.passageId}`);
  }

  if (!q.explanation || q.explanation.trim().length < 25) {
    fail(`${q.id}: explanation too short`);
  }
}

// 2. Verify EVERY SINGLE official Avança SP question against the exact PDF Gabarito string!
for (const [examId, keyStr] of Object.entries(OFFICIAL_KEYS)) {
  const qs = ALL_QUESTIONS.filter((q) => q.examId === examId).sort((a, b) => a.number - b.number);
  if (qs.length !== keyStr.length) {
    fail(`${examId}: expected ${keyStr.length} official questions, got ${qs.length}`);
    continue;
  }
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    const expectedChar = keyStr[i];
    const actualChar = q.annulled ? 'X' : LETTERS[q.correctIndex];
    if (actualChar !== expectedChar) {
      fail(`${examId} Q${q.number}: gabarito mismatch! Expected ${expectedChar}, got ${actualChar}`);
    }
  }
  console.log(`✅ Verified official gabarito for ${examId} (${qs.length}/${keyStr.length} exact matches)`);
}

// 3. Verify all exams listed in EXAMS have matching question counts
for (const exam of EXAMS) {
  const qs = ALL_QUESTIONS.filter((q) => q.examId === exam.id);
  if (qs.length !== exam.questionCount) {
    fail(`Exam ${exam.id}: metadata says ${exam.questionCount} questions, actual is ${qs.length}`);
  }
}

// 3b. Verify ALL 3 Limeira Inédito Simulados follow the EXACT Official Edital Pág. 30 blueprint:
//     10 Língua Portuguesa + 10 Matemática e Raciocínio Lógico + 20 Conhecimentos Específicos = 40
for (const simId of ['simulado-limeira-1', 'simulado-limeira-2', 'simulado-limeira-3']) {
  const qs = ALL_QUESTIONS.filter((q) => q.examId === simId).sort((a, b) => a.number - b.number);
  const lp = qs.filter((q) => q.subject === 'portugues').length;
  const mat = qs.filter((q) => q.subject === 'matematica').length;
  const esp = qs.filter((q) => q.subject === 'especificos').length;
  if (lp !== 10 || mat !== 10 || esp !== 20 || qs.length !== 40) {
    fail(`${simId}: expected exact Limeira Edital 10 LP / 10 Mat / 20 Esp (40 total), got ${lp} LP / ${mat} Mat / ${esp} Esp (${qs.length} total)`);
  } else {
    console.log(`✅ Verified ${simId} exact Limeira 01/2026 grade: 10 LP + 10 Mat/RL + 20 Específicos = 40`);
  }
}

// 4. Verify all 18 study modules exist and match TOPICS
if (STUDY_MODULES.length !== 18) {
  fail(`Expected 18 study modules, got ${STUDY_MODULES.length}`);
}
for (const mod of STUDY_MODULES) {
  if (!TOPICS[mod.id]) fail(`Study module ${mod.id}: not found in TOPICS`);
  else if (TOPICS[mod.id].subject !== mod.subject) {
    fail(`Study module ${mod.id}: subject "${mod.subject}" doesn't match TOPICS["${mod.id}"].subject "${TOPICS[mod.id].subject}"`);
  }
}

// 5. Verify flashcards
const seenFc = new Set();
for (const fc of FLASHCARDS) {
  if (seenFc.has(fc.id)) fail(`Duplicate flashcard id: ${fc.id}`);
  seenFc.add(fc.id);
  if (!TOPICS[fc.topic]) fail(`Flashcard ${fc.id}: invalid topic ${fc.topic}`);
  if (TOPICS[fc.topic].subject !== fc.subject) {
    fail(`Flashcard ${fc.id}: subject ${fc.subject} doesn't match topic ${fc.topic}`);
  }
}

// Summary breakdown
const officialQty = ALL_QUESTIONS.filter((q) => q.isOfficial).length;
const newQty = ALL_QUESTIONS.filter((q) => !q.isOfficial).length;
console.log(`\nBreakdown: ${officialQty} Official Avança SP + ${newQty} Inéditas = ${ALL_QUESTIONS.length} total`);

if (errors > 0) {
  console.error(`\n❌ Validation FAILED with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('\n🎉 ALL DATA INTEGRITY CHECKS PASSED WITH ZERO ERRORS!');
}
