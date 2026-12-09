(() => {
  'use strict';

  // ---------- content ----------
  const GITHUB = 'https://github.com/julianhtg';
  const X_URL = 'https://x.com/julianhtg';
  const DISCORD = 'bsjuli';
  const PRIVACY = 'This site counts visits with GoatCounter. It sets no cookies and stores no personal data such as your IP address.';

  const APPS = [
    { id: 'about', name: 'About Me', about: true },
    {
      id: 'qd', name: 'QD Toolkit', icon: 'assets/icons/qd.png', short: 'Browser extension',
      tags: [['Released', 'ok'], ['In development', 'pv'], ['Browser extension'], ['Safari, Chrome, Edge, Firefox']],
      summary: 'An all-round toolkit for the trading platform QuantData. Replay a session on all your charts at once, like in a backtest, and see the expected move of the day.',
      features: ['One global time slider replays a past session on every chart', 'Expected move of the day with standard deviation lines', 'Many small changes that make QuantData easier to use'],
      shots: [
        ['assets/shots/qd-hero.webp', 'Play replays a session on 8 QuantData charts at the same time'],
        ['assets/shots/qd-sigma.png', 'Net Delta Exposure by strike with the ±1σ and ±2σ lines']
      ],
      link: 'https://github.com/julianhtg/qd-toolkit'
    },
    {
      id: 'kfs', name: 'KindaFullscreen', icon: 'assets/icons/kindafullscreen.png', short: 'macOS menu bar app',
      tags: [['Preview', 'pv'], ['macOS menu bar app'], ['Swift']],
      summary: 'A menu bar app I built because I hate macOS fullscreen. It snaps windows cleanly next to each other, with a fixed gap between the edge of the screen and the windows.',
      features: ['Keyboard shortcuts for halves, quarters and full size', 'Drag a window to a screen edge to pick a zone', 'Menu bar app plus a command line tool'],
      note: 'Will probably never be released.'
    },
    {
      id: 'saber', name: 'SaberSet', icon: 'assets/icons/saberset.png', short: 'iPhone app', tall: true,
      tags: [['Preview', 'pv'], ['iPhone app'], ['SwiftUI'], ['Bluetooth']],
      summary: 'An iPhone app for Xeno3 neopixel lightsabers. It configures the saber over Bluetooth, as an alternative to the official configurator app.',
      features: ['Connects to the saber via Bluetooth', 'Allows editing of colors, effects, animations and more', 'Currently set to release in English and German'],
      shots: [
        ['saber-1', 'The main screen with the saber, volume and colors'],
        ['saber-2', 'Picking a custom blade color'],
        ['saber-3', 'Style settings with the idle glow'],
        ['saber-4', 'The list of sound fonts'],
        ['saber-5', 'Light show templates'],
        ['saber-6', 'Ignition and effect variants'],
        ['saber-7', 'Saber and app settings'],
        ['saber-8', 'Controls with templates']
      ].map(([f, alt]) => ['assets/shots/' + f + '.webp', alt]),
      note: 'Will probably be released at some point in the future.'
    }
  ];
  const PROJECTS = APPS.filter((a) => !a.about);

  const WALLS = [
    ['Lagoon', 'var(--wall-lagoon)'],
    ['Afterglow', 'radial-gradient(60% 40% at 15% 12%, rgba(120,150,240,.3), transparent 70%), radial-gradient(140% 80% at 22% 112%, #ffc39a 0%, #f39a7d 14%, #d0678f 34%, #8a4fa6 56%, #45397e 80%, #2a2a55 100%)'],
    ['Midnight', 'radial-gradient(55% 40% at 20% 10%, rgba(140,120,255,.22), transparent 70%), radial-gradient(150% 66% at 50% 116%, #6fa0ec 0%, #4a6fc4 18%, #34478f 40%, #222a64 66%, #141938 100%)']
  ];

  // ---------- icons ----------
  const SVG = {
    git: '<svg viewBox="0 0 24 24" fill="none" stroke="#eeeff1" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6 0C6.6 2.5 5.6 2.8 5.6 2.8a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4.2 9.2c0 4.6 2.9 5.7 5.6 6a3 3 0 0 0-.8 2.3V21"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
    disc: '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>',
    chev: '<svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 1l6 6-6 6"/></svg>',
    close: '<svg width="12" height="12" viewBox="0 0 12 12" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>'
  };

  // ---------- helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const html = (s) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const byId = (id) => APPS.find((a) => a.id === id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- statistics (GoatCounter: no cookies, no personal data) ----------
  const track = (path, title) => {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event: true }); } catch (e) { /* ignore */ }
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="http"]');
    if (a) { const host = new URL(a.href).hostname.replace(/^www\./, ''); track('link-' + host, 'Link to ' + host); }
  });

  // ---------- shared detail content ----------
  function contactCards() {
    return `<div class="cards">
      <a class="card hv" href="${GITHUB}" target="_blank" rel="noopener"><span class="ci git">${SVG.git.replace('<svg', '<svg width="18" height="18"')}</span><span class="ct"><small>GitHub</small>julianhtg</span></a>
      <a class="card hv" href="${X_URL}" target="_blank" rel="noopener"><span class="ci x">${SVG.x.replace('<svg', '<svg width="15" height="15"')}</span><span class="ct"><small>X</small>@julianhtg</span></a>
      <button class="card hv" data-copy-discord aria-label="Copy Discord username ${DISCORD}"><span class="ci disc">${SVG.disc.replace('<svg', '<svg width="18" height="18"')}</span><span class="ct"><small>Discord</small>${DISCORD}</span><span class="cp">Copy</span></button>
    </div>`;
  }

  function aboutHead() {
    return `<div class="about-banner" aria-hidden="true"></div>
      <div class="detail">
        <div class="about-head">
          <span class="avatar" aria-hidden="true">JH</span>
          <div><h2>Julian H.</h2><p>Mac and iOS developer from Germany</p></div>
        </div>
        <p class="quote">I build tools that I want to use myself, mostly for making money or my life easier. 👍</p>`;
  }

  function detailHTML(app) {
    if (app.about) {
      return `<div class="about">${aboutHead()}
        <div class="sect"><span class="sect-title">Things I’ve built</span>
          <div class="built">${PROJECTS.map((p) => `<button class="hv" data-open="${p.id}"><img src="${p.icon}" alt="">${esc(p.name)}</button>`).join('')}</div>
        </div>
        <div class="sect"><span class="sect-title">Tools I work with</span>
          <div class="chips"><span>Swift</span><span>SwiftUI</span><span>TypeScript</span><span>Electron</span><span>Browser extensions</span><span>Unity (learning)</span></div>
        </div>
        ${contactCards()}
        <p class="privacy">${PRIVACY}</p>
      </div></div>`;
    }
    const tags = app.tags.map(([t, k]) => `<span class="tag ${k || ''}">${esc(t)}</span>`).join('');
    const feats = app.features && app.features.length ? `<ul class="features">${app.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : '';
    const shots = app.shots ? `<div class="shots${app.tall ? ' tall' : ''}">${app.shots.map(([src, alt]) => `<img src="${src}" alt="${esc(alt)}" loading="lazy">`).join('')}</div>` : '';
    const end = app.link ? `<a class="btn" href="${app.link}" target="_blank" rel="noopener">View on GitHub</a>` : `<p class="note">${esc(app.note)}</p>`;
    return `<div class="detail">
      <div class="d-head"><img src="${app.icon}" alt=""><div class="d-titles"><h2>${esc(app.name)}</h2><div class="tags">${tags}</div></div></div>
      <p class="summary">${esc(app.summary)}</p>${feats}${shots}${end}</div>`;
  }

  // ---------- toast ----------
  let toastTimer;
  function copyDiscord() {
    try { navigator.clipboard && navigator.clipboard.writeText(DISCORD); } catch (e) { /* ignore */ }
    track('copy-discord', 'Copied Discord name');
    const old = $('.toast'); if (old) old.remove();
    const t = html(`<div class="toast" role="status"><span class="ci">${SVG.disc.replace('<svg', '<svg width="20" height="20"')}</span><span><b>Discord username copied</b><span>${DISCORD} is on your clipboard.</span></span></div>`);
    document.body.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 2600);
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-copy-discord]')) { e.preventDefault(); copyDiscord(); }
  });

  // =====================================================================
  // DESKTOP
  // =====================================================================
  const D = $('#desktop');
  const st = { open: null, running: [], minimized: [], sel: new Set(), wp: 0, drag: null };
  try { const w = +localStorage.getItem('wp'); if (w >= 0 && w < WALLS.length) st.wp = w; } catch (e) { /* ignore */ }

  D.innerHTML = `
    <div class="glow" aria-hidden="true"></div>
    <header class="menubar">
      <span class="mark" aria-hidden="true">JH</span>
      <span class="mb app" id="activeName">Julian H.</span>
      <button class="mb" data-open="about">About</button>
      <a class="mb" href="${GITHUB}" target="_blank" rel="noopener">GitHub</a>
      <a class="mb" href="${X_URL}" target="_blank" rel="noopener">X</a>
      <button class="mb" data-copy-discord>Discord</button>
      <span class="spacer"></span>
      <span class="clock" id="clock"></span>
    </header>
    <section class="widget glass">
      <h1>Julian H.</h1>
      <p>I build tools for macOS, iOS and the browser. Double-click an app on the desktop or click it in the Dock.</p>
    </section>
    <div class="about-slot"></div>
    <div class="center-icons"></div>
    <div class="band" aria-hidden="true"></div>
    <nav class="dock" aria-label="Dock"></nav>`;

  const deskIcon = (a) => html(`<button class="dicon${a.about ? ' small' : ''}" data-icon="${a.id}" aria-label="${esc(a.name)}">
      <span class="ibg">${a.about ? '<span class="tile tile-about" style="font-size:25px">JH</span>' : `<img src="${a.icon}" alt="">`}</span>
      <span class="lbl">${esc(a.name)}</span></button>`);
  $('.about-slot', D).appendChild(deskIcon(APPS[0]));
  PROJECTS.forEach((a) => $('.center-icons', D).appendChild(deskIcon(a)));

  const dock = $('.dock', D);
  APPS.forEach((a) => dock.appendChild(html(`<button class="dk" data-dock-app="${a.id}" aria-label="${esc(a.name)}">
      <span class="tip">${esc(a.name)}</span>
      ${a.about ? '<span class="face tile-about">JH</span>' : `<span class="face"><img src="${a.icon}" alt=""></span>`}
      <span class="dot" aria-hidden="true"></span></button>`)));
  dock.appendChild(html('<span class="sep" aria-hidden="true"></span>'));
  [['GitHub', GITHUB, 'git', 'linear-gradient(180deg,#3a3c41,#16171a)'], ['X', X_URL, 'x', 'linear-gradient(180deg,#2a2b30,#050506)'], ['Discord: ' + DISCORD, null, 'disc', 'linear-gradient(180deg,#6d78f5,#4752c4)']]
    .forEach(([label, href, ic, bg]) => dock.appendChild(html(href
      ? `<a class="dk" href="${href}" target="_blank" rel="noopener" aria-label="${label}"><span class="tip">${label}</span><span class="face" style="background:${bg};box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 6px 12px -4px rgba(0,0,0,.5)">${SVG[ic]}</span></a>`
      : `<button class="dk" data-copy-discord aria-label="Copy Discord username ${DISCORD}"><span class="tip">${label}</span><span class="face" style="background:${bg};box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 6px 12px -4px rgba(0,0,0,.5)">${SVG[ic]}</span></button>`)));

  // wallpaper + clock
  const setWall = (i) => { st.wp = i; D.style.background = WALLS[i][1]; try { localStorage.setItem('wp', i); } catch (e) { /* ignore */ } };
  setWall(st.wp);
  const clock = $('#clock', D);
  const tick = () => { clock.textContent = new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).replace(/,/g, ''); };
  tick(); setInterval(tick, 15000);

  // selection
  function select(ids) {
    st.sel = new Set(ids);
    D.querySelectorAll('[data-icon]').forEach((el) => el.classList.toggle('sel', st.sel.has(el.dataset.icon)));
  }

  // dock state
  function syncDock() {
    D.querySelectorAll('[data-dock-app]').forEach((el) => el.classList.toggle('running', st.running.includes(el.dataset.dockApp)));
    $('#activeName', D).textContent = st.open ? byId(st.open).name : 'Julian H.';
  }

  // windows
  let winEl = null;
  function animateOut(el, cls, ms, done) {
    if (reduced) { done(); return; }
    el.classList.remove('w-open', 'w-restore'); el.classList.add(cls);
    setTimeout(done, ms);
  }
  function launch(id) {
    closeMenu();
    const wasMin = st.minimized.includes(id), isNew = !st.running.includes(id);
    st.minimized = st.minimized.filter((x) => x !== id);
    if (isNew) {
      st.running.push(id);
      const face = $(`[data-dock-app="${id}"] .face`, D);
      if (face && !reduced) { face.classList.remove('bnc'); void face.offsetWidth; face.classList.add('bnc'); face.addEventListener('animationend', () => face.classList.remove('bnc'), { once: true }); }
    }
    if (winEl) { winEl.remove(); winEl = null; }
    const app = byId(id);
    track('open-' + id, 'Opened ' + app.name);
    st.open = id;
    winEl = html(`<section class="win ${wasMin ? 'w-restore' : 'w-open'}" role="dialog" aria-label="${esc(app.name)}">
      <div class="titlebar">
        <div class="tls">
          <button class="tl red" data-act="quit" aria-label="Quit ${esc(app.name)}"><svg width="6" height="6" viewBox="0 0 10 10" stroke="#4d0000" stroke-width="2" stroke-linecap="round"><path d="M2 2l6 6M8 2l-6 6"/></svg></button>
          <button class="tl yellow" data-act="min" aria-label="Minimize"><svg width="7" height="7" viewBox="0 0 10 10" stroke="#5a3a00" stroke-width="2" stroke-linecap="round"><path d="M1.5 5h7"/></svg></button>
          <button class="tl green" data-act="zoom" aria-label="Zoom"><svg width="6" height="6" viewBox="0 0 10 10" fill="#0a4a12"><path d="M1 1h5.5L1 6.5zM9 9H3.5L9 3.5z"/></svg></button>
        </div>
        <span class="title">${esc(app.name)}</span>
      </div>${detailHTML(app)}</section>`);
    D.appendChild(winEl);
    select([id]);
    syncDock();
    $('.tl.red', winEl).focus({ preventScroll: true });
  }
  function quit(id) {
    closeMenu();
    st.running = st.running.filter((x) => x !== id);
    st.minimized = st.minimized.filter((x) => x !== id);
    if (st.open === id && winEl) {
      const el = winEl; winEl = null; st.open = null;
      animateOut(el, 'w-close', 150, () => el.remove());
    }
    syncDock();
  }
  function minimize() {
    if (!st.open || !winEl) return;
    const id = st.open, el = winEl; winEl = null; st.open = null;
    st.minimized.push(id);
    animateOut(el, 'w-min', 390, () => el.remove());
    syncDock();
  }

  // context menu
  let menuEl = null;
  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
  function showMenu(x, y, items) {
    closeMenu();
    menuEl = html('<div class="ctx" role="menu"></div>');
    items.forEach((it) => {
      if (it.sep) { menuEl.appendChild(html('<hr>')); return; }
      const b = html(`<button role="menuitem"><span class="chk" aria-hidden="true">${it.checked ? '✓' : ''}</span>${esc(it.label)}</button>`);
      b.addEventListener('click', (e) => { e.stopPropagation(); closeMenu(); it.run(); });
      menuEl.appendChild(b);
    });
    D.appendChild(menuEl);
    const r = D.getBoundingClientRect(), m = menuEl.getBoundingClientRect();
    menuEl.style.left = Math.min(x - r.left, r.width - m.width - 6) + 'px';
    menuEl.style.top = Math.min(y - r.top, r.height - m.height - 6) + 'px';
    const first = $('button', menuEl); if (first) first.focus({ preventScroll: true });
  }
  function appMenu(id) {
    const app = byId(id), running = st.running.includes(id);
    const items = [{ label: running ? 'Show' : 'Open', run: () => launch(id) }];
    if (app.link) items.push({ label: 'View on GitHub', run: () => window.open(app.link, '_blank', 'noopener') });
    if (running) items.push({ sep: true }, { label: 'Quit', run: () => quit(id) });
    return items;
  }

  // ---- events ----
  D.addEventListener('click', (e) => {
    const t = e.target;
    const open = t.closest('[data-open]'); if (open) { launch(open.dataset.open); return; }
    const da = t.closest('[data-dock-app]'); if (da) { launch(da.dataset.dockApp); return; }
    const act = t.closest('[data-act]');
    if (act) { const a = act.dataset.act; if (a === 'quit') quit(st.open); else if (a === 'min') minimize(); else winEl && winEl.classList.toggle('zoom'); return; }
    const ic = t.closest('[data-icon]'); if (ic) { select([ic.dataset.icon]); return; }
    if (!t.closest('.ctx')) closeMenu();
  });
  D.addEventListener('dblclick', (e) => { const ic = e.target.closest('[data-icon]'); if (ic) launch(ic.dataset.icon); });
  D.addEventListener('keydown', (e) => {
    const ic = e.target.closest && e.target.closest('[data-icon]');
    if (ic && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); launch(ic.dataset.icon); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menuEl) closeMenu(); else if (st.open) quit(st.open);
  });
  D.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.win') || e.target.closest('a')) return;
    e.preventDefault();
    const ic = e.target.closest('[data-icon]') || e.target.closest('[data-dock-app]');
    if (ic) {
      const id = ic.dataset.icon || ic.dataset.dockApp;
      if (ic.dataset.icon) select([id]);
      showMenu(e.clientX, e.clientY, appMenu(id));
      return;
    }
    if (e.target.closest('.dock, .menubar, .widget')) return;
    showMenu(e.clientX, e.clientY, [
      ...WALLS.map(([name], i) => ({ label: 'Wallpaper: ' + name, checked: i === st.wp, run: () => setWall(i) })),
      { sep: true },
      { label: 'Open About Me', run: () => launch('about') }
    ]);
  });

  // marquee selection
  const band = $('.band', D);
  D.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || e.target.closest('.win, .dock, .menubar, .widget, .ctx, [data-icon]')) return;
    const r = D.getBoundingClientRect();
    st.drag = { x0: e.clientX - r.left, y0: e.clientY - r.top };
    select([]);
  });
  window.addEventListener('mouseup', () => { st.drag = null; band.style.display = 'none'; });

  // cursor light + drag
  const glow = $('.glow', D);
  let raf = 0, mx = 0, my = 0;
  D.addEventListener('mousemove', (e) => {
    const r = D.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
    if (st.drag) {
      const L = Math.min(st.drag.x0, mx), T = Math.min(st.drag.y0, my), W = Math.abs(mx - st.drag.x0), H = Math.abs(my - st.drag.y0);
      Object.assign(band.style, { display: W + H > 4 ? 'block' : 'none', left: L + 'px', top: T + 'px', width: W + 'px', height: H + 'px' });
      const ids = [];
      D.querySelectorAll('[data-icon]').forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.left < L + W + r.left && b.right > L + r.left && b.top < T + H + r.top && b.bottom > T + r.top) ids.push(el.dataset.icon);
      });
      select(ids);
    }
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; glow.style.left = mx + 'px'; glow.style.top = my + 'px'; glow.style.opacity = 1; });
  });
  D.addEventListener('mouseleave', () => { glow.style.opacity = 0; });

  // dock magnification (icons grow upward, the shelf keeps its height)
  const BASE = 52, GAP = 6, MAG = 0.15, REACH = BASE * 2.4;
  const dockItems = () => [...dock.querySelectorAll('.dk')];
  dock.addEventListener('mousemove', (e) => {
    const items = dockItems(), r = dock.getBoundingClientRect(), n = items.length, nApps = APPS.length, sep = 1 + 8 + GAP;
    const width = 16 + n * BASE + (n - 1) * GAP + sep;
    let x = r.left + r.width / 2 - width / 2 + 8, best = -1, bd = 1e9;
    items.forEach((el, i) => {
      if (i === nApps) x += sep;
      const d = Math.abs(e.clientX - (x + BASE / 2));
      const s = d < REACH ? 1 + MAG * (Math.cos(Math.PI * d / REACH) + 1) / 2 : 1;
      el.style.setProperty('--s', Math.round(BASE * s) + 'px');
      if (d < bd) { bd = d; best = i; }
      x += BASE + GAP;
    });
    items.forEach((el, i) => el.classList.toggle('hover', i === best && bd < BASE / 2 + GAP));
  });
  dock.addEventListener('mouseleave', () => dockItems().forEach((el) => { el.style.removeProperty('--s'); el.classList.remove('hover'); }));

  // =====================================================================
  // MOBILE
  // =====================================================================
  const M = $('#mobile');
  M.innerHTML = `
    <section class="m-card m-hero">${aboutHead()}</div></section>
    <h2 class="m-title">Apps</h2>
    <div class="m-card m-list">${PROJECTS.map((p) => `<button class="m-row" data-sheet="${p.id}"><img src="${p.icon}" alt=""><span class="t"><b>${esc(p.name)}</b><span>${esc(p.short)}</span></span>${SVG.chev}</button>`).join('')}</div>
    <h2 class="m-title">Contact</h2>
    <div class="m-contacts">${contactCards().replace('<div class="cards">', '<div class="cards" style="grid-template-columns:1fr">')}</div>
    <p class="privacy m-privacy">${PRIVACY}</p>`;

  let sheetEl = null, lastFocus = null;
  function openSheet(id) {
    closeSheet(true);
    lastFocus = document.activeElement;
    const app = byId(id);
    track('open-' + id, 'Opened ' + app.name);
    sheetEl = html(`<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(app.name)}">
      <div class="sheet-panel"><div class="sheet-bar"><button class="sheet-close" aria-label="Close">${SVG.close}</button></div>${detailHTML(app)}</div></div>`);
    document.body.appendChild(sheetEl);
    document.body.style.overflow = 'hidden';
    $('.sheet-close', sheetEl).focus({ preventScroll: true });
  }
  function closeSheet(instant) {
    if (!sheetEl) return;
    const el = sheetEl; sheetEl = null;
    document.body.style.overflow = '';
    if (instant || reduced) el.remove(); else { el.classList.add('closing'); setTimeout(() => el.remove(), 190); }
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  M.addEventListener('click', (e) => { const r = e.target.closest('[data-sheet]'); if (r) openSheet(r.dataset.sheet); });
  document.addEventListener('click', (e) => {
    if (!sheetEl) return;
    if (e.target.closest('.sheet-close') || e.target === sheetEl) closeSheet();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
})();
