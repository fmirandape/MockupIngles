// ============================================================
// tests/scoring.test.js — Tests for calculateScore() in utils.js
//
// Covers all 6 scoring branches:
//   TOEFL reading, APTIS reading (3-part), TOEFL grammar,
//   APTIS grammar, listening (shared), writing (no score)
// ============================================================

const { calculateScore } = require('../js/utils.js');

// ── Minimal fixtures ─────────────────────────────────────────

const makeMCQuestion = (correct = 0) => ({
  q: 'Sample question?',
  options: ['A', 'B', 'C', 'D'],
  correct,
  explanation: 'Explanation text.'
});

// TOEFL reading — 4 questions, correct answers at indices 0,1,2,3
const toeflReadingData = {
  title: 'Test Passage',
  passage: 'Some text.',
  questions: [
    makeMCQuestion(0),
    makeMCQuestion(1),
    makeMCQuestion(2),
    makeMCQuestion(3),
  ]
};

// TOEFL grammar — 3 questions
const toeflGrammarData = {
  questions: [makeMCQuestion(1), makeMCQuestion(2), makeMCQuestion(0)]
};

// APTIS grammar — 2 grammar + 2 vocab
const aptisGrammarData = {
  grammarQuestions: [makeMCQuestion(0), makeMCQuestion(1)],
  vocabQuestions:   [makeMCQuestion(2), makeMCQuestion(3)]
};

// Listening — 3 questions
const listeningData = {
  questions: [makeMCQuestion(0), makeMCQuestion(1), makeMCQuestion(2)],
  tracks: [],
  title: 'Test Audio',
  instructions: ''
};

// APTIS reading — 3-part structure
const aptisReadingData = {
  part1: {
    texts: [{ id: 'A', text: 'text A' }, { id: 'B', text: 'text B' }, { id: 'C', text: 'text C' }],
    questions: [
      { q: 'Match 1', correct: 0, explanation: 'Answer is A.' },  // correct → texts[0].id = 'A'
      { q: 'Match 2', correct: 2, explanation: 'Answer is C.' },  // correct → texts[2].id = 'C'
    ]
  },
  part2: {
    wordBank: ['run', 'jump', 'walk', 'swim'],
    passage: 'She likes to [0] and [1] in the park.',
    answers: [
      { blank: 0, correct: 2, explanation: 'walk' }, // wordBank[2] = 'walk'
      { blank: 1, correct: 0, explanation: 'run' },  // wordBank[0] = 'run'
    ]
  },
  part3: {
    passage: 'Some passage text.',
    questions: [makeMCQuestion(1), makeMCQuestion(3)]
  }
};

// TOEFL writing — task1 + task2
const toeflWritingData = {
  task1: { type: 'Integrated', prompt: 'Read and write.', rubric: [{ criterion: 'Content', description: 'Covers the points.' }] },
  task2: { type: 'Independent', prompt: 'Write an essay.', rubric: [{ criterion: 'Language', description: 'B1+ grammar.' }] }
};

// APTIS writing — tasks array
const aptisWritingData = {
  tasks: [
    { part: 'Part 1', prompt: 'Write a note.', rubric: [] },
    { part: 'Part 2', prompt: 'Write a message.', rubric: [] },
    { part: 'Part 3', prompt: 'Write a formal email.', rubric: [] }
  ]
};

// ── TOEFL Reading ─────────────────────────────────────────────

describe('calculateScore — TOEFL reading', () => {
  test('all correct → score 100, passed true', () => {
    const answers = { 0: 0, 1: 1, 2: 2, 3: 3 };
    const result = calculateScore('reading', 'toefl', toeflReadingData, answers, {}, {}, {});
    expect(result.correct).toBe(4);
    expect(result.total).toBe(4);
    expect(result.score).toBe(100);
    expect(result.passed).toBe(true);
  });

  test('all wrong → score 0, passed false', () => {
    const answers = { 0: 1, 1: 0, 2: 1, 3: 0 };
    const result = calculateScore('reading', 'toefl', toeflReadingData, answers, {}, {}, {});
    expect(result.correct).toBe(0);
    expect(result.score).toBe(0);
    expect(result.passed).toBe(false);
  });

  test('unanswered questions count as wrong', () => {
    const answers = {}; // nothing answered
    const result = calculateScore('reading', 'toefl', toeflReadingData, answers, {}, {}, {});
    expect(result.correct).toBe(0);
    expect(result.total).toBe(4);
    expect(result.score).toBe(0);
  });

  test('2 out of 4 correct → score 50', () => {
    const answers = { 0: 0, 1: 1, 2: 99, 3: 99 }; // first two correct
    const result = calculateScore('reading', 'toefl', toeflReadingData, answers, {}, {}, {});
    expect(result.correct).toBe(2);
    expect(result.score).toBe(50);
  });

  test('reviewItems has correct type and isCorrect flags', () => {
    const answers = { 0: 0, 1: 0, 2: 0, 3: 0 }; // Q0 correct, Q1-Q3 wrong
    const result = calculateScore('reading', 'toefl', toeflReadingData, answers, {}, {}, {});
    expect(result.reviewItems).toHaveLength(4);
    expect(result.reviewItems[0].isCorrect).toBe(true);
    expect(result.reviewItems[1].isCorrect).toBe(false);
    result.reviewItems.forEach(item => expect(item.type).toBe('mc'));
  });
});

// ── TOEFL Grammar ─────────────────────────────────────────────

describe('calculateScore — TOEFL grammar', () => {
  test('all correct → score 100', () => {
    const answers = { 0: 1, 1: 2, 2: 0 }; // matches makeMCQuestion values
    const result = calculateScore('grammar', 'toefl', toeflGrammarData, answers, {}, {}, {});
    expect(result.score).toBe(100);
    expect(result.total).toBe(3);
  });

  test('none correct → score 0', () => {
    const answers = { 0: 3, 1: 3, 2: 3 };
    const result = calculateScore('grammar', 'toefl', toeflGrammarData, answers, {}, {}, {});
    expect(result.score).toBe(0);
  });
});

// ── APTIS Grammar ─────────────────────────────────────────────

describe('calculateScore — APTIS grammar', () => {
  test('counts grammarQuestions + vocabQuestions as total', () => {
    const result = calculateScore('grammar', 'aptis', aptisGrammarData, {}, {}, {}, {});
    expect(result.total).toBe(4); // 2 + 2
  });

  test('answers index runs across merged grammarQ + vocabQ array', () => {
    // grammarQ: indices 0,1  (correct: 0, 1)
    // vocabQ:   indices 2,3  (correct: 2, 3)
    const answers = { 0: 0, 1: 1, 2: 2, 3: 3 };
    const result = calculateScore('grammar', 'aptis', aptisGrammarData, answers, {}, {}, {});
    expect(result.correct).toBe(4);
    expect(result.score).toBe(100);
  });
});

// ── Listening (shared path) ───────────────────────────────────

describe('calculateScore — listening', () => {
  test('all correct → score 100', () => {
    const answers = { 0: 0, 1: 1, 2: 2 };
    const result = calculateScore('listening', 'toefl', listeningData, answers, {}, {}, {});
    expect(result.score).toBe(100);
    expect(result.total).toBe(3);
  });

  test('aptis listening uses same path', () => {
    const answers = { 0: 0, 1: 0, 2: 0 }; // Q1 and Q2 wrong
    const result = calculateScore('listening', 'aptis', listeningData, answers, {}, {}, {});
    expect(result.correct).toBe(1); // only index 0 correct (correct=0)
    expect(result.total).toBe(3);
  });
});

// ── Pass/fail threshold ───────────────────────────────────────

describe('calculateScore — pass/fail threshold', () => {
  // 10-question set for easy percentage calculation
  const tenQData = { questions: Array.from({ length: 10 }, (_, i) => makeMCQuestion(i % 4)) };

  const makeAnswers = (numCorrect) => {
    const answers = {};
    tenQData.questions.forEach((q, i) => {
      answers[i] = i < numCorrect ? q.correct : (q.correct + 1) % 4;
    });
    return answers;
  };

  test('score 60 → passed true', () => {
    const result = calculateScore('grammar', 'toefl', tenQData, makeAnswers(6), {}, {}, {});
    expect(result.score).toBe(60);
    expect(result.passed).toBe(true);
  });

  test('score 59 → passed false', () => {
    // Use a 100-question dataset to get exactly 59%: not practical, test near-60 with rounding
    // 3 correct out of 5 = 60%, 2 out of 5 = 40%
    // Use 17 correct out of 29 = 58.62% → rounds to 59
    const smallData = { questions: Array.from({ length: 29 }, (_, i) => makeMCQuestion(0)) };
    const answers17 = {};
    for (let i = 0; i < 17; i++) answers17[i] = 0;   // correct
    for (let i = 17; i < 29; i++) answers17[i] = 1;   // wrong
    const result = calculateScore('grammar', 'toefl', smallData, answers17, {}, {}, {});
    expect(result.score).toBe(59);
    expect(result.passed).toBe(false);
  });

  test('score exactly 0 → passed false', () => {
    const result = calculateScore('grammar', 'toefl', tenQData, makeAnswers(0), {}, {}, {});
    expect(result.score).toBe(0);
    expect(result.passed).toBe(false);
  });
});

// ── APTIS Reading (3-part) ────────────────────────────────────

describe('calculateScore — APTIS reading', () => {
  test('total = part1.questions + part2.answers + part3.questions', () => {
    const result = calculateScore('reading', 'aptis', aptisReadingData, {}, {}, {}, {});
    expect(result.total).toBe(2 + 2 + 2); // 6
  });

  test('part1 matching: userVal must equal texts[q.correct].id to be correct', () => {
    const matchAnswers = { 0: 'A', 1: 'C' }; // both correct
    const result = calculateScore('reading', 'aptis', aptisReadingData, {}, {}, matchAnswers, {});
    const part1Items = result.reviewItems.filter(r => r.type === 'match');
    expect(part1Items[0].isCorrect).toBe(true);
    expect(part1Items[1].isCorrect).toBe(true);
  });

  test('part1 matching: wrong text id is incorrect', () => {
    const matchAnswers = { 0: 'B', 1: 'A' }; // both wrong
    const result = calculateScore('reading', 'aptis', aptisReadingData, {}, {}, matchAnswers, {});
    const part1Items = result.reviewItems.filter(r => r.type === 'match');
    expect(part1Items[0].isCorrect).toBe(false);
    expect(part1Items[1].isCorrect).toBe(false);
  });

  test('part2 gap fill: userVal must equal wordBank[a.correct]', () => {
    const gapAnswers = { 0: 'walk', 1: 'run' }; // wordBank[2]='walk', wordBank[0]='run'
    const result = calculateScore('reading', 'aptis', aptisReadingData, {}, gapAnswers, {}, {});
    const gapItems = result.reviewItems.filter(r => r.type === 'gap');
    expect(gapItems[0].isCorrect).toBe(true);
    expect(gapItems[1].isCorrect).toBe(true);
  });

  test('part2 gap fill: wrong word is incorrect', () => {
    const gapAnswers = { 0: 'swim', 1: 'jump' }; // wrong
    const result = calculateScore('reading', 'aptis', aptisReadingData, {}, gapAnswers, {}, {});
    const gapItems = result.reviewItems.filter(r => r.type === 'gap');
    expect(gapItems[0].isCorrect).toBe(false);
    expect(gapItems[1].isCorrect).toBe(false);
  });

  test('part3 MC uses p3_N keys in answers', () => {
    const answers = { p3_0: 1, p3_1: 3 }; // both correct
    const result = calculateScore('reading', 'aptis', aptisReadingData, answers, {}, {}, {});
    const mcItems = result.reviewItems.filter(r => r.type === 'mc');
    expect(mcItems[0].isCorrect).toBe(true);
    expect(mcItems[1].isCorrect).toBe(true);
  });

  test('unanswered parts score 0', () => {
    const result = calculateScore('reading', 'aptis', aptisReadingData, {}, {}, {}, {});
    expect(result.correct).toBe(0);
    expect(result.total).toBe(6);
    expect(result.score).toBe(0);
  });
});

// ── Writing (no numeric score) ────────────────────────────────

describe('calculateScore — writing', () => {
  test('TOEFL writing returns score null and passed null', () => {
    const result = calculateScore('writing', 'toefl', toeflWritingData, {}, {}, {}, {});
    expect(result.score).toBeNull();
    expect(result.passed).toBeNull();
    expect(result.total).toBe(0);
  });

  test('APTIS writing returns score null and passed null', () => {
    const result = calculateScore('writing', 'aptis', aptisWritingData, {}, {}, {}, {});
    expect(result.score).toBeNull();
    expect(result.passed).toBeNull();
  });

  test('TOEFL writing builds 2 reviewItems of type writing', () => {
    const result = calculateScore('writing', 'toefl', toeflWritingData, {}, {}, {}, {});
    expect(result.reviewItems).toHaveLength(2);
    result.reviewItems.forEach(item => expect(item.type).toBe('writing'));
  });

  test('APTIS writing builds 3 reviewItems of type writing', () => {
    const result = calculateScore('writing', 'aptis', aptisWritingData, {}, {}, {}, {});
    expect(result.reviewItems).toHaveLength(3);
  });

  test('writing reviewItems include wordCount from writingResponses', () => {
    const writingResponses = { task_0: 'Hello world this is a test response', task_1: '' };
    const result = calculateScore('writing', 'toefl', toeflWritingData, {}, {}, {}, writingResponses);
    expect(result.reviewItems[0].wordCount).toBe(7);
    expect(result.reviewItems[1].wordCount).toBe(0);
  });

  test('missing writingResponses defaults to empty text and 0 wordCount', () => {
    const result = calculateScore('writing', 'toefl', toeflWritingData, {}, {}, {}, undefined);
    expect(result.reviewItems[0].wordCount).toBe(0);
    expect(result.reviewItems[0].userText).toBe('');
  });
});

// ── Score rounding ────────────────────────────────────────────

describe('calculateScore — score rounding', () => {
  test('rounds 66.66... to 67', () => {
    const data = { questions: [makeMCQuestion(0), makeMCQuestion(0), makeMCQuestion(0)] };
    const answers = { 0: 0, 1: 0, 2: 1 }; // 2 correct out of 3
    const result = calculateScore('grammar', 'toefl', data, answers, {}, {}, {});
    expect(result.score).toBe(67);
  });

  test('rounds 33.33... to 33', () => {
    const data = { questions: [makeMCQuestion(0), makeMCQuestion(0), makeMCQuestion(0)] };
    const answers = { 0: 0, 1: 1, 2: 1 }; // 1 correct out of 3
    const result = calculateScore('grammar', 'toefl', data, answers, {}, {}, {});
    expect(result.score).toBe(33);
  });
});
