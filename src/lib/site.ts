const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>('.theme')!;
const menu = document.querySelector<HTMLButtonElement>('.menu')!;
const siteNav = document.querySelector<HTMLElement>('.primary-nav')!;
function switchTheme(light: boolean) {
  root.dataset.theme = light ? 'light' : 'dark';
  theme.title = light ? '다크 모드로 전환' : '라이트 모드로 전환';
  theme.setAttribute('aria-label', theme.title);
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = light
    ? '#f8faf9'
    : '#080c0f';
}
switchTheme(root.dataset.theme === 'light');
theme.addEventListener('click', () => {
  switchTheme(root.dataset.theme !== 'light');
  try {
    localStorage.setItem('sh-theme', root.dataset.theme!);
  } catch {
    /* Storage may be disabled. */
  }
});
window.addEventListener('storage', (e) => {
  if (e.key === 'sh-theme') switchTheme(e.newValue === 'light');
});

function setMenu(open: boolean, returnFocus = false) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  siteNav.classList.toggle('open', open);
  if (open) siteNav.querySelector('a')?.focus();
  else if (returnFocus) menu.focus();
}
menu.addEventListener('click', () => setMenu(!siteNav.classList.contains('open')));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('open')) setMenu(false, true);
});
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target as Node)) setMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!siteNav.contains(event.target as Node) && !menu.contains(event.target as Node)) setMenu(false);
});
matchMedia('(min-width: 941px)').addEventListener('change', () => setMenu(false));
