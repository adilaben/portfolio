/* Aâdila Bendahou — portfolio interactions. No dependencies. */
(() => {
  const d = document, root = d.documentElement;
  const $ = (s, el = d) => el.querySelector(s), $$ = (s, el = d) => [...el.querySelectorAll(s)];

  /* ---------- chapters */
  const stage = $('.stage');
  const chaps = $$('.chap');
  const ids = chaps.map(c => c.id);
  const navLinks = $$('.navlist a');
  const bar = $('.bar');
  const ghost = $('.ghost');
  const curN = $('.mcur span'), curL = $('.mcur b');
  let cur = -1;

  function show(n, opts = {}) {
    n = (n + chaps.length) % chaps.length;
    if (n === cur) return;
    cur = n;
    chaps.forEach((c, k) => {
      const on = k === n;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    navLinks.forEach((a, k) => a.setAttribute('aria-current', k === n ? 'step' : 'false'));
    if (bar) bar.style.width = ((n + 1) / chaps.length * 100) + '%';
    if (ghost) ghost.style.setProperty('--rot', (n * 8 - 6) + 'deg');
    if (curN) curN.textContent = String(n + 1).padStart(2, '0') + ' / ' + String(chaps.length).padStart(2, '0');
    if (curL && navLinks[n]) curL.textContent = navLinks[n].dataset.label;
    if (stage) stage.scrollTop = 0;
    if (opts.hash !== false) history.replaceState(null, '', n === 0 ? location.pathname : '#' + ids[n]);
    if (opts.focus) { const h = chaps[n].querySelector('h1, h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  const fromHash = () => { const k = ids.indexOf(decodeURIComponent(location.hash.slice(1))); return k < 0 ? 0 : k; };
  const app = $('.app');
  const unscroll = () => { if (app) app.scrollTop = 0; if (innerWidth > 760 && stage) stage.scrollTop = 0; scrollTo(0, 0); };
  show(fromHash(), { hash: false });
  unscroll(); addEventListener('load', unscroll);
  addEventListener('hashchange', () => { show(fromHash(), { hash: false }); unscroll(); });

  d.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const k = ids.indexOf(a.getAttribute('href').slice(1));
    if (k < 0) return;
    e.preventDefault();
    show(k, { focus: e.detail === 0 });
  });
  $('[data-prev]')?.addEventListener('click', () => show(cur - 1));
  $('[data-next]')?.addEventListener('click', () => show(cur + 1));

  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); show(cur + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1); }
    if (e.key === 'Home' && t === d.body) show(0);
    if (e.key === 'End' && t === d.body) show(chaps.length - 1);
  });

  /* swipe left / right on touch screens */
  let sx = 0, sy = 0;
  stage?.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage?.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- selected work */
  const wItems = $$('.wl li'), wPrev = $$('.pvi');
  $$('.wi').forEach((b, i) => b.addEventListener('click', () => {
    wItems.forEach((li, k) => { li.classList.toggle('is-on', k === i); li.querySelector('.wi').setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
    wPrev.forEach((p, k) => p.classList.toggle('is-on', k === i));
  }));

  /* ---------- path */
  const pBars = $$('.pb'), pItems = $$('.pitem');
  pBars.forEach((b, i) => b.addEventListener('click', () => {
    pBars.forEach((x, k) => { x.classList.toggle('is-on', k === i); x.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    pItems.forEach((x, k) => x.classList.toggle('is-on', k === i));
  }));

  /* ---------- kind words */
  const quotes = $$('.quote'), qPos = $('[data-qpos]');
  let q = 0;
  const showQ = n => {
    q = (n + quotes.length) % quotes.length;
    quotes.forEach((x, k) => x.classList.toggle('is-on', k === q));
    if (qPos) qPos.textContent = q + 1;
  };
  $('[data-qprev]')?.addEventListener('click', () => showQ(q - 1));
  $('[data-qnext]')?.addEventListener('click', () => showQ(q + 1));

  /* ---------- theme */
  const tBtn = $('.theme');
  const sysDark = () => { try { return matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; } };
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : sysDark();
  const paintTheme = () => {
    const dark = isDark();
    if (!tBtn) return;
    tBtn.querySelector('span').textContent = dark ? tBtn.dataset.light : tBtn.dataset.dark;
    tBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  };
  tBtn?.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('ab-theme', root.dataset.theme); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* ---------- Casablanca clock */
  const clock = $('[data-clock]');
  const tick = () => {
    try { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Casablanca' }).format(new Date()); } catch (e) {}
  };
  if (clock) { tick(); setInterval(tick, 30000); }
})();
