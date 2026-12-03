/* 第二天專用特效（第一天不載入）。
   1. 逐步截圖頁：進頁後游標依序移到每個紅框、點一下，鏡頭推近再拉回；按 T 重播，按任何鍵或點畫面就停。
   2. 即時看板：進到「請兩位掃 QR」頁才載入講師示範站（iframe），離開就卸載。 */
(function () {
  const slides = [...document.querySelectorAll('.slide')];
  const CUR = '<svg viewBox="0 0 32 32"><path d="M5 2 L5 26 L11 20.5 L15 30 L19.5 28 L15.5 18.5 L23 18.5 Z" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function stopTour(s, keep) {
    const w = s.querySelector('.pic .wrap');
    if (!w) return;
    (w._d2t || []).forEach(clearTimeout); w._d2t = [];
    if (!keep) w.style.transform = '';
    const c = w.querySelector('.d2cur'); if (c) c.classList.remove('on');
  }

  function tour(s) {
    const w = s.querySelector('.pic .wrap[data-boxes]');
    if (!w || reduce) return;
    const boxes = [...w.querySelectorAll('.box')];
    if (!boxes.length) return;
    stopTour(s);
    w.classList.remove('zoomed');
    let cur = w.querySelector('.d2cur');
    if (!cur) { cur = document.createElement('div'); cur.className = 'd2cur'; cur.innerHTML = CUR; w.appendChild(cur); }
    const W = w.offsetWidth, H = w.offsetHeight, pic = w.parentElement, cw = pic.clientWidth, ch = pic.clientHeight;
    cur.style.transition = 'none'; cur.style.left = '92%'; cur.style.top = '96%'; void cur.offsetWidth; cur.style.transition = '';
    const T = (f, t) => w._d2t.push(setTimeout(f, t));
    w._d2t = [];
    let t = 1300;  // 先讓紅框依序出現（deck.css 的 box-in）
    T(() => cur.classList.add('on'), t - 300);
    boxes.forEach((b) => {
      const x = b.offsetLeft + b.offsetWidth / 2, y = b.offsetTop + b.offsetHeight / 2;
      T(() => {
        cur.style.left = (x / W * 100) + '%'; cur.style.top = (y / H * 100) + '%';
        const k = Math.max(1, Math.min(1.4, cw / (b.offsetWidth + 520), ch / (b.offsetHeight + 420)));
        if (k > 1.05) {
          let tx = cw / 2 - w.offsetLeft - k * x, ty = ch / 2 - w.offsetTop - k * y;
          // 不要把圖拉離邊框太多
          tx = Math.min(-w.offsetLeft, Math.max(cw - w.offsetLeft - k * W, tx));
          ty = Math.min(-w.offsetTop, Math.max(ch - w.offsetTop - k * H, ty));
          if (k * W < cw) tx = (cw - k * W) / 2 - w.offsetLeft;
          if (k * H < ch) ty = (ch - k * H) / 2 - w.offsetTop;
          w.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
        }
      }, t);
      T(() => {
        const r = document.createElement('div'); r.className = 'd2click';
        r.style.left = (x / W * 100) + '%'; r.style.top = (y / H * 100) + '%';
        w.appendChild(r); setTimeout(() => r.remove(), 1000);
      }, t + 950);
      t += 2100;
    });
    T(() => { w.style.transform = ''; }, t + 200);
    T(() => cur.classList.remove('on'), t + 1400);
  }

  function live(s, on) {
    s.querySelectorAll('iframe[data-live]').forEach((f) => {
      if (on) { if (!f.src || f.src === 'about:blank') f.src = f.dataset.live; }
      else f.src = 'about:blank';
    });
  }

  function enter(s) { if (s.classList.contains('stepslide')) tour(s); live(s, true); }
  function leave(s) { stopTour(s); live(s, false); }

  const mo = new MutationObserver((ms) => ms.forEach((m) => {
    const s = m.target, was = (m.oldValue || '').split(/\s+/).includes('active'), is = s.classList.contains('active');
    if (is && !was) enter(s); else if (was && !is) leave(s);
  }));
  slides.forEach((s) => {
    mo.observe(s, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
    if (s.classList.contains('stepslide') && s.querySelector('.pic .wrap[data-boxes] .box')) {
      const h = document.createElement('div'); h.className = 'tourhint'; h.textContent = 'T 重播導覽'; s.querySelector('.pic').appendChild(h);
    }
  });
  const act = () => slides.find((s) => s.classList.contains('active'));
  setTimeout(() => { const s = act(); if (s) enter(s); }, 300);

  addEventListener('keydown', (e) => {
    const s = act(); if (!s) return;
    if (e.key === 't' || e.key === 'T') { tour(s); return; }
    if (e.key === 'z' || e.key === 'Z') { stopTour(s, true); return; }  // Z 是第一天的放大鍵：只停導覽，不動放大
    if (!['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp', ' ', 'Enter'].includes(e.key)) stopTour(s);
  });
  document.addEventListener('mousedown', (e) => { const s = act(); if (s && e.target.closest && e.target.closest('.pic')) stopTour(s); });
})();
