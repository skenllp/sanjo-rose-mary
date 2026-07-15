// ---- Opening (letter-unfold) animation ----
const cover = document.getElementById('cover');
const main = document.getElementById('main');
document.documentElement.classList.add('locked');

// ---- Background music setup ----
const audio = document.getElementById('bg-music');
const muteBtn = document.getElementById('mute-btn');
const iconSound = document.getElementById('icon-sound');
const iconMuted = document.getElementById('icon-muted');
let started = false;

function openInvite() {
  cover.classList.add('open');
  main.classList.add('show');
  document.documentElement.classList.remove('locked');
  setTimeout(() => {
    cover.classList.add('hidden');
  }, 1250);

  // Start music on the open button click — guaranteed trusted gesture
  if (!started) {
    started = true;          // mark immediately so re-taps don't double-call
    audio.volume = 0.45;
    audio.play().catch(() => {});
  }
}

document.getElementById('tapToOpen').addEventListener('click', openInvite);
document.getElementById('tapToOpen').addEventListener('touchend', (e) => { e.preventDefault(); openInvite(); });
cover.addEventListener('click', openInvite);
cover.addEventListener('touchend', (e) => {
  // only fire if the touch didn't start on the mute button
  if (!e.target.closest('#mute-btn')) {
    e.preventDefault();
    openInvite();
  }
});

// ---- Countdown timer ----
// Target date: August 27, 2026 at 11:00 AM IST (UTC+5:30)
const target = new Date('2026-08-27T11:00:00+05:30').getTime();

function tick() {
  const now = Date.now();
  let diff = Math.max(0, target - now);

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const pad = n => String(n).padStart(2, '0');

  document.getElementById('cd-days').textContent = pad(d);
  document.getElementById('cd-hours').textContent = pad(h);
  document.getElementById('cd-mins').textContent = pad(m);
  document.getElementById('cd-secs').textContent = pad(s);
}

tick();
setInterval(tick, 1000);

// ---- Background music autoplay ----

function startMusic() {
  if (!started) {
    audio.volume = 0.45;
    audio.play().catch(() => {}); // silently fail if still blocked by browser policy
    started = true;
  }
}

// Attempt autoplay on first user interaction
document.addEventListener('click', startMusic, { once: true });
document.addEventListener('scroll', startMusic, { once: true });
document.addEventListener('touchstart', startMusic, { once: true });

// Also try immediate autoplay on load
window.addEventListener('load', () => {
  audio.volume = 0.45;
  audio.play().then(() => {
    started = true;
  }).catch(() => {});
});

// Mute / unmute toggle
muteBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // prevent the startMusic 'once' listener from firing twice if clicking the button first
  startMusic();
  if (audio.paused) {
    audio.play().catch(() => {});
    iconSound.style.display = '';
    iconMuted.style.display = 'none';
  } else {
    audio.pause();
    iconSound.style.display = 'none';
    iconMuted.style.display = '';
  }
});
