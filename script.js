const root = document.documentElement;
const toggle = document.getElementById('themeToggle');

function setDark(dark) {
  root.classList.toggle('dark', dark);
  toggle.textContent = dark ? '☀ Light mode' : '☾ Dark mode';
}

setDark(matchMedia('(prefers-color-scheme: dark)').matches);
toggle.addEventListener('click', () => setDark(!root.classList.contains('dark')));
