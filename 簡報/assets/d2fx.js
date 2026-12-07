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

/* 2026-12-05 討論 1：產業對照切換、「你的 3 個數字 → 你的看板」即時預覽。
   這兩頁的點擊與打字不翻頁（deck.js 的鍵盤、點擊翻頁在這裡擋掉）。 */
(function () {
  // 2026-12-05：本機 file:// 開簡報時 YouTube 嵌入會顯示「影片播放器設定錯誤」→ 改成封面＋點了在 YouTube 開
  if (location.protocol === 'file:') document.querySelectorAll('.video[data-yt]').forEach((v) => {
    const id = v.dataset.yt;
    v.innerHTML = `<a class="ytfb" href="https://youtu.be/${id}" target="_blank" rel="noopener" data-d2stop>` +
      `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""><span>▶ 在 YouTube 播放</span>` +
      `<small>本機開簡報不能內嵌影片；從網站開簡報會直接在這裡播</small></a>`;
  });
  document.querySelectorAll('[data-d2stop]').forEach((el) => {
    el.addEventListener('click', (e) => e.stopPropagation());
    el.addEventListener('keydown', (e) => e.stopPropagation());
  });
  document.querySelectorAll('.d2ind').forEach((box) => {
    box.querySelectorAll('.d2tab').forEach((b) => b.addEventListener('click', () => {
      box.querySelectorAll('.d2tab,.d2pane').forEach((x) => x.classList.toggle('on', x.dataset.i === b.dataset.i));
    }));
  });
  const DAY = Math.floor(Date.now() / 864e5);
  function parse(line, i) {
    line = (line || '').trim();
    const name = (line.split(/[，,（(]/)[0] || '').trim() || '（數字）';
    const unit = ((line.match(/[（(]([^）)]*)[）)]/) || [])[1] || '').trim();
    const t = line.match(/目標\s*([\d.]+)/), r = line.match(/(低於|少於|小於|不到|超過|高於|大於|多於)\s*([\d.]+)/);
    if (!t || !r) return { name, unit, bad: true };
    const T = +t[1], R = +r[2], hb = /低於|少於|小於|不到/.test(r[1]);
    const f = 0.55 + 0.75 * Math.sin(DAY * 1.7 + i * 2.1);
    let v = hb ? T - (T - R) * f : T + (R - T) * f;
    const cnt = /^(家|筆|件|戶|間|項|人|櫃|張|台|個|次|天)$/.test(unit);  // 計數單位不顯示小數
    v = (cnt || Math.abs(v) >= 100) ? Math.round(v) : Math.round(v * 10) / 10;
    const lamp = hb ? (v < R ? 'r' : v >= T ? 'g' : 'y') : (v > R ? 'r' : v <= T ? 'g' : 'y');
    return { name, unit, T, R, hb, v, lamp };
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.querySelectorAll('.d2mine').forEach((box) => {
    const ins = [...box.querySelectorAll('input')];
    function paint() {
      box.querySelector('.co').textContent = ins[0].value.trim() || '你的公司';
      let reds = 0;
      box.querySelector('.mcards').innerHTML = ins.slice(1).map((inp, i) => {
        const m = parse(inp.value, i);
        if (m.bad) return `<div class="mcd bad"><b>${esc(m.name)}</b><div class="v">還缺：目標 X，低於／超過 Y 紅燈</div></div>`;
        if (m.lamp === 'r') reds++;
        return `<div class="mcd ${m.lamp}"><b>${esc(m.name)}</b><i class="lamp ${m.lamp}"></i><div class="v">${m.v}<small>${esc(m.unit)}</small></div>`
          + `<div class="g2">目標 ${m.T}｜${m.hb ? '低於' : '超過'} ${m.R} 紅燈</div></div>`;
      }).join('');
      box.querySelector('.sum').textContent = reds ? `今天有 ${reds} 個紅燈` : '今天沒有紅燈';
    }
    ins.forEach((x) => x.addEventListener('input', paint));
    paint();
  });
})();
