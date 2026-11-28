/* ==========================================================================
   SHOP. LETS GAME NOW — Shared Dark / Light Theme Controller
   Persists preference in localStorage and swaps light/dark logo PNGs
   ========================================================================== */

const STORAGE_KEY = 'lgn_theme_v1';

function getPreferredTheme() {
  try {
    const param = new URLSearchParams(window.location.search).get('theme');
    if (param === 'light' || param === 'dark') return param;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return 'light';
}

function updateLogosAndButton(theme) {
  const logoSrc = theme === 'light' ? './public/images/lgn-logo-light.png' : './public/images/lgn-logo.png';
  document.querySelectorAll('img.brand-logo-img').forEach((img) => {
    if (img.getAttribute('src') !== logoSrc) {
      img.setAttribute('src', logoSrc);
    }
  });

  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    const isLight = theme === 'light';
    btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    btn.setAttribute('title', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    btn.innerHTML = isLight
      ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
      : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  }
}

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {}
  updateLogosAndButton(theme);
}

export function initTheme() {
  const initial = getPreferredTheme();
  applyTheme(initial);

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
  });
}

// Auto-initialize when loaded as module
initTheme();
