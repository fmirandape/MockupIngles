// ============================================================
// tests/data.test.js — Data integrity tests for js/data.js
//
// These tests verify that every question object has the correct
// shape, and that answer indices are in-bounds. A failure here
// means exam content is broken and will silently score wrong
// or crash during rendering.
// ============================================================

const { TOEFL, APTIS } = require('../js/data.js');

// ── Helpers ──────────────────────────────────────────────────

/**
 * Assert that a standard MC question object is structurally valid.
 */
function expectValidMCQuestion(q) {
  expect(typeof q.q).toBe('string');
  expect(q.q.length).toBeGreaterThan(0);
  expect(Array.isArray(q.options)).toBe(true);
  expect(q.options.length).toBe(4);
  q.options.forEach(opt => {
    expect(typeof opt).toBe('string');
    expect(opt.length).toBeGreaterThan(0);
  });
  expect(typeof q.correct).toBe('number');
  expect(q.correct).toBeGreaterThanOrEqual(0);
  expect(q.correct).toBeLessThan(q.options.length);
  expect(typeof q.explanation).toBe('string');
  expect(q.explanation.length).toBeGreaterThan(0);
}

// ── TOEFL ─────────────────────────────────────────────────────

describe('TOEFL data', () => {
  test('has exactly 3 reading versions', () => {
    expect(TOEFL.reading).toHaveLength(3);
  });

  test('has exactly 3 grammar versions', () => {
    expect(TOEFL.grammar).toHaveLength(3);
  });

  test('has exactly 3 listening versions', () => {
    expect(TOEFL.listening).toHaveLength(3);
  });

  test('has exactly 3 writing versions', () => {
    expect(TOEFL.writing).toHaveLength(3);
  });

  describe('TOEFL reading — all questions are valid MC', () => {
    TOEFL.reading.forEach((version, vi) => {
      test(`version ${vi + 1} has non-empty title and passage`, () => {
        expect(version.title).toBeTruthy();
        expect(version.passage.length).toBeGreaterThan(0);
      });

      test(`version ${vi + 1} has 10 questions`, () => {
        expect(version.questions).toHaveLength(10);
      });

      version.questions.forEach((q, qi) => {
        test(`version ${vi + 1} Q${qi + 1} is a valid MC question`, () => {
          expectValidMCQuestion(q);
        });
      });
    });
  });

  describe('TOEFL grammar — all questions are valid MC', () => {
    TOEFL.grammar.forEach((version, vi) => {
      test(`version ${vi + 1} has 20 questions`, () => {
        expect(version.questions).toHaveLength(20);
      });

      version.questions.forEach((q, qi) => {
        test(`version ${vi + 1} Q${qi + 1} is a valid MC question`, () => {
          expectValidMCQuestion(q);
        });
      });
    });
  });

  describe('TOEFL listening — all questions are valid MC', () => {
    TOEFL.listening.forEach((version, vi) => {
      test(`version ${vi + 1} has tracks array`, () => {
        expect(Array.isArray(version.tracks)).toBe(true);
        expect(version.tracks.length).toBeGreaterThan(0);
      });

      test(`version ${vi + 1} has at least 1 question`, () => {
        expect(version.questions.length).toBeGreaterThan(0);
      });

      version.questions.forEach((q, qi) => {
        test(`version ${vi + 1} Q${qi + 1} is a valid MC question`, () => {
          expectValidMCQuestion(q);
        });
      });
    });
  });

  describe('TOEFL writing — tasks have required fields', () => {
    TOEFL.writing.forEach((version, vi) => {
      test(`version ${vi + 1} has task1 and task2`, () => {
        expect(version.task1).toBeDefined();
        expect(version.task2).toBeDefined();
      });

      ['task1', 'task2'].forEach(taskKey => {
        test(`version ${vi + 1} ${taskKey} has a non-empty prompt`, () => {
          expect(typeof version[taskKey].prompt).toBe('string');
          expect(version[taskKey].prompt.length).toBeGreaterThan(0);
        });

        test(`version ${vi + 1} ${taskKey} has a rubric array`, () => {
          expect(Array.isArray(version[taskKey].rubric)).toBe(true);
          expect(version[taskKey].rubric.length).toBeGreaterThan(0);
        });
      });
    });
  });
});

// ── APTIS ─────────────────────────────────────────────────────

describe('APTIS data', () => {
  test('has exactly 3 grammar versions', () => {
    expect(APTIS.grammar).toHaveLength(3);
  });

  test('has exactly 3 reading versions', () => {
    expect(APTIS.reading).toHaveLength(3);
  });

  test('has exactly 3 listening versions', () => {
    expect(APTIS.listening).toHaveLength(3);
  });

  test('has exactly 3 writing versions', () => {
    expect(APTIS.writing).toHaveLength(3);
  });

  describe('APTIS grammar — grammarQuestions + vocabQuestions', () => {
    APTIS.grammar.forEach((version, vi) => {
      test(`version ${vi + 1} has 15 grammar questions`, () => {
        expect(version.grammarQuestions).toHaveLength(15);
      });

      test(`version ${vi + 1} has 10 vocab questions`, () => {
        expect(version.vocabQuestions).toHaveLength(10);
      });

      version.grammarQuestions.forEach((q, qi) => {
        test(`version ${vi + 1} grammarQ${qi + 1} is valid MC`, () => {
          expectValidMCQuestion(q);
        });
      });

      version.vocabQuestions.forEach((q, qi) => {
        test(`version ${vi + 1} vocabQ${qi + 1} is valid MC`, () => {
          expectValidMCQuestion(q);
        });
      });
    });
  });

  describe('APTIS reading — 3-part structure', () => {
    APTIS.reading.forEach((version, vi) => {
      // Part 1: matching
      test(`version ${vi + 1} part1 has texts array with IDs`, () => {
        expect(Array.isArray(version.part1.texts)).toBe(true);
        version.part1.texts.forEach(t => {
          expect(typeof t.id).toBe('string');
          expect(typeof t.text).toBe('string');
        });
      });

      test(`version ${vi + 1} part1 questions have correct indices in-bounds`, () => {
        version.part1.questions.forEach(q => {
          expect(q.correct).toBeGreaterThanOrEqual(0);
          expect(q.correct).toBeLessThan(version.part1.texts.length);
        });
      });

      // Part 2: gap fill
      test(`version ${vi + 1} part2 has wordBank, passage, and answers`, () => {
        expect(Array.isArray(version.part2.wordBank)).toBe(true);
        expect(typeof version.part2.passage).toBe('string');
        expect(Array.isArray(version.part2.answers)).toBe(true);
      });

      test(`version ${vi + 1} part2 passage contains the right number of placeholders`, () => {
        const { passage, answers } = version.part2;
        answers.forEach((_, i) => {
          expect(passage).toContain(`[${i}]`);
        });
      });

      test(`version ${vi + 1} part2 answer.correct indices are valid wordBank indices`, () => {
        const { wordBank, answers } = version.part2;
        answers.forEach(a => {
          expect(a.correct).toBeGreaterThanOrEqual(0);
          expect(a.correct).toBeLessThan(wordBank.length);
        });
      });

      // Part 3: comprehension
      test(`version ${vi + 1} part3 has passage and questions`, () => {
        expect(version.part3.passage.length).toBeGreaterThan(0);
        expect(version.part3.questions.length).toBeGreaterThan(0);
      });

      version.part3.questions.forEach((q, qi) => {
        test(`version ${vi + 1} part3 Q${qi + 1} is valid MC`, () => {
          expectValidMCQuestion(q);
        });
      });
    });
  });

  describe('APTIS listening — questions are valid MC', () => {
    APTIS.listening.forEach((version, vi) => {
      test(`version ${vi + 1} has at least 1 question`, () => {
        expect(version.questions.length).toBeGreaterThan(0);
      });

      version.questions.forEach((q, qi) => {
        test(`version ${vi + 1} Q${qi + 1} is valid MC`, () => {
          expectValidMCQuestion(q);
        });
      });
    });
  });

  describe('APTIS writing — tasks have required fields', () => {
    APTIS.writing.forEach((version, vi) => {
      test(`version ${vi + 1} has tasks array with at least 1 task`, () => {
        expect(Array.isArray(version.tasks)).toBe(true);
        expect(version.tasks.length).toBeGreaterThan(0);
      });

      version.tasks.forEach((task, ti) => {
        test(`version ${vi + 1} task ${ti + 1} has a non-empty prompt`, () => {
          expect(typeof task.prompt).toBe('string');
          expect(task.prompt.length).toBeGreaterThan(0);
        });
      });
    });
  });
});
