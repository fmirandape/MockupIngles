// ============================================================
// tests/utils.test.js — Unit tests for js/utils.js
// ============================================================

const {
  countWords,
  getVersionKey,
  nextVersion,
  questionCount,
} = require('../js/utils.js');

// ── countWords ───────────────────────────────────────────────

describe('countWords', () => {
  test('returns 0 for empty string', () => {
    expect(countWords('')).toBe(0);
  });

  test('returns 0 for whitespace-only string', () => {
    expect(countWords('   ')).toBe(0);
    expect(countWords('\t\n')).toBe(0);
  });

  test('counts a single word', () => {
    expect(countWords('hello')).toBe(1);
  });

  test('counts two words separated by a single space', () => {
    expect(countWords('hello world')).toBe(2);
  });

  test('ignores leading and trailing whitespace', () => {
    expect(countWords('  hello world  ')).toBe(2);
  });

  test('collapses multiple internal spaces', () => {
    expect(countWords('one   two   three')).toBe(3);
  });

  test('counts a realistic sentence', () => {
    expect(countWords('The quick brown fox jumps over the lazy dog')).toBe(9);
  });

  test('handles a paragraph of text', () => {
    const para = 'This is a test paragraph with exactly ten words total.';
    expect(countWords(para)).toBe(10);
  });
});

// ── getVersionKey ─────────────────────────────────────────────

describe('getVersionKey', () => {
  test('returns expected key format', () => {
    expect(getVersionKey('toefl', 'reading')).toBe('lastVersion_toefl_reading');
    expect(getVersionKey('aptis', 'grammar')).toBe('lastVersion_aptis_grammar');
  });

  test('all 8 exam+section combinations produce unique keys', () => {
    const exams = ['toefl', 'aptis'];
    const sections = ['reading', 'grammar', 'listening', 'writing'];
    const keys = exams.flatMap(e => sections.map(s => getVersionKey(e, s)));
    const unique = new Set(keys);
    expect(unique.size).toBe(8);
  });

  test('toefl and aptis keys for the same section are different', () => {
    expect(getVersionKey('toefl', 'reading')).not.toBe(getVersionKey('aptis', 'reading'));
  });
});

// ── nextVersion ───────────────────────────────────────────────

describe('nextVersion', () => {
  beforeEach(() => {
    // jsdom provides a fresh localStorage per test file; clear before each test
    localStorage.clear();
  });

  test('first call returns 1 when no history', () => {
    expect(nextVersion('toefl', 'reading')).toBe(1);
  });

  test('cycles 1 → 2 → 3 → 1', () => {
    expect(nextVersion('toefl', 'reading')).toBe(1);
    expect(nextVersion('toefl', 'reading')).toBe(2);
    expect(nextVersion('toefl', 'reading')).toBe(3);
    expect(nextVersion('toefl', 'reading')).toBe(1);
  });

  test('different exam+section combinations are independent', () => {
    nextVersion('toefl', 'reading'); // toefl/reading = 1
    nextVersion('toefl', 'reading'); // toefl/reading = 2

    // aptis/reading starts fresh
    expect(nextVersion('aptis', 'reading')).toBe(1);
    // toefl/grammar starts fresh
    expect(nextVersion('toefl', 'grammar')).toBe(1);
    // toefl/reading continues its own sequence
    expect(nextVersion('toefl', 'reading')).toBe(3);
  });

  test('persists version in localStorage', () => {
    nextVersion('aptis', 'grammar');
    const key = getVersionKey('aptis', 'grammar');
    expect(localStorage.getItem(key)).toBe('1');
  });
});

// ── questionCount ─────────────────────────────────────────────

describe('questionCount', () => {
  // ── TOEFL ──
  describe('TOEFL reading', () => {
    test('returns data.questions.length', () => {
      const data = { questions: new Array(10).fill({}) };
      expect(questionCount('toefl', 'reading', data)).toBe(10);
    });
  });

  describe('TOEFL grammar', () => {
    test('returns data.questions.length', () => {
      const data = { questions: new Array(20).fill({}) };
      expect(questionCount('toefl', 'grammar', data)).toBe(20);
    });
  });

  describe('TOEFL listening', () => {
    test('returns data.questions.length', () => {
      const data = { questions: new Array(6).fill({}) };
      expect(questionCount('toefl', 'listening', data)).toBe(6);
    });
  });

  describe('TOEFL writing', () => {
    test('always returns 2 (task1 + task2)', () => {
      const data = {}; // structure irrelevant for TOEFL writing
      expect(questionCount('toefl', 'writing', data)).toBe(2);
    });
  });

  // ── APTIS ──
  describe('APTIS grammar', () => {
    test('sums grammarQuestions and vocabQuestions', () => {
      const data = {
        grammarQuestions: new Array(15).fill({}),
        vocabQuestions: new Array(10).fill({})
      };
      expect(questionCount('aptis', 'grammar', data)).toBe(25);
    });
  });

  describe('APTIS reading', () => {
    test('sums part1.questions + part2.answers + part3.questions', () => {
      const data = {
        part1: { questions: new Array(5).fill({}) },
        part2: { answers: new Array(6).fill({}) },
        part3: { questions: new Array(5).fill({}) }
      };
      expect(questionCount('aptis', 'reading', data)).toBe(16);
    });
  });

  describe('APTIS listening', () => {
    test('returns data.questions.length', () => {
      const data = { questions: new Array(8).fill({}) };
      expect(questionCount('aptis', 'listening', data)).toBe(8);
    });
  });

  describe('APTIS writing', () => {
    test('returns data.tasks.length', () => {
      const data = { tasks: new Array(3).fill({}) };
      expect(questionCount('aptis', 'writing', data)).toBe(3);
    });
  });

  describe('unknown section', () => {
    test('returns 0', () => {
      expect(questionCount('toefl', 'unknown', {})).toBe(0);
    });
  });
});
