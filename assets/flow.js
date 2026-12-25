// Draws and plays the project flow diagrams. Content lives in projects-data.js; this file only renders it.
(() => {
  'use strict';
  const D = window.PROJECTS_DATA;
  const root = document.getElementById('proj-root');
  if (!D || !root) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const BOX_W = 120, BOX_H = 44;       // node box inside the 800x320 viewBox
  const DWELL = 3200, TRAVEL = 900;    // ms a step stays on screen / the packet takes to cross an edge
  const RX = { client: 22, svc: 8, db: 8, queue: 4, cloud: 14 };
  const state = { p: 0, i: 0, playing: !reduceMotion, visible: false };
  let timer = 0, raf = 0, ui = null;

  const lang = () => (document.documentElement.lang === 'vi' ? 'vi' : 'en');
  const tr = (v) => (typeof v === 'string' ? v : v[lang()] || v.en);

  const make = (ns) => (tag, props = {}, ...kids) => {
    const n = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    n.append(...kids);
    return n;
  };
  const h = make(null);
  const s = make(SVG_NS);

  // Point on node a's border facing node b, so arrows start and stop at the box edge, not its centre.
  const clip = (a, b) => {
    const dx = b.x - a.x, dy = b.y - a.y;
    const k = Math.min(dx ? (BOX_W / 2 + 4) / Math.abs(dx) : Infinity, dy ? (BOX_H / 2 + 4) / Math.abs(dy) : Infinity);
    return { x: a.x + dx * k, y: a.y + dy * k };
  };

  // Two-way pairs would draw on top of each other, so each direction shifts 5px to its own side.
  const edgePoints = (a, b, twoWay) => {
    const p0 = clip(a, b), p1 = clip(b, a);
    if (!twoWay) return [p0, p1];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ox = (-(b.y - a.y) / len) * 5, oy = ((b.x - a.x) / len) * 5;
    return [{ x: p0.x + ox, y: p0.y + oy }, { x: p1.x + ox, y: p1.y + oy }];
  };

  const build = (restoreFocus) => {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    const p = D.projects[state.p];
    const u = D.ui[lang()];
    const total = p.steps.length;
    const byId = Object.fromEntries(p.nodes.map((n) => [n.id, n]));

    /* ----- svg ----- */
    // Crop the 800-wide canvas to the nodes actually used, so short diagrams do not float in empty space.
    const top = Math.min(...p.nodes.map((n) => n.y)) - BOX_H / 2 - 28;
    const bottom = Math.max(...p.nodes.map((n) => n.y)) + BOX_H / 2 + 28;
    const svg = s('svg', { viewBox: `0 ${top} 800 ${bottom - top}`, class: 'stage__svg', role: 'img', 'aria-label': tr(p.alt) });
    const marker = (id, cls) => s('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' },
      s('path', { d: 'M0 0L10 5L0 10z', class: cls }));
    svg.append(s('defs', {}, marker('ah', 'ah'), marker('ahOn', 'ah ah--on')));

    const pairs = new Set(p.steps.filter((t) => t.from !== t.to).map((t) => `${t.from}>${t.to}`));
    const edges = {};
    for (const key of pairs) {
      const [f, t] = key.split('>');
      const [a, b] = edgePoints(byId[f], byId[t], pairs.has(`${t}>${f}`));
      const line = s('line', { class: 'e', x1: a.x, y1: a.y, x2: b.x, y2: b.y });
      edges[key] = { line, a, b };
      svg.append(line);
    }

    const nodes = {};
    for (const n of p.nodes) {
      const g = s('g', { class: `n k-${n.kind}` },
        s('rect', { class: 'ring', x: n.x - BOX_W / 2, y: n.y - BOX_H / 2, width: BOX_W, height: BOX_H, rx: RX[n.kind] }),
        s('rect', { class: 'box', x: n.x - BOX_W / 2, y: n.y - BOX_H / 2, width: BOX_W, height: BOX_H, rx: RX[n.kind] }),
        s('text', { x: n.x, y: n.y }, n.label));
      nodes[n.id] = g;
      svg.append(g);
    }
    const packet = s('circle', { class: 'packet', r: 6, cx: p.nodes[0].x, cy: p.nodes[0].y });
    svg.append(packet);

    /* ----- controls + caption ----- */
    const counter = h('span', { class: 'ctl__count' });
    const cap = h('span', { class: 'stage__text' });
    const dots = p.steps.map((_, k) => h('button', {
      type: 'button', class: 'dot', 'aria-label': `${u.step} ${k + 1}`,
      onclick: () => { pause(); apply(k, true); },
    }));
    const playBtn = h('button', { type: 'button', class: 'ctl__btn', onclick: () => togglePlay() });
    const prevBtn = h('button', { type: 'button', class: 'ctl__btn', 'aria-label': u.prev, onclick: () => { pause(); apply((state.i - 1 + total) % total, true); } }, '‹');
    const nextBtn = h('button', { type: 'button', class: 'ctl__btn', 'aria-label': u.next, onclick: () => { pause(); apply((state.i + 1) % total, true); } }, '›');
    const caption = h('p', { class: 'stage__cap' }, cap);

    const setPlayUi = () => {
      playBtn.textContent = state.playing ? '❚❚' : '▶';
      playBtn.setAttribute('aria-label', state.playing ? u.pause : u.play);
      caption.setAttribute('aria-live', state.playing ? 'off' : 'polite');  // auto-advancing text must not chatter at screen readers
    };
    const schedule = () => {
      clearTimeout(timer);
      if (!state.playing || !state.visible) return;
      timer = setTimeout(() => { apply((state.i + 1) % total, true); schedule(); }, DWELL);
    };
    const pause = () => { state.playing = false; clearTimeout(timer); setPlayUi(); };
    const togglePlay = () => {
      state.playing = !state.playing;
      setPlayUi();
      if (state.playing) { apply((state.i + 1) % total, true); schedule(); } else clearTimeout(timer);
    };

    /* ----- one step: light the source, send the packet, light the target ----- */
    const apply = (idx, animate) => {
      cancelAnimationFrame(raf);
      state.i = idx;
      const st = p.steps[idx];
      Object.values(edges).forEach((e) => e.line.classList.remove('on'));
      Object.values(nodes).forEach((n) => n.classList.remove('on'));
      nodes[st.from].classList.add('on');

      if (st.from === st.to) {
        packet.style.opacity = 0;
        const ring = nodes[st.from].querySelector('.ring');
        ring.classList.remove('go');
        void ring.getBoundingClientRect();  // reflow so the CSS animation restarts
        ring.classList.add('go');
      } else {
        const e = edges[`${st.from}>${st.to}`];
        e.line.classList.add('on');
        packet.style.opacity = 1;
        const arrive = () => { packet.setAttribute('cx', e.b.x); packet.setAttribute('cy', e.b.y); nodes[st.to].classList.add('on'); };
        if (animate && !reduceMotion) {
          const t0 = performance.now();
          const tick = (now) => {
            const t = Math.min((now - t0) / TRAVEL, 1);
            const k = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            packet.setAttribute('cx', e.a.x + (e.b.x - e.a.x) * k);
            packet.setAttribute('cy', e.a.y + (e.b.y - e.a.y) * k);
            if (t < 1) raf = requestAnimationFrame(tick); else arrive();
          };
          packet.setAttribute('cx', e.a.x); packet.setAttribute('cy', e.a.y);
          raf = requestAnimationFrame(tick);
        } else arrive();
      }
      counter.textContent = `${idx + 1} / ${total}`;
      cap.textContent = tr(st);
      dots.forEach((d, k) => (k === idx ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current')));
    };

    /* ----- page ----- */
    const navBtns = D.projects.map((q, k) => h('button', {
      type: 'button', class: 'proj__btn', 'aria-pressed': String(k === state.p),
      onclick: () => { state.p = k; state.i = 0; build(true); },
    }, h('span', { class: 'proj__name' }, q.name), h('span', { class: 'proj__tag' }, tr(q.title))));

    const main = h('article', { class: 'proj__main' },
      h('h3', {}, tr(p.title)),
      h('p', { class: 'panel__lede' }, tr(p.lede)),
      h('div', { class: 'stage' },
        h('div', { class: 'stage__scroll' }, svg),
        h('div', { class: 'ctl' }, prevBtn, playBtn, nextBtn, h('div', { class: 'dots' }, ...dots), counter),
        caption),
      h('div', { class: 'notice' }, h('b', {}, u.notice), h('p', {}, tr(p.notice))),
      h('div', { class: 'proj__foot' },
        h('ul', { class: 'tags' }, ...p.stack.map((t) => h('li', {}, t))),
        h('a', { class: 'btn', href: `https://github.com/voduybaokhanh/${p.repo}`, rel: 'noopener' }, `${u.github} →`)));

    root.replaceChildren(h('div', { class: 'proj__nav', role: 'group', 'aria-label': u.pick }, ...navBtns), main);
    setPlayUi();
    apply(Math.min(state.i, total - 1), false);
    ui = { schedule };
    schedule();
    if (restoreFocus) navBtns[state.p].focus();
  };

  // Autoplay only while the stage is on screen.
  new IntersectionObserver(([e]) => {
    state.visible = e.isIntersecting;
    if (ui) ui.schedule();
  }, { threshold: 0.25 }).observe(root);

  document.addEventListener('langchange', () => build(false));
  build(false);
})();
