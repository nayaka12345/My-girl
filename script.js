// ============================================
//   ROMANTIC PORTFOLIO — JAVASCRIPT
// ============================================

// ── Smooth scroll to section ──────────────────
function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Floating hearts generator ─────────────────
(function spawnHearts() {
  const container = document.getElementById('hearts-bg');
  const emojis = ['❤️', '🌸', '💕', '🌹', '✨', '💖', '🫶', '💓'];
  const total = 22;

  for (let i = 0; i < total; i++) {
    const el = document.createElement('span');
    el.classList.add('heart-particle');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const left     = Math.random() * 100;
    const size     = 0.8 + Math.random() * 1.4;
    const duration = 8 + Math.random() * 14;
    const delay    = Math.random() * 12;

    el.style.left       = `${left}%`;
    el.style.fontSize   = `${size}rem`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay   = `${delay}s`;

    container.appendChild(el);
  }
})();

// ── Love counter (edit START_DATE below) ──────
(function loveDays() {
  // ⚙️ EDIT: Tanggal mulai pacaran (YYYY, MM-1, DD)
  const START_DATE = new Date(2024, 0, 1); // contoh: 1 Jan 2024

  function update() {
    const now   = new Date();
    const diff  = now - START_DATE;
    if (diff < 0) {
      document.getElementById('love-counter').textContent = 'Sebentar lagi 💫';
      return;
    }
    const days    = Math.floor(diff / 864e5);
    const hours   = Math.floor((diff % 864e5) / 36e5);
    const minutes = Math.floor((diff % 36e5) / 6e4);
    const seconds = Math.floor((diff % 6e4) / 1e3);
    document.getElementById('love-counter').textContent =
      `${days} hari ${hours} jam ${minutes} menit ${seconds} detik`;
  }

  update();
  setInterval(update, 1000);
})();

// ── Intersection observer — fade in on scroll ─
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity  = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.stat-card, .gallery-item, .bf-card').forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ── Particles re-entry after going off screen ─
// (handled by CSS animation loop — no extra JS needed)

// ── Music Autoplay Handling ───────────────────
// Browsers often block autoplay until user interacts.
window.addEventListener('click', () => {
  const music = document.getElementById('bg-music');
  if (music && music.paused) {
    music.play().catch(e => console.log("Audio play prevented:", e));
  }
}, { once: true });

window.addEventListener('touchstart', () => {
  const music = document.getElementById('bg-music');
  if (music && music.paused) {
    music.play().catch(e => console.log("Audio play prevented:", e));
  }
}, { once: true });
