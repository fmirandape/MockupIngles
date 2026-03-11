// ============================================================
// APP.JS — English Exam Practice (TOEFL & APTIS)
// Single-page application logic
// ============================================================

const App = (() => {

  // ── State ──────────────────────────────────────────────────
  let state = {
    exam: null,       // 'toefl' | 'aptis'
    section: null,    // 'reading' | 'grammar' | 'listening' | 'writing'
    version: 1,       // 1 | 2 | 3
    testData: null,   // current test object from DATA
    currentQ: 0,      // current question index
    answers: {},      // { qIndex: answerValue }
    writingResponses: {}, // { taskKey: text }
    gapAnswers: {},   // { gapIndex: selectedWord }
    matchAnswers: {}, // { qIndex: selectedOption }
    previousScreen: 'home',
    startTime: null
  };

  // ── Helpers ────────────────────────────────────────────────
  const $ = id => document.getElementById(id);
  const screens = ['home', 'dashboard', 'intro', 'test', 'results', 'history'];

  function showScreen(name) {
    screens.forEach(s => {
      const el = document.getElementById(`screen-${s}`);
      if (el) el.classList.toggle('active', s === name);
    });
    window.scrollTo(0, 0);
  }

  function getHistory() {
    try { return JSON.parse(localStorage.getItem('examHistory') || '[]'); }
    catch { return []; }
  }

  function saveToHistory(entry) {
    const h = getHistory();
    h.unshift({ ...entry, date: new Date().toLocaleDateString('es-ES') });
    if (h.length > 50) h.pop();
    localStorage.setItem('examHistory', JSON.stringify(h));
  }

  function getVersionKey(exam, section) { return `lastVersion_${exam}_${section}`; }

  function nextVersion(exam, section) {
    const key = getVersionKey(exam, section);
    const last = parseInt(localStorage.getItem(key) || '0');
    const next = (last % 3) + 1;
    localStorage.setItem(key, String(next));
    return next;
  }

  function getExamData(exam, section) {
    if (exam === 'toefl') return TOEFL[section];
    return APTIS[section];
  }

  const SECTION_META = {
    reading:  { icon: '📖', label: 'Reading',              time: '20 min', color: '#1565C0' },
    grammar:  { icon: '📐', label: 'Grammar & Vocabulary', time: '25 min', color: '#1565C0' },
    listening:{ icon: '🎧', label: 'Listening',            time: '15 min', color: '#1565C0' },
    writing:  { icon: '✍️', label: 'Writing',              time: '30 min', color: '#1565C0' }
  };

  const SECTION_DESCS = {
    toefl: {
      reading:   'Comprensión de textos académicos con preguntas de opción múltiple.',
      grammar:   '20 preguntas de gramática B1: tiempos verbales, condicionales, voz pasiva y más.',
      listening: 'Escucha conversaciones y conferencias académicas. Responde preguntas basadas en el audio.',
      writing:   'Task 1 (Integrated): lee y escribe. Task 2 (Independent): ensayo de opinión.'
    },
    aptis: {
      reading:   'Matching, gap fill y comprensión de textos variados. Formato APTIS oficial.',
      grammar:   '25 preguntas: gramática (15) y vocabulario en contexto (10).',
      listening: 'Conversaciones de la vida diaria y situaciones laborales. Formato B1.',
      writing:   '3 tareas: nota breve, mensaje a un amigo y email formal.'
    }
  };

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

  // ── Update home stats ─────────────────────────────────────
  function updateHomeStats() {
    const h = getHistory();
    $('stat-total').textContent = h.length;
    if (h.length === 0) { $('stat-avg').textContent = '—'; $('stat-pass').textContent = '0'; return; }
    const scored = h.filter(e => e.score !== null && e.score !== undefined);
    if (scored.length) {
      const avg = Math.round(scored.reduce((s, e) => s + e.score, 0) / scored.length);
      $('stat-avg').textContent = avg + '%';
      $('stat-pass').textContent = scored.filter(e => e.score >= 60).length;
    } else {
      $('stat-avg').textContent = '—';
    }
  }

  // ── SCREEN: HOME ──────────────────────────────────────────
  function goHome() {
    state.previousScreen = 'home';
    updateHomeStats();
    showScreen('home');
  }

  function selectExam(exam) {
    state.exam = exam;
    state.previousScreen = 'dashboard';
    showDashboard();
  }

  function showDashboard() {
    const exam = state.exam;
    const isPrimary = exam === 'toefl';

    $('dash-title').textContent = exam === 'toefl' ? '🎓 TOEFL iBT' : '🌍 APTIS';
    $('dash-subtitle').textContent = 'Selecciona una sección para practicar';
    $('dash-exam-badge').innerHTML = `<span class="badge badge-${exam}">${exam.toUpperCase()}</span>`;

    const sections = ['reading', 'listening', 'grammar', 'writing'];
    const grid = $('section-grid');
    grid.innerHTML = '';

    sections.forEach(sec => {
      const m = SECTION_META[sec];
      const h = getHistory().filter(e => e.exam === exam && e.section === sec);
      const best = h.length ? Math.max(...h.filter(e => e.score != null).map(e => e.score)) : null;
      const bestHtml = best !== null
        ? `<span class="badge ${best >= 60 ? 'badge-pass' : 'badge-fail'}">Mejor: ${best}%</span>`
        : `<span style="font-size:12px; color:var(--text-muted)">Sin intentos</span>`;

      grid.innerHTML += `
        <div class="section-card ${exam}-section" onclick="App.prepareTest('${sec}')">
          <div class="section-icon">${m.icon}</div>
          <div class="section-info">
            <h3>${m.label}</h3>
            <p style="font-size:12px; color:var(--text-muted);">${SECTION_DESCS[exam][sec]}</p>
            <div class="section-meta">
              <span class="badge badge-b1">⏱ ${m.time}</span>
              ${bestHtml}
            </div>
          </div>
        </div>`;
    });

    showScreen('dashboard');
  }

  // ── SCREEN: INTRO ─────────────────────────────────────────
  function prepareTest(section) {
    state.section = section;
    state.version = nextVersion(state.exam, section);
    state.answers = {};
    state.writingResponses = {};
    state.gapAnswers = {};
    state.matchAnswers = {};
    state.currentQ = 0;

    const data = getExamData(state.exam, section)[state.version - 1];
    state.testData = data;

    const m = SECTION_META[section];
    const exam = state.exam;

    $('intro-icon').textContent = m.icon;
    $('intro-title').textContent = section === 'reading' && data.title
      ? data.title
      : m.label;
    $('intro-subtitle').textContent = SECTION_DESCS[exam][section];
    $('intro-version-badge').textContent = `Versión ${state.version} de 3`;
    $('intro-version-badge').className = `version-badge${exam === 'aptis' ? ' aptis-ver' : ''}`;
    $('intro-q-count').textContent = questionCount(exam, section, data);
    $('intro-time').textContent = m.time;
    $('intro-exam-badge').innerHTML = `<span class="badge badge-${exam}">${exam.toUpperCase()}</span>`;

    const startBtn = $('intro-start-btn');
    startBtn.className = `btn ${exam === 'aptis' ? 'btn-aptis' : 'btn-primary'}`;
    startBtn.style.cssText = 'width:100%; justify-content:center; font-size:16px; padding:16px;';

    showScreen('intro');
  }

  // ── SCREEN: TEST ──────────────────────────────────────────
  function startTest() {
    state.startTime = Date.now();
    renderTest();
    showScreen('test');
  }

  function renderTest() {
    const { exam, section, testData, version } = state;
    const m = SECTION_META[section];

    $('test-header-label').textContent = `${exam.toUpperCase()} — ${m.label} v${version}`;

    const fill = $('test-progress-fill');
    fill.className = `test-progress-fill ${exam === 'aptis' ? 'aptis-fill' : 'toefl-fill'}`;

    if (section === 'reading') renderReading();
    else if (section === 'grammar') renderGrammar();
    else if (section === 'listening') renderListening();
    else if (section === 'writing') renderWriting();
  }

  // ─── Reading ──────────────────────────────────────────────
  function renderReading() {
    const { exam, testData, currentQ, answers } = state;
    const isToefl = exam === 'toefl';
    const content = $('test-content');

    if (isToefl) {
      const q = testData.questions[currentQ];
      const total = testData.questions.length;
      updateProgress(currentQ + 1, total);

      content.innerHTML = `
        <div class="test-layout-reading">
          <div class="reading-passage">
            <h3>📖 ${testData.title}</h3>
            ${testData.passage.split('\n\n').map(p => `<p>${p.trim()}</p>`).join('')}
          </div>
          <div class="reading-questions">
            ${renderQuestionCard(q, currentQ, answers[currentQ], exam, total)}
          </div>
        </div>`;

      updateNavButtons(currentQ, total, 'Reading');
      attachOptionListeners('mc');

    } else {
      // APTIS Reading — 3 parts on one scrollable page
      const total = testData.part1.questions.length + testData.part2.answers.length + testData.part3.questions.length;
      updateProgress(Object.keys(state.answers).length + Object.keys(state.gapAnswers).length, total);
      $('test-counter').textContent = `${exam.toUpperCase()} Reading`;

      content.innerHTML = buildAptisReadingHTML(testData);

      // Pre-fill any existing answers
      Object.entries(state.matchAnswers).forEach(([i, val]) => {
        const sel = document.querySelector(`[data-match="${i}"]`);
        if (sel) sel.value = val;
      });
      Object.entries(state.gapAnswers).forEach(([i, val]) => {
        const sel = document.querySelector(`[data-gap="${i}"]`);
        if (sel) sel.value = val;
      });
      Object.entries(state.answers).forEach(([i, val]) => {
        const btn = document.querySelector(`[data-q="${i}"][data-opt="${val}"]`);
        if (btn) btn.classList.add('aptis-selected');
      });

      // Attach listeners for gap fill
      document.querySelectorAll('.gap-select').forEach(sel => {
        sel.addEventListener('change', () => {
          state.gapAnswers[sel.dataset.gap] = sel.value;
        });
      });
      document.querySelectorAll('[data-match]').forEach(sel => {
        sel.addEventListener('change', () => {
          state.matchAnswers[sel.dataset.match] = sel.value;
        });
      });

      // Hide test-nav for APTIS reading (all on one page, finish button at bottom)
      $('test-btn-prev').style.display = 'none';
      $('test-btn-next').textContent = '✅ Ver Resultados';
      $('test-btn-next').onclick = finishTest;
      attachOptionListeners('mc');
    }
  }

  function buildAptisReadingHTML(data) {
    const exam = state.exam;
    const textIds = data.part1.texts.map(t => `<option value="">—</option>` + data.part1.texts.map(x => `<option value="${x.id}">${x.id}</option>`).join(''));

    // Part 1: matching
    const part1Texts = data.part1.texts.map(t =>
      `<div class="aptis-text-item">
        <div class="aptis-text-id aptis-id">${t.id}</div>
        <div class="aptis-text-content">${t.text}</div>
      </div>`
    ).join('');

    const part1Qs = data.part1.questions.map((q, i) =>
      `<div class="question-card" style="margin-bottom:10px;">
        <div class="question-num">Pregunta ${i + 1}</div>
        <div class="question-text">${q.q}</div>
        <select class="gap-select aptis-gap" data-match="${i}" style="margin-top:4px;">
          <option value="">Selecciona un texto...</option>
          ${data.part1.texts.map(t => `<option value="${t.id}">${t.id}</option>`).join('')}
        </select>
      </div>`
    ).join('');

    // Part 2: gap fill
    let passageWords = data.part2.passage;
    data.part2.answers.forEach((a, i) => {
      const opts = ['<option value="">—</option>', ...data.part2.wordBank.map(w => `<option value="${w}">${w}</option>`)].join('');
      passageWords = passageWords.replace(`[${i}]`,
        `<select class="gap-select aptis-gap" data-gap="${i}" style="display:inline-block; margin:0 4px;">${opts}</select>`
      );
    });

    // Part 3: comprehension
    const part3Qs = data.part3.questions.map((q, i) => {
      const qIdx = `p3_${i}`;
      return `<div class="question-card" style="margin-bottom:10px;">
        <div class="question-num">Pregunta ${i + 1}</div>
        <div class="question-text">${q.q}</div>
        <div class="options">
          ${q.options.map((opt, j) =>
            `<button class="option-btn" data-q="${qIdx}" data-opt="${j}" onclick="App.selectMC('${qIdx}', ${j}, 'aptis')">
              <span class="opt-letter">${'ABCD'[j]}</span>${opt}
            </button>`
          ).join('')}
        </div>
      </div>`;
    }).join('');

    return `
      <div class="test-body">
        <div class="part-section">
          <h3 style="background:var(--aptis-light); color:var(--aptis-dark);">📌 ${data.part1.title}</h3>
          <p style="font-size:13px; color:var(--text-muted); margin-bottom:12px;">${data.part1.instructions}</p>
          <div class="aptis-texts">${part1Texts}</div>
          ${part1Qs}
        </div>

        <div class="part-section">
          <h3 style="background:var(--aptis-light); color:var(--aptis-dark);">📝 ${data.part2.title}</h3>
          <p style="font-size:13px; color:var(--text-muted); margin-bottom:12px;">${data.part2.instructions}</p>
          <div class="word-bank">
            <div class="word-bank-label">Word Bank:</div>
            ${data.part2.wordBank.map(w => `<span class="word-chip">${w}</span>`).join('')}
          </div>
          <div class="gap-fill-passage">${passageWords}</div>
        </div>

        <div class="part-section">
          <h3 style="background:var(--aptis-light); color:var(--aptis-dark);">📄 ${data.part3.title}</h3>
          <div class="reading-passage" style="border-radius:var(--radius); box-shadow:var(--shadow); margin-bottom:16px; height:auto; max-height:300px;">
            ${data.part3.passage.split('\n\n').map(p => `<p>${p.trim()}</p>`).join('')}
          </div>
          ${part3Qs}
        </div>
      </div>`;
  }

  // ─── Grammar ──────────────────────────────────────────────
  function renderGrammar() {
    const { exam, testData, currentQ, answers } = state;
    const isToefl = exam === 'toefl';
    const allQs = isToefl
      ? testData.questions
      : [...testData.grammarQuestions.map((q, i) => ({ ...q, section: 'Grammar' })),
         ...testData.vocabQuestions.map((q, i) => ({ ...q, section: 'Vocabulary' }))];

    const total = allQs.length;
    updateProgress(currentQ + 1, total);

    const q = allQs[currentQ];
    const sectionLabel = isToefl ? 'Grammar' : q.section;

    $('test-content').innerHTML = `
      <div class="test-body">
        ${!isToefl ? `<div style="font-size:12px; font-weight:700; color:var(--aptis-primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px;">${sectionLabel}</div>` : ''}
        ${renderQuestionCard(q, currentQ, answers[currentQ], exam, total)}
      </div>`;

    updateNavButtons(currentQ, total, 'Grammar');
    attachOptionListeners('mc');
  }

  // ─── Listening ────────────────────────────────────────────
  function renderListening() {
    const { exam, testData, currentQ, answers } = state;
    const total = testData.questions.length;
    updateProgress(currentQ + 1, total);

    const q = testData.questions[currentQ];
    const showAudio = currentQ === 0;

    $('test-content').innerHTML = `
      <div class="test-body">
        ${showAudio ? buildAudioSection(testData) : ''}
        ${renderQuestionCard(q, currentQ, answers[currentQ], exam, total)}
      </div>`;

    updateNavButtons(currentQ, total, 'Listening');
    attachOptionListeners('mc');
  }

  function buildAudioSection(data) {
    const tracksHtml = data.tracks.map(t => `
      <div class="audio-track">
        <label>${t.label}</label>
        <audio controls preload="none" style="width:100%;">
          <source src="${t.file}" type="audio/mpeg">
          Tu navegador no soporta audio HTML5.
        </audio>
      </div>`).join('');

    return `
      <div class="audio-section">
        <h3>🎧 ${data.title}</h3>
        <div class="audio-instructions">${data.instructions}</div>
        ${tracksHtml}
      </div>`;
  }

  // ─── Writing ──────────────────────────────────────────────
  function renderWriting() {
    const { exam, testData, currentQ } = state;
    const isToefl = exam === 'toefl';
    const tasks = isToefl ? [testData.task1, testData.task2] : testData.tasks;
    const total = tasks.length;

    updateProgress(currentQ + 1, total);

    const task = tasks[currentQ];
    const key = `task_${currentQ}`;

    let taskHTML = '';
    if (isToefl && task.passage) {
      taskHTML += `
        <div class="writing-prompt-card">
          <h3>${task.type} — ${task.title || ''}</h3>
          <div class="writing-passage">${task.passage}</div>
          <div class="writing-prompt-text">📝 ${task.prompt}</div>
          <div class="word-range">Extensión: ${task.prompt.match(/\d+[\–\-]\d+\s*words?/i)?.[0] || 'mínimo 300 words'}</div>
          <textarea class="writing-area" id="writing-${key}" placeholder="Escribe tu respuesta aquí..." oninput="App.saveWriting('${key}', this.value)">${state.writingResponses[key] || ''}</textarea>
          <div class="word-count" id="wc-${key}">${countWords(state.writingResponses[key] || '')} palabras</div>
        </div>`;
    } else {
      const t = task;
      taskHTML += `
        <div class="writing-prompt-card">
          <h3>${t.part || t.type} — ${t.type || ''}</h3>
          <div class="writing-prompt-text">📝 ${t.prompt}</div>
          ${t.wordRange ? `<div class="word-range">Extensión: ${t.wordRange}</div>` : ''}
          <textarea class="writing-area" id="writing-${key}" placeholder="Escribe tu respuesta aquí..." oninput="App.saveWriting('${key}', this.value)">${state.writingResponses[key] || ''}</textarea>
          <div class="word-count" id="wc-${key}">${countWords(state.writingResponses[key] || '')} palabras</div>
        </div>`;
    }

    // Rubric
    const rubric = task.rubric;
    if (rubric) {
      taskHTML += `
        <div class="question-card">
          <div class="question-num">📋 Criterios de Evaluación (auto-evaluación)</div>
          <div class="rubric-grid" style="margin-top:12px;">
            ${rubric.map(r => `
              <div class="rubric-item">
                <div class="rubric-criterion">✓ ${r.criterion}</div>
                <div class="rubric-desc">${r.description}</div>
              </div>`).join('')}
          </div>
        </div>`;
    }

    $('test-content').innerHTML = `<div class="test-body">${taskHTML}</div>`;
    updateNavButtons(currentQ, total, 'Writing');
  }

  function countWords(text) {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  }

  function saveWriting(key, text) {
    state.writingResponses[key] = text;
    const wc = $(`wc-${key}`);
    if (wc) wc.textContent = `${countWords(text)} palabras`;
  }

  // ─── Question card renderer ───────────────────────────────
  function renderQuestionCard(q, idx, selected, exam, total) {
    const isAptis = exam === 'aptis';
    const opts = q.options.map((opt, j) => {
      const isSelected = selected === j;
      const sel = isSelected ? (isAptis ? 'aptis-selected' : 'selected') : '';
      return `<button class="option-btn ${sel}" data-q="${idx}" data-opt="${j}" onclick="App.selectMC(${idx}, ${j}, '${exam}')">
        <span class="opt-letter">${'ABCD'[j]}</span>${opt}
      </button>`;
    }).join('');

    return `
      <div class="question-card">
        <div class="question-num">Pregunta ${idx + 1} de ${total}</div>
        <div class="question-text">${q.q}</div>
        <div class="options">${opts}</div>
      </div>`;
  }

  // ─── Select answer (multiple choice) ─────────────────────
  function selectMC(qIdx, optIdx, exam) {
    state.answers[qIdx] = optIdx;

    // Update UI
    document.querySelectorAll(`[data-q="${qIdx}"]`).forEach(btn => {
      btn.classList.remove('selected', 'aptis-selected');
    });
    const btn = document.querySelector(`[data-q="${qIdx}"][data-opt="${optIdx}"]`);
    if (btn) btn.classList.add(exam === 'aptis' ? 'aptis-selected' : 'selected');
  }

  function attachOptionListeners(type) {
    // Already handled via onclick attributes
  }

  // ─── Navigation ───────────────────────────────────────────
  function updateProgress(current, total) {
    const pct = total > 0 ? Math.round((current / total) * 100) : 0;
    const fill = $('test-progress-fill');
    if (fill) fill.style.width = pct + '%';
    $('test-counter').textContent = `${current} / ${total}`;
  }

  function updateNavButtons(current, total, label) {
    const prev = $('test-btn-prev');
    const next = $('test-btn-next');
    const info = $('test-nav-info');

    prev.style.display = '';
    prev.disabled = current === 0;
    prev.onclick = prevQuestion;

    if (current < total - 1) {
      next.textContent = 'Siguiente →';
      next.onclick = nextQuestion;
    } else {
      next.textContent = '✅ Ver Resultados';
      next.onclick = finishTest;
    }
    next.className = `btn ${state.exam === 'aptis' ? 'btn-aptis' : 'btn-primary'}`;

    if (info) info.textContent = `${label} · Versión ${state.version}`;
  }

  function prevQuestion() {
    if (state.currentQ > 0) {
      state.currentQ--;
      renderTest();
    }
  }

  function nextQuestion() {
    const { section, exam, testData } = state;
    const isToefl = exam === 'toefl';
    let total;

    if (section === 'reading' && isToefl) total = testData.questions.length;
    else if (section === 'grammar') total = isToefl ? testData.questions.length : testData.grammarQuestions.length + testData.vocabQuestions.length;
    else if (section === 'listening') total = testData.questions.length;
    else if (section === 'writing') total = isToefl ? 2 : testData.tasks.length;

    if (state.currentQ < total - 1) {
      state.currentQ++;
      renderTest();
    }
  }

  function nextOrFinish() {
    // Delegates to current next button behavior
    $('test-btn-next').click();
  }

  // ── FINISH & SCORE ────────────────────────────────────────
  function finishTest() {
    const { exam, section, testData, answers, gapAnswers, matchAnswers, writingResponses } = state;
    const isToefl = exam === 'toefl';
    const elapsed = Math.round((Date.now() - state.startTime) / 60000);

    let correct = 0, total = 0;
    const reviewItems = [];

    // ─ Calculate scores per section type ─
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
        const userVal = matchAnswers[i] || '';
        const correctVal = testData.part1.texts[q.correct].id;
        const isCorrect = userVal === correctVal;
        if (isCorrect) correct++;
        reviewItems.push({
          type: 'match', question: q.q, userAns: userVal, correctAns: correctVal,
          explanation: q.explanation, isCorrect
        });
      });
      // Part 2: gap fill
      testData.part2.answers.forEach((a, i) => {
        total++;
        const userVal = gapAnswers[i] || '';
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
        const userAns = answers[qIdx];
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
      tasks.forEach((t, i) => {
        const key = `task_${i}`;
        const text = writingResponses[key] || '';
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

    // Score
    const score = total > 0 ? Math.round((correct / total) * 100) : null;
    const passed = score !== null ? score >= 60 : null;

    // Save to history
    saveToHistory({
      exam, section, version: state.version, score,
      correct, total, elapsed, passed
    });

    showResults({ score, correct, total, passed, reviewItems, section, exam, elapsed });
  }

  // ── SCREEN: RESULTS ───────────────────────────────────────
  function showResults({ score, correct, total, passed, reviewItems, section, exam, elapsed }) {
    const m = SECTION_META[section];
    const isWriting = section === 'writing';
    const isToefl = exam === 'toefl';

    // Score circle
    const circle = $('score-circle');
    const pct = $('score-percent');

    if (!isWriting && score !== null) {
      circle.className = `score-circle ${passed ? 'pass' : 'fail'}`;
      pct.textContent = score + '%';
      $('results-title').textContent = passed ? '¡Muy bien! 🎉' : 'Sigue practicando 💪';
      $('results-subtitle').textContent = `${correct} correctas de ${total} preguntas`;
      $('results-pass-pill').className = `pass-pill ${passed ? 'pass' : 'fail'}`;
      $('results-pass-pill').innerHTML = passed
        ? '✅ Aprobado — Nivel B1 alcanzado'
        : `❌ Reprobado — Necesitas ≥60% (${score}%)`;
    } else {
      circle.className = 'score-circle';
      circle.style.borderColor = '#7B1FA2';
      circle.style.color = '#7B1FA2';
      pct.textContent = '✍️';
      $('results-title').textContent = 'Writing completado';
      $('results-subtitle').textContent = 'Revisa tus respuestas con la rúbrica de evaluación';
      $('results-pass-pill').innerHTML = '<span style="color:#7B1FA2; font-weight:700;">📋 Auto-evaluación requerida</span>';
      $('results-pass-pill').className = 'pass-pill';
    }

    // Summary
    const summaryData = [
      { label: 'Examen', value: `${exam.toUpperCase()} · ${m.label}` },
      { label: 'Versión', value: `${state.version} de 3` },
      { label: 'Tiempo', value: elapsed ? `${elapsed} min` : '—' },
    ];
    if (!isWriting) {
      summaryData.push(
        { label: 'Correctas', value: `${correct} / ${total}` },
        { label: 'Puntuación', value: `${score}%` },
        { label: 'Resultado', value: passed ? '✅ Aprobado' : '❌ Reprobado' }
      );
    }

    $('results-summary').innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px;">
        ${summaryData.map(d => `
          <div style="background:var(--surface); border-radius:var(--radius-sm); padding:14px; box-shadow:var(--shadow); text-align:center;">
            <div style="font-size:11px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px;">${d.label}</div>
            <div style="font-size:17px; font-weight:800; margin-top:4px;">${d.value}</div>
          </div>`).join('')}
      </div>`;

    // Review
    $('results-review').innerHTML = reviewItems.map((item, i) => {
      if (item.type === 'writing') return buildWritingReview(item, i);
      return buildMCReview(item, i, exam);
    }).join('');

    // Retry button
    const retryBtn = $('results-retry-btn');
    retryBtn.className = `btn ${exam === 'aptis' ? 'btn-aptis' : 'btn-primary'}`;

    showScreen('results');
  }

  function buildMCReview(item, i, exam) {
    const userLabel = item.userAns !== undefined ? item.options?.[item.userAns] || item.userAns : '(Sin respuesta)';
    const correctLabel = item.options ? item.options[item.correctAns] : item.correctAns;
    const cls = item.isCorrect ? 'correct' : 'incorrect';
    const icon = item.isCorrect ? '✅' : '❌';

    return `
      <div class="review-item ${cls}">
        <div class="review-q">${icon} <strong>P${i + 1}:</strong> ${item.question}</div>
        <div class="review-answers">
          ${!item.isCorrect ? `<div class="review-answer user-answer"><span class="ans-icon">👤</span>Tu respuesta: <strong>${userLabel}</strong></div>` : ''}
          <div class="review-answer correct-answer"><span class="ans-icon">✅</span>Respuesta correcta: <strong>${correctLabel}</strong></div>
        </div>
        <div class="review-explanation">💡 ${item.explanation}</div>
      </div>`;
  }

  function buildWritingReview(item, i) {
    const words = item.wordCount;
    return `
      <div class="review-item writing" style="border-color:#7B1FA2;">
        <div class="review-q" style="color:#7B1FA2;">✍️ ${item.taskLabel}</div>
        <div style="font-size:13px; color:var(--text-muted); margin-bottom:10px;">${item.prompt}</div>
        ${item.userText
          ? `<div class="user-writing-response">${item.userText}</div>
             <div style="font-size:12px; color:var(--text-muted); text-align:right; margin-top:4px;">${words} palabras</div>`
          : `<div style="color:var(--fail-color); font-size:13px;">Sin respuesta</div>`}
        ${item.rubric.length ? `
          <div style="margin-top:14px;">
            <div style="font-size:13px; font-weight:700; margin-bottom:8px;">📋 Rúbrica de auto-evaluación:</div>
            <div class="rubric-grid">
              ${item.rubric.map(r => `
                <div class="rubric-item">
                  <div class="rubric-criterion">☐ ${r.criterion}</div>
                  <div class="rubric-desc">${r.description}</div>
                </div>`).join('')}
            </div>
          </div>` : ''}
      </div>`;
  }

  function retrySection() {
    prepareTest(state.section);
  }

  // ── SCREEN: HISTORY ───────────────────────────────────────
  function showHistory() {
    state.previousScreen = state.previousScreen || 'dashboard';
    const h = getHistory();

    if (h.length === 0) {
      $('history-content').innerHTML = `
        <div class="empty-history">
          <div class="empty-icon">📭</div>
          <div>No hay historial todavía. ¡Completa tu primer test!</div>
          <div style="margin-top:16px;">
            <button class="btn btn-outline" onclick="App.goBack()">← Volver</button>
          </div>
        </div>`;
    } else {
      $('history-content').innerHTML = `
        <div class="history-table-wrap">
          <table class="history-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Examen</th>
                <th>Sección</th>
                <th>Versión</th>
                <th>Resultado</th>
                <th>Puntuación</th>
              </tr>
            </thead>
            <tbody>
              ${h.map(e => {
                const scoreTxt = e.score !== null && e.score !== undefined ? `${e.score}%` : 'Auto-eval.';
                const passedTxt = e.passed === null || e.passed === undefined
                  ? `<span class="badge" style="background:#F3E5F5;color:#7B1FA2;">✍️ Writing</span>`
                  : e.passed
                    ? `<span class="badge badge-pass">✅ Aprobado</span>`
                    : `<span class="badge badge-fail">❌ Reprobado</span>`;
                const examBadge = `<span class="badge badge-${e.exam}">${e.exam.toUpperCase()}</span>`;
                const m = SECTION_META[e.section] || {};
                return `<tr>
                  <td>${e.date}</td>
                  <td>${examBadge}</td>
                  <td>${m.icon || ''} ${m.label || e.section}</td>
                  <td>v${e.version}</td>
                  <td>${passedTxt}</td>
                  <td><strong>${scoreTxt}</strong>${e.correct != null ? ` (${e.correct}/${e.total})` : ''}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div style="margin-top:16px;">
          <button class="btn btn-outline" onclick="App.goBack()">← Volver</button>
        </div>`;
    }

    showScreen('history');
  }

  function clearHistory() {
    if (confirm('¿Borrar todo el historial de tests?')) {
      localStorage.removeItem('examHistory');
      showHistory();
    }
  }

  function goBack() {
    if (state.previousScreen === 'home' || !state.exam) goHome();
    else showDashboard();
  }

  // ── Init ──────────────────────────────────────────────────
  function init() {
    updateHomeStats();
  }

  // ── Public API ────────────────────────────────────────────
  return {
    init,
    goHome,
    goBack,
    selectExam,
    showDashboard,
    prepareTest,
    startTest,
    prevQuestion,
    nextQuestion,
    nextOrFinish,
    finishTest,
    retrySection,
    showHistory,
    clearHistory,
    saveWriting,
    selectMC
  };

})();

// Boot
App.init();
