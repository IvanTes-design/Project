const themeKey = 'skillbridge-theme';

function getStartTheme() {
  const savedTheme = localStorage.getItem(themeKey);

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

function applyTheme(theme) {
  const button = document.querySelector('.Theme_btn');
  const isDark = theme === 'dark';

  document.documentElement.dataset.theme = theme;
  button.textContent = isDark ? '☀' : '☾';
  button.setAttribute('aria-pressed', isDark);
}

export function initTheme() {
  let theme = getStartTheme();
  applyTheme(theme);

  document.querySelector('.Theme_btn').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(themeKey, theme);
    applyTheme(theme);
  });
}
