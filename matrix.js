// ULTRA-DENSE ALIEN MATRIX – V12.5.2 EYE PULSE MODE

const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Load Irken eye image (sits behind the rain)
const eyeImg = new Image();
eyeImg.src = 'splash.png';

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  resetDrops();
});

// Expanded alien glyph set
const glyphs =
  'ΛΨΣΩЖШФЖЮ¤◇◆◉◎✶✹✺⌐¬░▒▓▙▜▟▛∆∇◭◮◢◣◤◥⊕⊗⊙⊚' +
  '01ʘɅᐁᐃᐊᐁᐯ<>[]{}=+-/\\' +
  'ꙮꙨꚚ◈⬟⬢☼✵✦✧✩✪░▒▓█▀▄◬◩◪◫♦♥♣♠•◌◍◎';

const fontSize = 12;
let columns = Math.floor(window.innerWidth / fontSize) * 2.2;
let drops = [];

function resetDrops() {
  columns = Math.floor(window.innerWidth / fontSize) * 2.2;
  drops = new Array(Math.floor(columns)).fill(1);
}
resetDrops();

function drawMatrix() {
  // Light fade for dense trail
  ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // ---- Draw Irken eyes behind the rain with pulsing glow ----
  if (eyeImg.complete && eyeImg.naturalWidth > 0) {
    const t = Date.now() * 0.002;           // time factor
    const pulse = 0.8 + 0.25 * Math.sin(t); // slight size change
    const baseWidth = canvas.width * 0.42;  // base width of image
    const eyeWidth = baseWidth * pulse;
    const aspect = eyeImg.height / eyeImg.width || 1.0;
    const eyeHeight = eyeWidth * aspect;

    const x = (canvas.width - eyeWidth) / 2;
    const y = (canvas.height - eyeHeight) / 2;

    ctx.save();
    ctx.globalAlpha = 0.55 + 0.25 * Math.sin(t * 1.3); // pulse brightness
    ctx.drawImage(eyeImg, x, y, eyeWidth, eyeHeight);
    ctx.restore();
  }

  ctx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const text = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
    const x = i * fontSize;
    const y = drops[i] * fontSize;

    const roll = Math.random();
    if (roll < 0.55) ctx.fillStyle = '#00ff7b';
    else if (roll < 0.85) ctx.fillStyle = '#ff4fe3';
    else ctx.fillStyle = '#a05bff';

    ctx.fillText(text, x, y);

    if (y > canvas.height * 0.95) drops[i] = 0;

    // Slower, smoother fall per your tuning
    drops[i] += 0.8;
  }

  requestAnimationFrame(drawMatrix);
}
drawMatrix();

// ----- Modal helpers (unchanged) -----
function showStub(id) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  if (id === 'core-exam') {
    title.textContent = 'Core Exam Framework Ready';
    body.textContent =
      'Hook this button to your existing Core math / rigging / prints exam logic.';
  } else if (id === 'core-flashcards') {
    title.textContent = 'Core Flashcards Framework Ready';
    body.textContent =
      'Connect this to your existing HVACR Core flashcards.';
  } else {
    title.textContent = 'Module Placeholder';
    body.textContent =
      'This module slot is ready.';
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

window.showStub = showStub;
window.closeModal = closeModal;
