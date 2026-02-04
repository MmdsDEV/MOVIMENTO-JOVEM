
// =======================
// REVELAÇÃO AO SCROLL
// =======================
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 120) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// =======================
// PARTÍCULAS (CANVAS)
// =======================
const canvas = document.getElementById('particles');

if (canvas) {
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const lights = [];

  for (let i = 0; i < 40; i++) {
    lights.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random() * 0.5 + 0.2
    });
  }

  function animateLights() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    lights.forEach(l => {
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${l.opacity})`;
      ctx.fill();

      l.y -= l.speed;
      if (l.y < -10) {
        l.y = canvas.height + 20;
        l.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(animateLights);
  }

  animateLights();
}

// =======================
// MODO VIGÍLIA (INATIVIDADE)
// =======================
let idleTimer;

function enterVigilia() {
  document.body.style.filter = 'brightness(0.85)';
  document.body.style.transition = '2s ease';
}

function exitVigilia() {
  document.body.style.filter = 'brightness(1)';
}

function resetIdle() {
  clearTimeout(idleTimer);
  exitVigilia();
  idleTimer = setTimeout(enterVigilia, 12000);
}

['mousemove', 'scroll', 'click', 'touchstart'].forEach(e =>
  window.addEventListener(e, resetIdle)
);

resetIdle();

// =======================
// RESPIRAÇÃO PELO SCROLL
// =======================
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  const delta = Math.abs(current - lastScroll);

  const breath = Math.min(1.4, Math.max(0.8, delta / 40));
  document.documentElement.style.setProperty('--breath', breath);

  lastScroll = current;
});

// =======================
// TOM DO DIA
// =======================
const hour = new Date().getHours();
const root = document.documentElement;

if (hour >= 5 && hour < 12) {
  root.style.setProperty('--tone', 'morning');
} else if (hour >= 12 && hour < 18) {
  root.style.setProperty('--tone', 'afternoon');
} else {
  root.style.setProperty('--tone', 'night');
}

if (hour >= 2 && hour <= 5) {
  document.body.classList.add('madrugada');
}

// =======================
// ORAÇÃO FINAL DINÂMICA
// =======================
const prayer = document.getElementById('finalPrayer');
const start = Date.now();

if (prayer) {
  setInterval(() => {
    const minutes = Math.floor((Date.now() - start) / 60000);

    if (minutes >= 15) prayer.innerText = "Agora, leve esse amor.";
    else if (minutes >= 10) prayer.innerText = "O amor sustenta você.";
    else if (minutes >= 5) prayer.innerText = "Permaneça. Deus está aqui.";
  }, 30000);
}

// =======================
// VIBRAÇÃO (MOBILE)
// =======================
if ('vibrate' in navigator) {
  window.addEventListener('touchstart', () => {
    navigator.vibrate(10);
  }, { once: true });
}

// =======================
// PRIMEIRA VISITA
// =======================
if (!localStorage.getItem('visited')) {
  localStorage.setItem('visited', 'true');
}
