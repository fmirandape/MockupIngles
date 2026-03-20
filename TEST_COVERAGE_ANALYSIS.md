# Test Coverage Analysis — MockupIngles

## Current State

**Zero test coverage.** The project has no test files, no test framework, no coverage tooling, and no `package.json`. It is a vanilla JS SPA served as static files.

---

## Recommended Test Infrastructure

Before writing any tests, the following needs to be set up:

```bash
npm init -y
npm install --save-dev jest jest-environment-jsdom
```

Add to `package.json`:
```json
{
  "scripts": {
    "test": "jest",
    "test:coverage": "jest --coverage"
  },
  "jest": {
    "testEnvironment": "jsdom"
  }
}
```

Because `app.js` uses an IIFE that references globals (`TOEFL`, `APTIS`, `localStorage`, `document`), tests will need to load or mock those dependencies. The recommended approach is to extract pure functions into a separate `js/utils.js` module so they can be imported and tested independently.

---

## Priority Areas for Improvement

### 1. Pure Utility Functions (Highest Priority — Easy, High Value)

These functions have no DOM dependencies and are straightforward to unit test:

#### `countWords(text)` — `app.js:483`
**Why:** Used in writing evaluation and live word count display. Wrong word counts give students incorrect feedback.

```js
// Proposed tests
countWords('')            // → 0
countWords('   ')         // → 0
countWords('hello world') // → 2
countWords('  hello  world  ') // → 2 (trims correctly)
countWords('one')         // → 1
```

#### `nextVersion(exam, section)` — `app.js:49`
**Why:** Controls version cycling (1→2→3→1). If broken, students always get the same test version, defeating the rotation purpose.

```js
// Proposed tests
// First call with no prior history → returns 1
// Second call → returns 2
// Third call → returns 3
// Fourth call → wraps back to 1 (modulo logic)
// Different exam+section combinations are independent
```

#### `getVersionKey(exam, section)` — `app.js:47`
**Why:** Key generation for localStorage. A collision here would corrupt version history for different exams/sections.

```js
getVersionKey('toefl', 'reading')  // → 'lastVersion_toefl_reading'
getVersionKey('aptis', 'grammar')  // → 'lastVersion_aptis_grammar'
// toefl and aptis keys must be different
// all 8 combinations (2 exams × 4 sections) must be unique
```

#### `questionCount(exam, section, data)` — `app.js:84`
**Why:** Determines progress bar totals, navigation limits, and intro screen stats. An off-by-one error here causes navigation to get stuck or skip the last question.

```js
// TOEFL reading: data.questions.length
// TOEFL grammar: data.questions.length
// APTIS grammar: grammarQuestions.length + vocabQuestions.length
// APTIS reading: part1.questions.length + part2.answers.length + part3.questions.length
// TOEFL writing: always 2
// APTIS writing: data.tasks.length
// Listening: data.questions.length
```

---

### 2. Score Calculation Logic (Highest Priority — Critical for Correctness)

`finishTest()` at `app.js:586` is the most complex function and the most critical for correctness. A bug here means students get wrong scores. It has **6 distinct branches** with no test coverage:

| Branch | Complexity |
|--------|-----------|
| TOEFL Reading — MC scoring | Medium |
| APTIS Reading — 3-part scoring (match + gap + MC) | High |
| TOEFL Grammar — MC scoring | Medium |
| APTIS Grammar — combined grammarQ + vocabQ | Medium |
| Listening — MC scoring | Medium |
| Writing — no score, word count only | Low |

**Specific scenarios to test:**

```js
// All correct → score = 100
// All wrong → score = 0
// Half correct → score = 50
// Unanswered questions count as wrong
// Pass threshold: score >= 60 → passed = true
// score = 59 → passed = false
// score = 60 → passed = true
// Writing section → score = null, passed = null

// APTIS Reading Part 2 (gap fill): answer index maps to wordBank array
// correctVal = testData.part2.wordBank[a.correct]
// A wrong index in the data would silently score incorrectly

// APTIS Reading Part 1 (matching):
// correctVal = testData.part1.texts[q.correct].id
// User answer is a text ID string, not an index
```

---

### 3. Data Integrity Validation (High Priority — Catches Content Bugs)

`data.js` (711 lines) contains all exam content. Structural bugs in the data silently break rendering and scoring without throwing errors.

**Tests to write (data contract validation):**

```js
// For every question in TOEFL and APTIS:
// - q.options is an array of 4 elements
// - q.correct is a valid index: 0 <= q.correct < q.options.length
// - q.q is a non-empty string
// - q.explanation is a non-empty string

// For TOEFL: exactly 3 versions per section
// For APTIS reading: each version has part1, part2, part3
// For APTIS reading Part 2:
//   - passage contains [0], [1], ... [n-1] placeholders
//   - answers.length matches placeholder count
//   - each answer.correct is a valid wordBank index
// For writing: each task has prompt and rubric
// For listening: each version has tracks array and questions array
```

This type of test (data shape validation) catches typos and structural mistakes when new content is added.

---

### 4. Navigation and State Transitions (Medium Priority)

The navigation logic has boundary conditions that are easy to break:

#### `nextQuestion()` — `app.js:564`
```js
// currentQ at last question → does NOT increment beyond total-1
// currentQ at 0 → can go to 1
// Each section/exam combination calculates total differently (4 × 2 = 8 branches)
```

#### `prevQuestion()` — `app.js:557`
```js
// currentQ = 0 → does nothing (boundary guard)
// currentQ > 0 → decrements
```

#### `goBack()` — `app.js:885`
```js
// previousScreen = 'home' → calls goHome()
// state.exam = null → calls goHome()
// previousScreen = 'dashboard' AND exam set → calls showDashboard()
```

#### `prepareTest()` — `app.js:167`
```js
// Resets answers, writingResponses, gapAnswers, matchAnswers to {}
// Sets currentQ to 0
// version is set via nextVersion() (not hardcoded)
// state.testData = correct data object for exam/section/version
```

---

### 5. History Management (Medium Priority)

localStorage operations are prone to edge cases:

#### `getHistory()` — `app.js:35`
```js
// Empty localStorage → returns []
// Corrupted JSON in localStorage → returns [] (not throws)
// Valid history → returns parsed array
```

#### `saveToHistory(entry)` — `app.js:40`
```js
// Adds entry to front (unshift)
// Caps history at 50 entries (oldest entry dropped)
// Date is added in 'es-ES' locale format
// Entry 51+ is removed
```

#### `updateHomeStats()` — `app.js:102`
```js
// Empty history → total=0, avg='—', pass=0
// History with only writing (score=null) → avg='—'
// Mixed history → avg is rounded, pass count is entries with score >= 60
// Pass threshold is exactly 60 (not 61)
```

---

### 6. HTML Generation Functions (Lower Priority — Snapshot/Integration Tests)

These functions build DOM strings and are harder to unit test but valuable as snapshot tests:

| Function | Location | Risk |
|----------|----------|------|
| `renderQuestionCard(q, idx, selected, exam, total)` | `app.js:494` | Selected option not highlighted correctly |
| `buildMCReview(item, i, exam)` | `app.js:775` | Wrong answer shown as correct or vice versa |
| `buildWritingReview(item, i)` | `app.js:792` | Word count not shown, rubric missing |
| `buildAptisReadingHTML(data)` | `app.js:289` | Gap indices misaligned, selects not populated |
| `buildAudioSection(data)` | `app.js:410` | Audio src paths wrong |

**Key test cases for `renderQuestionCard`:**
```js
// selected === undefined → no option has 'selected' class
// selected === 0 → first option has 'selected' class
// exam === 'aptis' → uses 'aptis-selected' class, not 'selected'
// exam === 'toefl' → uses 'selected' class
// question number displayed as idx+1 (1-based)
```

**Key test cases for `buildMCReview`:**
```js
// isCorrect = true → shows ✅, no "Tu respuesta" div
// isCorrect = false → shows ❌, shows "Tu respuesta" with wrong answer
// userAns = undefined → shows "(Sin respuesta)"
// item.options absent (match type) → shows raw userAns value
```

---

## Summary Table

| Area | Priority | Difficulty | Risk if Untested |
|------|----------|------------|-----------------|
| `countWords` | High | Low | Wrong word counts in writing |
| `nextVersion` + `getVersionKey` | High | Low | Same version always shown |
| `questionCount` | High | Low | Nav broken, progress wrong |
| Score calculation (`finishTest`) | Critical | Medium | Wrong grades for students |
| Data integrity (all questions) | High | Medium | Silent rendering/scoring bugs |
| `getHistory` / `saveToHistory` | Medium | Low | History corrupted or lost |
| `updateHomeStats` | Medium | Low | Wrong stats on home screen |
| Navigation boundaries | Medium | Medium | Can skip last question |
| State reset in `prepareTest` | Medium | Low | Answers bleed between sessions |
| HTML generation (snapshot) | Low | High | Visual regressions |

---

## Suggested First Steps

1. **Set up Jest with jsdom** — enables DOM-based and pure function tests
2. **Extract pure functions** (`countWords`, `questionCount`, `getVersionKey`, `nextVersion`) into `js/utils.js` for easy import
3. **Write data contract tests first** — they catch the most bugs with the least effort and run without DOM
4. **Write `finishTest` scoring tests** — mock `state` and test each of the 6 scoring branches
5. **Add to CI** — run tests on every push with GitHub Actions

The estimated coverage achievable without DOM mocking: ~40%. With jsdom mocking: ~75%+.
