// ============================================================
// UTILS.JS — Pure utility functions shared by app.js
// All functions are side-effect-free except nextVersion
// (which uses localStorage) and are individually testable.
// ============================================================

/**
 * Count words in a string. Returns 0 for empty/whitespace-only input.
 * @param {string} text
 * @returns {number}
 */
function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

/**
 * Build the localStorage key for version tracking.
 * @param {string} exam  'toefl' | 'aptis'
 * @param {string} section  'reading' | 'grammar' | 'listening' | 'writing'
 * @returns {string}
 */
function getVersionKey(exam, section) {
  return `lastVersion_${exam}_${section}`;
}

/**
 * Advance to the next version (1→2→3→1) for a given exam+section,
 * persisting the value in localStorage.
 * @param {string} exam
 * @param {string} section
 * @returns {number} 1 | 2 | 3
 */
function nextVersion(exam, section) {
  const key = getVersionKey(exam, section);
  const last = parseInt(localStorage.getItem(key) || '0');
  const next = (last % 3) + 1;
  localStorage.setItem(key, String(next));
  return next;
}

/**
 * Return the total number of answerable items for a given section+exam+data.
 * @param {string} exam
 * @param {string} section
 * @param {object} data  The version object from TOEFL[section] or APTIS[section]
 * @returns {number}
 */
function questionCount(exam, section, data) {
  if (section === 'grammar') {
    if (exam === 'toefl') return data.questions.length;
    return data.grammarQuestions.length + data.vocabQuestions.length;
  }
  if (section === 'reading') {
    if (exam === 'toefl') return data.questions.length;
    return data.part1.questions.length + data.part2.answers.length + data.part3.questions.length;
  }
  if (section === 'listening') return data.questions.length;
  if (section === 'writing') {
    if (exam === 'toefl') return 2;
    return data.tasks.length;
  }
  return 0;
}

/**
 * Pure scoring engine — calculates score/pass from answers without touching the DOM.
 *
 * @param {string} section
 * @param {string} exam
 * @param {object} testData
 * @param {object} answers         { [qIndex]: optionIndex }
 * @param {object} gapAnswers      { [gapIndex]: word }
 * @param {object} matchAnswers    { [qIndex]: textId }
 * @param {object} writingResponses { [taskKey]: text }
 * @returns {{ correct: number, total: number, score: number|null, passed: boolean|null, reviewItems: Array }}
 */
function calculateScore(section, exam, testData, answers, gapAnswers, matchAnswers, writingResponses) {
  const isToefl = exam === 'toefl';
  let correct = 0, total = 0;
  const reviewItems = [];

  if (section === 'reading' && isToefl) {
    testData.questions.forEach((q, i) => {
      total++;
      const userAns = answers[i];
      const isCorrect = userAns === q.correct;
      if (isCorrect) correct++;
      reviewItems.push({
        type: 'mc', question: q.q, userAns, correctAns: q.correct,
        options: q.options, explanation: q.explanation, isCorrect
      });
    });

  } else if (section === 'reading' && !isToefl) {
    // Part 1: matching
    testData.part1.questions.forEach((q, i) => {
      total++;
      const userVal = (matchAnswers || {})[i] || '';
      const correctVal = testData.part1.texts[q.correct].id;
      const isCorrect = userVal === correctVal;
      if (isCorrect) correct++;
      reviewItems.push({
        type: 'match', question: q.q, userAns: userVal,
        correctAns: correctVal, explanation: q.explanation, isCorrect
      });
    });
    // Part 2: gap fill
    testData.part2.answers.forEach((a, i) => {
      total++;
      const userVal = (gapAnswers || {})[i] || '';
      const correctVal = testData.part2.wordBank[a.correct];
      const isCorrect = userVal === correctVal;
      if (isCorrect) correct++;
      reviewItems.push({
        type: 'gap', question: `Gap [${i}] en el texto`, userAns: userVal,
        correctAns: correctVal, explanation: a.explanation, isCorrect
      });
    });
    // Part 3: comprehension
    testData.part3.questions.forEach((q, i) => {
      total++;
      const qIdx = `p3_${i}`;
      const userAns = (answers || {})[qIdx];
      const isCorrect = userAns === q.correct;
      if (isCorrect) correct++;
      reviewItems.push({
        type: 'mc', question: q.q, userAns, correctAns: q.correct,
        options: q.options, explanation: q.explanation, isCorrect
      });
    });

  } else if (section === 'grammar' && isToefl) {
    testData.questions.forEach((q, i) => {
      total++;
      const isCorrect = answers[i] === q.correct;
      if (isCorrect) correct++;
      reviewItems.push({
        type: 'mc', question: q.q, userAns: answers[i], correctAns: q.correct,
        options: q.options, explanation: q.explanation, isCorrect
      });
    });

  } else if (section === 'grammar' && !isToefl) {
    const all = [...testData.grammarQuestions, ...testData.vocabQuestions];
    all.forEach((q, i) => {
      total++;
      const isCorrect = answers[i] === q.correct;
      if (isCorrect) correct++;
      reviewItems.push({
        type: 'mc', question: q.q, userAns: answers[i], correctAns: q.correct,
        options: q.options, explanation: q.explanation, isCorrect
      });
    });

  } else if (section === 'listening') {
    testData.questions.forEach((q, i) => {
      total++;
      const isCorrect = answers[i] === q.correct;
      if (isCorrect) correct++;
      reviewItems.push({
        type: 'mc', question: q.q, userAns: answers[i], correctAns: q.correct,
        options: q.options, explanation: q.explanation, isCorrect
      });
    });

  } else if (section === 'writing') {
    const tasks = isToefl ? [testData.task1, testData.task2] : testData.tasks;
    const responses = writingResponses || {};
    tasks.forEach((t, i) => {
      const key = `task_${i}`;
      const text = responses[key] || '';
      const words = countWords(text);
      reviewItems.push({
        type: 'writing',
        taskLabel: isToefl ? (t.type || `Tarea ${i + 1}`) : (t.part || `Tarea ${i + 1}`),
        prompt: t.prompt,
        userText: text,
        wordCount: words,
        rubric: t.rubric || []
      });
    });
  }

  const score = total > 0 ? Math.round((correct / total) * 100) : null;
  const passed = score !== null ? score >= 60 : null;
  return { correct, total, score, passed, reviewItems };
}

// ── Browser / Node dual export ────────────────────────────
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { countWords, getVersionKey, nextVersion, questionCount, calculateScore };
}
