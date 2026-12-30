const toc = document.querySelector<HTMLDetailsElement>('.toc details');
if (toc) {
  const mobile = matchMedia('(max-width: 940px)');
  const adjust = () => {
    toc.open = !mobile.matches;
  };
  adjust();
  mobile.addEventListener('change', adjust);
  const links = [...toc.querySelectorAll<HTMLAnchorElement>('a')];
  const targets = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));
  const selectHeading = () => {
    let selected = 0;
    targets.forEach((target, i) => {
      if (target && target.getBoundingClientRect().top < 140) selected = i;
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) selected = targets.length - 1;
    links.forEach((link, i) => {
      if (i === selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  let pending = false;
  addEventListener(
    'scroll',
    () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        selectHeading();
        pending = false;
      });
    },
    { passive: true },
  );
  links.forEach((link) =>
    link.addEventListener('click', () => {
      if (mobile.matches) toc.open = false;
    }),
  );
  selectHeading();
}

// Use textContent so line endings and indentation survive the syntax markup.
document.querySelectorAll<HTMLPreElement>('.prose pre').forEach((pre) => {
  const code = pre.querySelector('code');
  if (!code) return;
  const block = document.createElement('div');
  block.className = 'code-block';
  const top = document.createElement('div');
  top.className = 'code-toolbar';
  const language = document.createElement('span');
  language.textContent = pre.dataset.language || 'code';
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.setAttribute('aria-live', 'polite');
  copy.textContent = '코드 복사';
  top.append(language, copy);
  pre.before(block);
  pre.tabIndex = 0;
  pre.setAttribute('aria-label', language.textContent + ' 코드');
  block.append(top, pre);
  let timer = 0;
  copy.addEventListener('click', async () => {
    window.clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent || '');
      copy.textContent = '복사됨';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      copy.textContent = '선택됨 · 직접 복사';
    }
    timer = window.setTimeout(() => {
      copy.textContent = '코드 복사';
    }, 2300);
  });
});
document.querySelectorAll<HTMLTableElement>('.prose > table').forEach((table) => {
  const clip = document.createElement('div');
  clip.className = 'table-scroll';
  clip.tabIndex = 0;
  clip.setAttribute('role', 'region');
  clip.setAttribute('aria-label', '가로 스크롤 가능한 표');
  table.before(clip);
  clip.append(table);
});
export {};
