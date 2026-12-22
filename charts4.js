// Charts for the football playoffs post. Numbers from blog-notes/football-playoffs/{draft,chartdata,st,dead}.js. Football through Week 15, hockey Week 11, basketball Week 9.
(function () {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/charts4\.js.*$/, '') + 'logos/';
  const NAME = { espn: 'Spreadsheet', fable: 'Claude Fable', sonnet: 'Claude Sonnet', meta: 'Muse', qwen: 'Qwen', grok: 'Grok', kimi: 'Kimi', chatgpt: 'ChatGPT', deepseek: 'DeepSeek', gemini: 'Gemini', mistral: 'Mistral', instinct: 'Instinct' };
  const FILE = { espn: 'espn', fable: 'anthropic', sonnet: 'anthropic', meta: 'muse' };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" class="${o.cls || 't1'}"${o.size ? ` font-size="${o.size}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''}>${esc(s)}</text>`;
  const logo = (k, x, y, sz) => `<image href="${BASE}${FILE[k] || k}.png" x="${x}" y="${y}" width="${sz}" height="${sz}" style="clip-path: inset(0 round 4px)"/>`;
  const NARROW = /[?&]narrow=1/.test(location.search) || window.innerWidth < 640;

  // [team, rank by average draft grade from the AIs, place in the standings now]
  const DRAFT = {
    Football: [['sonnet',1,10],['kimi',2,6],['chatgpt',3,7],['meta',4,3],['qwen',5,4],['fable',6,2],['gemini',7,9],['grok',8,5],['espn',9,1],['deepseek',10,8]],
    Hockey: [['sonnet',1,8],['kimi',2,5],['grok',3,3],['fable',4,6],['qwen',5,10],['meta',6,2],['gemini',7,7],['deepseek',8,9],['chatgpt',9,4],['espn',10,1]],
    Basketball: [['grok',1,12],['qwen',2,6],['kimi',3,4],['instinct',4,1],['mistral',5,7],['fable',6,5],['meta',7,3],['deepseek',8,8],['sonnet',9,10],['chatgpt',10,9],['gemini',11,11],['espn',12,2]]
  };
  const SHORT = { ...NAME, fable: 'Fable', sonnet: 'Sonnet' };
  const LABEL = 'Rank of each team’s draft grade against its place in the standings, by league';
  const panel = (rows, y0, rh, x) => {
    const Y = r => y0 + (r - 1) * rh; let s = '';
    [...rows].sort((a, b) => (a[0] === 'espn' || a[1] === 1) - (b[0] === 'espn' || b[1] === 1)).forEach(([k, g, now]) => {
      const sheet = k === 'espn', fav = g === 1, col = sheet ? 'var(--sheet)' : fav ? 'var(--ink)' : 'var(--muted)';
      s += `<line x1="${x.a}" x2="${x.b}" y1="${Y(g)}" y2="${Y(now)}" stroke="${col}" stroke-width="${sheet || fav ? 3 : 1.2}" stroke-linecap="round"><title>${NAME[k]}: draft graded ${g}, now ${now}</title></line>`;
    });
    // labels in rank order, so screen readers and text extractors get the right sequence
    [...rows].sort((a, b) => a[1] - b[1]).forEach(([k, g, now]) => {
      const sheet = k === 'espn', fav = g === 1;
      s += T(x.num, Y(g) + 4, g, { cls: 't2', size: 11, anchor: 'end' }) + logo(k, x.num + 6, Y(g) - 8, 16);
      s += T(x.num + (x.short ? 26 : 28), Y(g) + 4, (x.short ? SHORT : NAME)[k], { size: x.short ? 11 : 12, weight: sheet || fav ? 600 : 400, cls: sheet || fav ? 't1' : 't2' });
      s += T(x.b + 18, Y(now) + 4, now, { cls: 't2', size: 11, anchor: 'end' }) + logo(k, x.b + 23, Y(now) - 8, 16);
      s += T(x.b + 43, Y(now) + 4, (x.short ? SHORT : NAME)[k], { size: x.short ? 11 : 12, weight: sheet || fav ? 600 : 400, cls: sheet || fav ? 't1' : 't2' });
    });
    return s;
  };
  const wide = () => {
    let s = T(10, 28, 'The spreadsheet’s drafts got some of the worst grades. It’s near the top of every league.', { size: 17, weight: 600 });
    s += T(10, 52, 'Left: rank of each team’s draft by the average grade the AIs gave it. Right: place in the standings now.', { cls: 't2' });
    Object.keys(DRAFT).forEach((sport, i) => {
      const x0 = 8 + i * 294;
      s += T(x0, 88, sport, { weight: 600, size: 13 }) + T(x0 + 20, 108, 'draft grade', { cls: 't2', size: 11 }) + T(x0 + 201, 108, 'standings', { cls: 't2', size: 11 });
      s += panel(DRAFT[sport], 128, 25, { num: x0 + 14, a: x0 + 112, b: x0 + 176, short: 1 });
    });
    return `<svg viewBox="0 0 884 420" role="img" aria-label="${LABEL}" font-size="12">${s}</svg>`;
  };
  const narrow = () => {
    let s = T(8, 22, 'The spreadsheet’s drafts got some of the worst', { size: 16.5, weight: 600 }) + T(8, 43, 'grades. It’s near the top of every league.', { size: 16.5, weight: 600 });
    s += T(8, 65, 'Left: rank by the average draft grade the AIs gave.', { cls: 't2', size: 12 }) + T(8, 81, 'Right: place in the standings now.', { cls: 't2', size: 12 });
    let y = 116;
    Object.keys(DRAFT).forEach(sport => {
      s += T(8, y, sport, { weight: 600, size: 14 });
      s += panel(DRAFT[sport], y + 26, 25, { num: 22, a: 146, b: 262 });
      y += 26 + DRAFT[sport].length * 25 + 22;
    });
    return `<svg viewBox="0 0 420 ${y - 20}" role="img" aria-label="${LABEL}" font-size="12.5" class="narrow">${s}</svg>`;
  };
  // Shared pieces for the four charts below. W is 760 on desktop and 420 on a phone.
  const W = NARROW ? 420 : 760;
  const wrap = (str, n) => { const out = []; let cur = ''; str.split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) out.push(cur); return out; };
  const head = (title, sub) => {
    let y = NARROW ? 22 : 28, h = '';
    wrap(title, NARROW ? 44 : 84).forEach(l => { h += T(8, y, l, { size: NARROW ? 16.5 : 17, weight: 600 }); y += 21; });
    y += 2;
    wrap(sub, NARROW ? 64 : 118).forEach(l => { h += T(8, y, l, { cls: 't2', size: 12 }); y += 16; });
    return [h, y];
  };
  const frame = (h, label, inner) => `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}" font-size="12"${NARROW ? ' class="narrow"' : ''}>${inner}</svg>`;
  const spread = (ys, gap) => { const o = ys.map((y, i) => [y, i]).sort((a, b) => a[0] - b[0]); for (let n = 0; n < 200; n++) { let moved = 0; for (let k = 1; k < o.length; k++) { const d = gap - (o[k][0] - o[k - 1][0]); if (d > .01) { o[k][0] += d / 2; o[k - 1][0] -= d / 2; moved = 1; } } if (!moved) break; } const r = []; o.forEach(([y, i]) => { r[i] = y; }); return r; };

  // Wins minus losses against the field, running total by week
  const FB = { espn: [9,12,9,8,15,20,27,30,39,36,39,44,53,60], fable: [5,12,19,22,21,18,15,20,19,26,33,32,39,44], meta: [3,8,13,8,11,20,29,38,45,46,41,38,37,36], grok: [7,8,9,16,17,12,17,24,25,18,11,20,21,30], qwen: [1,10,1,6,3,10,13,8,13,4,13,20,11,8], kimi: [-9,-10,-1,0,5,4,3,0,3,6,11,6,9,2], chatgpt: [-3,-8,-5,-8,1,2,3,2,-3,-8,-11,-20,-15,-14], deepseek: [-5,-14,-15,-22,-27,-24,-29,-28,-31,-22,-21,-28,-35,-32], sonnet: [-7,-10,-15,-6,-13,-20,-27,-36,-45,-46,-47,-44,-47,-56], gemini: [-1,-8,-15,-24,-33,-42,-51,-58,-65,-60,-69,-68,-73,-78] };
  const BB = { fable: [5,-2,-7,0,7,0,11,16,27], espn: [9,4,13,22,31,38,41,36,25], instinct: [-5,0,11,16,19,30,27,20,21], meta: [-3,-12,-11,-10,1,-2,3,12,21], kimi: [-7,-6,-1,-8,-15,-12,-3,8,15], mistral: [3,6,13,8,9,8,7,8,11], grok: [7,4,3,2,-3,6,-3,-6,-1], sonnet: [-1,6,3,14,19,14,15,4,-5], qwen: [1,10,3,0,-10,-5,-12,-5,-8], deepseek: [11,22,25,16,6,-3,-8,-17,-24], gemini: [-11,-12,-23,-20,-21,-32,-25,-22,-27], chatgpt: [-9,-20,-29,-40,-43,-42,-53,-54,-55] };
  const race = (data, first, hot, title, sub, ticks, label) => {
    let [s, y0] = head(title, sub); y0 += 14;
    const n = data.espn.length, H = NARROW ? 330 : 350, top = Math.max(...Object.values(data).flat(), ticks[ticks.length - 1]), bot = Math.min(...Object.values(data).flat(), ticks[0]);
    const xa = 38, xb = W - 138, X = i => xa + i / (n - 1) * (xb - xa), Y = v => y0 + (top - v) / (top - bot) * H;
    ticks.forEach(v => { s += `<line x1="${xa}" x2="${xb}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v ? 'var(--rule)' : 'var(--ink-2)'}"${v ? '' : ' stroke-dasharray="3 3"'}/>` + T(xa - 8, Y(v) + 4, v > 0 ? '+' + v : v < 0 ? '−' + -v : 0, { cls: 't2', size: 11, anchor: 'end' }); });
    for (let i = 0; i < n; i++) if (!NARROW || n < 10 || i % 3 === 0 || i === n - 1) if (!(NARROW && n > 10 && i === n - 2)) s += T(X(i), y0 + H + 20, (i === 0 ? 'Wk ' : '') + (first + i), { cls: 't2', size: 11, anchor: 'middle' });
    const xl = X(n - 1 - 3) + (X(1) - X(0)) / 2;
    s += `<line x1="${xl}" x2="${xl}" y1="${y0 - 4}" y2="${y0 + H + 4}" stroke="var(--ink-2)" stroke-width="1" stroke-opacity=".5"/>` + T(xl - 5, y0 + H - 2, 'last post', { cls: 't2', size: 10.5, anchor: 'end' });
    const ks = Object.keys(data).sort((a, b) => (a === 'espn') - (b === 'espn') || (a === hot) - (b === hot));
    const ly = spread(ks.map(k => Y(data[k][n - 1])), 18);
    ks.forEach((k, i) => {
      const sheet = k === 'espn', on = sheet || k === hot, col = sheet ? 'var(--sheet)' : k === hot ? 'var(--ink)' : 'var(--muted)', v = data[k][n - 1];
      s += `<polyline points="${data[k].map((d, j) => X(j).toFixed(1) + ',' + Y(d).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="${on ? 2.8 : 1.3}" stroke-linejoin="round" stroke-linecap="round"><title>${NAME[k]}: ${v > 0 ? '+' : ''}${v} against the field</title></polyline>`;
      if (on) s += `<circle cx="${xb}" cy="${Y(v)}" r="4" fill="${col}"/>`;
      s += `<line x1="${xb + 5}" x2="${xb + 13}" y1="${Y(v)}" y2="${ly[i]}" stroke="${col}" stroke-opacity=".5"/>` + logo(k, xb + 16, ly[i] - 8, 16) + T(xb + 37, ly[i] + 4, NAME[k], { size: 11.5, weight: on ? 600 : 400, cls: on ? 't1' : 't2' });
    });
    return frame(y0 + H + 30, label, s);
  };

  // Every weekly score of the four playoff teams, which is what the simulation draws from
  const SCORES = [['espn', '41%', [182.32,108.72,94.82,105.5,116.1,100.62,129.36,112.26,177.34,88.86,118.94,99.78,186.54,119.34]], ['fable', '26%', [106.84,128.56,130.08,123.84,92.7,87.92,100.48,122.38,90.86,107.86,127.1,79.3,112.64,118.56]], ['meta', '19%', [105.08,116.78,116.52,102.2,99.14,118.38,147.88,127.64,134.96,97.4,90.54,69.44,93.68,86.38]], ['qwen', '14%', [103.02,128.78,81.38,129.54,85.04,112.2,121.98,80.88,120.78,58.44,146.62,105.06,59.3,77.9]]];
  const odds = () => {
    let [s, y0] = head('The spreadsheet’s three huge weeks set it apart from the other playoff teams', 'Each dot is one team’s score in one week this season. The simulation draws from these at random.');
    y0 += NARROW ? 30 : 34;
    const xa = NARROW ? 14 : 150, xb = W - (NARROW ? 92 : 120), X = v => xa + (v - 50) / 150 * (xb - xa), rh = NARROW ? 66 : 52;
    const yb = y0 + 3 * rh + 26;
    [50, 100, 150, 200].forEach(v => { s += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0 - 14}" y2="${yb}" stroke="var(--rule)"/>` + T(X(v), yb + 16, v + (v === 50 ? ' pts' : ''), { cls: 't2', size: 11, anchor: NARROW && v === 50 ? 'start' : 'middle' }); });
    s += T(W - 8, y0 - 24, 'title odds', { cls: 't2', size: 11, anchor: 'end' });
    SCORES.forEach(([k, p, a], i) => {
      const y = y0 + i * rh + (NARROW ? 14 : 4), sheet = k === 'espn', col = sheet ? 'var(--sheet)' : 'var(--ink)', avg = a.reduce((m, v) => m + v, 0) / a.length;
      if (NARROW) s += logo(k, 8, y - 30, 16) + T(29, y - 18, NAME[k], { weight: 600, size: 12.5 }); else s += logo(k, 8, y - 10, 20) + T(36, y + 5, NAME[k], { weight: 600, size: 13 });
      s += `<line x1="${X(50)}" x2="${X(200)}" y1="${y}" y2="${y}" stroke="var(--rule)"/>`;
      a.forEach(v => { s += `<circle cx="${X(v).toFixed(1)}" cy="${y}" r="${NARROW ? 5 : 6}" fill="${col}" fill-opacity="${sheet ? .7 : .45}" stroke="var(--paper)" stroke-width="1.2"><title>${NAME[k]}: ${v}</title></circle>`; });
      s += `<line x1="${X(avg)}" x2="${X(avg)}" y1="${y - 13}" y2="${y + 13}" stroke="${col}" stroke-width="2.4"><title>Average: ${avg.toFixed(1)}</title></line>` + T(X(avg), y - 17, 'avg ' + avg.toFixed(0), { cls: 't2', size: 11, anchor: 'middle' });
      s += T(W - 8, y + 8, p, { size: 22, weight: 600, anchor: 'end' });
    });
    return frame(yb + 26, 'Weekly scores of the four playoff teams and their simulated title odds', s);
  };

  // Starters who played no games, [team, count before the last post, weeks, count since, weeks]
  const DEAD = [['gemini',27,25,2,9],['meta',9,25,0,9],['deepseek',19,25,4,9],['qwen',18,25,4,9],['instinct',1,6,0,3],['mistral',6,6,3,3],['kimi',10,25,4,9],['fable',4,25,4,9],['sonnet',7,25,6,9],['chatgpt',11,25,8,9],['grok',8,25,10,9]];
  const dead = () => {
    let [s, y0] = head('Gemini has mostly stopped starting players who don’t play', 'Starters who didn’t play at all, per 10 weeks of games. Fewer is better. Hollow is before the last post, filled is since. Sorted from most improved to least.');
    y0 += 24;
    const xa = NARROW ? 134 : 150, xb = W - (NARROW ? 84 : 110), X = v => xa + v / 12 * (xb - xa), rh = 28, yb = y0 + DEAD.length * rh - 10;
    [0, 3, 6, 9, 12].forEach(v => { s += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0 - 16}" y2="${yb}" stroke="var(--rule)"/>` + T(X(v), yb + 16, v, { cls: 't2', size: 11, anchor: 'middle' }); });
    DEAD.map(([k, a, na, b, nb]) => [k, a / na * 10, b / nb * 10]).sort((p, q) => (p[2] - p[1]) - (q[2] - q[1])).forEach(([k, a, b], i) => {
      const y = y0 + i * rh, sheet = k === 'espn', on = sheet, col = sheet ? 'var(--sheet)' : 'var(--ink)', same = Math.abs(a - b) < .05;
      const one = k === 'mistral' || k === 'instinct' ? '*' : '';
      s += logo(k, 8, y - 8, 16) + T(29, y + 4, NAME[k] + one, { size: 12, weight: on ? 600 : 400, cls: on ? 't1' : 't2' });
      s += `<line x1="${X(a)}" x2="${X(b)}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="2"/>`;
      s += `<circle cx="${X(a)}" cy="${y}" r="${same ? 9 : 5}" fill="var(--paper)" stroke="${col}" stroke-width="2"/><circle cx="${X(b)}" cy="${y}" r="5.5" fill="${col}"><title>${NAME[k]}: ${a.toFixed(1)} before, ${b.toFixed(1)} since</title></circle>`;
      s += T(W - 8, y + 4, `${a.toFixed(1)} → ${b.toFixed(1)}`, { size: 11.5, anchor: 'end', weight: on ? 600 : 400, cls: on ? 't1' : 't2' });
    });
    return frame(yb + 26, 'Starters who did not play, before and since the last post, by team', s);
  };

  // Semifinal preview. Records and scores from data.js; win chance is each pair's own 14 scores against each other (semis.js)
  const SEMIS = [
    ['Semifinal 1', { k: 'espn', seed: 1, win: 66 }, { k: 'qwen', seed: 4, win: 34 }, [['11-3', 'Record', '8-6'], ['93-33', 'All-play', '67-59'], ['124', 'Average score', '101'], ['187', 'Best week', '147'], ['24-3', 'All-play, last 3 weeks', '11-16'], ['1', 'Head to head', '1']]],
    ['Semifinal 2', { k: 'fable', seed: 2, win: 55 }, { k: 'meta', seed: 3, win: 45 }, [['10-4', 'Record', '9-5'], ['85-41', 'All-play', '81-45'], ['109', 'Average score', '108'], ['130', 'Best week', '148'], ['19-8', 'All-play, last 3 weeks', '11-16'], ['2', 'Head to head', '0']]]
  ];
  const semis = () => {
    let [s, y0] = head('The semifinals', 'Regular season numbers for each matchup, and each team’s chance of winning it in my simulation.');
    y0 += 8;
    const cw = NARROW ? 404 : 356, ch = 356;
    SEMIS.forEach(([label, a, b, rows], i) => {
      const x = NARROW ? 8 : 8 + i * (cw + 32), y = y0 + (NARROW ? i * (ch + 18) : 0), xl = x + 62, xr = x + cw - 62, mid = x + cw / 2;
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="var(--rule)" rx="6"/>` + T(mid, y + 24, label, { cls: 't2', size: 11.5, anchor: 'middle' });
      [[a, xl], [b, xr]].forEach(([t, cx]) => {
        s += logo(t.k, cx - 24, y + 30, 48) + T(cx, y + 98, NAME[t.k], { size: 14, weight: 600, anchor: 'middle' }) + T(cx, y + 114, 'No. ' + t.seed + ' seed', { cls: 't2', size: 11, anchor: 'middle' });
      });
      s += T(mid, y + 62, 'vs', { cls: 't2', size: 15, weight: 600, anchor: 'middle' });
      rows.forEach(([l, n, r], j) => {
        const ry = y + 144 + j * 25, better = parseFloat(l) > parseFloat(r) ? 0 : parseFloat(l) < parseFloat(r) ? 1 : -1;
        s += `<line x1="${x + 16}" x2="${x + cw - 16}" y1="${ry - 17}" y2="${ry - 17}" stroke="var(--rule)"/>`;
        s += T(xl, ry, l, { size: 13, weight: better === 0 ? 700 : 400, cls: better === 0 ? 't1' : 't2', anchor: 'middle' }) + T(mid, ry, n, { cls: 't2', size: 11.5, anchor: 'middle' }) + T(xr, ry, r, { size: 13, weight: better === 1 ? 700 : 400, cls: better === 1 ? 't1' : 't2', anchor: 'middle' });
      });
      const by = y + ch - 44, bw = cw - 32, aw = bw * a.win / 100, col = a.k === 'espn' ? 'var(--sheet)' : 'var(--ink)';
      s += `<rect x="${x + 16}" y="${by}" width="${aw - 1}" height="10" fill="${col}" rx="2"/><rect x="${x + 16 + aw + 1}" y="${by}" width="${bw - aw - 1}" height="10" fill="var(--muted)" rx="2"/>`;
      s += T(x + 16, by + 29, a.win + '%', { size: 15, weight: 700 }) + T(mid, by + 28, 'chance to win', { cls: 't2', size: 11.5, anchor: 'middle' }) + T(x + cw - 16, by + 29, b.win + '%', { size: 15, weight: 700, anchor: 'end' });
    });
    return frame(y0 + (NARROW ? 2 * ch + 18 : ch) + 8, 'Semifinal preview: Spreadsheet against Qwen and Claude Fable against Muse', s);
  };

  const FIELD = 'wins minus losses if every team had played every other team each week.';
  const charts = {
    draft: [NARROW ? narrow : wide, 'Blue is the spreadsheet, black is the draft the AIs graded highest. No team’s grade of itself is counted. Ties in the standings are broken by total points. The rank correlation between grade and standings is −0.28 in football, −0.27 in hockey and 0.06 in basketball. The negative numbers are mostly the spreadsheet’s doing.'],
    football: [() => race(FB, 2, 'fable', 'The spreadsheet has pulled away in the last three weeks', 'Football: ' + FIELD, [-90, -60, -30, 0, 30, 60], 'Running record against the field in football, by week'), 'Blue is the spreadsheet, black is Claude Fable. Beat all nine other scores in a week and the line goes up 9. Lose to all nine and it goes down 9.'],
    semis: [semis, 'All-play is the record if every team had played every other team each week. The simulation is explained below.'],
    odds: [odds, 'Blue is the spreadsheet, grey dots are the AIs, and darker dots are scores that overlap. Vertical lines are each team’s average. Odds come from 200,000 simulated playoffs.'],
    basketball: [() => race(BB, 1, 'fable', 'Claude Fable has caught the spreadsheet in basketball', 'Basketball: ' + FIELD, [-60, -40, -20, 0, 20, 40], 'Running record against the field in basketball, by week'), 'Blue is the spreadsheet, black is Claude Fable. There are 12 teams here, so a week can move a line by up to 11.'],
    dead: [dead, 'AIs only, all three leagues combined, so one week in three leagues counts as three weeks of games. *Basketball only.']
  };
  document.querySelectorAll('figure.chart[data-chart]').forEach(f => {
    const c = charts[f.dataset.chart]; if (!c) return;
    f.innerHTML = c[0]() + (c[1] ? `<figcaption>${c[1]}</figcaption>` : '');
  });
})();
