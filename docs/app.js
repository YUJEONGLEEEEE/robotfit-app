(() => {
  const root = document.documentElement;

  const setLang = (l) => {
    root.dataset.l = l;
    root.lang = l;
    try { localStorage.setItem('rf-lang', l); } catch (e) {}
    render();
  };
  document.querySelectorAll('[data-lang-toggle]').forEach((b) =>
    b.addEventListener('click', () => setLang(root.dataset.l === 'ko' ? 'en' : 'ko'))
  );

  const targets = document.querySelectorAll('[data-reveal]');
  const groups = new Map();
  targets.forEach((el) => {
    const host = el.closest('section, footer') || document.body;
    const n = groups.get(host) || 0;
    el.style.setProperty('--d', `${Math.min(n, 5) * 80}ms`);
    groups.set(host, n + 1);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0 });
    targets.forEach((el) => io.observe(el));
    window.addEventListener('load', () => setTimeout(() => {
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    }, 2500));

    const chapters = document.querySelectorAll('[data-ink]');
    const ink = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        root.style.setProperty('--header-ink', e.target.dataset.ink);
        root.style.setProperty('--header-bg', e.target.dataset.bg || getComputedStyle(e.target).backgroundColor);
      });
    }, { rootMargin: '0px 0px -94% 0px', threshold: 0 });
    chapters.forEach((el) => ink.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('is-in'));
  }

  const robots = [
    { id: 'tuiibot-3', w: 271, d: 89.5, hood: true },
    { id: 'tuiibot-2', w: 196, d: 89.5, hood: true },
    { id: 'neuromeka', w: 217, d: 100, hood: true },
    { id: 'doosan', w: null, d: null, hood: true },
    { id: 'robarte', w: null, d: null, hood: true }
  ];
  const depth = 110;
  const tight = 20;
  const check = document.querySelector('#check');
  const range = document.querySelector('[data-width]');
  const out = document.querySelector('[data-width-out]');
  const count = document.querySelector('[data-count]');
  const wordEn = document.querySelector('[data-word-en]');
  const wordKo = document.querySelector('[data-word-ko]');
  const hoodButtons = document.querySelectorAll('[data-hood]');
  let hood = true;

  const text = {
    en: {
      fit: (m) => `Fits, ${m} cm to spare${m < tight ? ', tight' : ''}`,
      wide: (over) => `Too wide by ${over} cm`,
      deep: (over) => `Too deep by ${over} cm`,
      hood: 'Needs an exhaust hood',
      unknown: 'Size not published, check with the seller',
      one: ' robot fits.', many: ' robots fit.', none: 'Not recommended.'
    },
    ko: {
      fit: (m) => `설치 가능, 폭 여유 ${m}cm${m < tight ? ' · 빠듯' : ''}`,
      wide: (over) => `폭이 ${over}cm 넘침`,
      deep: (over) => `깊이가 ${over}cm 넘침`,
      hood: '배기 후드가 필요함',
      unknown: '크기 미공개, 판매처 확인 필요',
      one: '대 설치 가능.', many: '대 설치 가능.', none: '도입 비추천.'
    }
  };

  function render() {
    if (!range) return;
    const l = root.dataset.l === 'ko' ? 'ko' : 'en';
    const t = text[l];
    const width = Number(range.value);
    out.textContent = `${width} cm`;
    let fits = 0;
    robots.forEach((r) => {
      const li = document.querySelector(`[data-robot="${r.id}"]`);
      const o = li.querySelector('.v-out');
      let v, msg;
      if (r.hood && !hood) { v = 'fail'; msg = t.hood; }
      else if (r.w == null) { v = 'unknown'; msg = t.unknown; }
      else if (r.w > width) { v = 'fail'; msg = t.wide(Math.round((r.w - width) * 10) / 10); }
      else if (r.d > depth) { v = 'fail'; msg = t.deep(Math.round((r.d - depth) * 10) / 10); }
      else { v = 'pass'; fits += 1; msg = t.fit(Math.round((width - r.w) * 10) / 10); }
      li.dataset.v = v;
      o.textContent = msg;
    });
    const none = fits === 0;
    check.dataset.state = none ? 'none' : 'fit';
    count.textContent = none ? '' : String(fits);
    count.hidden = none;
    wordEn.textContent = none ? t.none : (fits === 1 ? text.en.one : text.en.many);
    wordKo.textContent = none ? text.ko.none : text.ko.many;
    if (none) wordEn.textContent = text.en.none;
  }

  if (range) {
    range.addEventListener('input', render);
    hoodButtons.forEach((b) => b.addEventListener('click', () => {
      hood = b.dataset.hood === '1';
      hoodButtons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    }));
    render();
  }

  const shot = document.querySelector('[data-feat-shot]');
  const rows = document.querySelectorAll('.feat-row[data-shot]');
  let timer;
  const activate = (row) => {
    if (row.classList.contains('is-on')) return;
    rows.forEach((r) => r.classList.toggle('is-on', r === row));
    if (!shot) return;
    clearTimeout(timer);
    shot.classList.add('is-swapping');
    timer = setTimeout(() => {
      shot.src = row.dataset.shot;
      shot.onload = () => shot.classList.remove('is-swapping');
    }, 200);
  };
  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => activate(row));
    row.querySelector('.feat-name').addEventListener('focus', () => activate(row));
  });
})();
