// Charts for "I Used AI to Build Seven Video Games". Source: the 4 December 2026 feedback round.
(function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}"${o.cls ? ` class="${o.cls}"` : ' class="t1"'}${o.size ? ` font-size="${o.size}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.fill ? ` style="fill:${o.fill}"` : ''}>${esc(s)}</text>`;
  const svg = (w, h, label, inner, size = 12) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-size="${size}">${inner}</svg>`;
  const BLUE = 'var(--blue)', INK = 'var(--ink)', SOFT = 'var(--blue-soft)', GREY = 'var(--cat-3)', MUTED = 'var(--muted)';
  const NARROW = /[?&]narrow=1/.test(location.search) || window.innerWidth < 640;
  const NW = 420;
  const nsvg = (h, label, inner) => `<svg viewBox="0 0 ${NW} ${h}" role="img" aria-label="${esc(label)}" font-size="12.5" class="narrow">${inner}</svg>`;
  const wrap = (s, n) => { const out = []; let cur = ''; s.split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) out.push(cur); return out; };
  const nhead = (title, sub) => { let y = 22, s = ''; wrap(title, 44).forEach(l => { s += T(8, y, l, { size: 16.5, weight: 600 }); y += 21; }); y += 2; wrap(sub || '', 62).forEach(l => { s += T(8, y, l, { cls: 't2', size: 12 }); y += 16; }); return [s, y + 6]; };
  const head = (title, sub) => T(10, 28, title, { size: 17, weight: 600 }) + (sub ? T(10, 52, sub, { cls: 't2' }) : '');
  const charts = {}, N = {};

  // What each agent found, 4 December round. 71 findings, sorted into kinds by hand from the triage files.
  const KINDS = [['Broken or unreachable', INK], ['Numbers that disagree', BLUE], ['Wrong word or label', SOFT],
    ['Wrong for the sport', GREY], ['Flat to play', MUTED]];
  const FOUND = [['Grok Bot', 8, 9, 3, 6, 12], ['Muse', 1, 8, 3, 6, 4], ['Instinct', 0, 4, 1, 3, 8]];

  charts.kinds = () => {
    const x0 = 150, w = 520, rh = 60, y0 = 104;
    let inner = head('Three agents, the same seven games, three different kinds of finding',
      'The 4 December round: 71 findings, five of them raised by two agents, so the three bars total 76. Shares are of each agent’s own list.');
    FOUND.forEach((r, i) => {
      const who = r[0], vals = r.slice(1), tot = vals.reduce((a, b) => a + b, 0), y = y0 + i * rh;
      inner += T(x0 - 14, y + 16, who, { anchor: 'end', weight: 600 });
      inner += T(x0 - 14, y + 34, tot + ' findings', { anchor: 'end', cls: 't2', size: 11 });
      let x = x0;
      vals.forEach((v, k) => {
        if (!v) return;
        const bw = v / tot * w;
        inner += `<rect x="${x}" y="${y}" width="${bw - 1.5}" height="28" fill="${KINDS[k][1]}"><title>${esc(who)}: ${v} of ${tot}, ${esc(KINDS[k][0].toLowerCase())}</title></rect>`;
        if (bw > 42) inner += T(x + bw / 2 - 1, y + 18, Math.round(100 * v / tot) + '%', { size: 11.5, weight: 600, anchor: 'middle', fill: k < 2 ? 'var(--paper)' : 'var(--ink)' });
        x += bw;
      });
    });
    let lx = 10, ly = y0 + FOUND.length * rh + 6;
    KINDS.forEach(([k, c]) => {
      inner += `<rect x="${lx}" y="${ly - 9}" width="11" height="11" fill="${c}"/>` + T(lx + 16, ly, k, { cls: 't2', size: 11.5 });
      lx += k.length * 6.3 + 32;
    });
    return svg(760, ly + 16, 'Kinds of finding by agent', inner);
  };
  N.kinds = () => {
    const [hd, y0] = nhead('Three agents, the same games, three different kinds of finding', '4 December round: 71 findings, five raised by two agents, so the bars total 76.');
    let inner = hd, y = y0 + 4;
    FOUND.forEach(r => {
      const who = r[0], vals = r.slice(1), tot = vals.reduce((a, b) => a + b, 0);
      inner += T(8, y + 10, who, { weight: 600, size: 12.5 }) + T(NW - 8, y + 10, tot + ' findings', { anchor: 'end', cls: 't2', size: 11 });
      let x = 8; const w = NW - 16;
      vals.forEach((v, k) => { if (!v) return; const bw = v / tot * w; inner += `<rect x="${x}" y="${y + 16}" width="${bw - 1.5}" height="18" fill="${KINDS[k][1]}"/>`; x += bw; });
      y += 48;
    });
    let ly = y + 14;
    KINDS.forEach(([k, c]) => { inner += `<rect x="8" y="${ly - 9}" width="10" height="10" fill="${c}"/>` + T(23, ly, k, { cls: 't2', size: 11 }); ly += 16; });
    return nsvg(ly + 6, 'Kinds of finding by agent', inner);
  };

  // Scores out of 10 from the three reports of 4 December 2026, round 136 build.
  const RATE = [['Pro football', 7.5, 8.5, 6.1], ['College football', 7.0, 8.0, 6.1], ['Hockey', 8.0, 7.5, 6.0],
    ['Soccer', 7.5, 7.5, 5.9], ['Pro basketball', 7.5, 7.0, 5.9], ['College basketball', 7.5, 6.0, 6.0],
    ['Baseball', 7.0, 6.5, 6.2]];
  const WHO = [['Instinct', INK], ['Muse', BLUE], ['Grok Bot', GREY]];

  charts.ratings = () => {
    const x0 = 160, w = 520, lo = 5.5, hi = 9, X = v => x0 + (v - lo) / (hi - lo) * w, rh = 34, y0 = 108;
    let inner = head('The same seven games, three testers, three different pictures',
      'Out of 10, from the reports of 4 December 2026, all on the round 136 build.');
    for (let v = 6; v <= 9; v++) {
      inner += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0 - 16}" y2="${y0 + RATE.length * rh - 12}" stroke="var(--rule)"/>`;
      inner += T(X(v), y0 - 22, v, { cls: 't2', size: 11, anchor: 'middle' });
    }
    RATE.forEach((r, i) => {
      const y = y0 + i * rh, vals = [r[1], r[2], r[3]];
      inner += T(x0 - 16, y + 4, r[0], { anchor: 'end', cls: 't2' });
      inner += `<line x1="${X(Math.min(...vals))}" x2="${X(Math.max(...vals))}" y1="${y}" y2="${y}" stroke="${MUTED}" stroke-width="2"/>`;
      vals.forEach((v, k) => { inner += `<circle cx="${X(v)}" cy="${y}" r="6.5" fill="${WHO[k][1]}"><title>${esc(WHO[k][0])} rated ${esc(r[0])} ${v} out of 10</title></circle>`; });
    });
    let lx = x0;
    WHO.forEach(([k, c]) => {
      const ly = y0 + RATE.length * rh + 14;
      inner += `<circle cx="${lx + 6}" cy="${ly}" r="6" fill="${c}"/>` + T(lx + 20, ly + 4, k, { cls: 't2', size: 12 });
      lx += 160;
    });
    return svg(760, y0 + RATE.length * rh + 40, 'Scores out of 10 from three agents on the same build', inner);
  };
  N.ratings = () => {
    const x0 = 118, w = NW - x0 - 54, lo = 5.5, hi = 9, X = v => x0 + (v - lo) / (hi - lo) * w, rh = 26;
    const [hd, y0] = nhead('The same seven games, three testers, three different pictures', 'Out of 10, from the reports of 4 December 2026.');
    let inner = hd;
    RATE.forEach((r, i) => {
      const y = y0 + i * rh + 8, vals = [r[1], r[2], r[3]];
      inner += T(x0 - 8, y + 4, r[0], { anchor: 'end', cls: 't2', size: 11 });
      inner += `<line x1="${X(Math.min(...vals))}" x2="${X(Math.max(...vals))}" y1="${y}" y2="${y}" stroke="${MUTED}" stroke-width="2"/>`;
      vals.forEach((v, k) => { inner += `<circle cx="${X(v)}" cy="${y}" r="5.5" fill="${WHO[k][1]}"/>`; });
    });
    let ly = y0 + RATE.length * rh + 24, lx = 8;
    WHO.forEach(([k, c]) => { inner += `<circle cx="${lx + 5}" cy="${ly}" r="5.5" fill="${c}"/>` + T(lx + 15, ly + 4, k, { cls: 't2', size: 11 }); lx += 128; });
    return nsvg(ly + 14, 'Scores out of 10 from three agents on the same build', inner);
  };

  // Re-run on 14 December 2026: test/tac-fair.js against the pre-recalibration build (engine 51) and the build
  // of that day (engine 54), four seeds, 19,200 games a cell at even strength (mm = 2n a seed at gap 0, SEEDS=4,
  // n=2400; the harness header prints n, not the cell). Values are win % above that run's own balanced setting.
  const TAC = [['Slow the pace', 0.9, 1.3], ['Run', 2.6, 0.7], ['Work the paint', 1.2, 1.0],
    ['Shoot threes', 2.1, 0.9], ['Pack the paint', 3.6, -1.3], ['Press', 2.1, 1.7], ['All six at once', 6.6, 0.9]];

  charts.tactics = () => {
    const x0 = 190, w = 500, lo = -3, hi = 7, X = v => x0 + (v - lo) / (hi - lo) * w, rh = 34, y0 = 108;
    let inner = head('Stacking every tactic was worth 6.6 points. The fix took it to 0.9.',
      'Pro basketball: win rate above the balanced setting, at even strength.');
    inner += `<rect x="${X(-2.5)}" y="${y0 - 16}" width="${X(2.5) - X(-2.5)}" height="${TAC.length * rh + 6}" fill="${SOFT}" opacity="0.55"/>`;
    for (let v = -3; v <= 7; v++) {
      const zero = v === 0;
      inner += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0 - 16}" y2="${y0 + TAC.length * rh - 10}" stroke="${zero ? MUTED : 'var(--rule)'}"${zero ? ' stroke-width="1.4"' : ''}/>`;
      inner += T(X(v), y0 - 22, v > 0 ? '+' + v : v, { cls: 't2', size: 11, anchor: 'middle' });
    }
    TAC.forEach((r, i) => {
      const y = y0 + i * rh, big = i === TAC.length - 1;
      if (big) inner += `<line x1="10" x2="750" y1="${y - 17}" y2="${y - 17}" stroke="var(--rule)"/>`;
      inner += T(x0 - 16, y + 4, r[0], { anchor: 'end', cls: big ? 't1' : 't2', weight: big ? 600 : null });
      inner += `<line x1="${X(r[1])}" x2="${X(r[2])}" y1="${y}" y2="${y}" stroke="${MUTED}" stroke-width="2"/>`;
      inner += `<circle cx="${X(r[1])}" cy="${y}" r="6.5" fill="${INK}"><title>${esc(r[0])}: ${r[1] > 0 ? '+' : ''}${r[1]} points before the fix</title></circle>`;
      inner += `<circle cx="${X(r[2])}" cy="${y}" r="6.5" fill="${BLUE}"><title>${esc(r[0])}: ${r[2] > 0 ? '+' : ''}${r[2]} points after</title></circle>`;
      if (big) {
        inner += T(X(r[1]), y - 13, '+' + r[1], { size: 11.5, weight: 600, anchor: 'middle' });
        inner += T(X(r[2]), y - 13, '+' + r[2], { size: 11.5, weight: 600, anchor: 'middle', fill: BLUE });
      }
    });
    const ly = y0 + TAC.length * rh + 16;
    inner += `<circle cx="${x0 + 6}" cy="${ly}" r="6" fill="${INK}"/>` + T(x0 + 20, ly + 4, 'Before the fix', { cls: 't2', size: 12 });
    inner += `<circle cx="${x0 + 176}" cy="${ly}" r="6" fill="${BLUE}"/>` + T(x0 + 190, ly + 4, 'After', { cls: 't2', size: 12 });
    inner += `<rect x="${x0 + 252}" y="${ly - 6}" width="13" height="13" fill="${SOFT}" opacity="0.55"/>` + T(x0 + 272, ly + 4, 'Inside the 2.5 points the test treats as fair', { cls: 't2', size: 12 });
    return svg(760, ly + 26, 'Win rate of each tactical option above the balanced setting, before and after the fix', inner);
  };
  N.tactics = () => {
    const x0 = 128, w = NW - x0 - 30, lo = -3, hi = 7, X = v => x0 + (v - lo) / (hi - lo) * w, rh = 27;
    const [hd, y0] = nhead('Stacking every tactic was worth 6.6 points. The fix took it to 0.9.',
      'Pro basketball: win rate above the balanced setting, at even strength.');
    let inner = hd;
    inner += `<rect x="${X(-2.5)}" y="${y0}" width="${X(2.5) - X(-2.5)}" height="${TAC.length * rh + 4}" fill="${SOFT}" opacity="0.55"/>`;
    inner += `<line x1="${X(0)}" x2="${X(0)}" y1="${y0}" y2="${y0 + TAC.length * rh + 4}" stroke="${MUTED}"/>`;
    TAC.forEach((r, i) => {
      const y = y0 + i * rh + 14, big = i === TAC.length - 1;
      inner += T(x0 - 8, y + 4, r[0], { anchor: 'end', cls: 't2', size: 11, weight: big ? 600 : null });
      inner += `<line x1="${X(r[1])}" x2="${X(r[2])}" y1="${y}" y2="${y}" stroke="${MUTED}" stroke-width="2"/>`;
      inner += `<circle cx="${X(r[1])}" cy="${y}" r="5.5" fill="${INK}"/>`;
      inner += `<circle cx="${X(r[2])}" cy="${y}" r="5.5" fill="${BLUE}"/>`;
    });
    let ly = y0 + TAC.length * rh + 34, lx = 8;
    [['Before the fix', INK], ['After', BLUE]].forEach(([k, c]) => {
      inner += `<circle cx="${lx + 5}" cy="${ly}" r="5.5" fill="${c}"/>` + T(lx + 15, ly + 4, k, { cls: 't2', size: 11 }); lx += 128;
    });
    inner += `<rect x="2" y="${ly + 12}" width="11" height="11" fill="${SOFT}" opacity="0.55"/>` + T(18, ly + 21, 'Inside the 2.5 points the test treats as fair', { cls: 't2', size: 11 });
    return nsvg(ly + 32, 'Win rate of each tactical option above the balanced setting, before and after the fix', inner);
  };

  // Goals by one team in one game. Real: 2025-26 NHL regular season, 1,312 games (Hockey-Reference game log).
  // Engine: ten simulated seasons on engine 54, 13,358 games, run 14 December 2026 via test/realism.js nhl 10.
  const GOALS = [['0', 4.27, 6.18], ['1', 14.37, 14.50], ['2', 19.74, 19.01], ['3', 22.29, 20.41],
    ['4', 18.48, 17.73], ['5', 11.59, 11.29], ['6', 6.06, 6.32], ['7', 2.21, 2.87],
    ['8', 0.69, 1.03], ['9+', 0.30, 0.67]];

  charts.goals = () => {
    const x0 = 64, w = 660, y0 = 96, h = 210, hi = 24, bw = w / GOALS.length, bar = 19;
    const Y = v => y0 + h - v / hi * h;
    let inner = head('The average is right to a hundredth of a goal. The extremes are not.',
      'Goals by one team in one game: the real NHL season against ten simulated ones.');
    for (let v = 0; v <= 20; v += 5) {
      inner += `<line x1="${x0}" x2="${x0 + w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)"/>`;
      inner += T(x0 - 10, Y(v) + 4, v + '%', { cls: 't2', size: 11, anchor: 'end' });
    }
    GOALS.forEach((g, i) => {
      const cx = x0 + i * bw + bw / 2;
      [[g[1], INK, 'the NHL'], [g[2], BLUE, 'the engine']].forEach((d, k) => {
        const bx = cx - bar - 1 + k * (bar + 2);
        inner += `<rect x="${bx}" y="${Y(d[0])}" width="${bar}" height="${y0 + h - Y(d[0])}" fill="${d[1]}"><title>${esc(g[0])} goals: ${d[0]}% of team-games in ${esc(d[2])}</title></rect>`;
      });
      inner += T(cx, y0 + h + 18, g[0], { cls: 't2', size: 12, anchor: 'middle' });
    });
    inner += T(x0 + w / 2, y0 + h + 40, 'Goals scored by one team in one game', { cls: 't2', size: 12, anchor: 'middle' });
    const ly = y0 + h + 66;
    inner += `<rect x="${x0}" y="${ly - 10}" width="13" height="13" fill="${INK}"/>` + T(x0 + 21, ly + 1, 'NHL, 2025-26 regular season', { cls: 't2', size: 12 });
    inner += `<rect x="${x0 + 240}" y="${ly - 10}" width="13" height="13" fill="${BLUE}"/>` + T(x0 + 261, ly + 1, 'The engine, ten seasons', { cls: 't2', size: 12 });
    return svg(760, ly + 22, 'Distribution of goals per team per game, the real NHL against the engine', inner);
  };
  N.goals = () => {
    const x0 = 42, w = NW - x0 - 16, h = 150, hi = 24, bw = w / GOALS.length, bar = 9;
    const [hd, yh] = nhead('The average is right to a hundredth of a goal. The extremes are not.',
      'Goals by one team in one game: the real NHL season against ten simulated ones.');
    const y0 = yh + 8, Y = v => y0 + h - v / hi * h;
    let inner = hd;
    for (let v = 0; v <= 20; v += 10) {
      inner += `<line x1="${x0}" x2="${x0 + w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)"/>`;
      inner += T(x0 - 6, Y(v) + 4, v + '%', { cls: 't2', size: 10, anchor: 'end' });
    }
    GOALS.forEach((g, i) => {
      const cx = x0 + i * bw + bw / 2;
      [[g[1], INK], [g[2], BLUE]].forEach((d, k) => {
        const bx = cx - bar - 0.5 + k * (bar + 1);
        inner += `<rect x="${bx}" y="${Y(d[0])}" width="${bar}" height="${y0 + h - Y(d[0])}" fill="${d[1]}"/>`;
      });
      inner += T(cx, y0 + h + 14, g[0], { cls: 't2', size: 10, anchor: 'middle' });
    });
    const ly = y0 + h + 36;
    inner += `<rect x="${x0}" y="${ly - 9}" width="11" height="11" fill="${INK}"/>` + T(x0 + 17, ly, 'NHL 2025-26', { cls: 't2', size: 11 });
    inner += `<rect x="${x0 + 130}" y="${ly - 9}" width="11" height="11" fill="${BLUE}"/>` + T(x0 + 147, ly, 'The engine', { cls: 't2', size: 11 });
    return nsvg(ly + 16, 'Distribution of goals per team per game, the real NHL against the engine', inner);
  };

  const notes = {
    kinds: 'One round, so read it as where each agent spent its attention that week, not as a fixed trait. The sorting into kinds is mine.',
    ratings: 'Out of 10, 4 December 2026. Each tester scores on its own rubric, so the gap between testers is mostly method. Read the spread within a row.',
    goals: 'The NHL bars are the 1,312 games of the 2025-26 regular season, from the Hockey-Reference game log. The engine bars are ten simulated seasons, 13,358 games, run on 14 December 2026. Both count the goals one team scored in one game, so every game contributes twice. The means are 3.13 and 3.14.',
    tactics: 'Re-run for this post on 14 December 2026: test/tac-fair.js against the build as it stood before the recalibration (engine 51) and against the build of that day (engine 54). Four seeds and 19,200 games a cell at even strength, so the standard error on a difference is about half a point. The balanced setting itself won 50.5% then and 49.5% now, so each dot is measured against its own run. The recalibration did not take the edges to zero: it brought them inside the 2.5 points the test treats as fair, and press at +1.7 is the largest one left. Three engine versions separate the two builds, so the after dots carry everything that landed with 52, 53 and 54 as well, including a change to how a tactics switch at a break carries through the rest of the match.'
  };
  document.querySelectorAll('figure.chart[data-chart]').forEach(f => {
    const k = f.dataset.chart; if (!charts[k]) return;
    f.innerHTML = (NARROW && N[k] ? N[k]() : charts[k]()) + (notes[k] ? `<figcaption>${notes[k]}</figcaption>` : '');
  });
})();
