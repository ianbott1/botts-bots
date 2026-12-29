// Charts for the football final post. Bracket scores from beat-the-spreadsheet/data.js, Week 16; all-play is Weeks 2 to 15 (the regular season) from the same scores; final odds from blog-notes/football-playoffs/final.js.
(function () {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/charts5\.js.*$/, '') + 'logos/';
  const NAME = { espn: 'Spreadsheet', fable: 'Claude Fable', meta: 'Muse', qwen: 'Qwen', grok: 'Grok', kimi: 'Kimi', chatgpt: 'ChatGPT', deepseek: 'DeepSeek', sonnet: 'Claude Sonnet', gemini: 'Gemini' };
  const FILE = { espn: 'espn', fable: 'anthropic', meta: 'muse', sonnet: 'anthropic' };
  const SEED = { espn: 1, fable: 2, meta: 3, qwen: 4 };
  const NARROW = /[?&]narrow=1/.test(location.search) || window.innerWidth < 640;
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" class="${o.cls || 't1'}" font-size="${o.size || 12}"${o.weight ? ` font-weight="${o.weight}"` : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''}>${s}</text>`;
  const logo = (k, x, y, sz) => `<image href="${BASE}${FILE[k] || k}.png" x="${x}" y="${y}" width="${sz}" height="${sz}" style="clip-path: inset(0 round 4px)"/>`;

  const bracket = () => {
    const g = NARROW
      ? { W: 420, semi: 8, sw: 190, fin: 236, fw: 176, row: 42, top: 104, gap: 46, lg: 22, name: 13, num: 14 }
      : { W: 760, semi: 8, sw: 310, fin: 424, fw: 328, row: 48, top: 104, gap: 50, lg: 28, name: 15, num: 17 };
    const col = k => k === 'espn' ? 'var(--sheet)' : 'var(--ink)';
    const box = (x, y, w, label, rows) => {
      let s = T(x, y - 10, label, { cls: 't2', size: 12 });
      s += `<rect x="${x + .5}" y="${y + .5}" width="${w - 1}" height="${g.row * 2 - 1}" rx="6" fill="none" stroke="var(--rule)"/><line x1="${x}" x2="${x + w}" y1="${y + g.row}" y2="${y + g.row}" stroke="var(--rule)"/>`;
      rows.forEach(([k, val, won], i) => {
        const cy = y + g.row * (i + .5), o = { cls: won ? 't1' : 't2', weight: won ? 600 : 400 };
        s += T(x + 18, cy + 4, SEED[k], { cls: 't2', size: 11, anchor: 'end' }) + logo(k, x + 26, cy - g.lg / 2, g.lg);
        s += T(x + 26 + g.lg + 8, cy + 4.5, NAME[k], { ...o, size: g.name }) + T(x + w - 12, cy + 5, val, { ...o, size: g.num, anchor: 'end' });
      });
      return s;
    };
    const y1 = g.top, y2 = y1 + g.row * 2 + g.gap, yf = (y1 + y2) / 2;
    const link = (k, ya, yb) => { const a = g.semi + g.sw, b = g.fin, m = (a + b) / 2; return `<path d="M${a} ${ya}H${m}V${yb}H${b}" fill="none" stroke="${col(k)}" stroke-width="3" stroke-linejoin="round"/>`; };
    let s = T(8, NARROW ? 22 : 28, 'It’s the spreadsheet against Muse for the title', { size: NARROW ? 16.5 : 17, weight: 600 });
    s += T(8, NARROW ? 44 : 52, NARROW ? 'Fantasy football playoffs, with seeds and scores.' : 'Fantasy football playoffs, with seeds and scores. Percentages are each team’s chance to win the final in my simulation.', { cls: 't2' });
    if (NARROW) s += T(8, 60, 'Percentages are each team’s chance to win the final.', { cls: 't2' });
    s += link('espn', y1 + g.row / 2, yf + g.row / 2) + link('meta', y2 + g.row * 1.5, yf + g.row * 1.5);
    s += box(g.semi, y1, g.sw, 'Semifinal, Week 16', [['espn', '131', 1], ['qwen', '81', 0]]);
    s += box(g.semi, y2, g.sw, 'Semifinal, Week 16', [['fable', '75', 0], ['meta', '95', 1]]);
    s += box(g.fin, yf, g.fw, 'Final, Week 17', [['espn', '67%', 1], ['meta', '33%', 1]]);
    const H = y2 + g.row * 2 + 14;
    return `<svg viewBox="0 0 ${g.W} ${H}" role="img" aria-label="Playoff bracket: the spreadsheet beat Qwen 131 to 81, Muse beat Claude Fable 95 to 75, and the spreadsheet plays Muse in the final"${NARROW ? ' class="narrow"' : ''}>${s}</svg>`;
  };
  // [team, all-play wins, all-play losses, actual record], regular season
  const ALLPLAY = [
    ['espn', 93, 33, '11-3'],
    ['fable', 85, 41, '10-4'],
    ['meta', 81, 45, '9-5'],
    ['grok', 78, 48, '7-7'],
    ['qwen', 67, 59, '8-6'],
    ['kimi', 64, 62, '7-7'],
    ['chatgpt', 56, 70, '5-9'],
    ['deepseek', 47, 79, '5-9'],
    ['sonnet', 35, 91, '3-11'],
    ['gemini', 24, 102, '5-9']
  ];
  const allplay = () => {
    const W = NARROW ? 420 : 760, rh = NARROW ? 31 : 32, bx = NARROW ? 146 : 176, bw = NARROW ? 142 : 400, xa = NARROW ? 350 : 660, xr = W - 8;
    let y = NARROW ? 22 : 28, s = '';
    (NARROW ? ['By all-play record, Grok would have made the', 'playoffs instead of Qwen'] : ['By all-play record, Grok would have made the playoffs instead of Qwen']).forEach(l => { s += T(8, y, l, { size: NARROW ? 16.5 : 17, weight: 600 }); y += 21; });
    (NARROW ? ['Regular season record if every team had played', 'every other team each week, next to its actual record.'] : ['Regular season record if every team had played every other team each week, next to its actual record.']).forEach(l => { y += 2; s += T(8, y, l, { cls: 't2' }); y += 14; });
    y += 14;
    s += T(xa, y, 'All-play', { cls: 't2', size: 11.5, anchor: 'end' }) + T(xr, y, 'Actual', { cls: 't2', size: 11.5, anchor: 'end' });
    y += 10;
    ALLPLAY.forEach(([k, w, l, rec], i) => {
      const cy = y + rh * (i + .5), sheet = k === 'espn', b = sheet || k === 'grok' || k === 'qwen';
      const o = { size: 13, weight: b ? 600 : 400, cls: b ? 't1' : 't2' };
      s += logo(k, 8, cy - 10, 20) + T(36, cy + 4.5, NAME[k], o);
      s += `<rect x="${bx}" y="${cy - 8}" width="${(bw * w / 126).toFixed(1)}" height="16" rx="3" fill="${sheet ? 'var(--sheet)' : SEED[k] ? 'var(--ink)' : 'var(--muted)'}"/>`;
      s += T(xa, cy + 4.5, w + '-' + l, { ...o, anchor: 'end' }) + T(xr, cy + 4.5, rec, { ...o, anchor: 'end' });
    });
    return `<svg viewBox="0 0 ${W} ${y + rh * ALLPLAY.length + 8}" role="img" aria-label="All-play and actual regular season records for the ten football teams. Grok ranks fourth on all-play at 78-48 but went 7-7 and missed the playoffs."${NARROW ? ' class="narrow"' : ''}>${s}</svg>`;
  };
  const CHARTS = { bracket: [bracket, ''], allplay: [allplay, 'Blue is the spreadsheet, black is the other three playoff teams, and grey is the teams that missed the playoffs.'] };
  document.querySelectorAll('figure[data-chart]').forEach(f => { const c = CHARTS[f.dataset.chart]; if (c) f.innerHTML = c[0]() + (c[1] ? `<figcaption>${c[1]}</figcaption>` : ''); });
})();
