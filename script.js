// ============================================
// PLAN DE L'IMMEUBLE
// Ajouter un étage ici plus tard = il apparaît
// automatiquement dans le panneau d'ascenseur.
// "built: false" => bouton verrouillé (pas encore de section dans le DOM)
// ============================================
const BUILDING_PLAN = [
  { label: 'T',   name: 'Toit',        sectionId: 'floor-toit', built: true },
  { label: '6',   name: 'Loft',        sectionId: 'floor-loft', built: true },
  { label: '5',   name: 'Étage 5',     sectionId: null,         built: false },
  { label: '4',   name: 'Étage 4',     sectionId: null,         built: false },
  { label: '3',   name: 'Étage 3',     sectionId: null,         built: false },
  { label: '2',   name: 'Étage 2',     sectionId: null,         built: false },
  { label: 'RDC', name: 'Rez-de-chaussée', sectionId: null,     built: false },
];

// ---------- Étoiles ----------
function generateStars(container, count = 90) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 55}%`; // concentrées dans le ciel, pas sur la ville
    star.style.animationDelay = `${(Math.random() * 3.5).toFixed(2)}s`;
    star.style.width = star.style.height = `${(1 + Math.random() * 1.5).toFixed(1)}px`;
    frag.appendChild(star);
  }
  container.appendChild(frag);
}

// ---------- Panneau d'ascenseur ----------
function buildElevatorButtons(container) {
  BUILDING_PLAN.forEach((floor) => {
    const btn = document.createElement('button');
    btn.className = 'elevator-btn' + (floor.built ? '' : ' is-locked');
    btn.textContent = floor.label;
    btn.setAttribute('aria-label', floor.built ? `Aller à : ${floor.name}` : `${floor.name} — à venir`);
    btn.dataset.label = floor.label;

    if (floor.built) {
      btn.addEventListener('click', () => {
        document.getElementById(floor.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      btn.disabled = true;
    }

    container.appendChild(btn);
  });
}

function setActiveFloor(label) {
  document.getElementById('floorNumber').textContent = label;
  document.querySelectorAll('.elevator-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.label === label);
  });
}

// ---------- Suivi de l'étage visible (IntersectionObserver) ----------
function observeFloors() {
  const sections = document.querySelectorAll('.floor');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const label = entry.target.dataset.floorLabel;
          setActiveFloor(label);
        }
      });
    },
    { threshold: 0.55 }
  );
  sections.forEach((s) => observer.observe(s));
}

// ---------- Parallax léger sur l'image du toit ----------
function initParallax() {
  const img = document.getElementById('roofImage');
  if (!img) return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.25;
    img.style.transform = `translateY(${offset}px) scale(1.08)`;
  }, { passive: true });
}

// ---------- Scroll cue ----------
function initScrollCue() {
  const cue = document.getElementById('scrollCue');
  cue?.addEventListener('click', () => {
    document.getElementById('floor-loft')?.scrollIntoView({ behavior: 'smooth' });
  });
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  generateStars(document.getElementById('stars'));
  buildElevatorButtons(document.getElementById('elevatorButtons'));
  observeFloors();
  initParallax();
  initScrollCue();
});
