/* 台灣 16 張麻將規則引擎
   牌編號：0-8 萬、9-17 筒、18-26 條、27-30 東南西北、31 中 32 發 33 白、34-41 春夏秋冬梅蘭竹菊 */
const MJ = (() => {
  const NUM = '一二三四五六七八九', WIND = '東南西北', FLO = '春夏秋冬梅蘭竹菊';
  const HNAME = ['東風', '南風', '西風', '北風', '紅中', '青發', '白板'];
  const name = t => t < 27 ? NUM[t % 9] + '萬筒條'[t / 9 | 0] : t < 34 ? HNAME[t - 27] : FLO[t - 34];
  const isNum = t => t < 27, isFlower = t => t >= 34;
  const count = a => { const c = Array(34).fill(0); a.forEach(t => c[t]++); return c; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newWall = () => shuffle([...Array(136).keys()].map(i => i >> 2).concat([...Array(8).keys()].map(i => 34 + i)));

  /* ---- 還差幾步聽牌（-1 = 已胡，0 = 聽牌） ---- */
  const memo = new Map();
  // 回傳 [沒取對子, 有取對子]，各為「湊成 m 組時，最多還有幾個搭子」，-9 表示做不到
  function suit(c, i, honor) {
    while (i < c.length && !c[i]) i++;
    if (i === c.length) return [[0, -9, -9, -9, -9, -9], [-9, -9, -9, -9, -9, -9]];
    const key = (honor ? 'h' : 'n') + i + ':' + c.slice(i).join('');
    if (memo.has(key)) return memo.get(key);
    const best = [Array(6).fill(-9), Array(6).fill(-9)];
    const use = (idx, dm, dt, dp) => {
      idx.forEach(k => c[k]--);
      const r = suit(c, i, honor);
      idx.forEach(k => c[k]++);
      for (let p = 0; p + dp < 2; p++) for (let m = 0; m + dm < 6; m++)
        if (r[p][m] >= 0) best[p + dp][m + dm] = Math.max(best[p + dp][m + dm], r[p][m] + dt);
    };
    if (c[i] >= 3) use([i, i, i], 1, 0, 0);
    if (c[i] >= 2) { use([i, i], 0, 0, 1); use([i, i], 0, 1, 0); }
    if (!honor) {
      if (c[i + 1] && c[i + 2]) use([i, i + 1, i + 2], 1, 0, 0);
      if (c[i + 1]) use([i, i + 1], 0, 1, 0);
      if (c[i + 2]) use([i, i + 2], 0, 1, 0);
    }
    use([i], 0, 0, 0);
    memo.set(key, best);
    return best;
  }
  function shanten(c, melds = 0) {
    const need = 5 - melds;
    let dp = [[0, -9, -9, -9, -9, -9], Array(6).fill(-9)];
    for (const [a, b] of [[0, 9], [9, 18], [18, 27], [27, 34]]) {
      const r = suit(c.slice(a, b), 0, a === 27), n = [Array(6).fill(-9), Array(6).fill(-9)];
      for (let p = 0; p < 2; p++) for (let q = 0; p + q < 2; q++) for (let m = 0; m < 6; m++) if (dp[p][m] >= 0)
        for (let k = 0; m + k < 6; k++) if (r[q][k] >= 0) n[p + q][m + k] = Math.max(n[p + q][m + k], dp[p][m] + r[q][k]);
      dp = n;
    }
    let s = 99;
    for (let p = 0; p < 2; p++) for (let m = 0; m <= need; m++) if (dp[p][m] >= 0)
      s = Math.min(s, 2 * (need - m) - Math.min(dp[p][m], need - m) - p);
    return s;
  }
  // 能讓手牌前進的牌；left[t] = 還沒看到的張數
  function improves(c, melds, left) {
    const s = shanten(c, melds), out = [];
    for (let t = 0; t < 34; t++) if (c[t] < 4) {
      // 完全搭不上的牌不必算
      if (!c[t] && !(isNum(t) && [-2, -1, 1, 2].some(d => t + d >= 0 && t + d < 27 && ((t + d) / 9 | 0) === (t / 9 | 0) && c[t + d])) && s > 0) continue;
      c[t]++; if (shanten(c, melds) < s) out.push(t); c[t]--;
    }
    return { s, tiles: out, n: out.reduce((a, t) => a + (left ? Math.max(0, left[t]) : 4 - c[t]), 0) };
  }
  function waits(c, melds) {
    if (shanten(c, melds) !== 0) return [];
    const w = [];
    for (let t = 0; t < 34; t++) if (c[t] < 4) { c[t]++; if (shanten(c, melds) === -1) w.push(t); c[t]--; }
    return w;
  }
  const isWin = (c, melds) => shanten(c, melds) === -1;

  /* ---- 建議打哪張：先看最快聽牌，再看進張多寡 ---- */
  function rankDiscards(c, melds, left, keep = []) {
    const list = [];
    for (let t = 0; t < 34; t++) if (c[t]) { c[t]--; list.push({ t, s: shanten(c, melds) }); c[t]++; }
    const min = Math.min(...list.map(x => x.s));
    const good = list.filter(x => x.s === min);
    good.forEach(x => {
      c[x.t]--; const r = improves(c, melds, left); c[x.t]++;
      x.n = r.n; x.tiles = r.tiles;
      const near = isNum(x.t) ? [-2, -1, 1, 2].filter(d => { const k = x.t + d; return k >= 0 && k < 27 && (k / 9 | 0) === (x.t / 9 | 0) && c[k]; }).length : 0;
      x.near = near;
      // 同分時：先丟沒用的字牌，再丟邊張
      x.v = x.n * 10 - (isNum(x.t) ? (Math.abs(x.t % 9 - 4) < 3 ? 3 : 1) : (keep.includes(x.t) ? 2 : 0)) - near;
    });
    good.sort((a, b) => b.v - a.v);
    return good;
  }

  /* ---- 可以吃的組合：回傳要從手上拿出的兩張 ---- */
  function chiSets(c, t) {
    if (!isNum(t)) return [];
    const r = t % 9, o = [];
    if (r >= 2 && c[t - 2] && c[t - 1]) o.push([t - 2, t - 1]);
    if (r >= 1 && r <= 7 && c[t - 1] && c[t + 1]) o.push([t - 1, t + 1]);
    if (r <= 6 && c[t + 1] && c[t + 2]) o.push([t + 1, t + 2]);
    return o;
  }

  /* ---- 把手牌拆成面子＋眼 ---- */
  function splits(c, need) {
    const out = [];
    const go = (i, sets, pair) => {
      while (i < 34 && !c[i]) i++;
      if (i === 34) { if (pair !== null && sets.length === need) out.push({ pair, sets: sets.slice() }); return; }
      if (pair === null && c[i] >= 2) { c[i] -= 2; go(i, sets, i); c[i] += 2; }
      if (c[i] >= 3) { c[i] -= 3; sets.push({ k: 'p', t: i }); go(i, sets, pair); sets.pop(); c[i] += 3; }
      if (isNum(i) && i % 9 < 7 && c[i + 1] && c[i + 2]) {
        c[i]--; c[i + 1]--; c[i + 2]--; sets.push({ k: 'c', t: i }); go(i, sets, pair); sets.pop(); c[i]++; c[i + 1]++; c[i + 2]++;
      }
    };
    go(0, [], null);
    return out;
  }

  /* ---- 算台 ----
     x: {hand(含胡的那張), melds, flowers, win, self, seat(0-3), round(0-3), kong, rob, last} 不含莊家台 */
  function score(x) {
    const c = count(x.hand), need = 5 - x.melds.length;
    const c16 = c.slice(); c16[x.win]--;
    const w = waits(c16, x.melds.length);
    let best = null;
    for (const d of splits(c, need)) {
      const r = scoreSplit(x, d, w);
      if (!best || r.total > best.total) best = r;
    }
    return best;
  }
  function scoreSplit(x, d, w) {
    const L = [], add = (n, tai, why) => L.push({ n, tai, why });
    const open = x.melds.filter(m => m.k !== 'ankan');
    const pungT = d.sets.filter(s => s.k === 'p').map(s => s.t).concat(x.melds.filter(m => m.k !== 'chi').map(m => m.t));
    const allChow = !pungT.length, has = t => pungT.includes(t);
    const all = x.hand.concat(...x.melds.map(m => m.tiles));
    // 胡牌方式
    if (!open.length && x.self) add('門清一摸三', 3, '沒有吃碰，又自己摸到');
    else if (!open.length) add('門清', 1, '沒有吃、碰、明槓');
    else if (x.self) add('自摸', 1, '自己摸到胡的那張');
    const allOpen = open.length === 5;
    if (allOpen && !x.self) add('全求人', 2, '五組都是吃碰槓來的，最後一張也靠別人（單吊算在裡面）');
    if (allOpen && x.self) add('半求人', 2, '五組都是吃碰來的，最後一張自己摸到（單吊算在裡面）');
    if (w.length === 1 && !allOpen) {
      const cs = d.sets.filter(s => s.k === 'c' && x.win >= s.t && x.win <= s.t + 2);
      if (d.pair === x.win) add('單吊', 1, '只等一張來湊成眼');
      else if (cs.some(s => x.win === s.t + 1)) add('中洞', 1, '只等中間那一張');
      else if (cs.length) add('邊張', 1, '一二等三，或八九等七，只有一種');
      else add('獨聽', 1, '只等一種牌');
    }
    if (x.kong && x.self) add('槓上開花', 1, '槓完補牌剛好胡');
    if (x.rob) add('搶槓', 1, '別人加槓的那張正好是你要的');
    if (x.last) add(x.self ? '海底撈月' : '河底撈魚', 1, x.self ? '摸到最後一張胡牌' : '胡別人打出的最後一張');
    // 三元、四喜
    const drag = [31, 32, 33].filter(has), wind = [27, 28, 29, 30].filter(has);
    if (drag.length === 3) add('大三元', 8, '中、發、白都是三張');
    else if (drag.length === 2 && d.pair >= 31) add('小三元', 4, '中發白兩組三張、一組當眼');
    else drag.forEach(t => add(name(t), 1, name(t) + '湊成三張'));
    if (wind.length === 4) add('大四喜', 16, '東南西北都是三張');
    else if (wind.length === 3 && d.pair >= 27 && d.pair < 31) add('小四喜', 8, '三組風牌、第四種風當眼');
    else wind.forEach(t => {
      if (t - 27 === x.round) add('圈風', 1, WIND[x.round] + '風圈，' + name(t) + '湊成三張');
      if (t - 27 === x.seat) add('門風', 1, '這局坐' + WIND[x.seat] + '，' + name(t) + '湊成三張');
    });
    // 花
    const groups = [[34, '春夏秋冬'], [38, '梅蘭竹菊']];
    groups.forEach(([b, s]) => {
      if ([0, 1, 2, 3].every(i => x.flowers.includes(b + i))) add('花槓', 2, s + '四張到齊');
      else if (x.flowers.includes(b + x.seat)) add('正花', 1, '這局坐' + WIND[x.seat] + '，' + name(b + x.seat) + '是第 ' + (x.seat + 1) + ' 號花');
    });
    // 暗刻
    let an = x.melds.filter(m => m.k === 'ankan').length + d.sets.filter(s => s.k === 'p').length;
    if (!x.self && d.sets.some(s => s.k === 'p' && s.t === x.win) && d.pair !== x.win &&
      !d.sets.some(s => s.k === 'c' && x.win >= s.t && x.win <= s.t + 2 && x.win < 27)) an--;
    if (an === 5) add('五暗刻', 8, '五組三張都自己摸到');
    else if (an === 4) add('四暗刻', 5, '四組三張都自己摸到');
    else if (an === 3) add('三暗刻', 2, '三組三張都自己摸到');
    // 牌型
    if (pungT.length === 5) add('碰碰胡', 4, '五組都是三張一樣的');
    const suits = new Set(all.filter(isNum).map(t => t / 9 | 0)), hon = all.some(t => t >= 27);
    if (!suits.size) add('字一色', 16, '整副都是字牌');
    else if (suits.size === 1) hon ? add('混一色', 4, '只有一種花色加字牌') : add('清一色', 8, '整副同一種花色，沒有字牌');
    if (allChow && !hon && !x.flowers.length && !x.self && w.length > 1 &&
      d.sets.some(s => s.k === 'c' && ((x.win === s.t && s.t % 9 !== 6) || (x.win === s.t + 2 && s.t % 9 !== 0))))
      add('平胡', 2, '全是順子、沒字沒花、聽兩面、別人放槍');
    return { items: L, total: L.reduce((a, b) => a + b.tai, 0), split: d };
  }
  const dealerTai = streak => 1 + 2 * streak;

  /* ---- 綜合判斷：胡牌機會、放槍風險、還剩幾張、誰可能聽牌 ----
     下面三張表是讓電腦打一萬局實際量出來的 */
  // 別人已經聽牌的機會（%）：[剩幾張可摸 >40, >28, >16, >8, 更少][攤開幾組]
  const TEN = [[.2, 2, 9, 31, 60], [3, 12, 26, 48, 83], [13, 28, 46, 64, 94], [26, 43, 60, 74, 94], [39, 53, 67, 80, 96]];
  // 對方聽牌時，這張會放槍的機會（%）。A 他上次出牌後有人打過、B 他自己打過、C 前一輪有人打過、
  // H 字牌＋沒看到幾張、N 數字牌＋離邊多遠＋幾邊接得到＋沒看到幾張
  const HIT = { A: 0.4, B: 0.3, C: 2.3, H0: 0.0, H1: 0.1, H2: 1.9, H3: 2.9, N000: 0.0, N001: 0.2, N002: 2.5, N010: 2.9, N011: 3.6, N012: 5.1, N100: 1.4, N101: 0.5, N102: 3.5, N110: 5.8, N111: 6.2, N112: 7.6, N200: 0.2, N201: 1.6, N202: 4.7, N210: 4.1, N211: 6.1, N212: 8.4, N220: 7.5, N221: 10.0, N222: 11.4, N300: 0.7, N301: 1.1, N302: 5.3, N310: 3.7, N311: 4.7, N312: 7.7, N320: 6.8, N321: 9.1, N322: 9.8 };
  // 胡牌機會：還差 0～3 步時的係數（有用的牌 n 張、還能摸 T 次）
  const WINC = [[-3.851, 1.122, 1.063, -.03], [-8.887, 1.456, 2.839, -.342], [-11.345, 1.211, 3.643, -.297], [-10.89, .344, 3.271, .019]];
  function winRate(s, n, T) {
    if (s < 0) return 1; if (n <= 0 || T < 0 || (s > 0 && T < s)) return 0; // 剩的次數不夠聽牌
    const k = WINC[Math.min(s, 3)], a = Math.log(n + .5), b = Math.log(T + .25);
    return 1 / (1 + Math.exp(-(k[0] + k[1] * a + k[2] * b + k[3] * a * b - Math.max(0, s - 3) * .8)));
  }
  function dangerType(t, o, river, v) {
    let k = river.length - 1; while (k >= 0 && river[k].i !== o) k--;
    for (let i = river.length - 1; i > k; i--) if (river[i].t === t) return 'A';
    if (river.some(r => r.i === o && r.t === t)) return 'B';
    for (let i = k - 1; i >= 0 && i > k - 5; i--) if (river[i].t === t) return 'C';
    const n = Math.max(0, Math.min(3, v[t])); if (t >= 27) return 'H' + n;
    const r = t % 9, z = (r >= 2 && v[t - 1] > 0 && v[t - 2] > 0) + (r <= 6 && v[t + 1] > 0 && v[t + 2] > 0);
    return 'N' + Math.min(r, 8 - r, 3) + z + Math.min(n, 2);
  }
  /* x: {c 手牌張數, melds 攤開幾組, left 每種還沒看到幾張, river, rest 還能摸幾張,
         foes [{i, m 攤開的牌, dealer, seat}], me {dealer, tai 看得到的台}, round, bt [底, 每台], dt 莊家台, keep 有台的字牌} */
  function foeView(x, f) {
    const m = f.m, nums = m.flatMap(k => k.tiles).filter(isNum), su = new Set(nums.map(t => t / 9 | 0));
    const flush = m.length > 1 && nums.length > 0 && su.size === 1 ? [...su][0] : -1; // 攤開的都是同一門，可能做一色
    const pung = m.filter(k => k.k !== 'chi').map(k => k.t), drag = pung.filter(t => t >= 31).length;
    const p = TEN[x.rest > 40 ? 0 : x.rest > 28 ? 1 : x.rest > 16 ? 2 : x.rest > 8 ? 3 : 4][Math.min(4, m.length)] / 100;
    const tai = 2 + drag + pung.filter(t => t === 27 + x.round || t === 27 + f.seat).length + (drag > 1 ? 4 : 0) + (flush >= 0 ? 2 : 0) + (f.dealer || x.me.dealer ? x.dt : 0);
    return { p, tai, flush, pung, drag };
  }
  function hitRate(x, f, w, t) {
    const k = dangerType(t, f.i, x.river, x.left); let q = (HIT[k] ?? 8) / 100;
    if (w.flush >= 0 && k !== 'A') q *= t < 27 ? ((t / 9 | 0) === w.flush ? 1.5 : .4) : 1.3;
    if (w.drag > 1 && t >= 31 && k[0] === 'H') q *= 2;
    return w.p * q;
  }
  // 回傳每一種打法，最好的排前面：ev 以「胡一次普通牌」為 1
  function plan(x) {
    const [base, per] = x.bt, unit = base + 2 * per, T = x.rest / 4, gain = 1.6 * (base + (1.5 + x.me.tai + (x.me.dealer ? x.dt : 0)) * per) / unit;
    const W = x.foes.map(f => foeView(x, f)), eff = rankDiscards(x.c, x.melds, x.left, x.keep), l = [];
    // 退一步的打法，實戰會比表上再差一些；但原本的搭子快沒牌可等時，退一步其實差不多
    const back = .55 + .35 * Math.max(0, Math.min(1, (12 - eff[0].n) / 8));
    for (let t = 0; t < 34; t++) if (x.c[t]) {
      const pair = x.keep.includes(t) && x.c[t] === 2; x.c[t]--; const r = improves(x.c, x.melds, x.left); x.c[t]++;
      const win = winRate(r.s, r.n, T) * (r.s > eff[0].s && r.s < 4 ? back : 1),
        hits = x.foes.map((f, k) => hitRate(x, f, W[k], t)), k = eff.findIndex(y => y.t === t);
      const lose = hits.reduce((a, p, k) => a + p * (base + W[k].tai * per) / unit, 0);
      l.push({ t, s: r.s, n: r.n, tiles: r.tiles, near: k < 0 ? 1 : eff[k].near, win, hits, hit: 1 - hits.reduce((a, p) => a * (1 - p), 1), lose, gain, ev: gain * win * (pair ? .93 : 1) - lose - (k < 0 ? 30 : k) * 1e-5 });
    }
    l.sort((a, b) => b.ev - a.ev); l.foes = W; return l;
  }
  return { plan, winRate, hitRate, foeView, name, isNum, isFlower, count, shuffle, newWall, shanten, improves, waits, isWin, rankDiscards, chiSets, splits, score, dealerTai, WIND };
})();
if (typeof module !== 'undefined') module.exports = MJ;
