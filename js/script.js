const introScreen    = document.getElementById('intro');
const carouselScreen = document.getElementById('carousel-screen');
const btnComecar     = document.getElementById('btn-comecar');
const track          = document.getElementById('carousel-track');
const dotsContainer  = document.getElementById('carousel-dots');
const btnPrev        = document.getElementById('btn-prev');
const btnNext        = document.getElementById('btn-next');
const musicBtn       = document.getElementById('music-btn');
const bgMusic        = document.getElementById('bg-music');
const iconPlay       = document.getElementById('icon-play');
const iconPause      = document.getElementById('icon-pause');

const slides = Array.from(track.querySelectorAll('.slide'));
let current  = 0;

// ── Dots ──────────────────────────────────────────────────────────────────────

slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

function updateDots() {
  dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });
  btnPrev.disabled = current === 0;
  btnNext.disabled = current === slides.length - 1;
}

// ── Navigation ────────────────────────────────────────────────────────────────

function goTo(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));
  const slideWidth = track.parentElement.offsetWidth;
  track.style.transform = `translateX(-${current * slideWidth}px)`;
  updateDots();
}

btnPrev.addEventListener('click', () => goTo(current - 1));
btnNext.addEventListener('click', () => goTo(current + 1));

// ── Swipe / Drag ──────────────────────────────────────────────────────────────

let startX   = 0;
let isDragging = false;
const THRESHOLD = 50;

function onStart(x) {
  startX = x;
  isDragging = true;
  track.classList.add('grabbing');
}

function onEnd(x) {
  if (!isDragging) return;
  isDragging = false;
  track.classList.remove('grabbing');
  const diff = startX - x;
  if (Math.abs(diff) > THRESHOLD) {
    goTo(diff > 0 ? current + 1 : current - 1);
  }
}

// Touch
track.addEventListener('touchstart', e => onStart(e.touches[0].clientX), { passive: true });
track.addEventListener('touchend',   e => onEnd(e.changedTouches[0].clientX), { passive: true });

// Mouse
track.addEventListener('mousedown',  e => onStart(e.clientX));
window.addEventListener('mouseup',   e => { if (isDragging) onEnd(e.clientX); });

// ── Intro → Carousel ──────────────────────────────────────────────────────────

btnComecar.addEventListener('click', () => {
  introScreen.style.display   = 'none';
  carouselScreen.style.display = 'flex';

  bgMusic.play().catch(() => {});
  setMusicState(true);
});

// ── Music ─────────────────────────────────────────────────────────────────────

function setMusicState(playing) {
  musicBtn.classList.toggle('playing', playing);
  iconPlay.classList.toggle('hidden', playing);
  iconPause.classList.toggle('hidden', !playing);
}

musicBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {});
    setMusicState(true);
  } else {
    bgMusic.pause();
    setMusicState(false);
  }
});

// Init carousel position
goTo(0);
