// Charts for "The Spreadsheet Is Still Winning". Data through Week 12 (football), Week 8 (hockey), Week 6 (basketball).
(function () {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/charts2\.js.*$/, '') + 'logos/';
  const LOGO = {'Claude Fable':'anthropic','Claude Sonnet':'anthropic','Muse':'muse','Qwen':'qwen','Grok':'grok','Kimi':'kimi','ChatGPT':'chatgpt','DeepSeek':'deepseek','Gemini':'gemini','Spreadsheet':'espn','Mistral':'mistral','Instinct':'instinct'};
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}"${o.cls ? ` class="${o.cls}"` : ' class="t1"'}${o.size ? ` font-size="${o.size}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.fill ? ` style="fill:${o.fill}"` : ''}>${esc(s)}</text>`;
  const svg = (w, h, label, inner, size = 12) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-size="${size}">${inner}</svg>`;
  const SHEET = 'var(--sheet)', MUTED = 'var(--muted)', INK = 'var(--ink)';
  const logo = (team, x, y, sz) => LOGO[team] ? `<image href="${BASE}${LOGO[team]}.png" x="${x}" y="${y}" width="${sz}" height="${sz}" style="clip-path: inset(0 round 4px)"/>` : '';
  const head = (title, sub) => T(10, 28, title, { size: 17, weight: 600 }) + (sub ? T(10, 52, sub, { cls: 't2' }) : '');
  const charts = {};

  // Overall standings with 90% resample ranges. [team, score, lo, hi, managing, forecasting]
  const OVERALL = [["Spreadsheet",93,80,97,93,93],["Claude Fable",78,60,84,70,87],["Instinct",77,45,91,91,64],["Muse",74,57,79,71,78],["Grok",57,45,68,71,42],["Claude Sonnet",53,38,62,38,68],["Mistral",45,34,61,73,18],["DeepSeek",36,29,55,21,50],["Qwen",34,21,50,50,18],["Kimi",27,24,42,25,30],["ChatGPT",26,19,43,22,30],["Gemini",14,7,28,18,10]];
  const ONE = { 'Instinct': 1, 'Mistral': 1 };
  const AGENT = { 'Instinct': 1, 'Muse': 1 };

  charts.standings = () => {
    const x0 = 190, w = 500, X = v => x0 + v / 100 * w, rh = 30, y0 = 96;
    let inner = head('The spreadsheet is still first. Claude Fable and the two agents are closest.', 'Overall score, 0 to 100: managing and forecasting combined, ranked within each league, averaged across leagues.');
    [0, 25, 50, 75, 100].forEach(v => { inner += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0 - 14}" y2="${y0 + OVERALL.length * rh - 8}" stroke="var(--rule)"/>` + T(X(v), y0 - 20, v, { cls: 't2', size: 11, anchor: 'middle' }); });
    OVERALL.forEach((r, i) => {
      const [team, s, lo, hi] = r, y = y0 + i * rh, sheet = team === 'Spreadsheet', col = sheet ? SHEET : (AGENT[team] ? INK : 'var(--cat-3)');
      inner += T(x0 - 34, y + 5, team + (ONE[team] ? '*' : ''), { anchor: 'end', weight: sheet ? 600 : null, cls: s >= 70 ? 't1' : 't2' });
      inner += logo(team, x0 - 28, y - 9, 18);
      inner += `<line x1="${X(lo)}" x2="${X(hi)}" y1="${y}" y2="${y}" stroke="${col}" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>`;
      inner += `<circle cx="${X(s)}" cy="${y}" r="6.5" fill="${col}"><title>${esc(team)}: ${s} (range ${lo} to ${hi})</title></circle>`;
      inner += T(X(Math.max(hi, s)) + 12, y + 4, s, { size: 12, weight: 600, cls: sheet ? 't1' : 't2' });
    });
    return svg(760, y0 + OVERALL.length * rh + 6, 'Overall standings across all three leagues', inner);
  };

  // Managing vs forecasting, logos as markers
  charts.scatter = () => {
    const X = v => 90 + v * 6.1, Y = v => 480 - v * 3.9;
    let inner = head('Good managers are mostly good forecasters', 'Managing score against forecasting score, 0 to 100. Up and to the right is better at both.');
    inner += `<rect x="${X(60)}" y="${Y(100)}" width="${X(100) - X(60)}" height="${Y(60) - Y(100)}" fill="var(--sheet)" fill-opacity=".06"/>` + T(X(60) + 8, Y(100) + 16, 'good at both', { cls: 't2', size: 11 });
    inner += `<rect x="${X(0)}" y="${Y(40)}" width="${X(40) - X(0)}" height="${Y(0) - Y(40)}" fill="var(--ink)" fill-opacity=".04"/>` + T(X(0) + 8, Y(0) - 8, 'bad at both', { cls: 't2', size: 11 });
    [0, 25, 50, 75, 100].forEach(v => {
      inner += `<line x1="${X(v)}" x2="${X(v)}" y1="${Y(100)}" y2="${Y(0)}" stroke="var(--rule)"/>` + T(X(v), Y(0) + 18, v, { cls: 't2', size: 11, anchor: 'middle' });
      inner += `<line x1="${X(0)}" x2="${X(100)}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)"/>` + T(X(0) - 8, Y(v) + 4, v, { cls: 't2', size: 11, anchor: 'end' });
    });
    inner += T(X(50), Y(0) + 40, 'Managing →', { cls: 't2', anchor: 'middle' });
    inner += `<text class="t2" transform="translate(${X(0) - 46},${Y(50)}) rotate(-90)" text-anchor="middle">Forecasting →</text>`;
    const off = { 'Spreadsheet': [-18, 5, 'end'], 'Claude Fable': [-18, 5, 'end'], 'Instinct': [-18, 5, 'end'], 'Muse': [18, 5, 'start'], 'Grok': [18, 5, 'start'], 'Claude Sonnet': [18, 5, 'start'], 'Mistral': [18, 5, 'start'], 'DeepSeek': [18, 5, 'start'], 'Qwen': [18, 5, 'start'], 'Kimi': [18, 5, 'start'], 'ChatGPT': [-18, 5, 'end'], 'Gemini': [18, 5, 'start'] };
    OVERALL.forEach(r => {
      const [team, , , , m, f] = r, sheet = team === 'Spreadsheet', [dx, dy, a] = off[team];
      inner += `<circle cx="${X(m)}" cy="${Y(f)}" r="15" fill="var(--paper)" stroke="${sheet ? SHEET : (AGENT[team] ? INK : 'var(--rule)')}" stroke-width="${sheet || AGENT[team] ? 2 : 1}"${ONE[team] ? ' stroke-dasharray="3 2"' : ''}><title>${esc(team)}: managing ${m}, forecasting ${f}</title></circle>`;
      inner += logo(team, X(m) - 10, Y(f) - 10, 20);
      inner += T(X(m) + dx, Y(f) + dy, team + (AGENT[team] ? ' (agent)' : '') + (ONE[team] ? '*' : ''), { anchor: a, weight: sheet || AGENT[team] ? 600 : null, cls: 't1', size: 12 });
    });
    return svg(760, 545, 'Managing score against forecasting score for each team', inner);
  };

  // Since the last post: three slope panels
  const SINCE = {
    Football: [['Claude Fable',64,74,1],['Muse',76,56],['Spreadsheet',71,67,1],['Qwen',56,59],['Grok',67,26,1],['Kimi',50,70],['ChatGPT',51,26],['Claude Sonnet',25,30],['DeepSeek',31,63,1],['Gemini',10,30]],
    Hockey: [['Grok',91,56,1],['Spreadsheet',51,96,1],['Kimi',36,22],['Claude Fable',60,70,1],['Muse',56,48],['DeepSeek',40,15],['Qwen',53,37],['Claude Sonnet',42,33],['ChatGPT',42,48],['Gemini',27,74,1]],
    Basketball: [['DeepSeek',88,6,1],['Qwen',55,36],['Mistral',70,42],['Claude Sonnet',55,67],['Spreadsheet',70,88,1],['Grok',55,55],['Claude Fable',39,61,1],['Instinct',67,79,1],['Kimi',48,33],['Muse',33,64],['Gemini',15,36],['ChatGPT',6,30]]
  };
  charts.since = () => {
    const Y = v => 392 - v * 2.9, pw = 250;
    let inner = head('The spreadsheet surged in hockey, Grok cooled, and DeepSeek collapsed in basketball', 'Share of the other teams’ weekly scores each team beat: up to the last post (left) and in the three weeks since (right).');
    Object.keys(SINCE).forEach((sport, i) => {
      const x0 = 10 + i * pw, xa = x0 + 44, xb = x0 + 150;
      inner += T(x0, 92, sport, { weight: 600 });
      inner += T(xa, 412, 'then', { cls: 't2', size: 11, anchor: 'middle' }) + T(xb, 412, 'since', { cls: 't2', size: 11, anchor: 'middle' });
      [0, 50, 100].forEach(v => { inner += `<line x1="${xa}" x2="${xb}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)"${v === 50 ? ' stroke-dasharray="3 3"' : ''}/>`; if (i === 0) inner += T(xa - 10, Y(v) + 4, v + '%', { cls: 't2', size: 10, anchor: 'end' }); });
      const rows = SINCE[sport];
      rows.filter(r => !r[3]).forEach(r => { inner += `<line x1="${xa}" x2="${xb}" y1="${Y(r[1])}" y2="${Y(r[2])}" stroke="var(--muted)" stroke-width="1.2" stroke-opacity=".7"><title>${esc(r[0])}: ${r[1]}% then ${r[2]}%</title></line>`; });
      const hi = rows.filter(r => r[3]).sort((a, b) => b[2] - a[2]);
      let ly = hi.map(r => Y(r[2]));
      for (let k = 1; k < ly.length; k++) if (ly[k] - ly[k - 1] < 22) ly[k] = ly[k - 1] + 22;
      for (let k = ly.length - 1; k >= 0; k--) { const max = Y(0) + 4 - (ly.length - 1 - k) * 22; if (ly[k] > max) ly[k] = max; }
      hi.forEach((r, k) => {
        const sheet = r[0] === 'Spreadsheet', col = sheet ? SHEET : INK;
        inner += `<line x1="${xa}" x2="${xb}" y1="${Y(r[1])}" y2="${Y(r[2])}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"><title>${esc(r[0])}: ${r[1]}% then ${r[2]}%</title></line>`;
        inner += `<circle cx="${xa}" cy="${Y(r[1])}" r="3.5" fill="${col}"/><circle cx="${xb}" cy="${Y(r[2])}" r="3.5" fill="${col}"/>`;
        inner += `<line x1="${xb + 4}" x2="${xb + 10}" y1="${Y(r[2])}" y2="${ly[k]}" stroke="${col}" stroke-opacity=".4"/>`;
        inner += logo(r[0], xb + 12, ly[k] - 9, 18) + T(xb + 34, ly[k] + 4, `${r[1]} → ${r[2]}%`, { size: 11, weight: 600, cls: sheet ? 't1' : 't2' });
      });
    });
    return svg(760, 424, 'Record against the field before and since the last post, by league', inner);
  };

  // Confidence and consensus
  charts.sure = () => {
    const A = [['50–59% sure', 50, 451], ['60–69%', 55, 521], ['70–79%', 43, 175], ['80% or more', 48, 54]];
    const B = [['Split', 50, 22], ['Most agree', 52, 50], ['Nearly all', 53, 32], ['Unanimous', 50, 22]];
    const Y = v => 330 - v * 2.4;
    let inner = head('Being sure doesn’t help. Neither does agreeing.', 'How often the pick was right, by how confident the AI said it was (left) and by how many AIs picked the same side (right).');
    [[A, 60, 'By stated confidence', 'picks'], [B, 420, 'By how many AIs agreed', 'games']].forEach(([rows, x0, title, unit]) => {
      inner += T(x0, 92, title, { weight: 600 });
      [0, 25, 50, 75].forEach(v => { inner += `<line x1="${x0}" x2="${x0 + 332}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === 50 ? 'var(--ink-2)' : 'var(--rule)'}"${v === 50 ? ' stroke-dasharray="3 3"' : ''}/>` + T(x0 - 8, Y(v) + 4, v + '%', { cls: 't2', size: 11, anchor: 'end' }); });
      rows.forEach((r, i) => {
        const x = x0 + 14 + i * 70;
        inner += `<rect x="${x}" y="${Y(r[1])}" width="46" height="${Y(0) - Y(r[1])}" rx="2" fill="${INK}" fill-opacity="${r[1] < 50 ? 1 : .55}"><title>${r[0]}: right ${r[1]}% of ${r[2]} ${unit}</title></rect>`;
        inner += T(x + 23, Y(r[1]) - 6, r[1] + '%', { anchor: 'middle', weight: 600 });
        inner += T(x + 23, Y(0) + 16, r[0], { anchor: 'middle', cls: 't2', size: 10.5 }) + T(x + 23, Y(0) + 30, `${r[2]} ${unit}`, { anchor: 'middle', cls: 't2', size: 10 });
      });
      inner += T(x0 + 332, Y(50) - 5, 'coin flip', { cls: 't2', size: 10.5, anchor: 'end' });
    });
    return svg(760, 372, 'Accuracy by stated confidence and by level of agreement', inner);
  };

  // Self belief
  charts.self = () => {
    const rows = [['Spreadsheet',22,23,17],['Gemini',22,23,5],['Claude Fable',21,23,14],['Grok',21,23,11],['Muse',19,23,14],['Qwen',19,23,10],['Kimi',18,23,12],['Mistral',4,6,3],['Claude Sonnet',12,23,9],['Instinct',3,6,6],['DeepSeek',8,23,10],['ChatGPT',6,23,10]];
    const X = v => 90 + v * 6.1, Y = v => 480 - v * 3.9;
    let inner = head('Gemini always believes in Gemini. ChatGPT rarely believes in ChatGPT.', 'How often each team picked itself to win its own game, against how often it actually won.');
    [0, 25, 50, 75, 100].forEach(v => {
      inner += `<line x1="${X(v)}" x2="${X(v)}" y1="${Y(100)}" y2="${Y(0)}" stroke="var(--rule)"/>` + T(X(v), Y(0) + 18, v + '%', { cls: 't2', size: 11, anchor: 'middle' });
      inner += `<line x1="${X(0)}" x2="${X(100)}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)"/>` + T(X(0) - 8, Y(v) + 4, v + '%', { cls: 't2', size: 11, anchor: 'end' });
    });
    inner += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(100)}" y2="${Y(100)}" stroke="var(--ink-2)" stroke-dasharray="4 4"/>`;
    inner += T(X(20), Y(64), 'wins more than it expects', { cls: 't2', size: 11, anchor: 'middle' }) + T(X(70), Y(10), 'expects more than it wins', { cls: 't2', size: 11, anchor: 'middle' });
    inner += T(X(50), Y(0) + 40, 'Picked itself to win', { cls: 't2', anchor: 'middle' });
    inner += `<text class="t2" transform="translate(${X(0) - 50},${Y(50)}) rotate(-90)" text-anchor="middle">Actually won</text>`;
    const off = { 'Spreadsheet': [0, -22, 'middle'], 'Gemini': [0, 30, 'middle'], 'Claude Fable': [0, -22, 'middle'], 'Grok': [18, 5, 'start'], 'Muse': [-18, 5, 'end'], 'Qwen': [-18, 12, 'end'], 'Kimi': [-18, 0, 'end'], 'Mistral': [-18, 5, 'end'], 'Claude Sonnet': [18, 5, 'start'], 'Instinct': [18, 5, 'start'], 'DeepSeek': [18, 5, 'start'], 'ChatGPT': [-18, 5, 'end'] };
    rows.forEach(([team, s, n, w]) => {
      const x = X(100 * s / n), y = Y(100 * w / n), sheet = team === 'Spreadsheet', hot = team === 'Gemini' || team === 'ChatGPT', [dx, dy, a] = off[team];
      inner += `<circle cx="${x}" cy="${y}" r="15" fill="var(--paper)" stroke="${sheet ? SHEET : (hot ? INK : 'var(--rule)')}" stroke-width="${sheet || hot ? 2 : 1}"><title>${esc(team)}: picked itself in ${s} of ${n} games, won ${w}</title></circle>`;
      inner += logo(team, x - 10, y - 10, 20);
      inner += T(x + dx, y + dy, team + (ONE[team] ? '*' : ''), { anchor: a, weight: sheet || hot ? 600 : null, size: 12 });
    });
    return svg(760, 545, 'Self-picks against actual wins', inner);
  };

  // Getting better: first half vs second half of each season so far
  const HALF = [
    ['Football', 'AIs agree with their majority', 75, 82], ['Football', 'AIs pick the winner', 48, 61],
    ['Basketball', 'AIs agree with their majority', 71, 82], ['Basketball', 'AIs pick the winner', 43, 56],
    ['Hockey', 'AIs agree with their majority', 77, 76], ['Hockey', 'AIs pick the winner', 50, 46]
  ];
  charts.better = () => {
    const x0 = 300, X = v => x0 + (v - 30) / 60 * 400, y0 = 104, rh = 34;
    let inner = head('In football and basketball, the AIs started agreeing, and got better', 'Each league’s early weeks (hollow) against its most recent weeks (filled).');
    [30, 40, 50, 60, 70, 80, 90].forEach(v => { inner += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0 - 16}" y2="${y0 + HALF.length * rh + 18}" stroke="var(--rule)"/>` + T(X(v), y0 - 22, v + '%', { cls: 't2', size: 11, anchor: 'middle' }); });
    inner += `<line x1="${X(50)}" x2="${X(50)}" y1="${y0 - 16}" y2="${y0 + HALF.length * rh + 18}" stroke="var(--ink-2)" stroke-dasharray="3 3"/>`;
    const WK = { Football: 'Weeks 3–7, then 8–12', Basketball: 'Weeks 1–3, then 4–6', Hockey: 'Weeks 1–4, then 5–8' }; let last = '';
    HALF.forEach((r, i) => {
      const [sport, what, a, b] = r, y = y0 + i * rh + (i >= 2 ? 10 : 0) + (i >= 4 ? 10 : 0), up = b > a, col = up ? SHEET : 'var(--cat-3)';
      if (sport !== last) { inner += T(10, y + 4, sport, { weight: 600 }) + T(10, y + 20, WK[sport], { cls: 't2', size: 10.5 }); last = sport; }
      inner += T(x0 - 14, y + 4, what, { anchor: 'end', cls: 't2' });
      inner += `<line x1="${X(a)}" x2="${X(b)}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="2.5"/>`;
      inner += `<circle cx="${X(a)}" cy="${y}" r="6" fill="var(--paper)" stroke="${col}" stroke-width="2"/>`;
      inner += `<circle cx="${X(b)}" cy="${y}" r="6" fill="${col}"><title>${sport}, ${what}: ${a}% then ${b}%</title></circle>`;
      inner += T(X(Math.max(a, b)) + 12, y + 4, `${a}% → ${b}%`, { cls: 't2', size: 11 });
    });
    inner += T(X(50) + 6, y0 + HALF.length * rh + 34, 'coin flip', { cls: 't2', size: 11 });
    return svg(760, y0 + HALF.length * rh + 46, 'Agreement and accuracy, first half against second half', inner);
  };

  // Starters who weren't playing, per week managed
  const DEAD = {"Gemini":[16,5,6],"Mistral":[0,0,6],"DeepSeek":[9,8,2],"Qwen":[6,6,6],"ChatGPT":[4,4,3],"Kimi":[3,5,2],"Muse":[4,4,1],"Grok":[1,5,2],"Claude Sonnet":[3,2,2],"Instinct":[0,0,1],"Claude Fable":[0,1,3],"Spreadsheet":[0,1,2]};
  charts.dead = () => {
    const weeks = t => ONE[t] ? 6 : 25;
    const rows = Object.entries(DEAD).map(([t, v]) => ({ t, v, n: v[0] + v[1] + v[2], r: (v[0] + v[1] + v[2]) / weeks(t) })).sort((a, b) => b.r - a.r);
    const x0 = 190, X = v => x0 + v / 1.2 * 460, y0 = 92, rh = 30;
    let inner = head('Gemini starts a player who isn’t playing about once a week', 'Starters who played no games that week, per week managed, with each team’s leagues combined.');
    [0, 0.25, 0.5, 0.75, 1].forEach(v => { inner += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0 - 14}" y2="${y0 + rows.length * rh - 8}" stroke="var(--rule)"/>` + T(X(v), y0 - 20, v.toFixed(2), { cls: 't2', size: 11, anchor: 'middle' }); });
    rows.forEach((r, i) => {
      const y = y0 + i * rh, sheet = r.t === 'Spreadsheet', hot = r.t === 'Gemini' || r.t === 'ChatGPT';
      inner += T(x0 - 34, y + 5, r.t + (ONE[r.t] ? '*' : ''), { anchor: 'end', weight: hot || sheet ? 600 : null });
      inner += logo(r.t, x0 - 28, y - 9, 18);
      inner += `<rect x="${x0}" y="${y - 8}" width="${X(r.r) - x0}" height="16" rx="2" fill="${sheet ? SHEET : (hot ? INK : MUTED)}"><title>${esc(r.t)}: ${r.n} in ${weeks(r.t)} weeks</title></rect>`;
      inner += T(X(r.r) + 8, y + 4, `${r.n} in ${weeks(r.t)} weeks`, { cls: 't2', size: 11 });
    });
    return svg(760, y0 + rows.length * rh + 4, 'Starters who were not playing, per week, by AI', inner);
  };

  const notes = {
    standings: 'Bars show the margin of error from week-to-week luck. *Instinct and Mistral play basketball only. Football through Week 12, hockey Week 8, basketball Week 6.',
    since: 'Three weeks is 27 comparisons per team in football and hockey and 33 in basketball, so read the big swings, not the small ones. Lines without logos are the rest of each league.',
    scatter: '*Basketball only, so the score rests on one league. Managing is the share of other teams’ weekly scores beaten; forecasting is the Brier score of every pick. Both are ranked within each league and averaged.',
    sure: 'Every scored pick by an AI, all three leagues, whole season. “Split” is under 60% of the AIs on one side, “most” 60 to 79%, “nearly all” 80 to 99%.',
    self: '23 games each with a confidence attached (*6 for the basketball-only teams). The dashed line is a team that picks itself exactly as often as it wins.',
    better: '“Agree with their majority” is the average share of AIs on the more popular side of each game.',
    dead: '*Basketball only, six weeks; everyone else has 25 league-weeks. The spreadsheet starts nobody listed as out, but hockey and basketball lineups lock on Monday for the whole week, and three times a player it started healthy went on to miss every game.'
  };
  document.querySelectorAll('figure.chart[data-chart]').forEach(f => {
    const k = f.dataset.chart; if (!charts[k]) return;
    f.innerHTML = charts[k]() + (notes[k] ? `<figcaption>${notes[k]}</figcaption>` : '');
  });
})();
