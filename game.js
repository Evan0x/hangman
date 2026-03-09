// game.js — Hangman logic

// ─── DOM refs ────────────────────────────────────────────────
const wordDisplay    = document.getElementById('word-display');
const keyboard       = document.getElementById('keyboard');
const wrongLetters   = document.getElementById('wrong-letters');
const wrongCount     = document.getElementById('wrong-count');
const categoryTag    = document.getElementById('category-tag');
const newGameBtn     = document.getElementById('new-game-btn');
const overlay        = document.getElementById('overlay');
const overlayImg     = document.getElementById('overlay-img');
const overlayTitle   = document.getElementById('overlay-title');
const overlayWordTxt = document.getElementById('overlay-word-text');
const overlayBtn     = document.getElementById('overlay-btn');
const diffBtns       = document.querySelectorAll('.diff-btn');

const WIN_IMAGE = "https://cdn-icons-png.flaticon.com/512/9638/9638706.png"; // Solved Case
const LOSE_IMAGE = "https://cdn-icons-png.flaticon.com/512/9638/9638668.png"; // Closed Case (Unsolved)

const BODY_PARTS = [
  'part-head',
  'part-body',
  'part-larm',
  'part-rarm',
  'part-lleg',
  'part-rleg',
];

// ─── State ───────────────────────────────────────────────────
let secretWord   = '';
let category     = '';
let guessed      = new Set();
let wrongGuesses = 0;
let gameOver     = false;
let currentDiff  = 'medium'; // Default level

// ─── Init ────────────────────────────────────────────────────
function startGame() {
  // 1. Auto-categorize words based on the selected difficulty
  const filteredWords = WORD_BANK.filter(entry => {
    const len = entry.word.replace(/\s/g, '').length;
    if (currentDiff === 'easy')   return len <= 7;
    if (currentDiff === 'medium') return len > 7 && len <= 10;
    if (currentDiff === 'hard')   return len > 10;
    return true;
  });

  // fallback if no words match (safety)
  const sourceList = filteredWords.length > 0 ? filteredWords : WORD_BANK;
  const entry = sourceList[Math.floor(Math.random() * sourceList.length)];

  secretWord   = entry.word.toLowerCase();
  category     = entry.category;
  guessed      = new Set();
  wrongGuesses = 0;
  gameOver     = false;

  overlay.classList.add('hidden');
  categoryTag.textContent = `Level: ${currentDiff.toUpperCase()} / Category: ${category}`;
  wrongCount.textContent  = '0';
  wrongLetters.textContent = '';

  resetGallows();
  renderWord();
  renderKeyboard();
}

// ─── Gallows ─────────────────────────────────────────────────
function resetGallows() {
  BODY_PARTS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('visible', 'dead');
  });
}

function showNextPart(count) {
  if (count < 1 || count > 6) return;
  const el = document.getElementById(BODY_PARTS[count - 1]);
  if (el) el.classList.add('visible');
}

function markDead() {
  const head = document.getElementById('part-head');
  if (head) head.classList.add('dead');
}

// ─── Word display ─────────────────────────────────────────────
function renderWord() {
  wordDisplay.innerHTML = '';
  for (const ch of secretWord) {
    if (!/[a-z]/.test(ch)) {
      const nonAlpha = document.createElement('div');
      nonAlpha.textContent = ch;
      if (ch === ' ') {
        nonAlpha.style.width = '1rem';
      } else {
        nonAlpha.classList.add('letter-box');
        nonAlpha.style.borderBottom = 'none';
        nonAlpha.style.fontSize = '2rem';
        nonAlpha.style.display = 'flex';
        nonAlpha.style.alignItems = 'center';
        nonAlpha.style.justifyContent = 'center';
      }
      wordDisplay.appendChild(nonAlpha);
      continue;
    }

    const box  = document.createElement('div');
    box.classList.add('letter-box');

    const char = document.createElement('span');
    char.classList.add('letter-char');
    char.dataset.letter = ch;

    if (guessed.has(ch)) {
      char.textContent = ch.toUpperCase();
      char.classList.add('revealed');
    } else {
      char.textContent = '\u00A0';
    }

    const line = document.createElement('div');
    line.classList.add('letter-line');

    box.appendChild(char);
    box.appendChild(line);
    wordDisplay.appendChild(box);
  }
}

// ─── Keyboard ─────────────────────────────────────────────────
function renderKeyboard() {
  keyboard.innerHTML = '';
  for (let i = 0; i < 26; i++) {
    const letter = String.fromCharCode(97 + i);
    const btn    = document.createElement('button');
    btn.classList.add('key');
    btn.textContent  = letter.toUpperCase();
    btn.dataset.letter = letter;

    if (guessed.has(letter)) {
      const correct = secretWord.includes(letter);
      btn.classList.add(correct ? 'correct' : 'wrong');
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => handleGuess(letter));
    }

    keyboard.appendChild(btn);
  }
}

// ─── Guess handler ────────────────────────────────────────────
function handleGuess(letter) {
  if (gameOver || guessed.has(letter)) return;

  guessed.add(letter);

  const btn = keyboard.querySelector(`[data-letter="${letter}"]`);

  if (secretWord.includes(letter)) {
    if (btn) {
      btn.classList.add('correct');
      btn.disabled = true;
    }
    renderWord();

    if (hasWon()) {
      gameOver = true;
      setTimeout(() => showOverlay(true), 400);
    }
  } else {
    wrongGuesses++;
    if (btn) {
      btn.classList.add('wrong');
      btn.disabled = true;
    }

    wrongLetters.textContent = [...guessed]
      .filter(l => !secretWord.includes(l))
      .sort()
      .join('  ')
      .toUpperCase();

    wrongCount.textContent = wrongGuesses;
    showNextPart(wrongGuesses);

    if (wrongGuesses >= 6) {
      gameOver = true;
      markDead();
      revealWord();
      setTimeout(() => showOverlay(false), 600);
    }
  }
}

function hasWon() {
  return [...secretWord].every(ch => !/[a-z]/.test(ch) || guessed.has(ch));
}

function revealWord() {
  document.querySelectorAll('.letter-char').forEach(span => {
    const ch = span.dataset.letter;
    if (ch !== ' ' && !guessed.has(ch)) {
      span.textContent = ch.toUpperCase();
      span.classList.add('wrong-reveal');
    }
  });
}

// ─── Overlay ──────────────────────────────────────────────────
function showOverlay(won) {
  overlayImg.src               = won ? WIN_IMAGE : LOSE_IMAGE;
  overlayTitle.textContent     = won ? 'YOU WIN!'  : 'GAME OVER';
  overlayTitle.className       = 'overlay-title ' + (won ? 'win' : 'lose');
  overlayWordTxt.textContent   = secretWord.toUpperCase();
  overlay.classList.remove('hidden');
}

// ─── Keyboard input ───────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !overlay.classList.contains('hidden')) {
    startGame();
    return;
  }

  const letter = e.key.toLowerCase();
  if (/^[a-z]$/.test(letter) && !gameOver && !guessed.has(letter)) {
    handleGuess(letter);
  }
});

// ─── Buttons ──────────────────────────────────────────────────
newGameBtn.addEventListener('click', startGame);
overlayBtn.addEventListener('click', startGame);

// ─── Difficulty Selection ─────────────────────────────────────
diffBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    currentDiff = e.target.dataset.level;
    diffBtns.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    startGame(); // Auto-restart with new difficulty
  });
});

// ─── Start ────────────────────────────────────────────────────
startGame();
