/* ════════════════════════════════
   ESTANTEK — main.js
════════════════════════════════ */

// ─── NAV SCROLL ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── MENÚ MÓVIL ───
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ─── SCROLL REVEAL ───
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ─── QUIZ ───
const answers = {};

function selectOption(el, step) {
  document.querySelectorAll(`#step${step} .quiz-option`).forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  answers[`step${step}`] = el.querySelector('.qo-title').textContent.trim();
}

function nextStep(step) {
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.getElementById(`step${step}`).classList.add('active');
  const pct = Math.min((step / 5) * 100, 100);
  document.getElementById('progressBar').style.width = pct + '%';
  document.querySelector('.quiz-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showResult() {
  const n = answers['step1'] || 'No especificado';
  const c = answers['step2'] || 'No especificado';
  const a = answers['step3'] || 'No especificado';
  const p = answers['step4'] || 'No especificado';
  const q = answers['step5'] || 'No especificado';

  const msg = encodeURIComponent(
    `Hola ESTANTEK 👋, completé el cotizador en su web y necesito una cotización:\n\n` +
    `🏢 Tipo de negocio: ${n}\n` +
    `⚖️ Capacidad de carga: ${c}\n` +
    `📐 Altura del espacio: ${a}\n` +
    `🔩 Tipo de piso: ${p}\n` +
    `📅 Cuándo instalar: ${q}\n\n` +
    `¿Me pueden enviar la cotización?`
  );

  // ⚠️ Cambia este número por el real de ESTANTEK
  const WHATSAPP_NUMBER = '573196388282';
  document.getElementById('whatsappBtn').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.getElementById('stepResult').classList.add('active');
  document.getElementById('progressBar').style.width = '100%';
  document.querySelector('.quiz-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetQuiz() {
  Object.keys(answers).forEach(k => delete answers[k]);
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
  document.getElementById('step1').classList.add('active');
  document.getElementById('progressBar').style.width = '20%';
}

// ─── BOTÓN PORTAFOLIO (si el PDF no existe aún) ───
const btnPortafolio = document.getElementById('btnPortafolio');
if (btnPortafolio) {
  btnPortafolio.addEventListener('click', function(e) {
    // Intenta descargar el PDF — si no existe, muestra mensaje
    const img = new Image();
    img.onerror = function() {
      e.preventDefault();
      alert('📁 Portafolio próximamente.\n\nMientras tanto escribinos a ventas@estantek.co y te lo enviamos.');
    };
    // Solo bloquea si la URL es el placeholder
    if (this.getAttribute('href') === 'docs/portafolio-estantek.pdf') {
      // Deja que el navegador intente descargarlo normalmente
      // Si querés bloquearlo mientras no existe, descomenta:
      // e.preventDefault();
      // alert('📁 Portafolio próximamente...');
    }
  });
}
