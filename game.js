(function () {
  'use strict';

  const TEAM_META = [
    { name: 'Team Fox', avatar: '🦊', soft: '#fff4e6', border: '#f5c98a' },
    { name: 'Team Panda', avatar: '🐼', soft: '#ebfbee', border: '#8ce99a' },
    { name: 'Team Frog', avatar: '🐸', soft: '#e7f5ff', border: '#74c0fc' },
    { name: 'Team Owl', avatar: '🦉', soft: '#f3f0ff', border: '#b197fc' }
  ];

  const LEVELS = [
    { key: 'vocab', name: 'Vocabulary', icon: '📚', time: 20, type: 'choice', color: '#fff4e6' },
    { key: 'grammar', name: 'Grammar', icon: '✏️', time: 20, type: 'choice', color: '#ebfbee' },
    { key: 'speaking', name: 'Speaking', icon: '🎤', time: 30, type: 'speaking', color: '#f3f0ff' }
  ];

  const QUESTIONS = {
    vocab: [
      {
        emoji: '🍎',
        options: ['Apple', 'Orange', 'Banana', 'Grape'],
        answer: 'Apple',
        hint: 'A red or green fruit. A famous proverb says one a day keeps the doctor away.'
      },
      {
        emoji: '🐘',
        options: ['Elephant', 'Tiger', 'Giraffe', 'Monkey'],
        answer: 'Elephant',
        hint: 'A very large animal with a long trunk and big ears.'
      },
      {
        emoji: '🌈',
        options: ['Rainbow', 'Thunder', 'Cloud', 'Sunset'],
        answer: 'Rainbow',
        hint: 'You can see it in the sky after the rain. It has many colors.'
      },
      {
        emoji: '🚀',
        options: ['Rocket', 'Airplane', 'Helicopter', 'Train'],
        answer: 'Rocket',
        hint: 'It flies into space and carries astronauts.'
      },
      {
        emoji: '🎸',
        options: ['Guitar', 'Violin', 'Piano', 'Drum'],
        answer: 'Guitar',
        hint: 'A musical instrument with strings that you strum.'
      },
      {
        emoji: '🦋',
        options: ['Butterfly', 'Bee', 'Bird', 'Dragonfly'],
        answer: 'Butterfly',
        hint: 'A colorful insect with big wings. It starts life as a caterpillar.'
      },
      {
        emoji: '☂️',
        options: ['Umbrella', 'Raincoat', 'Hat', 'Scarf'],
        answer: 'Umbrella',
        hint: 'You open it when it rains to stay dry.'
      },
      {
        emoji: '🐧',
        options: ['Penguin', 'Dolphin', 'Owl', 'Parrot'],
        answer: 'Penguin',
        hint: 'A black-and-white bird that swims but cannot fly.'
      },
      {
        emoji: '🍕',
        options: ['Pizza', 'Burger', 'Sandwich', 'Pancake'],
        answer: 'Pizza',
        hint: 'An Italian food with cheese, tomato, and a round base.'
      },
      {
        emoji: '🎂',
        options: ['Cake', 'Bread', 'Cookie', 'Candy'],
        answer: 'Cake',
        hint: 'A sweet food you eat at birthday parties.'
      }
    ],
    grammar: [
      {
        text: 'She ___ to school every day.',
        options: ['go', 'goes', 'going', 'went'],
        answer: 'goes',
        hint: 'Present simple, third person singular: add -s or -es to the verb.'
      },
      {
        text: 'They ___ playing football right now.',
        options: ['is', 'are', 'am', 'be'],
        answer: 'are',
        hint: 'The subject “they” is plural, so use “are”.'
      },
      {
        text: 'This is ___ book. Please give it back.',
        options: ['I', 'me', 'my', 'mine'],
        answer: 'my',
        hint: 'Use a possessive adjective before a noun: my, your, his, her, our, their.'
      },
      {
        text: 'He is taller ___ his brother.',
        options: ['then', 'than', 'as', 'that'],
        answer: 'than',
        hint: 'Comparatives use “than” to compare two people or things.'
      },
      {
        text: 'If it rains, we ___ at home.',
        options: ['stay', 'stayed', 'will stay', 'staying'],
        answer: 'will stay',
        hint: 'First conditional: if + present simple, … will + verb.'
      },
      {
        text: 'There ___ many students in the library today.',
        options: ['is', 'are', 'was', 'be'],
        answer: 'are',
        hint: '“Many students” is plural, so use “are”.'
      },
      {
        text: 'She has lived here ___ 2020.',
        options: ['for', 'since', 'from', 'at'],
        answer: 'since',
        hint: 'Use “since” with a point in time and “for” with a period of time.'
      },
      {
        text: 'I enjoy ___ music after school.',
        options: ['listen', 'listening to', 'to listen', 'listened'],
        answer: 'listening to',
        hint: 'The verb “enjoy” is followed by a verb + -ing.'
      },
      {
        text: 'This movie is ___ than the one we saw last week.',
        options: ['good', 'better', 'best', 'more good'],
        answer: 'better',
        hint: 'The comparative form of “good” is “better”.'
      },
      {
        text: '___ you like some tea?',
        options: ['Do', 'Would', 'Are', 'Have'],
        answer: 'Would',
        hint: 'Use “Would you like …?” for a polite offer.'
      }
    ],
    speaking: [
      {
        prompt: 'Introduce yourself in one sentence.',
        sample: 'Hi, my name is Lan. I am 15 years old and I love learning English.',
        hint: 'Start with: “Hi, my name is …”'
      },
      {
        prompt: 'Describe your favorite food in one sentence.',
        sample: 'My favorite food is pho because it is warm, tasty, and full of flavor.',
        hint: 'Try: “My favorite food is … because …”'
      },
      {
        prompt: 'Tell us what you did last weekend.',
        sample: 'Last weekend, I visited my grandparents and helped them in the garden.',
        hint: 'Use the past simple: “Last weekend, I …”'
      },
      {
        prompt: 'What is your dream job? Why?',
        sample: 'I want to be a doctor because I want to help people stay healthy.',
        hint: 'Try: “I want to be … because …”'
      },
      {
        prompt: 'Talk about your best friend.',
        sample: 'My best friend is Minh. He is kind and funny, and we study English together.',
        hint: 'Describe their name, personality, and what you do together.'
      },
      {
        prompt: 'What do you like most about your school?',
        sample: 'I like my school because the teachers are friendly and the library is quiet.',
        hint: 'Try: “I like … because …”'
      },
      {
        prompt: 'Give simple directions to the nearest supermarket.',
        sample: 'Go straight for 100 meters, then turn left. The supermarket is on your right.',
        hint: 'Use: go straight, turn left, turn right, on your right.'
      },
      {
        prompt: 'Introduce your family in one or two sentences.',
        sample: 'There are four people in my family: my parents, my sister, and me. We are very close.',
        hint: 'Start with: “There are … people in my family.”'
      },
      {
        prompt: 'What will you do this summer?',
        sample: 'This summer, I will travel to Da Nang with my family and practice English every day.',
        hint: 'Use “will” for future plans: “I will …”'
      },
      {
        prompt: 'Why do you want to learn English?',
        sample: 'I want to learn English because it helps me make friends and find a good job.',
        hint: 'Try: “I want to learn English because …”'
      }
    ]
  };

  const state = {
    teamCount: 2,
    teams: [],
    pools: {},
    turn: 0,
    totalTurns: 0,
    levelIndex: 0,
    teamIndex: 0,
    currentTeam: null,
    question: null,
    answered: false,
    hintUsed: false,
    inputLocked: false,
    speakingRevealed: false,
    sound: true,
    timer: null,
    deadline: 0,
    timerDuration: 0,
    lastTick: null,
    passOverlay: null
  };

  const $ = (selector) => document.querySelector(selector);

  const screenSetup = $('#screen-setup');
  const screenGame = $('#screen-game');
  const screenResults = $('#screen-results');
  const teamInputsEl = $('#teamInputs');
  const startBtn = $('#startBtn');
  const stepperEl = $('#stepper');
  const levelBadge = $('#levelBadge');
  const qProgress = $('#qProgress');
  const questionCard = $('#questionCard');
  const questionBody = $('#questionBody');
  const hintBox = $('#hintBox');
  const hintBtn = $('#hintBtn');
  const feedback = $('#feedback');
  const nextBtn = $('#nextBtn');
  const timerFill = $('#timerFill');
  const timerText = $('#timerText');
  const turnTeam = $('#turnTeam');
  const turnLevel = $('#turnLevel');
  const teamScoresEl = $('#teamScores');
  const missionList = $('#missionList');
  const headerStars = $('#headerStars');
  const starsChip = $('#starsChip');
  const soundBtn = $('#soundBtn');
  const resultsSub = $('#resultsSub');
  const championBox = $('#championBox');
  const standingsEl = $('#standings');
  const badgesEl = $('#badges');
  const badgeCount = $('#badgeCount');
  const howModal = $('#howModal');

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ESC[ch]);

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ---------- Sound ---------- */

  const sfx = (function () {
    let ctx = null;

    function ensure() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(freq, when, dur, type, vol) {
      if (!state.sound) return;
      const audio = ensure();
      if (!audio) return;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const start = audio.currentTime + when;
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(vol || 0.06, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain).connect(audio.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    }

    return {
      unlock: ensure,
      click: () => tone(520, 0, 0.06, 'triangle', 0.03),
      correct: () => {
        tone(523.25, 0, 0.12, 'sine', 0.07);
        tone(659.25, 0.09, 0.12, 'sine', 0.07);
        tone(783.99, 0.18, 0.2, 'sine', 0.08);
      },
      wrong: () => {
        tone(196, 0, 0.16, 'sawtooth', 0.045);
        tone(155.56, 0.11, 0.22, 'sawtooth', 0.045);
      },
      tick: () => tone(880, 0, 0.04, 'square', 0.02),
      fanfare: () => {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          tone(freq, i * 0.12, 0.26, 'triangle', 0.07);
        });
      }
    };
  })();

  /* ---------- Setup ---------- */

  function renderTeamInputs() {
    const existing = Array.from(document.querySelectorAll('.team-name-input')).map((input) => input.value);
    teamInputsEl.innerHTML = '';
    for (let i = 0; i < state.teamCount; i++) {
      const meta = TEAM_META[i];
      const value = existing[i] !== undefined ? existing[i] : meta.name;
      const row = document.createElement('label');
      row.className = 'team-row';
      row.innerHTML =
        '<span class="avatar" style="background:' + meta.soft + ';border-color:' + meta.border + '" aria-hidden="true">' + meta.avatar + '</span>' +
        '<input class="team-name-input" type="text" maxlength="24" value="' + escapeHtml(value) + '" placeholder="' + meta.name + '" aria-label="Team ' + (i + 1) + ' name">';
      teamInputsEl.appendChild(row);
    }
  }

  function updateHeaderStars(pulse) {
    const total = state.teams.reduce((sum, team) => sum + team.stars, 0);
    headerStars.textContent = total;
    if (pulse) {
      starsChip.classList.remove('pulse');
      void starsChip.offsetWidth;
      starsChip.classList.add('pulse');
    }
  }

  function startGame() {
    const inputs = Array.from(document.querySelectorAll('.team-name-input'));
    state.teams = [];
    for (let i = 0; i < state.teamCount; i++) {
      const meta = TEAM_META[i];
      const name = ((inputs[i] && inputs[i].value) || '').trim() || meta.name;
      state.teams.push({
        id: i,
        name,
        avatar: meta.avatar,
        soft: meta.soft,
        border: meta.border,
        points: 0,
        stars: 0,
        correctByLevel: { vocab: 0, grammar: 0, speaking: 0 }
      });
    }
    state.pools = {};
    LEVELS.forEach((level) => {
      state.pools[level.key] = shuffle(QUESTIONS[level.key].slice());
    });
    state.turn = 0;
    state.totalTurns = state.teams.length * LEVELS.length;
    updateHeaderStars();
    showScreen('game');
    sfx.unlock();
    sfx.click();
    startTurn();
  }

  function showScreen(name) {
    screenSetup.classList.toggle('hidden', name !== 'setup');
    screenGame.classList.toggle('hidden', name !== 'game');
    screenResults.classList.toggle('hidden', name !== 'results');
    window.scrollTo(0, 0);
  }

  /* ---------- Turn flow ---------- */

  function startTurn() {
    clearTimer();
    state.answered = false;
    state.hintUsed = false;
    state.inputLocked = true;
    state.speakingRevealed = false;
    const teamCount = state.teams.length;
    state.levelIndex = Math.floor(state.turn / teamCount);
    state.teamIndex = state.turn % teamCount;
    state.currentTeam = state.teams[state.teamIndex];
    const level = LEVELS[state.levelIndex];
    const pool = state.pools[level.key];
    state.question = pool[state.teamIndex % pool.length];
    renderGameChrome();
    renderQuestion();
    showPassOverlay();
  }

  function renderGameChrome() {
    const level = LEVELS[state.levelIndex];
    const team = state.currentTeam;
    levelBadge.textContent = 'Level ' + (state.levelIndex + 1) + ' · ' + level.name;
    qProgress.textContent = 'Question ' + (state.teamIndex + 1) + ' of ' + state.teams.length;
    renderStepper();
    renderScores();
    renderMission();
    turnTeam.innerHTML =
      '<span class="avatar sm" style="background:' + team.soft + ';border-color:' + team.border + '" aria-hidden="true">' + team.avatar + '</span>' +
      '<span>' + escapeHtml(team.name) + '</span>';
    turnLevel.textContent = 'Level ' + (state.levelIndex + 1) + ' · ' + level.name;
    hintBox.classList.add('hidden');
    hintBox.innerHTML = '';
    feedback.className = 'feedback hidden';
    nextBtn.classList.add('hidden');
    nextBtn.disabled = false;
    hintBtn.disabled = false;
    hintBtn.innerHTML = '💡 Hint <span class="hint-count">1</span>';
    timerFill.style.width = '100%';
    timerFill.className = 'timer-fill';
    timerText.textContent = level.time + 's';
    questionCard.classList.add('locked');
  }

  function renderStepper() {
    stepperEl.innerHTML = LEVELS.map((level, i) => {
      const stateClass = i < state.levelIndex ? 'done' : i === state.levelIndex ? 'current' : 'upcoming';
      const status = i < state.levelIndex ? '✓' : i === state.levelIndex ? 'Now' : String(i + 1);
      return (
        '<div class="step ' + stateClass + '">' +
        '<span class="step-icon" style="background:' + level.color + '" aria-hidden="true">' + level.icon + '</span>' +
        '<div class="step-text"><b>' + level.name + '</b><small>Level ' + (i + 1) + '</small></div>' +
        '<span class="step-status">' + status + '</span>' +
        '</div>'
      );
    }).join('');
  }

  function renderScores() {
    teamScoresEl.innerHTML = state.teams.map((team) => {
      const current = team === state.currentTeam ? ' current' : '';
      return (
        '<div class="score-row' + current + '">' +
        '<span class="avatar sm" style="background:' + team.soft + ';border-color:' + team.border + '" aria-hidden="true">' + team.avatar + '</span>' +
        '<div class="score-info">' +
        '<span class="score-name">' + escapeHtml(team.name) + '</span>' +
        '<span class="score-stars">⭐ ' + team.stars + '</span>' +
        '</div>' +
        '<span class="score-points">' + team.points + '</span>' +
        '</div>'
      );
    }).join('');
  }

  function renderMission() {
    missionList.innerHTML = LEVELS.map((level, i) => {
      const stateClass = i < state.levelIndex ? 'done' : i === state.levelIndex ? 'current' : 'upcoming';
      const status = i < state.levelIndex ? '✓ Done' : i === state.levelIndex ? 'In progress' : 'Up next';
      return (
        '<div class="mission-row ' + stateClass + '">' +
        '<span class="mission-icon" aria-hidden="true">' + level.icon + '</span>' +
        '<span class="mission-name">' + level.name + '</span>' +
        '<span class="mission-state">' + status + '</span>' +
        '</div>'
      );
    }).join('');
  }

  function renderQuestion() {
    const level = LEVELS[state.levelIndex];
    const question = state.question;
    if (level.type === 'choice') {
      const isVocab = level.key === 'vocab';
      questionBody.innerHTML =
        (isVocab
          ? '<div class="vocab-stage"><div class="emoji-frame"><span class="emoji" role="img" aria-label="Picture clue">' + question.emoji + '</span></div></div>'
          : '') +
        '<h2 class="q-text' + (isVocab ? '' : ' sentence') + '">' +
        (isVocab ? 'What word is this?' : formatSentence(question.text)) +
        '</h2>' +
        '<div class="options" id="options">' +
        question.options.map((option, i) =>
          '<button class="option" type="button" data-value="' + escapeHtml(option) + '">' +
          '<span class="keycap">' + (i + 1) + '</span>' +
          '<span class="option-text">' + escapeHtml(option) + '</span>' +
          '<span class="option-mark" aria-hidden="true"></span>' +
          '</button>'
        ).join('') +
        '</div>';
      questionBody.querySelectorAll('.option').forEach((btn) => {
        btn.addEventListener('click', () => selectOption(btn));
      });
    } else {
      questionBody.innerHTML =
        '<div class="speaking-stage">' +
        '<div class="mic-wrap" id="micWrap"><div class="mic" aria-hidden="true">🎤</div></div>' +
        '<span class="badge badge-level">Speak aloud</span>' +
        '<h2 class="q-text">' + escapeHtml(question.prompt) + '</h2>' +
        '<p class="muted q-note">Your team answers out loud. The host reveals the sample answer and judges.</p>' +
        '</div>' +
        '<div class="speaking-actions"><button class="btn" type="button" id="revealBtn">Reveal sample answer</button></div>' +
        '<div class="sample-box hidden" id="sampleBox">' +
        '<span class="sample-label">Sample answer</span>' +
        '<p>' + escapeHtml(question.sample) + '</p>' +
        '</div>' +
        '<div class="judge-box hidden" id="judgeBox">' +
        '<button class="btn btn-success" type="button" id="judgeCorrect">✅ They did it! +10</button>' +
        '<button class="btn" type="button" id="judgeWrong">💪 Needs practice</button>' +
        '</div>';
      questionBody.querySelector('#revealBtn').addEventListener('click', () => revealSample(false));
      questionBody.querySelector('#judgeCorrect').addEventListener('click', () => judgeSpeaking(true));
      questionBody.querySelector('#judgeWrong').addEventListener('click', () => judgeSpeaking(false));
    }
  }

  function formatSentence(text) {
    return escapeHtml(text).replace('___', '<span class="blank">_____</span>');
  }

  function showPassOverlay() {
    const team = state.currentTeam;
    const level = LEVELS[state.levelIndex];
    const overlay = document.createElement('div');
    overlay.className = 'pass-overlay';
    overlay.innerHTML =
      '<div class="pass-card" role="dialog" aria-modal="true" aria-label="' + escapeHtml(team.name) + ', get ready">' +
      '<div class="pass-avatar" style="background:' + team.soft + ';border-color:' + team.border + '" aria-hidden="true">' + team.avatar + '</div>' +
      '<p class="pass-kicker">Up next</p>' +
      '<h2>' + escapeHtml(team.name) + '</h2>' +
      '<p class="muted">Level ' + (state.levelIndex + 1) + ' · ' + level.name + '</p>' +
      '<button class="btn btn-primary" type="button" id="passGo">Let\'s go</button>' +
      '</div>';
    document.body.appendChild(overlay);
    state.passOverlay = overlay;

    const go = () => {
      if (!state.passOverlay) return;
      overlay.remove();
      state.passOverlay = null;
      unlockQuestion();
    };

    overlay.querySelector('#passGo').addEventListener('click', go);
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) go();
    });
    overlay.querySelector('#passGo').focus();
  }

  function unlockQuestion() {
    state.inputLocked = false;
    questionCard.classList.remove('locked');
    startTimer(LEVELS[state.levelIndex].time);
    if (LEVELS[state.levelIndex].type === 'speaking') {
      const mic = document.querySelector('#micWrap');
      if (mic) mic.classList.add('live');
    }
  }

  /* ---------- Timer ---------- */

  function startTimer(seconds) {
    clearTimer();
    state.timerDuration = seconds * 1000;
    state.deadline = performance.now() + state.timerDuration;
    state.lastTick = null;
    state.timer = setInterval(updateTimer, 100);
    updateTimer();
  }

  function clearTimer() {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  }

  function updateTimer() {
    const left = Math.max(0, state.deadline - performance.now());
    const pct = Math.max(0, Math.min(100, (left / state.timerDuration) * 100));
    timerFill.style.width = pct + '%';
    timerFill.classList.toggle('warn', pct <= 40 && pct > 20);
    timerFill.classList.toggle('danger', pct <= 20);
    const secs = Math.ceil(left / 1000);
    timerText.textContent = secs + 's';
    if (left <= 5000 && left > 0 && state.lastTick !== secs) {
      state.lastTick = secs;
      sfx.tick();
    }
    if (left <= 0) {
      clearTimer();
      onTimeUp();
    }
  }

  function onTimeUp() {
    if (state.answered) return;
    if (LEVELS[state.levelIndex].type === 'speaking') {
      timerText.textContent = '0s';
      if (!state.speakingRevealed) revealSample(true);
      return;
    }
    state.answered = true;
    const question = state.question;
    document.querySelectorAll('.option').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.value === question.answer) btn.classList.add('correct');
      else btn.classList.add('dimmed');
    });
    hintBtn.disabled = true;
    showFeedback('danger', '⏰', 'Time\'s up! The correct answer is <b>' + escapeHtml(question.answer) + '</b>.');
    showNext();
    sfx.wrong();
  }

  /* ---------- Answering ---------- */

  function selectOption(btn) {
    if (state.answered || state.inputLocked) return;
    state.answered = true;
    clearTimer();
    const question = state.question;
    const team = state.currentTeam;
    const correct = btn.dataset.value === question.answer;
    document.querySelectorAll('.option').forEach((optionBtn) => {
      optionBtn.disabled = true;
      if (optionBtn.dataset.value === question.answer) optionBtn.classList.add('correct');
      else if (optionBtn === btn) optionBtn.classList.add('wrong');
      else optionBtn.classList.add('dimmed');
    });
    hintBtn.disabled = true;
    if (correct) {
      award(team);
      showFeedback('success', '✅', 'Correct! <b>+10 points</b> and <b>⭐ 1 star</b> for <b>' + escapeHtml(team.name) + '</b>.');
      sfx.correct();
    } else {
      showFeedback('danger', '❌', 'Not quite. The correct answer is <b>' + escapeHtml(question.answer) + '</b>. No points this time.');
      sfx.wrong();
    }
    showNext();
  }

  function revealSample(fromTimeout) {
    if (state.speakingRevealed) return;
    state.speakingRevealed = true;
    clearTimer();
    const sampleBox = document.querySelector('#sampleBox');
    const judgeBox = document.querySelector('#judgeBox');
    const revealBtn = document.querySelector('#revealBtn');
    if (!sampleBox || !judgeBox || !revealBtn) return;
    sampleBox.classList.remove('hidden');
    judgeBox.classList.remove('hidden');
    revealBtn.classList.add('hidden');
    revealBtn.disabled = true;
    const mic = document.querySelector('#micWrap');
    if (mic) mic.classList.remove('live');
    timerText.textContent = '0s';
    timerFill.style.width = '0%';
    if (fromTimeout) {
      showFeedback('neutral', '⏰', 'Time\'s up! The sample answer is revealed — judge the team fairly.');
    } else {
      sfx.click();
    }
  }

  function judgeSpeaking(correct) {
    if (state.answered) return;
    state.answered = true;
    clearTimer();
    const team = state.currentTeam;
    const judgeBox = document.querySelector('#judgeBox');
    const revealBtn = document.querySelector('#revealBtn');
    if (judgeBox) judgeBox.classList.add('hidden');
    if (revealBtn) revealBtn.classList.add('hidden');
    hintBtn.disabled = true;
    const mic = document.querySelector('#micWrap');
    if (mic) mic.classList.remove('live');
    if (correct) {
      award(team);
      showFeedback('success', '🎉', 'Great speaking! <b>+10 points</b> and <b>⭐ 1 star</b> for <b>' + escapeHtml(team.name) + '</b>.');
      sfx.correct();
    } else {
      showFeedback('neutral', '💪', 'Good try! Speaking takes courage. No points this time — keep practicing!');
      sfx.wrong();
    }
    showNext();
  }

  function award(team) {
    team.points += 10;
    team.stars += 1;
    team.correctByLevel[LEVELS[state.levelIndex].key] += 1;
    updateHeaderStars(true);
    renderScores();
    renderMission();
  }

  function useHint() {
    if (state.answered || state.hintUsed || state.inputLocked) return;
    state.hintUsed = true;
    hintBtn.disabled = true;
    hintBtn.innerHTML = '💡 Hint used';
    hintBox.innerHTML = '<span aria-hidden="true">💡</span><div><b>Hint:</b> ' + escapeHtml(state.question.hint) + '</div>';
    hintBox.classList.remove('hidden');
    sfx.click();
  }

  function showFeedback(kind, icon, html) {
    feedback.className = 'feedback ' + kind;
    feedback.innerHTML = '<span class="feedback-icon" aria-hidden="true">' + icon + '</span><div>' + html + '</div>';
  }

  function showNext() {
    nextBtn.classList.remove('hidden');
    nextBtn.disabled = false;
    nextBtn.textContent = state.turn + 1 >= state.totalTurns ? 'See results →' : 'Next →';
    nextBtn.focus({ preventScroll: true });
  }

  function nextTurn() {
    if (!state.answered) return;
    nextBtn.disabled = true;
    sfx.click();
    state.turn += 1;
    if (state.turn >= state.totalTurns) {
      showResults();
    } else {
      startTurn();
    }
  }

  /* ---------- Results ---------- */

  function showResults() {
    clearTimer();
    showScreen('results');
    renderResults();
    sfx.fanfare();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) fireConfetti();
  }

  function renderResults() {
    const teamCount = state.teams.length;
    const totalStars = state.teams.reduce((sum, team) => sum + team.stars, 0);
    const maxPoints = Math.max.apply(null, state.teams.map((team) => team.points));
    const maxStars = Math.max.apply(null, state.teams.map((team) => team.stars));
    const champions = state.teams.filter((team) => team.points === maxPoints && maxPoints > 0);

    resultsSub.textContent = teamCount + ' teams · 3 levels · ' + totalStars + ' star' + (totalStars === 1 ? '' : 's') + ' collected';

    if (champions.length) {
      const names = champions.map((team) => escapeHtml(team.name)).join(' &amp; ');
      championBox.innerHTML =
        '<span class="champion-trophy" aria-hidden="true">🏆</span>' +
        '<div class="champion-text">' +
        '<span class="champion-label">' + (champions.length > 1 ? 'Joint champions' : 'Champion') + '</span>' +
        '<strong>' + names + '</strong>' +
        '<span class="muted">' + maxPoints + ' points · ⭐ ' + champions[0].stars + ' stars</span>' +
        '</div>';
    } else {
      championBox.innerHTML =
        '<span class="champion-trophy" aria-hidden="true">🎉</span>' +
        '<div class="champion-text">' +
        '<span class="champion-label">Quest complete</span>' +
        '<strong>Everyone finished!</strong>' +
        '<span class="muted">Great effort, English explorers.</span>' +
        '</div>';
    }

    const sorted = state.teams.slice().sort((a, b) =>
      b.points - a.points || b.stars - a.stars || a.name.localeCompare(b.name)
    );

    standingsEl.innerHTML = sorted.map((team, index) => {
      const isChampion = team.points === maxPoints && maxPoints > 0;
      const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : String(index + 1);
      return (
        '<div class="standing-row' + (isChampion ? ' is-champion' : '') + '">' +
        '<span class="standing-rank" aria-hidden="true">' + medal + '</span>' +
        '<span class="avatar" style="background:' + team.soft + ';border-color:' + team.border + '" aria-hidden="true">' + team.avatar + '</span>' +
        '<div class="standing-info">' +
        '<div class="standing-name">' + escapeHtml(team.name) + '</div>' +
        '<div class="standing-stars">⭐ ' + team.stars + ' star' + (team.stars === 1 ? '' : 's') +
        ' · 📚 ' + team.correctByLevel.vocab + '/1 · ✏️ ' + team.correctByLevel.grammar + '/1 · 🎤 ' + team.correctByLevel.speaking + '/1</div>' +
        '</div>' +
        '<div class="standing-points">' + team.points + '<span> pts</span></div>' +
        '</div>'
      );
    }).join('');

    const badgeList = [];
    state.teams.forEach((team) => {
      const badges = [];
      if (team.points === maxPoints && maxPoints > 0) badges.push({ emoji: '🏆', name: 'Champion' });
      if (team.stars === maxStars && maxStars > 0) badges.push({ emoji: '⭐', name: 'Star Collector' });
      if (team.correctByLevel.vocab > 0) badges.push({ emoji: '📚', name: 'Vocab Whiz' });
      if (team.correctByLevel.grammar > 0) badges.push({ emoji: '✏️', name: 'Grammar Guru' });
      if (team.correctByLevel.speaking > 0) badges.push({ emoji: '🎤', name: 'Brave Speaker' });
      if (team.correctByLevel.vocab > 0 && team.correctByLevel.grammar > 0 && team.correctByLevel.speaking > 0) {
        badges.push({ emoji: '💯', name: 'Perfect Quest' });
      }
      if (badges.length === 0) badges.push({ emoji: '🎓', name: 'Quest Finisher' });
      badges.forEach((badge) => badgeList.push({ team, badge }));
    });

    badgeCount.textContent = badgeList.length;
    badgesEl.innerHTML = badgeList.map((entry) =>
      '<div class="badge-item">' +
      '<span class="badge-emoji" aria-hidden="true">' + entry.badge.emoji + '</span>' +
      '<div class="badge-text">' +
      '<span class="badge-team">' + escapeHtml(entry.team.name) + '</span>' +
      '<span class="badge-name">' + entry.badge.name + '</span>' +
      '</div></div>'
    ).join('');
  }

  function playAgain() {
    state.teams.forEach((team) => {
      team.points = 0;
      team.stars = 0;
      team.correctByLevel = { vocab: 0, grammar: 0, speaking: 0 };
    });
    state.pools = {};
    LEVELS.forEach((level) => {
      state.pools[level.key] = shuffle(QUESTIONS[level.key].slice());
    });
    state.turn = 0;
    state.totalTurns = state.teams.length * LEVELS.length;
    updateHeaderStars();
    showScreen('game');
    sfx.click();
    startTurn();
  }

  function changeTeams() {
    state.teams = [];
    updateHeaderStars();
    showScreen('setup');
    renderTeamInputs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Modal ---------- */

  function openHow() {
    howModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    $('#howClose').focus();
    sfx.click();
  }

  function closeHow() {
    howModal.classList.add('hidden');
    document.body.style.overflow = '';
    $('#howTab').focus();
  }

  /* ---------- Confetti ---------- */

  function fireConfetti() {
    const canvas = $('#confetti');
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ffd8a8', '#b2f2bb', '#a5d8ff', '#d0bfff', '#ffc9c9', '#1f883d', '#0969da', '#e3b341'];
    const parts = Array.from({ length: 160 }, () => ({
      x: Math.random() * width,
      y: -20 - Math.random() * height * 0.5,
      vx: (Math.random() - 0.5) * 1.6,
      vy: 2 + Math.random() * 2.6,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() < 0.3 ? 'circle' : 'rect'
    }));

    const started = performance.now();

    function frame(now) {
      const elapsed = now - started;
      ctx.clearRect(0, 0, width, height);
      parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        }
        ctx.restore();
      });
      if (elapsed < 3800) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }

    requestAnimationFrame(frame);
  }

  /* ---------- Events ---------- */

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.teamCount = Number(btn.dataset.count);
      document.querySelectorAll('.seg-btn').forEach((other) => {
        other.classList.toggle('is-active', other === btn);
      });
      renderTeamInputs();
      sfx.click();
    });
  });

  startBtn.addEventListener('click', startGame);
  hintBtn.addEventListener('click', useHint);
  nextBtn.addEventListener('click', nextTurn);
  $('#againBtn').addEventListener('click', playAgain);
  $('#newTeamsBtn').addEventListener('click', changeTeams);

  $('#howTab').addEventListener('click', openHow);
  $('#howBtn2').addEventListener('click', openHow);
  $('#footerHow').addEventListener('click', (event) => {
    event.preventDefault();
    openHow();
  });
  $('#howClose').addEventListener('click', closeHow);
  $('#howOk').addEventListener('click', closeHow);
  howModal.addEventListener('click', (event) => {
    if (event.target === howModal) closeHow();
  });

  $('#playTab').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $('#brandHome').addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  soundBtn.addEventListener('click', () => {
    state.sound = !state.sound;
    soundBtn.classList.toggle('is-off', !state.sound);
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    try {
      localStorage.setItem('wq-sound', state.sound ? 'on' : 'off');
    } catch (error) { /* ignore */ }
    if (state.sound) sfx.click();
  });

  document.addEventListener('pointerdown', () => sfx.unlock(), { once: true });

  document.addEventListener('keydown', (event) => {
    if (!howModal.classList.contains('hidden')) {
      if (event.key === 'Escape') closeHow();
      return;
    }

    if (state.passOverlay) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const goBtn = state.passOverlay.querySelector('#passGo');
        if (goBtn) goBtn.click();
      }
      return;
    }

    if (!screenGame.classList.contains('hidden')) {
      if (event.key >= '1' && event.key <= '4' && !state.answered && !state.inputLocked) {
        if (LEVELS[state.levelIndex].type === 'choice') {
          const options = document.querySelectorAll('.option');
          const option = options[Number(event.key) - 1];
          if (option) {
            event.preventDefault();
            option.click();
          }
        }
      }
      if (event.key === 'Enter' && !nextBtn.classList.contains('hidden')) {
        event.preventDefault();
        nextTurn();
      }
      if ((event.key === 'h' || event.key === 'H') && !state.answered && !state.hintUsed && !state.inputLocked) {
        useHint();
      }
    }
  });

  /* ---------- Init ---------- */

  try {
    state.sound = localStorage.getItem('wq-sound') !== 'off';
  } catch (error) { /* ignore */ }
  soundBtn.classList.toggle('is-off', !state.sound);
  soundBtn.setAttribute('aria-pressed', String(state.sound));

  renderTeamInputs();
  updateHeaderStars();

  if (new URLSearchParams(window.location.search).has('dev')) {
    window.__WQ__ = { state, LEVELS, QUESTIONS };
  }
})();
