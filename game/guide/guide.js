(function () {
  const T = { prev: document.body.dataset.prev || '이전', next: document.body.dataset.next || '다음', first: document.body.dataset.first || '처음으로' };
  const links = [...document.querySelectorAll('.toc a')];
  const pages = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const bar = document.querySelector('.toc .wrap');
  const label = a => a.textContent.trim();
  pages.forEach((pg, i) => {
    const prev = links[i - 1], next = links[i + 1];
    const nav = document.createElement('nav');
    nav.className = 'pager';
    nav.innerHTML = (prev ? `<a href="${prev.getAttribute('href')}"><small>◀ ${T.prev}</small>${label(prev)}</a>` : '<a class="empty"></a>')
                  + (next ? `<a class="next" href="${next.getAttribute('href')}"><small>${T.next} ▶</small>${label(next)}</a>` : `<a class="next" href="#overview"><small>${T.first} ▲</small>${label(links[0])}</a>`);
    pg.appendChild(nav);
  });
  // 안쪽 요소 id(예: #adventure 표) → 그 요소가 든 탭
  function pageOf(id) {
    const el = id && document.getElementById(id);
    if (!el) return null;
    return pages.find(p => p === el || p.contains(el)) || null;
  }
  function show(id, scroll) {
    const pg = pageOf(id) || pages[0];
    pages.forEach(p => p.classList.toggle('show', p === pg));
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + pg.id;
      a.classList.toggle('on', on);
      if (on) bar.scrollTo({ left: a.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft - 16, behavior: 'smooth' });
    });
    if (scroll) {
      const el = document.getElementById(id);
      if (el && el !== pg) el.scrollIntoView({ block: 'start' });
      else window.scrollTo(0, 0);
    }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (!id) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (!pageOf(id)) return;
    e.preventDefault();
    history.pushState(null, '', '#' + id);
    show(id, true);
  });
  window.addEventListener('popstate', () => show(location.hash.slice(1), true));
  show(location.hash.slice(1), !!location.hash);
})();

// 언어 선택: 같은 탭(#해시)을 유지한 채 그 언어 파일로 이동
(function () {
  const sel = document.getElementById('lang');
  if (!sel) return;
  const FILE = { 'ko': './', 'en': 'en.html', 'ja': 'ja.html', 'zh-Hans': 'zh-Hans.html', 'zh-Hant': 'zh-Hant.html' };
  sel.value = document.documentElement.lang;
  sel.addEventListener('change', () => {
    try { localStorage.setItem('im_lang', sel.value); } catch (e) {}
    location.href = FILE[sel.value] + location.hash;
  });
})();
