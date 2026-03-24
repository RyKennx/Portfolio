/* ===========================
   THÈME CLAIR / SOMBRE
=========================== */

/**
 * Bascule entre le thème clair et sombre,
 * et sauvegarde le choix dans localStorage.
 */
function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

/**
 * Applique le thème sauvegardé au chargement.
 * Si aucun thème n'est sauvegardé, on suit la préférence système.
 */
function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
}

/* ===========================
   NAVIGATION ACTIVE AU SCROLL
=========================== */

/**
 * Met en évidence le lien de navigation correspondant
 * à la section visible à l'écran.
 */
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--ink)';
          } else {
            link.style.color = '';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach((section) => observer.observe(section));
}

/* ===========================
   INITIALISATION
=========================== */
initTheme();
document.addEventListener('DOMContentLoaded', () => {
  initNavHighlight();
});
