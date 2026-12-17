(() => {
  'use strict';

  const App = (window.ExpositionApp = window.ExpositionApp || {});
  const $ = (selector) => document.querySelector(selector);

  const baseQuestions = App.quizQuestions || [];
  const quizBox = $('#qbox');
  if (!quizBox || !baseQuestions.length) return;

  let questions = [...baseQuestions];

  const OPTION_KEYS = ['A', 'B', 'C', 'D'];
  const STORAGE_KEY = 'expositionlearn_quiz_state_v1';
  const MAX_ATTEMPTS = 2; // 1 initial attempt + 1 retry per device

  let screen = 'form'; // 'form' | 'quiz' | 'summary'
  let studentName = '';
  let studentClass = '';
  let finishedAt = '';

  let currentIndex = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let correctCount = 0;
  let locked = false;
  let userAnswers = [];

  function loadDeviceState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { attempts: 0, lastResult: null };
    } catch {
      return { attempts: 0, lastResult: null };
    }
  }

  function saveDeviceState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  let deviceState = loadDeviceState();

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function randomInt(maxExclusive) {
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  }

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildShuffledQuestions(source) {
    return shuffleArray(source).map((item) => {
      if (item.type !== 'mc') {
        return { ...item, answers: [...item.answers] };
      }
      const indexedOptions = item.options.map((text, idx) => ({
        text,
        isCorrect: idx === item.answer
      }));
      const shuffledOptions = shuffleArray(indexedOptions);
      return {
        ...item,
        options: shuffledOptions.map((o) => o.text),
        answer: shuffledOptions.findIndex((o) => o.isCorrect)
      };
    });
  }

  function renderStartForm() {
    if (deviceState.attempts >= MAX_ATTEMPTS && deviceState.lastResult) {
      restoreLastResult();
      return;
    }

    screen = 'form';
    const remaining = MAX_ATTEMPTS - deviceState.attempts;
    const attemptHint =
      deviceState.attempts === 0
        ? 'You have 1 attempt and up to 1 retry on this device.'
        : `Final retry (${remaining} attempt remaining on this device).`;

    quizBox.innerHTML = `
      <div class="center">
        <span class="tag">Student Identity</span>
        <h2>Enter Your Details Before Starting</h2>
        <p class="mu" style="max-width:460px;margin:0 auto">Enter your full name and class. Your details will appear on your score report to show or download for your teacher.</p>

        <form class="quiz-form" id="start-form" novalidate>
          <div class="form-grid">
            <div class="field">
              <label for="student-name">Full Name</label>
              <input id="student-name" type="text" placeholder="e.g. Budi Santoso" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="student-class">Class</label>
              <input id="student-class" type="text" placeholder="e.g. XI IPA 2" required>
            </div>
          </div>
          <p class="form-error" id="form-error" role="alert"></p>
          <div class="center">
            <button class="btn" type="submit">Start Quiz (${questions.length} Questions) →</button>
            <p class="attempt-note">${attemptHint}</p>
          </div>
        </form>
      </div>
    `;

    const nameInput = $('#student-name');
    const classInput = $('#student-class');
    const errorEl = $('#form-error');

    if (studentName) nameInput.value = studentName;
    if (studentClass) classInput.value = studentClass;

    const clearInvalid = (el) => {
      el.classList.remove('invalid');
      errorEl.textContent = '';
    };
    nameInput.addEventListener('input', () => clearInvalid(nameInput));
    classInput.addEventListener('input', () => clearInvalid(classInput));

    $('#start-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (deviceState.attempts >= MAX_ATTEMPTS) {
        restoreLastResult();
        return;
      }

      const nameVal = nameInput.value.trim();
      const classVal = classInput.value.trim();

      if (!nameVal) {
        nameInput.classList.add('invalid');
        errorEl.textContent = 'Please enter your full name first.';
        nameInput.focus();
        return;
      }
      if (!classVal) {
        classInput.classList.add('invalid');
        errorEl.textContent = 'Please enter your class first.';
        classInput.focus();
        return;
      }

      studentName = nameVal;
      studentClass = classVal;
      questions = buildShuffledQuestions(baseQuestions);
      currentIndex = 0;
      score = 0;
      streak = 0;
      bestStreak = 0;
      correctCount = 0;
      userAnswers = [];
      renderQuestion();
    });
  }

  function renderQuestion() {
    if (currentIndex >= questions.length) {
      finishQuiz();
      return;
    }

    screen = 'quiz';
    const q = questions[currentIndex];
    const progress = (currentIndex / questions.length) * 100;
    const isFill = q.type === 'fill';
    const passageHtml = q.passage
      ? `
        <div class="passage-box">
          <div class="passage-title">${q.passage.title}</div>
          ${q.passage.paragraphs.map((p) => `<p>${p}</p>`).join('')}
        </div>
      `
      : '';

    const questionHtml = isFill
      ? q.question.replace(
          '______',
          '<span class="blank-slot" id="blank-preview">______</span>'
        )
      : q.question;

    const inputAreaHtml = isFill
      ? `
        <p class="fill-clue">💡 Clue: ${q.clue}</p>
        <form class="fill-form" id="fill-form" autocomplete="off">
          <input id="fill-input" type="text" placeholder="Type the missing word..." aria-label="Missing word" required>
          <button class="btn sm" id="check-fill" type="submit">Check Answer</button>
        </form>
      `
      : `
        <div class="opts">
          ${q.options
            .map(
              (text, index) => `
            <button class="opt" data-i="${index}" type="button">
              <span class="opt-key">${OPTION_KEYS[index]}</span>
              <span>${text}</span>
            </button>`
            )
            .join('')}
        </div>
      `;

    quizBox.innerHTML = `
      <div class="hud">
        <span class="pill" id="hud-student"></span>
        <span class="pill">Question ${currentIndex + 1} / ${questions.length}</span>
        <span class="pill">${score} pts</span>
        <span class="pill streak" ${streak > 1 ? '' : 'hidden'}>Streak ${streak}</span>
      </div>
      <div class="bar quiz-bar"><i style="width:${progress}%"></i></div>
      ${passageHtml}
      <span class="q-type">${isFill ? 'Fill in the Blank' : 'Multiple Choice'}</span>
      <div class="q">${questionHtml}</div>
      ${inputAreaHtml}
      <div class="fb2" id="fb2" aria-live="polite"></div>
    `;

    $('#hud-student').textContent = `👤 ${studentName} · ${studentClass}`;
    locked = false;

    if (isFill) {
      const fillInput = $('#fill-input');
      const blankPreview = $('#blank-preview');
      const fillForm = $('#fill-form');

      fillInput.focus();
      fillInput.addEventListener('input', () => {
        const val = fillInput.value.trim();
        blankPreview.textContent = val || '______';
      });

      fillForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleFillSubmit();
      });
    }
  }

  function handleChoice(pickedIndex) {
    if (locked || screen !== 'quiz') return;
    const buttons = quizBox.querySelectorAll('.opt');
    const pickedButton = buttons[pickedIndex];
    if (!pickedButton) return;

    locked = true;
    const q = questions[currentIndex];
    const feedback = $('#fb2');

    buttons.forEach((btn, index) => {
      btn.disabled = true;
      if (index === q.answer) {
        btn.classList.add('ok');
      }
    });

    const isCorrect = pickedIndex === q.answer;
    userAnswers.push({
      question: q.question,
      pickedText: q.options[pickedIndex],
      correctText: q.options[q.answer],
      explanation: q.explanation,
      isCorrect
    });

    let feedbackHtml = '';

    if (isCorrect) {
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      correctCount++;
      const bonus = streak > 1 ? 5 : 0;
      const gained = 10 + bonus;
      score += gained;
      feedbackHtml = `<strong>Correct!</strong> +${gained} points. ${q.explanation}`;
    } else {
      streak = 0;
      pickedButton.classList.add('no');
      feedbackHtml = `<strong>Not quite.</strong> ${q.explanation}`;
    }

    const nextLabel =
      currentIndex + 1 < questions.length ? 'Next Question →' : 'See My Score';

    feedback.innerHTML = `
      <div class="fb2-box ${isCorrect ? 'ok' : 'no'}">${feedbackHtml}</div>
      <div class="fb2-next">
        <button class="btn sm" id="nx" type="button">${nextLabel}</button>
      </div>
    `;
  }

  function handleFillSubmit() {
    if (locked || screen !== 'quiz') return;
    const q = questions[currentIndex];
    if (q.type !== 'fill') return;

    const fillInput = $('#fill-input');
    const checkBtn = $('#check-fill');
    const blankPreview = $('#blank-preview');
    const feedback = $('#fb2');
    if (!fillInput) return;

    const raw = fillInput.value.trim();
    if (!raw) {
      fillInput.focus();
      return;
    }

    locked = true;
    fillInput.disabled = true;
    if (checkBtn) checkBtn.disabled = true;

    const normalized = raw.toLowerCase().replace(/[.,!?;:'"]+$/g, '');
    const isCorrect = q.answers.includes(normalized);
    const expectedDisplay = q.displayAnswer || q.answers[0];

    userAnswers.push({
      question: q.question,
      pickedText: raw,
      correctText: expectedDisplay,
      explanation: q.explanation,
      isCorrect
    });

    fillInput.classList.add(isCorrect ? 'ok' : 'no');
    if (blankPreview) {
      blankPreview.textContent = isCorrect ? raw : expectedDisplay;
      blankPreview.classList.add(isCorrect ? 'ok' : 'no');
    }

    let feedbackHtml = '';
    if (isCorrect) {
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      correctCount++;
      const bonus = streak > 1 ? 5 : 0;
      const gained = 10 + bonus;
      score += gained;
      feedbackHtml = `<strong>Correct!</strong> +${gained} points. ${q.explanation}`;
    } else {
      streak = 0;
      feedbackHtml = `<strong>Not quite.</strong> Correct word: <strong>${escapeHtml(expectedDisplay)}</strong>. ${q.explanation}`;
    }

    const nextLabel =
      currentIndex + 1 < questions.length ? 'Next Question →' : 'See My Score';

    feedback.innerHTML = `
      <div class="fb2-box ${isCorrect ? 'ok' : 'no'}">${feedbackHtml}</div>
      <div class="fb2-next">
        <button class="btn sm" id="nx" type="button">${nextLabel}</button>
      </div>
    `;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function downloadResultImage(result) {
    const canvas = document.createElement('canvas');
    const W = 840;
    const H = 540;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f5f9ff';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#ffffff';
    drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 24);
    ctx.fill();
    ctx.strokeStyle = '#4a86e8';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.strokeStyle = '#bfdbfe';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 50, 50, W - 100, H - 100, 18);
    ctx.stroke();

    ctx.fillStyle = '#e8f1fd';
    drawRoundedRect(ctx, W / 2 - 155, 74, 310, 34, 17);
    ctx.fill();
    ctx.fillStyle = '#2558a8';
    ctx.font = '700 15px Poppins, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('EXPOSITIONLEARN · QUIZ REPORT', W / 2, 96);

    ctx.fillStyle = '#1e293b';
    ctx.font = '800 28px Poppins, system-ui, sans-serif';
    ctx.fillText('Exposition Text Test Result', W / 2, 146);

    ctx.fillStyle = '#4a86e8';
    ctx.font = '700 18px Poppins, system-ui, sans-serif';
    ctx.fillText(`Rank: ${result.badge}`, W / 2, 176);

    ctx.fillStyle = '#f5f9ff';
    drawRoundedRect(ctx, 90, 200, W - 180, 90, 14);
    ctx.fill();
    ctx.strokeStyle = '#bfdbfe';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748b';
    ctx.font = '600 15px Poppins, system-ui, sans-serif';
    ctx.fillText('Full Name', 120, 232);
    ctx.fillText('Class', 470, 232);
    ctx.fillText('Completed', 120, 274);

    ctx.fillStyle = '#1e293b';
    ctx.font = '700 18px Poppins, system-ui, sans-serif';
    ctx.fillText(result.studentName.slice(0, 26), 225, 232);
    ctx.fillText(result.studentClass.slice(0, 18), 530, 232);
    ctx.font = '600 15px Poppins, system-ui, sans-serif';
    ctx.fillText(result.finishedAt, 225, 274);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#2558a8';
    ctx.font = '800 64px Poppins, system-ui, sans-serif';
    ctx.fillText(`${result.accuracy}%`, W / 2, 375);

    ctx.fillStyle = '#64748b';
    ctx.font = '600 16px Poppins, system-ui, sans-serif';
    ctx.fillText(
      `Accuracy: ${result.accuracy}% (${result.correctCount}/${result.total} correct)   ·   Score: ${result.score} pts   ·   Best Streak: x${result.bestStreak}`,
      W / 2,
      414
    );

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 13px Poppins, system-ui, sans-serif';
    ctx.fillText('Show or submit this score report image to your teacher.', W / 2, 464);

    const safeName =
      result.studentName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'student';
    const safeClass =
      result.studentClass
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'class';

    const link = document.createElement('a');
    link.download = `quiz-result-${safeName}-${safeClass}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function finishQuiz() {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const badge =
      accuracy >= 85
        ? 'Argument Master'
        : accuracy >= 60
          ? 'Rising Writer'
          : 'Keep Practicing';

    finishedAt = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    const result = {
      studentName,
      studentClass,
      finishedAt,
      accuracy,
      correctCount,
      total: questions.length,
      score,
      bestStreak,
      badge,
      answers: userAnswers
    };

    deviceState = {
      attempts: deviceState.attempts + 1,
      lastResult: result
    };
    saveDeviceState(deviceState);

    renderSummary(result);
  }

  function restoreLastResult() {
    const res = deviceState.lastResult;
    studentName = res.studentName;
    studentClass = res.studentClass;
    finishedAt = res.finishedAt;
    renderSummary(res);
  }

  function renderSummary(result) {
    screen = 'summary';
    const canRetry = deviceState.attempts < MAX_ATTEMPTS;
    const answers = result.answers || [];

    const reviewHtml = answers
      .map(
        (item, idx) => `
        <div class="review-item ${item.isCorrect ? '' : 'miss'}">
          <div class="review-q">${idx + 1}. ${escapeHtml(item.question)}</div>
          <p class="review-ans">Your answer: <strong>${escapeHtml(item.pickedText)}</strong> ${item.isCorrect ? '✓' : '✗'}</p>
          ${item.isCorrect ? '' : `<p class="review-ans">Correct answer: <strong>${escapeHtml(item.correctText)}</strong></p>`}
          <p class="review-ans">${escapeHtml(item.explanation)}</p>
        </div>
      `
      )
      .join('');

    quizBox.innerHTML = `
      <div class="center">
        <span class="tag">Quiz Completed · Attempt ${deviceState.attempts}/${MAX_ATTEMPTS}</span>
        <h2>Your Test Result</h2>
        <p class="mu">Show this score report card to your teacher or download it as an image.</p>

        <div class="card report-card" style="margin-top:1rem">
          <strong>Quiz Score Report</strong>
          <p class="mu report-brand">ExpositionLearn · ${result.badge}</p>
          <p class="report-name-row">Name: <strong id="report-name"></strong></p>
          <p class="report-name-row">Class: <strong id="report-class"></strong></p>
          <p class="report-meta" id="report-date"></p>
          <div class="big report-score">${result.accuracy}%</div>
          <p class="mu" style="font-size:.82rem;margin:0 0 .4rem">Accuracy: ${result.accuracy}% (${result.correctCount}/${result.total} correct) · ${result.score} pts</p>
          <small class="mu">Show to your teacher or download this result.</small>
        </div>

        <div class="summary-stats">
          <div class="stat-tile"><b>${result.accuracy}%</b><span>Accuracy</span></div>
          <div class="stat-tile"><b>${result.correctCount}/${result.total}</b><span>Correct Answers</span></div>
          <div class="stat-tile"><b>${result.score}</b><span>Total Points</span></div>
          <div class="stat-tile"><b>x${result.bestStreak}</b><span>Best Streak</span></div>
        </div>

        <div class="report-actions">
          <button class="btn sm" id="download-btn" type="button">📥 Download Result (PNG)</button>
          ${answers.length ? '<button class="btn sm ghost" id="toggle-review" type="button">📋 View Answer Accuracy</button>' : ''}
          ${canRetry ? '<button class="btn sm ghost" id="again" type="button">↻ Try Again (1 Retry Left)</button>' : ''}
        </div>

        ${canRetry ? '' : '<p class="attempt-note">Maximum attempts reached on this device (1 retry used).</p>'}

        <div class="review-panel" id="review-panel" hidden>
          ${reviewHtml}
        </div>
      </div>
    `;

    $('#report-name').textContent = result.studentName;
    $('#report-class').textContent = result.studentClass;
    $('#report-date').textContent = result.finishedAt;

    $('#download-btn').onclick = () => downloadResultImage(result);

    const toggleBtn = $('#toggle-review');
    const reviewPanel = $('#review-panel');
    if (toggleBtn && reviewPanel) {
      toggleBtn.onclick = () => {
        const isHidden = reviewPanel.hidden;
        reviewPanel.hidden = !isHidden;
        toggleBtn.textContent = isHidden
          ? '📋 Hide Answer Accuracy'
          : '📋 View Answer Accuracy';
      };
    }

    const againBtn = $('#again');
    if (againBtn) {
      againBtn.onclick = () => {
        if (deviceState.attempts >= MAX_ATTEMPTS) return;
        renderStartForm();
      };
    }
  }

  quizBox.addEventListener('click', (event) => {
    const optionButton = event.target.closest('.opt');
    const nextButton = event.target.closest('#nx');

    if (nextButton) {
      currentIndex++;
      renderQuestion();
      return;
    }

    if (optionButton) {
      handleChoice(Number(optionButton.dataset.i));
    }
  });

  document.addEventListener('keydown', (event) => {
    if ((location.hash || '#home').slice(1) !== 'quiz') return;
    if (screen !== 'quiz') return;

    const key = event.key.toLowerCase();
    if (locked && key === 'enter') {
      event.preventDefault();
      $('#nx')?.click();
      return;
    }

    if (event.target && ['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;

    const q = questions[currentIndex];
    if (!locked && q && q.type !== 'fill') {
      const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      if (key in map) {
        event.preventDefault();
        handleChoice(map[key]);
      }
    }
  });

  if (deviceState.attempts > 0 && deviceState.lastResult) {
    restoreLastResult();
  } else {
    renderStartForm();
  }
})();
