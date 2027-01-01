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
  const curN = $('[data-cn]'), curL = $('[data-clabel]'), pL = $('[data-plabel]'), nL = $('[data-nlabel]'), track = $('.track');
  const placeBar = () => {
    if (!bar) return;
    const a = navLinks[cur], vis = a && a.offsetWidth;
    bar.style.width = vis && track ? Math.round(a.getBoundingClientRect().left - track.getBoundingClientRect().left) + 'px' : (cur / chaps.length * 100) + '%';
  };
  addEventListener('resize', placeBar);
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
    placeBar();
    if (ghost) ghost.style.setProperty('--rot', (n * 8 - 6) + 'deg');
    const lab = k => navLinks[(k + chaps.length) % chaps.length]?.dataset.label || '';
    if (curN) curN.textContent = String(n + 1).padStart(2, '0');
    if (curL) curL.textContent = lab(n);
    if (pL) pL.textContent = lab(n - 1);
    if (nL) nL.textContent = lab(n + 1);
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
  $$('[data-prev]').forEach(b => b.addEventListener('click', () => show(cur - 1)));
  $$('[data-next]').forEach(b => b.addEventListener('click', () => show(cur + 1)));
  addEventListener('load', placeBar); if (d.fonts) d.fonts.ready.then(placeBar);

  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (lbOpen()) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); show(cur + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1); }
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && ids[cur] === 'work') { e.preventDefault(); const w = $$('.wi'); const n = (wCur + (e.key === 'ArrowDown' ? 1 : -1) + w.length) % w.length; w[n].click(); }
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && ids[cur] === 'path') { e.preventDefault(); const vis = pBars.filter(b => !b.hidden); const k = vis.indexOf(pBars[pSel]); const nb = vis[(k + (e.key === 'ArrowDown' ? 1 : -1) + vis.length) % vis.length]; if (nb) nb.click(); }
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
    wPrev.forEach((p, k) => { p.classList.toggle('is-on', k === i); p.inert = k !== i; });
    wCur = i;
  }));
  let wCur = 0;
  wPrev.forEach((p, k) => { p.inert = k !== 0; });
  const S = { ba: 40, wk: 0, pt: 0 };
  const paintPv = () => {
    $$('.pv, .lb-work > div').forEach(el => {
      el.style.setProperty('--baClip', 'inset(0 ' + (100 - S.ba) + '% 0 0)');
      el.style.setProperty('--baPct', S.ba + '%');
      for (let i = 0; i < 3; i++) {
        const on = S.wk === i;
        el.style.setProperty('--wkBd' + i, on ? '#2B4BFF' : '#E4E6EC'); el.style.setProperty('--wkBg' + i, on ? '#EEF1FF' : '#FFFFFF');
        el.style.setProperty('--wkDot' + i, on ? '#2B4BFF' : '#C5C9D3'); el.style.setProperty('--wkOut' + i, on ? '#2B4BFF' : 'transparent');
        el.style.setProperty('--ptC' + i, S.pt === i ? '#2B4BFF' : '#5D6270');
      }
    });
    $$('[data-press]').forEach(b => { const m = b.dataset.press.match(/^(wkP|ptP)(\d)$/); if (m) b.setAttribute('aria-pressed', (m[1] === 'wkP' ? S.wk : S.pt) === +m[2] ? 'true' : 'false'); });
    $$('[data-if]').forEach(x => { const m = x.dataset.if.match(/^ptOn(\d)$/); if (m) x.hidden = S.pt !== +m[1]; });
    $$('input[data-act="setBa"]').forEach(r => { if (+r.value !== S.ba) r.value = S.ba; });
  };
  d.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const m = b.dataset.act.match(/^(pickWk|pt)(\d)$/); if (!m) return;
    if (m[1] === 'pickWk') S.wk = +m[2]; else S.pt = +m[2];
    paintPv();
  });
  d.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.act === 'setBa') { S.ba = +e.target.value; paintPv(); } });
  paintPv();

  /* ---------- path */
  const pBars = $$('.pb'), pItems = $$('.pitem');
  let pSel = pBars.findIndex(b => b.classList.contains('is-on'));
  const pickP = i => { pSel = i; pBars.forEach((x, k) => { x.classList.toggle('is-on', k === i); x.setAttribute('aria-pressed', k === i ? 'true' : 'false'); }); pItems.forEach((x, k) => x.classList.toggle('is-on', k === i)); };
  pBars.forEach((b, i) => b.addEventListener('click', () => pickP(i)));
  const pf = { w: true, f: true, e: true }, pfBtns = $$('[data-pf]');
  const paintPath = () => {
    let row = 0, vis = [];
    pBars.forEach((b, i) => { const on = pf[b.dataset.k]; b.hidden = !on; if (on) { b.style.top = (row++ * 36) + 'px'; vis.push(i); } });
    if (!vis.includes(pSel) && vis.length) pickP(vis[vis.length - 1]);
    pfBtns.forEach(b => b.setAttribute('aria-pressed', pf[b.dataset.pf] ? 'true' : 'false'));
  };
  pfBtns.forEach(b => b.addEventListener('click', () => { const k = b.dataset.pf; if (pf[k] && Object.values(pf).filter(Boolean).length === 1) return; pf[k] = !pf[k]; paintPath(); }));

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
    tBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  };
  tBtn?.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('ab-theme', root.dataset.theme); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* ---------- copy email */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const txt = b.dataset.copy, lab = b.querySelector('.cm-t'), live = $('[data-copy-live]'), was = lab.textContent;
    try { await navigator.clipboard.writeText(txt); } catch (e) { const ta = d.createElement('textarea'); ta.value = txt; d.body.appendChild(ta); ta.select(); try { d.execCommand('copy'); } catch (x) {} ta.remove(); }
    b.classList.add('done'); lab.textContent = b.dataset.done; if (live) live.textContent = b.dataset.done;
    setTimeout(() => { b.classList.remove('done'); lab.textContent = was; if (live) live.textContent = ''; }, 1800);
  }));

  /* ---------- lightbox (zoom) */
  const lb = $('.lb'), lbStage = $('.lb-stage'), lbCap = $('.lb-cap');
  let lbG = null, lbI = 0, lbBack = null;
  const lbOpen = () => lb && !lb.hidden;
  const groups = { side: () => $$('[data-zoom="side"]'), art: () => $$('[data-zoom="art"]') };
  const fit = el => { const k = Math.max(.5, Math.min((innerWidth - 40) / 560, (innerHeight - 140) / 420, 2.2)); el.style.width = 560 * k + 'px'; el.style.height = 420 * k + 'px'; el.firstElementChild.style.transform = 'scale(' + k + ')'; };
  const lbPaint = () => {
    lbStage.innerHTML = '';
    if (lbG === 'work') {
      const n = wPrev.length, src = wPrev[lbI];
      const box = d.createElement('div'); box.className = 'lb-work';
      const inner = d.createElement('div'); inner.innerHTML = src.innerHTML; box.appendChild(inner); lbStage.appendChild(box); fit(box);
      lbCap.textContent = ($$('.wi .t')[lbI]?.textContent || '') + ' · ' + (lbI + 1) + ' / ' + n;
      paintPv();
    } else {
      const els = groups[lbG](), el = els[lbI], im = el.querySelector('img');
      const big = d.createElement('img'); big.src = el.dataset.full || im.currentSrc || im.src; big.alt = im.alt; lbStage.appendChild(big);
      lbCap.textContent = el.dataset.cap + ' · ' + (lbI + 1) + ' / ' + els.length;
    }
  };
  const openLb = (g, i, from) => { lbG = g; lbI = i; lbBack = from; lb.hidden = false; lbPaint(); $('[data-lbclose]').focus(); };
  const closeLb = () => { lb.hidden = true; lbStage.innerHTML = ''; if (lbBack) lbBack.focus(); };
  const stepLb = k => { const n = lbG === 'work' ? wPrev.length : groups[lbG]().length; lbI = (lbI + k + n) % n; if (lbG === 'work') { $$('.wi')[lbI]?.click(); } lbPaint(); };
  d.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]'); if (z) { openLb(z.dataset.zoom, +z.dataset.zi, z); return; }
    if (e.target.closest('[data-zoomwork]')) { openLb('work', wCur, e.target.closest('[data-zoomwork]')); return; }
    if (!lbOpen()) return;
    if (e.target.closest('[data-lbclose]') || e.target === lb) closeLb();
    else if (e.target.closest('[data-lbprev]')) stepLb(-1);
    else if (e.target.closest('[data-lbnext]')) stepLb(1);
  });
  addEventListener('keydown', e => {
    if (!lbOpen()) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') stepLb(1);
    if (e.key === 'ArrowLeft') stepLb(-1);
    if (e.key === 'Tab') { const f = $$('button', lb); const i = f.indexOf(d.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  addEventListener('resize', () => { const b = $('.lb-work'); if (b && lbOpen()) fit(b); });
})();
