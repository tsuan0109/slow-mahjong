{
const $ = id => document.getElementById(id), rnd = n => Math.random() * n | 0, pick = a => a[rnd(a.length)];
const { name, isNum, isFlower, count, WIND } = MJ;
const byNo = (a, b) => a - b;

/* ================= 牌面 ================= */
const RED = '#c3261d', GRN = '#12734a', BLU = '#1d4b8f', INK = '#1c211f';
const serif = 'font-family="Noto Serif TC,serif" font-weight="900" text-anchor="middle"';
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="#fff" stroke-width="${r * .18}"/><circle cx="${x}" cy="${y}" r="${r * .22}" fill="#fff"/>`;
const DOTS = [null,
  null, [[30, 22, GRN], [30, 58, BLU]], [[16, 18, BLU], [30, 40, RED], [44, 62, GRN]],
  [[18, 22, BLU], [42, 22, GRN], [18, 58, GRN], [42, 58, BLU]],
  [[17, 20, BLU], [43, 20, GRN], [30, 40, RED], [17, 60, GRN], [43, 60, BLU]],
  [[19, 17, GRN], [41, 17, GRN], [19, 42, RED], [41, 42, RED], [19, 63, RED], [41, 63, RED]],
  [[14, 13, GRN], [30, 21, GRN], [46, 29, GRN], [19, 47, RED], [41, 47, RED], [19, 66, RED], [41, 66, RED]],
  [[20, 13, BLU], [40, 13, BLU], [20, 31, BLU], [40, 31, BLU], [20, 49, BLU], [40, 49, BLU], [20, 67, BLU], [40, 67, BLU]],
  [[14, 17, GRN], [30, 17, GRN], [46, 17, GRN], [14, 40, RED], [30, 40, RED], [46, 40, RED], [14, 63, BLU], [30, 63, BLU], [46, 63, BLU]]];
const stick = (x, y, h, c, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})" fill="${c}"><rect x="-3.6" y="${-h / 2}" width="7.2" height="${h}" rx="3.2"/><rect x="-5" y="-1.8" width="10" height="3.6" rx="1.6"/><rect x="-.9" y="${-h / 2 + 3}" width="1.8" height="${h - 6}" fill="#fff" opacity=".55"/></g>`;
const BAM = [null, null,
  [[30, 22, 28, GRN], [30, 57, 28, BLU]], [[30, 22, 28, RED], [18, 57, 28, GRN], [42, 57, 28, BLU]],
  [[18, 22, 28, GRN], [42, 22, 28, BLU], [18, 57, 28, BLU], [42, 57, 28, GRN]],
  [[14, 22, 28, GRN], [46, 22, 28, BLU], [30, 40, 28, RED], [14, 58, 28, BLU], [46, 58, 28, GRN]],
  [[14, 22, 28, GRN], [30, 22, 28, GRN], [46, 22, 28, GRN], [14, 57, 28, BLU], [30, 57, 28, BLU], [46, 57, 28, BLU]],
  [[30, 15, 19, RED], [14, 40, 20, GRN], [30, 40, 20, BLU], [46, 40, 20, GRN], [14, 64, 20, GRN], [30, 64, 20, BLU], [46, 64, 20, GRN]],
  [[11, 22, 28, GRN], [23, 22, 27, GRN, -28], [37, 22, 27, GRN, 28], [49, 22, 28, GRN], [11, 58, 28, BLU], [23, 58, 27, BLU, 28], [37, 58, 27, BLU, -28], [49, 58, 28, BLU]],
  [[14, 16, 20, GRN], [30, 16, 20, RED], [46, 16, 20, BLU], [14, 40, 20, GRN], [30, 40, 20, RED], [46, 40, 20, BLU], [14, 64, 20, GRN], [30, 64, 20, RED], [46, 64, 20, BLU]]];
const BIRD = `<path d="M34 44Q30 66 12 74Q20 60 20 46Z" fill="${GRN}"/><path d="M36 46Q38 64 28 75Q26 60 26 46Z" fill="${RED}"/><path d="M40 46Q48 60 43 74Q34 62 32 46Z" fill="${BLU}"/><ellipse cx="32" cy="38" rx="15" ry="12" fill="${GRN}" transform="rotate(-25 32 38)"/><path d="M20 40Q31 31 42 36Q33 47 20 40Z" fill="#8fc9a4"/><circle cx="41" cy="19" r="9" fill="${GRN}"/><path d="M49 17l8 3-8 3z" fill="#e09a1a"/><circle cx="43" cy="17" r="2.2" fill="#fff"/><path d="M36 11q-3-6 1-8q3 3 4 6z" fill="${RED}"/>`;
function face(t) {
  const n = t % 9 + 1;
  if (t < 9) return `<text x="30" y="35" font-size="34" fill="${INK}" ${serif}>${'一二三四五六七八九'[t]}</text><text x="30" y="71" font-size="34" fill="${RED}" ${serif}>萬</text>`;
  if (t < 18) return n === 1 ? `<circle cx="30" cy="40" r="22" fill="${GRN}"/><circle cx="30" cy="40" r="17" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="30" cy="40" r="11" fill="${RED}"/><circle cx="30" cy="40" r="4" fill="#fff"/>`
    : DOTS[n].map(d => dot(d[0], d[1], n < 4 ? 12.5 : n < 6 ? 10.5 : n === 6 ? 9.5 : n === 9 ? 7.6 : 8.4, d[2])).join('');
  if (t < 27) return n === 1 ? BIRD : BAM[n].map(b => stick(...b)).join('');
  if (t === 33) return `<rect x="10" y="12" width="40" height="56" rx="3" fill="none" stroke="${BLU}" stroke-width="5"/><rect x="17" y="19" width="26" height="42" fill="none" stroke="${BLU}" stroke-width="1.5"/>`;
  if (t < 34) return `<text x="30" y="57" font-size="48" fill="${t === 31 ? RED : t === 32 ? GRN : INK}" ${serif}>${'東南西北中發'[t - 27]}</text>`;
  const k = t - 34, c = k < 4 ? RED : BLU;
  return `<text x="16" y="22" font-size="18" fill="${c}" ${serif}>${k % 4 + 1}</text><g fill="${c}" opacity=".85">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="44" cy="10" rx="3.2" ry="5" transform="rotate(${a} 44 16)"/>`).join('')}</g><text x="30" y="65" font-size="38" fill="${c}" ${serif}>${'春夏秋冬梅蘭竹菊'[k]}</text>`;
}
const body = '<rect x="1" y="3" width="58" height="76" rx="8" fill="#b9ad8c"/><rect x="1" y="1" width="58" height="74" rx="8" fill="#fffdf6" stroke="#cfc4a3" stroke-width="1"/>';
$('defs').innerHTML = [...Array(42).keys()].map(t => `<symbol id="t${t}" viewBox="0 0 60 80">${body}<g transform="translate(1.8 1.4) scale(.94)">${face(t)}</g></symbol>`).join('') +
  `<symbol id="tb" viewBox="0 0 60 80"><rect x="1" y="3" width="58" height="76" rx="8" fill="#e9e0c6"/><rect x="1" y="1" width="58" height="72" rx="8" fill="#2a5fa8"/><rect x="8" y="8" width="44" height="58" rx="5" fill="none" stroke="#7fa6da" stroke-width="2"/></symbol>`;
const T = (t, cls = '') => `<svg class="t ${cls}" viewBox="0 0 60 80" role="img" aria-label="${t === 'b' ? '蓋著的牌' : name(t)}"><use href="#t${t}"/></svg>`;
const TS = a => `<span class="tiles">${a.map(t => T(t)).join('')}</span>`;

/* ================= 存檔、語音 =================
   改版守則：不能影響已經上完的課。
   1. 存檔名稱 slow-mahjong 和每一課的 id 不可以改。
   2. done 是答對次數，fin 是「完成過」；fin 一旦有了就不拿掉，以後題數變多也還是完成。
   3. 新增欄位要給預設值，不認得的舊欄位照樣留著。 */
const S = { lv: 0, set: { sfx: true, call: true, err: 'auto', hint: 'auto', tenpai: 'auto', bt: 1, fast: false }, m: null, quiz: { ok: 0, n: 0, hard: false }, drill: { sec: 30, best: 0 }, done: {}, fin: {} };
const stored = () => { try { return JSON.parse(localStorage.getItem('slow-mahjong')) || {}; } catch (e) { return {}; } };
const oldS = stored(); Object.assign(S, oldS, { set: { ...S.set, ...oldS.set }, quiz: { ...S.quiz, ...oldS.quiz }, drill: { ...S.drill, ...oldS.drill }, done: { ...oldS.done }, fin: { ...oldS.fin } });
// 存之前先和手機裡的合併，取比較多的，免得另一個舊分頁把進度蓋掉
const save = () => { const o = stored(); for (const k in o.done || {}) S.done[k] = Math.max(S.done[k] || 0, o.done[k]); Object.assign(S.fin, o.fin); try { localStorage.setItem('slow-mahjong', JSON.stringify(S)); } catch (e) { } };
/* ================= 牌牆 =================
   墩號照摸牌順序（順時針）排；自己門前由右到左是 0-17，接著左、上、右 */
function ring({ start, head = 0, tail = 0, hot = '', a = '摸', b = '補', keep = false, marks = true, H = 290, flag = 0, turn = -1 }) {
  const W = 360, at = g => {
    g = (g % 72 + 72) % 72; const s = g / 18 | 0, k = g % 18 + .5, sx = 260 / 18, sy = (H - 100) / 18;
    return s === 0 ? { x: 310 - k * sx, y: H - 35, s } : s === 1 ? { x: 35, y: H - 50 - k * sy, s } : s === 2 ? { x: 50 + k * sx, y: 35, s } : { x: 325, y: 50 + k * sy, s };
  };
  let o = '';
  for (let k = 0; k < 72; k++) {
    let n = 0; for (const i of [k * 2, k * 2 + 1]) if (i >= head && i < 144 - tail) n++;
    const p = at(start + k), v = p.s % 2, w = v ? 18 : 13, h = v ? (H - 100) / 18 - 1.1 : 18;
    if (!n) { o += `<rect x="${p.x - w / 2}" y="${p.y - h / 2}" width="${w}" height="${h}" rx="2" fill="#0a4538"/>`; continue; }
    const c = keep && k >= 64 ? '#8a938f' : '#2a5fa8';
    o += `<rect x="${p.x - w / 2}" y="${p.y - h / 2}" width="${w}" height="${h}" rx="2" fill="#f1ead6"/><rect x="${p.x - w / 2}" y="${p.y - h / 2}" width="${w}" height="${n > 1 ? h - 2.5 : h * .55}" rx="2" fill="${c}"/>`;
  }
  const mk = (g, sh, txt, id, fill, ink) => {
    const st = at(g), p = at(g + sh), out = [[0, 21], [-21, 0], [0, -21], [21, 0]][st.s], x = p.s === st.s ? p.x : st.x, y = p.s === st.s ? p.y : st.y, w = st.s % 2 ? 20 : 15, h = st.s % 2 ? 12 : 20;
    return `<g class="mk ${hot === id ? 'hot' : ''}" data-mk="${id}"><rect x="${st.x - w / 2}" y="${st.y - h / 2}" width="${w}" height="${h}" rx="3" fill="none" stroke="${fill}" stroke-width="4"/><circle cx="${x + out[0]}" cy="${y + out[1]}" r="20" fill="transparent"/><circle class="p" cx="${x + out[0]}" cy="${y + out[1]}" r="14" fill="${fill}"/><text x="${x + out[0]}" y="${y + out[1] + 5.5}" fill="${ink}">${txt}</text></g>`;
  };
  const hk = start + (head >> 1), tk = start + 71 - (tail >> 1);
  // 輪到的那一家：牌牆內側亮一條，中間箭頭指向他
  if (turn >= 0) { const [x, y, a] = [[180, H - 47, 0], [313, H / 2, -90], [180, 47, 180], [47, H / 2, 90]][turn], L = turn % 2 ? (H - 104) / 2 : 128; o += `<g class="turn" transform="translate(${x} ${y}) rotate(${a})"><rect x="${-L}" y="-3" width="${2 * L}" height="6" rx="3" fill="#ffd21f"/>${hot ? '' : '<path d="M-15 1h30l-15 15z" fill="#ffd21f" stroke="#083a30" stroke-width="1.5"/>'}</g>`; }
  // 正在等玩家點的那一頭，感應範圍放大，但墊在兩個圓的下面
  if (marks && hot && !keep) { const g = hot === 'head' ? hk : tk, p = at(g), k = [[0, 21], [-21, 0], [0, -21], [21, 0]][p.s]; o += `<circle data-mk="${hot}" cx="${p.x + k[0]}" cy="${p.y + k[1]}" r="46" fill="transparent"/>`; }
  if (marks) o += mk(tk, -1.3, b, 'tail', '#f6c945', '#1c211f') + mk(hk, 1.3, a, 'head', '#fff', '#c3261d');
  if (flag) { const p = at(start), v = p.s % 2, x = p.x + [0, -20, 0, 20][p.s], y = p.y + [21, 0, -21, 0][p.s]; o += `<rect x="${p.x - (v ? 10 : 8)}" y="${p.y - (v ? 7 : 10)}" width="${v ? 20 : 16}" height="${v ? 14 : 20}" rx="3" fill="none" stroke="#ff5a4d" stroke-width="4"/><rect x="${x - (v ? 11 : 20)}" y="${y - (v ? 20 : 11)}" width="${v ? 22 : 40}" height="${v ? 40 : 22}" rx="6" fill="#c3261d"/>` + (v ? ['開', '門'].map((c, i) => `<text class="fl" x="${x}" y="${y - 3 + i * 17}">${c}</text>`).join('') : `<text class="fl" x="${x}" y="${y + 5.5}">開門</text>`); }
  return `<svg class="ring" viewBox="0 0 ${W} ${H}" role="img" aria-label="牌牆">${o}</svg>`;
}
const sideOf = seat => [0, 3, 2, 1][seat];
const rollDice = () => [1 + rnd(6), 1 + rnd(6), 1 + rnd(6)], add3 = d => d[0] + d[1] + d[2];
const openAt = (dealer, n) => (sideOf((dealer + n - 1) % 4) * 18 + n) % 72;
// 骰盅：中間是圈風，四邊是四家的風（下＝自己、右＝下家、上＝對家、左＝上家），紅底是莊家
const cup = (open, dealer, round) => `<svg class="cup" viewBox="0 0 64 64" role="img" aria-label="${WIND[round]}風圈，你是${WIND[(4 - open) % 4]}"><circle cx="32" cy="33.5" r="30" fill="#7d130d"/><circle cx="32" cy="31.5" r="30" fill="#c3261d"/><circle cx="32" cy="31.5" r="26.5" fill="#fffdf6"/>${[[32, 48.5], [50, 31.5], [32, 14.5], [14, 31.5]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8.6" fill="${i === dealer ? '#c3261d' : i ? 'none' : '#ffd21f'}" ${i ? '' : 'stroke="#ffd21f" stroke-width="2.5"'}/><text x="${x}" y="${y + 5}" font-size="14" fill="${i === dealer ? '#fff' : '#1c211f'}" ${serif}>${WIND[(i - open + 4) % 4]}</text>`).join('')}<circle cx="32" cy="31.5" r="8.8" fill="#0e5546"/><text x="32" y="36.6" font-size="14" fill="#fff" ${serif}>${WIND[round]}</text></svg>`;
function cupSheet() {
  const M = G.m, w = wind(0), no = w + 1, d = M.dealer;
  sheet(`<h2>骰盅：這局看這些算台</h2><div class="felt bigcup"><b class="s2">對家</b><b class="s3">上家</b>${cup(G.open, d, M.round)}<b class="s1">下家</b><b class="s0">你</b></div>
  <p>中間綠色是圈風，四邊是每一家的風。黃底是你，紅底是莊家。</p>
  <div class="tai"><b>圈風：${WIND[M.round]}風圈</b><em>1 台</em><p>有三張${T(27 + M.round)}</p></div>
  <div class="tai"><b>門風：你坐${WIND[w]}</b><em>1 台</em><p>有三張${T(27 + w)}${w === M.round ? '，圈風門風都中，共 2 台' : ''}</p></div>
  <div class="tai"><b>正花：你是 ${no} 號</b><em>每張 1 台</em><p>拿到${T(33 + no)}${T(37 + no)}</p></div>
  <div class="tai"><b>三元牌</b><em>每組 1 台</em><p>${T(31)}${T(32)}${T(33)}任一種有三張</p></div>
  <div class="tai"><b>莊家：${WHO[d]}${M.streak ? `，連 ${M.streak} 拉 ${M.streak}` : ''}</b><em>${MJ.dealerTai(M.streak)} 台</em><p>莊家胡，或莊家付錢，都要多算</p></div>
  <button class="go stick" style="width:100%" data-x="close">回到牌局</button>`);
}
const PIPS = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]] };
const dice = d => `<span class="dice">${d.map(n => `<svg viewBox="0 0 34 34" role="img" aria-label="${n} 點"><rect width="34" height="34" rx="7" fill="#fff"/>${PIPS[n].map(p => `<circle cx="${8 + p[0] * 9}" cy="${8 + p[1] * 9}" r="${n === 1 ? 5 : 3.2}" fill="${n === 1 || n === 4 ? RED : INK}"/>`).join('')}</svg>`).join('')}</span>`;
const WHO = ['你', '下家', '對家', '上家'];

/* ================= 首頁、換頁 ================= */
$('hero').innerHTML = [0, 9, 18, 31, 32, 38].map(t => T(t)).join('');
const LV = [
  { n: '散步', d: '不限時間，自己點牌牆摸牌，想不出來可以按提示', sec: 0, bot: 1900, hint: 1, ten: 1, man: 1, skill: .3, ok: 99 },
  { n: '慢慢打', d: '每張 30 秒，自己點牌牆摸牌，想不出來可以按提示', sec: 30, bot: 1500, hint: 1, ten: 1, man: 1, skill: .5, ok: 2 },
  { n: '順手', d: '每張 15 秒，自動摸牌，也可以按提示', sec: 15, bot: 1100, hint: 1, ten: 1, man: 0, skill: .75, ok: 2 },
  { n: '跟上', d: '每張 10 秒，沒有打牌建議，只提醒聽牌', sec: 10, bot: 800, hint: 0, ten: 1, man: 0, skill: 1, ok: 1 },
  { n: '上桌', d: '每張 8 秒，沒有任何提醒，跟真人打一樣', sec: 8, bot: 550, hint: 0, ten: 0, man: 0, skill: 1, ok: 0 }]; // ok：一局最多可以超時幾次才算過關
// 實戰練習：八階，胡了升一階，連續四局沒胡降一階；第一次看課程學到哪裡
// slip 打錯的機會、wide 錯得多離譜、skill 吃碰有多積極、guard 會不會防守
const PRAC = [
  ['麻將新手', 30, 1500, .85, 11, .6, 0], ['牌桌學徒', 25, 1400, .73, 10, .65, 0], ['順手牌友', 20, 1300, .6, 9, .7, 0], ['巷口好手', 15, 1100, .47, 8, .75, 0],
  ['牌桌老手', 12, 1000, .36, 7, .8, 0], ['聽牌高手', 10, 900, .25, 6, .85, 0], ['胡牌大師', 9, 800, .13, 6, .92, .3], ['一代牌王', 8, 800, 0, 1, 1, 1]
].map(([n, sec, bot, slip, wide, skill, guard], i) => ({ n, sec, bot, slip, wide, skill, guard, hint: i < 5 ? 1 : 0, ten: i < 6 ? 1 : 0, man: i < 3 ? 1 : 0 }));
let prac = -1; // 目前是哪一階；-1 是照課程打
const pracLv = () => Number.isInteger(S.rk) ? Math.max(0, Math.min(7, S.rk)) : (S.pl !== undefined ? [0, 3, 6][S.pl] : S.done.lv3 >= 3 ? 5 : S.done.lv2 >= 3 ? 3 : S.done.lv1 >= 3 ? 2 : S.done.lv0 >= 2 ? 1 : 0);
const rank = i => `第 ${i + 1} 階「${PRAC[i].n}」`;
const ladder = k => `<div class="steps">${PRAC.map((_, i) => `<i class="${i <= k ? 'on' : ''}"></i>`).join('')}</div>`;
/* ================= 練習順序 ================= */
const lvC = i => ({ id: 'lv' + i, ic: [27, 28, 29, 30, 41][i], t: `實戰：${LV[i].n}`, d: LV[i].d + (i === 4 ? '。整局沒有超時才算' : ''), need: i === 4 ? 5 : i ? 3 : 2, unit: '局', run: () => { const o = heldGame(0); if (liveGame(0) ? S.lv === i : o && o.lv === i) return backGame(0); G = null; auto = 'hand'; prac = -1; S.lv = i; save(); nav('play'); } });
const drillAt = f => { fast = f; dq = null; nav('drill'); };
const COURSE = [
  { id: 'tiles', ic: 0, t: '認識牌', d: '萬、筒、條、字、花，看到就叫得出名字', need: 8, run: () => lesson('tiles') },
  { id: 'sets', ic: 9, t: '五組加一對', d: '什麼叫一組、什麼叫眼，胡牌長什麼樣', need: 6, run: () => lesson('sets') },
  { id: 'wall', ic: 34, t: '開門、摸牌、補花', d: '四家怎麼坐、誰做莊、牌從哪裡拿', need: 5, run: () => lesson('wall') },
  { id: 'calls', ic: 31, t: '吃、碰、槓', d: '別人打的牌什麼時候可以拿', need: 8, run: () => lesson('calls') },
  { id: 'wait', ic: 18, t: '聽牌和胡牌', d: '差一張就胡，要看得出是哪一張', need: 5, run: () => lesson('wait') },
  { id: 'toss', ic: 13, t: '該丟哪一張', d: '先丟沒有伴的牌', need: 6, run: () => lesson('toss') },
  { id: 'guide', ic: 32, t: '跟著打完一局', d: '從擲骰子到算錢，每一步都有人教', need: 1, run: () => { G = null; prac = -1; auto = 'guide'; nav('play'); } },
  lvC(0),
  { id: 'table', ic: 5, t: '看懂台數表', d: '先認識常見的台，不用背', need: 1, run: () => { tt = tp = 0; nav('tai'); } },
  { id: 'tai1', ic: 33, t: '算台基本題', d: '看牌桌算幾台，從簡單的開始', need: 8, run: () => quizAt(false) },
  lvC(1),
  { id: 'drill', ic: 14, t: '快速選牌', d: '17 張裡挑一張丟，時間慢慢縮短', need: 8, run: () => drillAt(false) },
  lvC(2),
  { id: 'tai2', ic: 32, t: '算台進階題', d: '大牌和暗刻都會出現', need: 8, run: () => quizAt(true) },
  lvC(3),
  { id: 'five', ic: 22, t: '八秒選牌', d: '每題只有 8 秒，練到不用想就能丟', need: 10, run: () => drillAt(true) },
  lvC(4),
  { id: 'safe', ic: 27, t: '別人快胡，打哪張', d: '挑一張最不會放槍的', need: 5, run: () => lesson('safe') },
  { id: 'fast', ic: 31, t: '看出誰快胡了', d: '看攤開幾組、最近打什麼', need: 5, run: () => lesson('fast') },
  { id: 'push', ic: 13, t: '要衝，還是要躲', d: '看自己還差幾張', need: 5, run: () => lesson('push') },
  { id: 'plan', ic: 3, t: '剛拿到牌，往哪裡做', d: '數一數對子和花色', need: 5, run: () => lesson('plan') },
  { id: 'group', ic: 21, t: '五組就夠，多的早點拆', d: '拆掉最難湊的', need: 5, run: () => lesson('group') },
  { id: 'pairs', ic: 15, t: '對子留幾對最好', d: '一對、兩對、三對怎麼辦', need: 5, run: () => lesson('pairs') },
  { id: 'multi', ic: 4, t: '連在一起的牌，在等什麼', d: '等的常常不只一種', need: 5, run: () => lesson('multi') },
  { id: 'take', ic: 32, t: '吃碰之前，先想一下', d: '不是能吃就要吃', need: 5, run: () => lesson('take') },
  { id: 'swap', ic: 23, t: '聽牌之後，要不要換', d: '算一算還剩幾張', need: 5, run: () => lesson('swap') },
  { id: 'mood', ic: 30, t: '看局勢打牌', d: '誰做莊、剩幾張、誰在做大牌', need: 5, run: () => lesson('mood') },
  { id: 'odds', ic: 14, t: '剩幾張，胡的機會差多少', d: '數一數，比一比', need: 5, run: () => lesson('odds') },
  { id: 'zimo', ic: 9, t: '馬上胡，還是等自摸', d: '哪個機會大、哪個贏得多', need: 5, run: () => lesson('zimo') },
  { id: 'duel', ic: 20, t: '兩種打法，哪個容易胡', d: '差幾張、有用的剩幾張', need: 5, run: () => lesson('duel') },
  { id: 'worth', ic: 33, t: '做大牌，還是早點胡', d: '機會和錢一起算', need: 5, run: () => lesson('worth') },
  { id: 'price', ic: 22, t: '危險牌，值不值得打', d: '躲，也會輸錢', need: 5, run: () => lesson('price') },
  { id: 'read', ic: 6, t: '猜他在等什麼', d: '從他打過的牌看出來', need: 5, run: () => lesson('read') },
  { id: 'guard', ic: 28, t: '一邊躲，一邊做', d: '少放槍，又能胡', need: 5, run: () => lesson('guard') },
  { id: 'final', ic: 32, t: '神人綜合考', d: '真的牌局，選最好的一張', need: 8, run: () => lesson('final') }];
let auto = '';
const got = c => S.fin[c.id] ? c.need : Math.min(c.need, S.done[c.id] || 0), full = c => got(c) >= c.need, nextC = () => COURSE.find(c => !full(c));
const bump = id => { S.done[id] = (S.done[id] || 0) + 1; seal(); save(); tag(); };
const seal = () => COURSE.forEach(c => { if (full(c)) S.fin[c.id] = 1; }); // 完成過的課蓋章
seal(); save();
function nav(v) { if ($('sheet').open) shut(); if (view === v) { view = ''; show(); } else location.hash = v; }
function quizAt(h) { tt = 1; if (!!S.quiz.hard !== h) { S.quiz.hard = h; tq = null; } save(); nav('tai'); }
function prog(id) {
  const k = COURSE.findIndex(c => c.id === id), c = COURSE[k], n = got(c);
  return `<div class="prog"><p><b>第 ${k + 1} 課</b>，${full(c) ? '完成了' : `答對 ${n}／${c.need}`}</p><div class="steps">${Array.from({ length: c.need }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div></div>`;
}
// 過關後固定在畫面最下面：完成了＋到下一課；more 是「繼續練習」按鈕的屬性
function passed(id, more) {
  const k = COURSE.findIndex(c => c.id === id), nx = COURSE[k + 1];
  return full(COURSE[k]) && nx ? `<div class="passed"><p><b>第 ${k + 1} 課完成了！</b>接著學：${nx.t}</p><div><button ${more}>繼續練習</button><button class="go" data-course="${k + 1}">到下一課</button></div></div>` : full(COURSE[k]) && !nx ? `<div class="passed"><p><b>全部的課都完成了！</b>可以去實戰了</p><div><button ${more}>繼續練習</button><button class="go" data-go="home">回首頁</button></div></div>` : '';
}
// 三個階段：點標題展開或收起；一開始只展開正在上的那一段
const STAGE = [[0, 17, '基礎課', '從認識牌到上桌'], [17, 27, '高階課', '打得更聰明'], [27, 35, '神人課', '會比機率']];
let openSt = null, stageAt = -1;
function stageHTML(row) {
  const cur = COURSE.indexOf(nextC()), at = STAGE.findIndex(([a, b]) => cur >= a && cur < b);
  if (!openSt || at !== stageAt) { openSt = new Set(at < 0 ? [] : [at]); stageAt = at; } // 上到新的階段，就換展開那一段
  return STAGE.map(([a, b, t, d], i) => { const n = COURSE.slice(a, b).filter(full).length, on = openSt.has(i); return `<button class="stage" data-stage="${i}" aria-expanded="${on}"><b>${t}</b><span>${d}</span><span>第 ${a + 1} 到 ${b} 課${n === b - a ? '，全部完成' : n ? `，完成 ${n} 課` : ''}</span><u></u></button><div class="slist" ${on ? '' : 'hidden'}>${COURSE.slice(a, b).map((c, k) => row(c, a + k)).join('')}</div>`; }).join('');
}
// 回到剛剛的課程：上次點進去、還沒完成的那一課，接著同一頁或同一局
function backCourse() {
  const o = heldGame(0), id = S.last || (o ? 'lv' + o.lv : S.at && S.at[0]), c = COURSE.find(c => c.id === id); if (!c) return;
  if (/^lv/.test(c.id)) return c.run();
  if (c.id === 'guide' && G && G.guide && !G.over) return nav('play');
  if (LES[c.id] && S.at && S.at[0] === c.id) { if (les !== c.id) { les = c.id; qz = ringQ = null; } pg = Math.max(0, Math.min(LES[c.id].pages.length, S.at[1] | 0)); return nav('learn'); }
  c.run();
}
function openCourse(k) { S.last = COURSE[k].id; save(); COURSE[k].run(); }
function home() {
  // 紀錄不見時自己找回來：沒有紀錄就放在上面，有紀錄就放最下面
  const lost = [!COURSE.some(got), S.rk === undefined && S.pl === undefined], find = i => `<button class="find" data-find="${i}">進度不見了？找回來</button>`;
  const tab = S.hm ? 1 : 0, r = pracLv(), wait = hasGame(1);
  $('hseg').innerHTML = ['課程', '實戰'].map((t, i) => `<button data-hm="${i}" aria-pressed="${tab === i}">${t}</button>`).join('');
  $('hcourse').hidden = tab === 1; $('hprac').hidden = tab === 0;
  $('prac').innerHTML = `<div id="myrank"><span>你現在的位階</span><b>${PRAC[r].n}</b><span>第 ${r + 1} 階，共 8 階</span>${ladder(r)}<span>${r < 7 ? `胡一局，就升到「${PRAC[r + 1].n}」` : '已經是最高階'}</span></div>
  ${wait ? '<button class="go" data-backto="1"><b>回到剛剛的實戰</b><span>接著打那一局</span></button><button class="again" data-prac><b>重新開一桌</b><span>剛剛那局不算</span></button>' : `<button class="go" data-prac><b>直接開桌</b><span>每張 ${PRAC[r].sec} 秒</span></button>`}${lost[1] ? find(1) : ''}`;
  $('ranks').innerHTML = '<h2>八階稱號</h2>' + PRAC.map((l, i) => `<div class="${i < r ? 'fin' : i === r ? 'here' : 'far'}"><i>${i < r ? '✓' : i + 1}</i><p><b>${l.n}</b>${i === r ? '<em>你在這裡</em>' : ''}</p><span>每張 ${l.sec} 秒</span></div>`).join('') + (lost[1] ? '' : find(1));
  const n = nextC(), k = COURSE.indexOf(n), dn = COURSE.filter(full).length, held = heldGame(0);
  const lastId = S.last || (held ? 'lv' + held.lv : S.at && S.at[0]), old = COURSE.find(c => c.id === lastId && (!full(c) || (held && c.id === 'lv' + held.lv) || (liveGame(0) && c.id === 'lv' + S.lv)));
  $('carry').innerHTML = carryCard();
  $('next').innerHTML = (old && old !== n ? `<button class="go" data-backto="0">${T(old.ic)}<div><b>回到剛剛的課程</b><span>第 ${COURSE.indexOf(old) + 1} 課　${old.t}</span></div></button>` : '') + (n ? `<button class="go ${old && old !== n ? 'sub' : ''}" ${old === n ? 'data-backto="0"' : `data-course="${k}"`}>${T(n.ic)}<div><span>${old === n ? '回到剛剛的課程' : dn ? `已完成 ${dn} 課，接著練` : '從這裡開始'}</span><b>第 ${k + 1} 課　${n.t}</b><span>${n.d}</span></div></button>` : '<p class="lead">全部的課都完成了，可以上桌了。想練哪一項，下面都能再進去。</p>') + (lost[0] ? find(0) : '');
  $('path').innerHTML = stageHTML((c, i) => `${{ 0: '<h2>先學會怎麼打</h2>', 7: '<h2>慢慢打、學算台</h2>', 11: '<h2>加快，練到 8 秒一張</h2>' }[i] || ''}<button data-course="${i}" class="${full(c) ? 'fin' : c === n ? 'now' : ''}"><i>${i + 1}</i><div><b>${c.t}</b><span>${c.d}</span></div><em>${full(c) ? '完成' : got(c) ? `${got(c)}／${c.need}` : c.need > 1 ? c.unit ? `胡 ${c.need} 局` : `${c.need} 題` : ''}</em></button>`) + (lost[0] ? '' : find(0));
}
// 找回進度：課程點上完的最後一課（只會增加，不會取消已完成的）；實戰點之前的位階
const findSheet = i => sheet(`<h2>${i ? '你之前是第幾階？' : '你上完到第幾課？'}</h2><p>${i ? '點一下就回到那一階。' : '點最後上完的那一課，前面的會一起標成完成。'}</p><div class="flist">${(i ? PRAC.map(l => l.n) : COURSE.map(c => c.t)).map((t, k) => `<button data-${i ? 'frk' : 'fco'}="${k}"><i>${k + 1}</i>${t}</button>`).join('')}</div><button data-x="close" style="position:sticky;bottom:0;width:100%">取消</button>`);
/* 備份：把「上完哪些課、第幾階」縮成幾個字，跟在網址後面（#home-課程-位階）。
   手機的紀錄不見時，重新打開同一頁就能問要不要接回來。課程只能往 COURSE 後面加，順序不能動。 */
const code = () => { const b = COURSE.reduce((a, c, i) => a + (full(c) ? 2 ** i : 0), 0), k = Number.isInteger(S.rk) ? S.rk + 1 : 0; return b || k ? `-${b.toString(36)}-${k}` : ''; };
let carry = null; // 網址上帶來、還沒決定要不要接回來的進度
function readTag() {
  const m = /^#[a-z]+-([0-9a-z]{1,8})-([0-8])$/.exec(location.hash); if (!m || COURSE.some(got) || S.rk !== undefined) return;
  const b = parseInt(m[1], 36), l = COURSE.filter((c, i) => Math.floor(b / 2 ** i) % 2), k = +m[2] - 1; if (l.length || k >= 0) carry = { l, k, tag: m[0].replace(/^#[a-z]+/, '') };
}
const tag = () => { const h = '#' + (view || 'home') + (carry ? carry.tag : code()); if (view && location.hash !== h) location.replace(h); };
const carryCard = () => carry ? `<div class="carry"><p><b>找到之前的進度</b>${[carry.l.length ? `上完 ${carry.l.length} 課` : '', carry.k >= 0 ? `實戰第 ${carry.k + 1} 階「${PRAC[carry.k].n}」` : ''].filter(Boolean).join('，')}</p><button class="go" data-carry="1">接著學</button><button data-carry="0">我是新來的，從頭開始</button></div>` : '';
function useCarry(yes) { if (yes) { carry.l.forEach(c => { S.done[c.id] = Math.max(S.done[c.id] || 0, c.need); S.fin[c.id] = 1; }); if (carry.k >= 0) { S.rk = carry.k; S.miss = 0; } } carry = null; save(); home(); tag(); scrollTo(0, 0); }
const VIEWS = ['home', 'learn', 'tai', 'drill', 'play'];
let view = '';
// 打開時如果停在牌局，會先回首頁，等人按「回到剛剛的實戰」，免得時間先跑掉
function show(e, at) {
  const h = at || location.hash.slice(1).split('-')[0], v = VIEWS.includes(h) ? h : 'home';
  if (v === view) return tag(); view = v; document.body.dataset.v = v; SOUND.hush();
  VIEWS.forEach(x => $(x).hidden = x !== v); scrollTo(0, 0); if ($('sheet').open) shut();
  ({ home, learn, tai, drill, play })[v](); tag();
}
addEventListener('hashchange', show);

/* ================= 課程：說明頁＋考題 ================= */
let les = '', pg = 0, dc = [4, 2, 4], ringQ = null, qz = null;
const big = (a, w = 44) => `<div class="art" style="--w:${w}px">${a.map(g => `<span class="g">${g.map(t => typeof t === 'number' || t === 'b' ? T(t) : `<b>${t}</b>`).join('')}</span>`).join('')}</div>`;
const seq = (a, n) => Array.from({ length: n }, (_, i) => a + i);
const P = (h, p, art = '') => () => `${art && `<div class="felt pad">${art}</div>`}<h3>${h}</h3><p>${p}</p>`;
const WALL = [
  n => ['四個人怎麼坐', '你坐在下面。右手邊是「下家」，對面是「對家」，左手邊是「上家」。你打完，就輪到右手邊的下家。', {}, 0, 'n'],
  n => ['莊家是誰', '每局有一個人做莊，先拿牌、先打牌，輸贏都多算 1 台。莊家胡牌或沒人胡，就繼續做莊；別人胡了，換右手邊那家做。', {}, 0, 'm'],
  n => ['什麼是「圈」', '四個人都做過莊，叫一圈。第一圈是東風圈，再來是南風圈、西風圈、北風圈。', {}, 0, 'w'],
  n => ['四面牌牆，每面 18 墩', '牌蓋著，兩張疊在一起叫一墩。四面共 72 墩、144 張。', {}, 0, ''],
  n => ['莊家擲骰子，決定誰家開門', `這裡你是莊家。從自己數「1」，往右手邊（逆時針）一家一家數，數到 ${n} 是${WHO[(n - 1) % 4]}，就從${(n - 1) % 4 ? WHO[(n - 1) % 4] : '自己'}門前開門。<br><b>好記：</b>5、9、13、17 是自己；6、10、14、18 是下家；3、7、11、15 是對家；4、8、12、16 是上家。`, {}, 0, 'd'],
  n => ['開門那一家算「東」', `${WHO[(n - 1) % 4]}開門，所以這局${WHO[(n - 1) % 4]}是東，往右手邊依序是南、西、北，你是${WIND[(4 - (n - 1) % 4) % 4]}。算門風和正花都看這個，不是看誰做莊。`, { flag: 1 }, 0, 'd', 1],
  n => ['看骰盅，就知道誰是什麼風', `中間綠色是圈風，現在是東風圈。四邊是四家的風，黃底是你、紅底是莊家。打牌時骰盅在畫面最上面，點一下會放大，還會列出這局哪些牌有台。`, {}, 0, 'c'],
  n => ['從右邊數，留下同樣的墩數', `開門那一家從自己的右手邊數 ${n} 墩留著，下一墩就是第一手要拿的牌。數到底了就接著下一面。`, { marks: 1, flag: 0 }, 0, 'd'],
  n => ['抓牌：一次兩墩', '從莊家開始，每人一次拿兩墩（4 張），逆時針輪四趟，每人 16 張。莊家再多拿一張，所以莊家先打。', { marks: 1 }, 65, ''],
  n => ['輪到你：摸一張，打一張', '在「摸」拿一張，再從手上丟一張，所以手上一直是 16 張。拿牌的方向是順時針，接著上一個人拿走的地方往下拿。輪流的順序剛好相反，是逆時針，你打完輪到右手邊的下家。', { marks: 1, hot: 'head' }, 79, ''],
  n => ['摸到花：到「補」補一張', '摸到春夏秋冬、梅蘭竹菊，直接放到自己前面，再到牌牆的尾巴補一張。槓牌也是在這裡補。開局時從莊家開始，輪流把花補完。', { marks: 1, hot: 'tail', tail: 3 }, 79, 'f'],
  n => ['剩 8 墩就流局', '最後 8 墩（16 張，灰色）留著不摸。還沒有人胡就是流局，莊家連莊。', { marks: 1, tail: 5, keep: true }, 123, '']];
const wallPage = f => () => {
  const n = add3(dc), s = f(n), st = openAt(0, n);
  return `<div class="felt table">${ring({ start: st, head: s[3], marks: false, ...s[2] })}<div class="lcenter">${s[4] === 'd' ? dice(dc) + `<b>${n} 點</b>` : s[4] === 'f' ? TS([34, 35, 38, 39]) : s[4] === 'w' ? TS([27, 28, 29, 30]) : s[4] === 'c' ? cup((n - 1) % 4, 0, 0) : ''}</div>${s[4] === 'n' || s[4] === 'm' ? seats(null, s[4] === 'm' ? 0 : -1) : ''}${s[5] ? seats((n - 1) % 4, 0) : ''}</div><h3>${s[0]}</h3><p>${s[1]}</p>${s[4] === 'd' ? '<button data-l="dice">再擲一次骰子</button>' : ''}`;
};
const LES = {
  tiles: { pages: [
    P('萬子', '上面是數字，下面是紅色的「萬」。一萬到九萬，每種 4 張。', big([seq(0, 9)])),
    P('筒子', '數圓圈有幾個。一筒是一個大圓。', big([seq(9, 9)])),
    P('條子', '數竹子有幾根。只有一條例外，畫的是一隻鳥。', big([seq(18, 9)])),
    P('字牌', '東南西北、中發白，每種 4 張。沒有數字，不能連號。空的藍框是白板。', big([seq(27, 4), seq(31, 3)])),
    P('花牌', '春夏秋冬、梅蘭竹菊，各只有 1 張。花不算在手牌裡，拿到就亮出來，再補一張。左上角的號碼算台時會用到。', big([seq(34, 4), seq(38, 4)]))], quiz: qTiles },
  sets: { pages: [
    P('胡牌＝五組加一對', '手上平常 16 張，加上胡的那張是 17 張：五組，每組三張，再加一對當「眼」。', big([[0, 1, 2], [13, 13, 13], [22, 23, 24], [16, 17, 15].sort(byNo), [31, 31, 31], [6, 6]], 34)),
    P('順子：同花色三個連號', '三、四、五萬是一組。花色要一樣，號碼要連著。', big([[2, 3, 4], [14, 15, 16], [24, 25, 26]])),
    P('刻子：三張一模一樣', '數字牌和字牌都可以。', big([[4, 4, 4], [27, 27, 27], [19, 19, 19]])),
    P('這些不算一組', '花色不同不行，八九接一也不行，字牌連在一起也不行。', big([[2, 12, 22], [7, 8, 0], [27, 28, 29]])),
    P('眼：兩張一樣的', '整副牌只要一對眼。沒有眼，五組湊齊了也不能胡。', big([[21, 21], [32, 32]]))], quiz: qSets },
  wall: { pages: WALL.map(wallPage) },
  toss: { pages: [
    P('先找出有伴的牌', '已經成組的、成對的、連號的，都有伴，先留著。剩下孤單的一張，就是該丟的。', big([[3, 4, 5], [14, 15], [19, 19], ['丟', 30]])),
    P('第一個丟：單張的字牌', '東南西北、中發白不能連號，只有一張最沒用。如果有兩張就先留著，等著碰。', big([['丟', 29], ['留', 31, 31]])),
    P('再來丟：孤單的一和九', '一只能往上連，九只能往下連，比中間的牌難湊。', big([['丟', 8], ['留', 12, 13]])),
    P('連號比跳號好', '五、六等四和七，有兩種機會。四、六只等五，只有一種。要拆的時候，先拆跳號的。', big([['留', 13, 14], ['拆', 21, 23]])),
    P('八秒打一張的訣竅', '別人在打牌的時候，就先想好自己下一張要丟什麼。摸進來沒用，就照原本想的丟。')], quiz: qToss },
  calls: { pages: [
    P('吃：只能吃左手邊的上家', '上家剛打的牌，能跟你手上兩張湊成順子就能吃。字牌不能吃，對家和下家打的也不能吃。攤開時，吃進來的那張放中間。', big([[3, 4], ['＋', 5]])),
    P('碰：誰打的都可以', '手上有兩張一樣的，任何一家打出第三張，都能碰。碰比吃優先。', big([[13, 13], ['＋', 13]])),
    P('明槓：手上三張，別人打第四張', '攤開四張，再到牌尾「補」一張，然後才打牌。上家打的牌不能槓，只能碰。', big([[31, 31, 31], ['＋', 31]])),
    P('暗槓：四張都自己摸到', '輪到你時可以槓，牌蓋著放，仍然算門清，也要補一張。不急著槓也可以，留著當順子用。', big([['b', 22, 22, 'b']])),
    P('加槓：碰過的又摸到第四張', '可以加上去，再補一張。小心別人剛好聽這張，會被「搶槓」胡走。', big([[24, 24, 24], ['＋', 24]])),
    P('大家都要時，誰先拿', '胡最優先，再來是碰和槓，最後才是吃。兩家同時要胡，這裡由打牌那家的下一家先胡。'),
    P('喊了之後', '把那一組攤開放在門前，不用摸牌，直接打一張。攤開的牌不能再收回手上，也就沒有「門清」了。', big([[3, 4, 5], [13, 13, 13]]))], quiz: qCall },
  wait: { pages: [
    P('聽牌：只差一張', '四組加一對都好了，最後一組差一張，就叫聽牌。這時要記住自己在等哪幾張。', big([[2, 2], [5, 6], ['等', 4, 7]])),
    P('兩面：兩頭都能胡', '有五、六萬，四萬和七萬都可以。這種最好胡。', big([[4, 5], ['等', 3, 6]])),
    P('中洞和邊張：只有一種能胡', '四、六萬只等五萬，叫中洞。一、二萬只等三萬，叫邊張。比較難胡，所以多 1 台。', big([[3, 5], ['等', 4]]) + big([[0, 1], ['等', 2]])),
    P('單吊：五組都好了，等眼', '手上多一張，等另一張一樣的湊成一對。也多 1 台。', big([[31], ['等', 31]])),
    P('對碰：兩對等一張', '手上有兩對，任何一對變成三張就胡，另一對當眼。', big([[1, 1], [14, 14], ['等', 1, 14]])),
    P('胡的兩種方式', '別人打出來你胡，叫放槍，只有他付錢。自己摸到叫自摸，三家都付。要胡的時候喊一聲，再把牌攤開。')], quiz: qWait }
};
/* ================= 高階課：每頁一張圖、兩三句話；題目由電腦出，答案用牌理引擎算 ================= */
const rowT = (s, a) => `<div class="look"><b>${s}</b>${TS(a)}</div>`;
const rowG = (s, g) => `<div class="look"><b>${s}</b><span class="tiles sep">${g.map(m => TS(m)).join('')}</span></div>`;
const bars = l => `<div class="dg">${l.map(([a, b, n, em, best]) => `<div class="${best ? 'best' : ''} ${a ? '' : 'txt'}">${a}<p><b>${b}<em>${em}</em></b><span><i style="width:${Math.max(2, n)}%"></i></span></p></div>`).join('')}</div>`;
const pg3 = (h, p, more) => () => `<h3>${h}</h3><p>${p}</p>${more}`;
const scene = s => `<div class="scene">${s}</div>`;
const any = a => MJ.shuffle([...a]), opt = l => any(l).map(t => [String(t), T(t)]);
const until = f => { for (; ;) { const r = f(); if (r) return r; } };
const steps = n => n < 0 ? '胡了' : n === 0 ? '已經聽牌' : `還差 ${n} 張才聽牌`;
// 不重複的牌組：每一門花色分成幾段，互不相連
const blank = () => MJ.count([]), sub = (c, g) => g.every(t => t >= 0 && ++c[t] < 5);
const inSuit = (a, n) => a % 9 + n <= 9;
const rset = () => { if (rnd(4) === 0) { const t = rnd(34); return [t, t, t]; } const a = rnd(3) * 9 + rnd(7); return [a, a + 1, a + 2]; };
const both = () => { const a = rnd(3) * 9 + 1 + rnd(6); return [a, a + 1]; }; // 兩面
const weak = () => { const s = rnd(3) * 9; return rnd(2) ? [s + 1 + rnd(5)].flatMap(a => [a, a + 2]) : pick([[s, s + 1], [s + 7, s + 8]]); };
const need2 = g => g[1] - g[0] === 2 ? [g[0] + 1] : [g[0] % 9 ? g[0] - 1 : -1, g[1] % 9 < 8 ? g[1] + 1 : -1].filter(t => t >= 0);
// 各組之間不能剛好又搭在一起，免得說明對不上
const apart = gs => gs.every((g, i) => gs.every((h, j) => i >= j || g.every(a => h.every(b => !(a === b || (isNum(a) && isNum(b) && (a / 9 | 0) === (b / 9 | 0) && Math.abs(a - b) < 3))))));
const tidy = gs => gs.slice().sort((a, b) => a[0] - b[0]);
const leftOf = (...a) => { const l = Array(34).fill(4); a.flat(9).forEach(t => l[t]--); return l; };

/* 18 打哪張安全。危險程度：電腦打一萬兩千局數出來的（對方已經聽牌時） */
const DANGER = [null, ['他自己打過', 2, '很安全'], ['剛剛才有人打過', 2, '很安全'], ['字牌，看到兩張以上', 5, '很安全'], ['一和九', 32, '還好'], ['二和八', 50, '有點危險'], ['三到七', 85, '最危險']];
const SAFE = [
  P('有人攤開三組，就快胡了', '這時要小心。你打的牌讓他胡，叫放槍，錢由你一個人付。', big([[31, 31, 31], [2, 3, 4], [24, 24, 24]], 34)),
  P('安全：他自己打過的牌', '他打掉，就是用不到。他打過九筒，你就打九筒。', rowT('他打過的', [29, 17, 8, 19]) + big([['你打', 17]], 48)),
  P('也安全：剛剛才有人打過的牌', '上家剛打六萬，沒有人胡，表示現在沒有人在等六萬。你馬上跟著打，一樣安全。', big([['上家打', 5]], 48) + big([['你跟著打', 5]], 48)),
  P('也安全：已經看到兩張以上的字牌', '每種牌只有 4 張。桌上和你手上越多，別人就越用不到。', rowT('桌上', [30, 30]) + rowT('你手上', [30])),
  P('都沒有的話，打靠邊的', '一和九，別人比較用不到。中間的三到七，最多人在等，最危險。', big([['先打', 0, 8]], 48) + big([['少打', 3, 4, 5]], 48)),
  pg3('照這個順序挑', '前三種一樣安全，有哪一張就打哪一張。都沒有，再從靠邊的挑。', bars([[17, 1], [5, 2], [30, 3], [18, 4], [25, 5], [13, 6]].map(([t, k]) => [T(t), DANGER[k][0], DANGER[k][1], DANGER[k][2]])))];
const SCN = [[1,[[28,28,28],[15,17,16],[20,19,21]],[1,27,33,30,4,16],[20,33],[0,27,33,27,30,9,18,31,6,29,17,3,32,22,0,16,23,13,14,17],[[4,1],[18,4],[25,5],[5,6]],[5,8],{}],[3,[[24,24,24],[18,19,20],[4,6,5]],[27,31,32,0,17,7,23],[27,25,8,26],[27,1,33,8,30,31,17,26,16,0,12,8,0,18],[[7,1],[19,5],[22,6]],[19,22],{}],[3,[[32,32,32],[10,9,11],[16,16,16]],[30,26,0,29,33,5,17,12],[4,33],[28,28,29,27,30,19,32,2,29,4,10,0,8,8,17],[[26,1],[7,5],[11,6]],[18,21],{}],[1,[[7,7,7],[14,16,15],[26,26,26]],[27,28,17,30,22,5,32,32],[2],[29,30,27,9,27,32,3,31,31,18,18,10,9,30,30,0,24,6],[[22,1],[10,5],[13,6]],[10,13],{}],[3,[[27,27,27],[0,1,2],[32,32,32]],[28,31,7,0,18,3,26,9],[18,2],[25,30,30,10,28,0,17,1,31,7,33,31,20,9,10,29,32,5,9,13],[[26,1],[25,5],[24,6]],[21,24],{}],[3,[[28,28,28],[10,10,10],[10,9,11]],[18,31,33,0,25,31,21,3],[1,24,24,8],[8,29,30,31,18,3,5,2,30,12,28,0,33,29,8,22,14],[[0,1],[16,5],[20,6]],[13,16],{}],[3,[[8,8,8],[6,8,7],[17,17,17]],[0,30,7,7,16,0,6],[12,26],[0,30,28,30,6,7,17,31,33,9,32,29,0,13,33,32,29,33,15,1],[[16,1],[9,4],[10,5],[2,6]],[22],{}],[1,[[14,14,14],[6,6,6],[27,27,27]],[28,10,32,7,18,5,24,13,23],[11],[28,33,33,31,10,32,32,10,28,8,32,9,16,29,18,9,0],[[11,2],[1,5],[21,6]],[14,17],{}],[3,[[29,29,29],[30,30,30],[24,25,26]],[10,27,16,9,0,0],[33],[28,7,28,10,27,27,8,4,1,31,28,1,8,33,10,33,1],[[26,4],[19,5],[4,6]],[18,21],{}],[2,[[14,14,14],[32,32,32],[23,25,24]],[27,33,5,27,20,9,10,2],[33,1,4],[28,0,28,1,8,27,31,31,30,3,9,18,27,28,13,33],[[4,2],[17,4],[25,5],[6,6]],[16],{}],[3,[[31,31,31],[5,6,7],[18,20,19]],[30,8,9,17,27,2,19],[30,28],[29,30,29,27,8,32,17,19,14,1,18,33,33],[[26,4],[25,5],[5,6]],[5,8],{}],[2,[[32,32,32],[10,9,11],[16,16,16]],[30,26,0,29,33,5,17,12,31],[15,11],[28,28,29,27,30,19,32,2,29,4,10,0,8,8,17,4,33,26,30],[[11,2],[9,4],[10,5],[23,6]],[18,21],{}],[2,[[32,32,32],[30,30,30],[23,24,25]],[29,10,26,27,31,5,28,25],[12,14],[29,31,27,17,10,17,15,27,17,31,13,28,7,24,2,33,15,31],[[14,2],[8,4],[19,5],[21,6]],[19,22],{}],[1,[[28,28,28],[26,26,26],[18,19,20]],[27,5,18,25,5,22,6,19,32],[17,3],[33,18,28,29,29,29,19,3,7,29,6,23,33,7,20,11,9,32,6,31],[[3,2],[26,4],[16,5],[12,6]],[1,12],{}],[2,[[31,31,31],[33,33,33],[4,3,5]],[29,7,27,9,25,27,14,10,9],[11,9],[28,29,27,30,31,29,30,17,27,8,26,28,30,3,8,4,25,33],[[0,4],[1,5],[13,6]],[13],{}],[2,[[18,18,18],[32,32,32],[9,10,11]],[28,3,32,24,6,1],[33,3],[30,30,27,31,0,19,1,29,26,19,8,22,17,33,4],[[30,3],[9,4],[10,5],[11,6]],[23,26],{"30":3}],[1,[[29,29,29],[30,30,30],[18,18,18]],[17,26,33,32,8,11],[22,9],[30,0,7,17,26,17,32,11,26,10,8,13,6,10,32],[[22,2],[0,4],[19,5],[5,6]],[23],{}],[3,[[27,27,27],[26,26,26],[23,25,24]],[16,16,10,7,19],[33],[31,18,1,0,13,10,27,17,30,32,28,30,17,28,18],[[32,3],[26,4],[25,5],[20,6]],[20],{"32":2}],[2,[[12,12,12],[8,8,8],[0,2,1]],[29,9,17,26,33,11,14,11],[21,7,29,15],[29,9,18,0,32,32,18,9,15,0,30,7,18,30,17,1,17,24,3,3],[[15,2],[8,4],[13,6]],[22,25],{}],[1,[[18,18,18],[4,4,4],[28,28,28]],[29,27,0,17,31,33,8,8,31],[1,20],[30,30,27,9,1,31,31,27,32,32,33,7,10,16,19,26,23,12,13,17,18],[[32,3],[25,5],[21,6]],[4,7],{"32":3}],[1,[[26,26,26],[10,9,11],[0,2,1]],[31,28,33,8,28,20,11,14],[0,0],[29,27,28,27,33,9,9,8,3,31,33,29,11,33,22,32,1,29,9,6],[[18,4],[25,5],[2,6]],[12,15],{}],[2,[[31,31,31],[27,27,27],[7,7,7]],[28,17,23,11,13,25,27,31],[22,18],[28,17,18,28,10,18,29,9,28,8,25,32,3,0],[[32,3],[10,5],[12,6]],[12,15],{"32":2}],[1,[[7,7,7],[27,27,27],[10,10,10]],[26,0,13,0,0,2,11,9],[16,25],[28,28,17,9,29,8,15,8,2,26,18],[[28,3],[1,5],[14,6]],[14,17],{"28":3}],[3,[[29,29,29],[32,32,32],[18,20,19]],[28,27,0,22,10,10,17],[21],[27,28,33,33,0,5,33,26,31,17,15,2,31],[[31,3],[18,4],[25,5],[20,6]],[6,13],{"31":3}],[2,[[3,3,3],[11,10,12],[23,22,24]],[12,30,0,0,16,31],[1],[29,33,30,32,33,30,0,29,29,7,10,31,26,31,27,4,1,29],[[32,3],[8,4],[6,6]],[6],{"32":2}]]; // 每題只有一張安全牌（1～3 級一樣安全，不可以放在同一題比）
let safeQ = [];
function qSafe() {
  if (!safeQ.length) safeQ = any(SCN.map((_, i) => i));
  const [f, ms, his, now, old, o, w, vis] = SCN[safeQ.pop()], who = WHO[f], [b, br] = o[0], hon = old.filter(t => t > 26).sort(byNo);
  const say = [null, `${who}自己打過${name(b)}，他用不到。`, `剛剛才有人打${name(b)}，沒有人胡，表示${who}沒有在等。`, `桌上的加你手上的，${name(b)}已經看到 ${vis[b]} 張。`, `沒有前面那幾種安全牌，就打靠邊的${name(b)}。`][br];
  return { h: `${who}快胡了，你打哪張最安全？`, art: scene(rowG(who + '攤開的', ms) + rowT(who + '打過的', his) + rowT('剛剛別家打的', now) + (o.some(x => x[0] > 26) && hon.length ? rowT('桌上其他的字牌', hon) : '')),
    o: any(o).map(([x]) => [String(x), T(x)]), r: [String(b)], why: say,
    more: bars(o.map(([x, r], i) => [T(x), DANGER[r][0], DANGER[r][1], DANGER[r][2], !i])) + `<p>揭曉：${who}在等${TS(w)}</p>` };
}

/* 19 誰快胡了：十次裡大約幾次已經聽牌（[剩牌多寡][攤開幾組][最近兩張有幾張是三到七]），電腦打五千局量的 */
const READY = { 24: [[9, 17, 30], [20, 33, 44], [37, 50, 63], [52, 66, 70]], 12: [[21, 30, 39], [35, 48, 55], [54, 62, 67], [65, 74, 80]] };
const midN = a => a.filter(t => t < 27 && t % 9 > 1 && t % 9 < 7).length;
const ten10 = p => `十次有 ${Math.max(1, Math.round(p / 10))} 次`;
const FAST = [
  P('先看攤開幾組', '攤開越多組，離胡越近。攤開三組的人，要最小心。', rowG('攤開一組', [[31, 31, 31]]) + rowG('攤開三組，快胡了', [[4, 5, 6], [13, 13, 13], [24, 25, 26]])),
  P('再看他最近打什麼', '一開始大家都丟字牌、一和九。開始丟中間的三到七，表示他的牌快好了。', rowT('還早', [30, 0]) + rowT('快好了', [4, 14])),
  P('最後看牌牆剩幾張', '牌越少，大家的牌都越好。畫面上方寫著剩幾張，不到 45 張，每一家都要小心。', '<p class="huge">剩 44 張</p>'),
  pg3('攤開幾組，有多危險', '牌牆剩 40 張左右時，十次大約有幾次已經聽牌：', bars([1, 2, 3, 4].map(k => { const p = [28, 46, 64, 94][k - 1]; return ['', `攤開${'一二三四'[k - 1]}組`, p, `${Math.round(p / 10)} 次`]; })))];
function qFast() {
  return until(() => {
    const rest = pick([24, 12]), l = [1, 2, 3].map(i => { const m = rnd(4), last = [0, 1].map(() => rnd(2) ? rnd(3) * 9 + 2 + rnd(5) : pick([0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33])); return { i, g: Array.from({ length: m }, rset), last, p: READY[rest][m][midN(last)] }; });
    const c = blank(); if (!l.every(x => x.g.every(g => sub(c, g)) && sub(c, x.last))) return;
    const s = l.slice().sort((a, b) => b.p - a.p); if (s[0].p - s[1].p < 14 || !s[0].g.length) return;
    const a = s[0], more = a.g.length > s[1].g.length;
    return { h: '哪一家最可能快胡了？', art: scene(l.map(x => `<div class="fam"><h4>${WHO[x.i]}</h4>${x.g.length ? rowG('攤開的', x.g) : '<div class="look"><b>攤開的</b><u>沒有</u></div>'}${rowT('最近打的', x.last)}</div>`).join('')),
      o: l.map(x => [String(x.i), WHO[x.i]]), r: [String(a.i)], why: more ? `${WHO[a.i]}攤開 ${a.g.length} 組，最多。${midN(a.last) ? '又在丟中間的牌。' : ''}` : `攤開的組數差不多，但${WHO[a.i]}開始丟中間的牌，表示快好了。`,
      more: `<p>牌牆剩 ${rest + 16} 張時，大約有多少機會已經聽牌：</p>` + bars(s.map((x, k) => ['', WHO[x.i], x.p, ten10(x.p), !k])) };
  });
}

/* 20 衝還是躲 */
const PUSH = [
  P('衝和躲是什麼', '衝，就是不管危險，照自己的牌打。躲，就是先不胡，只打安全的牌。', big([['衝', 13], ['躲', 30]], 48)),
  P('已經聽牌：衝', '你也只差一張就胡，值得拚。', big([[2, 3, 4], [9, 10, 11], [31, 31, 31], [19, 20, 21], [6, 6], [14, 15]], 30)),
  P('還差兩張才聽牌：躲', '有人快胡了，你還差很遠，多半來不及。先打安全的牌。', big([[2, 3, 4], [9, 10, 11], [31, 31, 31], [19, 20], [14, 15], [6], [24], [29]], 30)),
  P('還差一張才聽牌：看牌牆', '自己還能摸 8 次以上，可以衝。只剩 3 次以下，就躲。', '<p class="huge">還能摸幾次？</p>'),
  pg3('有人快胡時，這樣決定', '三種情形，記這三句就好。', '<ul class="say3"><li><b>聽牌了</b>衝</li><li><b>差一張</b>牌還多就衝，牌少就躲</li><li><b>差兩張以上</b>躲</li></ul>')];
function qPush() {
  return until(() => {
    const s = rnd(3), T0 = s === 1 ? pick([1, 2, 3, 8, 9, 10]) : s ? pick([2, 3, 4, 5]) : pick([3, 4, 5, 6]), foe = 1 + rnd(3), fm = [rset(), rset(), rset()], pr = rnd(34), dz = rnd(3) * 9 + 2 + rnd(5);
    const gs = s === 0 ? [rset(), rset(), rset(), rset(), [pr, pr], both()] : s === 1 ? [rset(), rset(), rset(), [pr, pr], both(), both(), [27 + rnd(7)]] : [rset(), rset(), rset(), both(), both(), [27 + rnd(7)], [27 + rnd(7)], [27 + rnd(7)]];
    const all = [...gs, [dz]]; if (!apart(all)) return; const c = blank(); if (!all.every(g => sub(c, g)) || !sub(c.slice(), fm.flat())) return;
    const h = count(gs.flat()), l = leftOf(gs, fm, [dz]), im = MJ.improves(h, 0, l), win = MJ.winRate(im.s, im.n, T0); if (im.s !== s) return;
    const go = win > .22; if (!go && win > .07) return;
    return { h: `${WHO[foe]}快胡了。你要衝，還是躲？`, art: scene(rowG(WHO[foe] + '攤開的', fm) + `<div class="look"><b>你的牌</b></div>`) + big(tidy(gs.filter(g => g.length > 1)).concat([gs.filter(g => g.length < 2).flat()].filter(g => g.length)), 30), p: `你${steps(s)}，還能摸 ${T0} 次。<br>衝，要打危險的${TS([dz])}`,
      o: [['衝', '衝'], ['躲', '躲']], r: [go ? '衝' : '躲'], why: s === 0 ? '你已經聽牌，值得拚。' : s === 2 ? '你還差兩張，來不及，先躲。' : go ? `只差一張，還能摸 ${T0} 次，可以衝。` : `還差一張，只能再摸 ${T0} 次，來不及，先躲。`,
      more: bars([['', '你胡牌的機會', win * 100, win < .05 ? '很小' : ten10(win * 100)]]) };
  });
}

/* 21 起手定方向 */
const PLAN = [
  P('拿到牌，先數兩件事', '數有幾對，再數哪一種花色最多。然後決定往哪裡做。', big([[3, 3], [13, 13], [27, 27]], 36)),
  P('有五對以上：可以做碰碰胡', '碰碰胡，就是五組都是三張一樣的，多 4 台。對子都留著，等著碰。', big([[3, 3], [13, 13], [22, 22], [27, 27], [32, 32]], 32)),
  P('同花色加字牌有 12 張以上：可以做混一色', '混一色，就是整副只有一種花色加字牌，多 4 台。別的花色先丟。', big([[0, 1, 2, 4, 5, 6, 7, 8], [27, 27, 31, 31]], 32)),
  P('都不是：早點胡就好', '大部分的牌都是這種。先丟單張的字牌，留連在一起的牌，早點聽牌。', big([[2, 3], [11, 12, 13], [20, 21], [15, 15]], 32))];
const WAYS = ['碰碰胡', '混一色', '早點胡'];
function qPlan() {
  return until(() => {
    const k = rnd(3); let h = [];
    if (k === 0) { const s = any(seq(0, 34)).slice(0, 11); h = [...s.slice(0, 5 + rnd(2)).flatMap(t => [t, t])]; for (const t of s.slice(6)) if (h.length < 16) h.push(t); }
    else if (k === 1) { const u = rnd(3) * 9, own = any([...seq(u, 9), ...seq(u, 9), ...seq(27, 7), ...seq(27, 7)]).slice(0, 12 + rnd(2)); h = own; while (h.length < 16) { const t = rnd(27); if ((t / 9 | 0) !== u / 9) h.push(t); } }
    else h = any(seq(0, 136).map(x => x >> 2)).slice(0, 16);
    if (h.length !== 16) return; h.sort(byNo); const c = count(h); if (c.some(n => n > 4)) return;
    const pairs = c.filter(n => n > 1).length, hon = h.filter(t => t > 26).length, su = [0, 1, 2].map(s => h.filter(t => t < 27 && (t / 9 | 0) === s).length), m = Math.max(...su), one = m + hon;
    if (k === 0 ? pairs < 5 || one > 10 : k === 1 ? one < 12 || pairs > 3 || m < 7 : pairs > 3 || one > 9) return;
    const g = [0, 1, 2, 3].map(s => h.filter(t => (t < 27 ? t / 9 | 0 : 3) === s)).filter(x => x.length), nm = '萬筒條'[su.indexOf(m)];
    return { h: '剛拿到這副牌，往哪裡做？', art: big(g, 32), o: WAYS.map(x => [x, x]), r: [WAYS[k]], why: [`有 ${pairs} 對，對子很多，可以做碰碰胡。`, `${nm}子加字牌共 ${one} 張，可以做混一色。`, `只有 ${pairs} 對，最多的${nm}子加字牌也只有 ${one} 張。早點胡就好。`][k] };
  });
}

/* 22 五組就夠 */
const FIVE = [
  P('胡牌只要五組加一對', '兩張連在一起、等第三張的，叫「搭子」。搭子和成組的加起來，五組就夠。', big([['搭子', 13, 14]], 48)),
  P('多出來的，早點拆', '這裡有三組、一對、三個搭子。搭子只用得到兩個，要拆掉一個。', big([[2, 3, 4], [9, 10, 11], [31, 31, 31], [6, 6]], 28) + big([[14, 15], [20, 21], [24, 26]], 40)),
  P('先拆只等一種牌的', '五、六筒，四筒和七筒都可以。七、九條，只能等八條。所以拆七、九條。', big([['留', 13, 14], ['拆', 24, 26]], 44)),
  P('也要看桌上', '等的牌如果都被打出來了，這個搭子就沒用了，先拆它。', rowT('桌上', [12, 12, 12, 15, 15, 15]) + big([['拆', 13, 14]], 44))];
function qFive() {
  return until(() => {
    const dead = rnd(2), pr = rnd(34), ps = [both(), both(), dead ? both() : weak()], gs = [rset(), rset(), rset(), [pr, pr], ...ps];
    if (!apart(gs)) return; const nd = ps.map(need2), all = nd.flat(); if (new Set(all).size !== all.length) return;
    const c = blank(); if (!gs.every(g => sub(c, g))) return;
    const see = dead ? any([nd[2][0], nd[2][0], nd[2][0], nd[2][1], nd[2][1], nd[2][1], rnd(27), rnd(27)]) : []; if (!sub(c.slice(), see)) return;
    const L = leftOf(gs, see), r = MJ.rankDiscards(count(gs.flat()), 0, L); if (!ps[2].includes(r[0].t) || r.some(x => !ps[2].includes(x.t) && x.n >= r[0].n - 1)) return;
    const liv = nd.map(a => a.reduce((s, t) => s + L[t], 0));
    return { h: '搭子多了一個，要拆哪一個？', art: big(tidy(gs.slice(0, 4)), 30) + big(tidy(ps), 40) + (dead ? scene(rowT('桌上已經打出來的', see.sort(byNo))) : ''), o: tidy(ps).map(g => [String(g), TS(g)]), r: [String(ps[2])],
      why: dead ? `它等的牌，桌上已經有 ${8 - liv[2]} 張，剩很少了。` : `${TS(ps[2])}只能等${TS(nd[2])}一種。另外兩個都能等兩種。`, more: bars(ps.map((g, i) => [i, g]).sort((a, b) => liv[a[0]] - liv[b[0]]).map(([i, g], k) => ['', TS(g), liv[i] * 12, `還有 ${liv[i]} 張可等`, !k])) };
  });
}

/* 23 對子留幾對 */
const PAIRS = [
  P('只有一對：不要拆', '胡牌一定要有一對，叫做「眼」。只有一對時，留著它。', big([['留', 6, 6]], 48)),
  P('有兩對：剛剛好', '一對當眼，另一對等碰成三張。兩對都留。', big([[6, 6], [13, 13]], 48)),
  P('有三對：拆掉一對', '三對太多了，又比連號難湊。丟掉最難變三張的那一對。', big([['留', 6, 6], ['留', 13, 13], ['拆', 27, 27]], 40)),
  P('怎麼知道哪一對最難', '看桌上。同樣的牌已經打出兩張，就不會再有了，先拆它。', rowT('桌上', [27, 27]) + big([['拆', 27, 27]], 48))];
function qPairs() {
  return until(() => {
    const three = rnd(3) > 0;
    if (three) {
      const p = any(seq(0, 34)).slice(0, 3), gs = [rset(), rset(), rset(), ...p.map(t => [t, t]), both()]; if (!apart(gs)) return;
      const see = [p[2], p[2], ...any(seq(0, 34)).slice(0, 4)].sort(byNo), c = blank(); if (!gs.every(g => sub(c, g)) || !sub(c.slice(), see) || see.filter(t => t === p[0] || t === p[1]).length) return;
      const r = MJ.rankDiscards(count(gs.flat()), 0, leftOf(gs, see)); if (r[0].t !== p[2] || (r[1] && r[1].n >= r[0].n)) return;
      return { h: '有三對，要拆哪一對？', art: big([...tidy(gs.slice(0, 3)), gs[6]], 30) + big(tidy(gs.slice(3, 6)), 40) + scene(rowT('桌上已經打出來的', see)), o: tidy(gs.slice(3, 6)).map(g => [String(g[0]), TS(g)]), r: [String(p[2])], why: `${name(p[2])}桌上已經有兩張，不可能再變成三張。` };
    }
    const pr = rnd(34), w = weak(), gs = [rset(), rset(), rset(), [pr, pr], both(), both(), w]; if (!apart(gs)) return; const c = blank(); if (!gs.every(g => sub(c, g))) return;
    const r = MJ.rankDiscards(count(gs.flat()), 0, leftOf(gs)); if (!w.includes(r[0].t) || r.some(x => x.t === pr)) return;
    const bo = gs[4 + rnd(2)][rnd(2)], ot = pick(gs[0]); if (r.some(x => (x.t === bo || x.t === ot) && x.n >= r[0].n)) return;
    return { h: '這副牌只有一對。要丟哪一張？', art: big(tidy(gs), 32), o: opt([pr, r[0].t, bo, ot]), r: [String(r[0].t)], why: `${TS([pr, pr])}是唯一的一對，要留著當眼。${TS(w)}只能等一種牌，丟${name(r[0].t)}。` };
  });
}

/* 24 連在一起的牌在等什麼 */
const WAITS = [
  P('先把成組的拿開', '牌連在一起時，先拿走三張一組，再看剩下什麼。', big([[1, 2, 3], [4]], 48)),
  P('四張連號：等兩頭', '二三四五萬。拿走三四五，剩二，等二萬。拿走二三四，剩五，等五萬。', big([[1, 2, 3, 4], ['等', 1, 4]], 40)),
  P('五張連號：可以等三種', '三四五六七萬，另外有一對。二、五、八萬都可以胡。', big([[2, 3, 4, 5, 6], [31, 31]], 36) + big([['等', 1, 4, 7]], 40)),
  P('三張一樣，旁邊再一張', '三張四筒加一張五筒。拿走三張四筒，等五筒。拿兩張四筒當眼，剩四五筒，等三筒和六筒。', big([[12, 12, 12, 13], ['等', 11, 13, 14]], 36))];
function qWaits() {
  return until(() => {
    const u = rnd(3) * 9, k = rnd(4), a = u + rnd(k === 1 ? 5 : 6), e = pick([27 + rnd(7), (u + 9) % 27 + rnd(9)]), h = [[a, a + 1, a + 2, a + 3], [a, a + 1, a + 2, a + 3, a + 4, e, e], [a, a, a, a + 1], [a, a + 1, a + 1, a + 1]][k];
    const c = count(h), w = MJ.waits(c, 5 - (h.length - 1) / 3); if (!w.length || w.length > 4) return;
    const S1 = new Set([String(w)]), o = [w]; // 其他選項：少一種、多一種、換一種
    for (let i = 0; i < 60 && o.length < 3; i++) { let x = w.slice(); const y = u + rnd(9), z = rnd(3); if (z === 0 && x.length > 1) x.splice(rnd(x.length), 1); else if (z === 1 && x.length < 4) x.push(y); else x[rnd(x.length)] = y; x = [...new Set(x)].sort(byNo); if (!S1.has(String(x)) && x.length < 5) { S1.add(String(x)); o.push(x); } }
    if (o.length < 3) return;
    const why = k === 0 ? `拿走後面三張，等${name(a)}。拿走前面三張，等${name(a + 3)}。` : k === 1 ? `五張連號，兩頭的牌和正中間那張，都可以。` : `三張${name(k === 2 ? a : a + 1)}當一組，剩${name(k === 2 ? a + 1 : a)}，就等${name(k === 2 ? a + 1 : a)}。拿兩張${name(k === 2 ? a : a + 1)}當眼，剩${TS([a, a + 1])}，就等${TS(w.filter(t => t !== (k === 2 ? a + 1 : a)))}。`;
    return { h: '其他組都好了，剩這些。等哪幾張？', art: big(k === 1 ? [h.slice(0, 5), [e, e]] : [h], 40), o: any(o).map(x => [String(x), TS(x)]), r: [String(w)], why, tall: 1 };
  });
}

/* 25 吃碰划不划算 */
const CALLS = [
  P('能吃碰，不一定要吃碰', '先問自己：拿了這張，有沒有多一組？', big([['上家打', 5]], 52)),
  P('會多一組：可以拿', '四、五萬本來沒有成組，拿到六萬就成了。', big([[3, 4], ['＋', 5]], 48)),
  P('本來就成組：不要拿', '三四五萬已經是一組了。拿四五去吃六萬，剩下一張三萬，沒有比較好。', big([[2, 3, 4], ['＋', 5]], 48)),
  P('只有一對：不要碰', '碰了就沒有眼，還要再找一對，反而變慢。', big([['只有這一對', 6, 6]], 48)),
  P('攤開就收不回來', '別人看得到，手上能躲的牌也變少。沒有多一組，就不要拿。', big([[3, 4, 5]], 48))];
function qCalls() {
  return until(() => {
    const k = rnd(4), pr = rnd(34), sets = [rset(), rset(), rset()], b1 = both(), b2 = both(), lone = 27 + rnd(7), p2 = rnd(34);
    const gs = k === 1 ? [...sets, [pr, pr], [p2, p2], b1, [lone]] : [...sets, [pr, pr], b1, b2, [lone]]; if (!apart(gs)) return; const c = blank(); if (!gs.every(g => sub(c, g))) return;
    let t, use, kind = k === 0 || k === 2 ? '吃' : '碰';
    if (k === 0) { t = pick(need2(b1)); use = b1; } else if (k === 1) { t = p2; use = [p2, p2]; } else if (k === 3) { t = pr; use = [pr, pr]; }
    else { const s = sets[0]; if (s[0] === s[1]) return; if (s[0] % 9 < 6 && rnd(2)) { t = s[2] + 1; use = [s[1], s[2]]; } else if (s[0] % 9) { t = s[0] - 1; use = [s[0], s[1]]; } else return; }
    if (++c[t] > 4) return; c[t]--;
    if (kind === '吃' && MJ.chiSets(c, t).length > 1 && k === 0) return; if (k !== 1 && k !== 3 && c[t] > 1) return; if ((k === 1 || k === 3) && MJ.chiSets(c, t).length) return;
    const L = leftOf(gs, [t]), a = MJ.improves(c, 0, L), h = c.slice(); use.forEach(x => h[x]--); const b = MJ.rankDiscards(h, 1, L)[0], w0 = MJ.winRate(a.s, a.n, 7), w1 = MJ.winRate(b.s, b.n, 7), yes = k < 2;
    if (yes ? !(b.s < a.s && w1 > w0 * 1.15) : b.s < a.s) return;
    const from = kind === '吃' ? 3 : 1 + rnd(3), lose = sets[0].filter(x => !use.includes(x));
    return { h: `${WHO[from]}打出${name(t)}，要${kind}嗎？`, art: big([[`${WHO[from]}打`, t]], 48) + big([...tidy(gs.slice(0, -1)), [lone]], 30), o: [['要', kind], ['過', '過']], r: [yes ? '要' : '過'],
      why: [`${TS(b1)}還沒成組，吃了就多一組。`, `有兩對，碰掉${TS([p2, p2])}還有一對當眼，又多一組。`, `${TS(sets[0])}已經成組。吃了只會剩下${TS(lose)}，沒有多一組。`, `${TS([pr, pr])}是唯一的一對，碰了就沒有眼。`][k] };
  });
}

/* 26 聽牌後換不換 */
const SWAP = [
  P('聽牌了，還可以換', '摸到新的牌，可以想一下：換一張丟，會不會更好胡？', big([[3, 5], ['摸到', 6]], 48)),
  P('從等一種，換成等兩種', '四、六萬只能等五萬。摸到七萬，丟四萬，留六、七萬，就能等五萬和八萬。', big([['丟', 3], ['留', 5, 6], ['等', 4, 7]], 38)),
  P('要扣掉已經看到的牌', '每種牌只有 4 張。桌上和你手上看到幾張，就扣幾張，剩下的才等得到。', rowT('桌上已經有三張', [4, 4, 4]) + '<p class="huge">4 － 3 ＝ 1 張</p>'),
  P('等得到的比較多，就換', '等的牌都快沒了，要早點換。差不多的話，就不用換。', big([['剩 1 張', 4], ['剩 6 張', 14, 17]], 40))];
function qSwap() {
  return until(() => {
    const u = rnd(3) * 9, a = u + rnd(6), pr = pick([27 + rnd(7), (u + 9) % 27 + rnd(9)]), z = (u + 18) % 27 + rnd(7), z2 = pick([[z, z + 1, z + 2, z + 3], [z, z, z + 1, z + 2]]), base = pick([[[a, a + 2, a + 3], [pr, pr]], [[a, a + 1, a + 3], [pr, pr]], [z2, [pr]], [z2, [pr]]]), h = base.flat(); // 其他組都攤開了
    if (base[0] === z2 && z % 9 > 5) return; if (base[0] !== z2 && a % 9 > 5) return;
    const c = count(h), m = 5 - (h.length - 2) / 3; if (MJ.isWin(c, m)) return;
    const l0 = [...new Set(h)].map(t => { c[t]--; const w = MJ.waits(c, m); c[t]++; return { t, w }; }).filter(x => x.w.length); if (l0.length < 2) return;
    const pool = [...new Set(l0.flatMap(x => x.w))], see = []; for (let i = rnd(6) + 2; i--;) see.push(pick(pool)); see.push(rnd(34), rnd(34));
    if (!sub(c.slice(), see)) return; const L = leftOf(h, see); l0.forEach(x => x.n = x.w.reduce((s, t) => s + L[t], 0)); l0.sort((x, y) => y.n - x.n);
    if (l0[0].n - l0[1].n < 2) return; const l = l0.slice(0, 3);
    return { h: '其他組都攤開了，手上剩這些。丟哪張最好胡？', art: big(base, 40) + scene(rowT('桌上已經打出來的', see.sort(byNo))), o: opt(l.map(x => x.t)), r: [String(l[0].t)], why: `丟${name(l[0].t)}，等得到的牌最多。`,
      more: `<p>已經扣掉桌上和你手上的牌：</p>` + bars(l.map((x, i) => [T(x.t), `等${TS(x.w)}`, x.n * 11, `剩 ${x.n} 張`, !i])) };
  });
}

/* 27 看局勢 */
const MOOD = [
  P('放槍給莊家，要多付', '莊家胡牌會多算台。兩家都快胡時，先打莊家打過的牌。', rowT('莊家打過的', [28, 13]) + big([['先打', 13]], 48)),
  P('有人碰了中和發：白板別打', '白板再給他，就是大牌。手上有白板，先留著。', big([[31, 31, 31], [32, 32, 32], ['留', 33]], 36)),
  P('有人攤開的都是同一種花色', '他可能整副都要這種花色。打別的花色比較安全。', rowG('他攤開的都是萬子', [[0, 1, 2], [4, 4, 4], [6, 7, 8]]) + big([['先打', 15]], 48)),
  P('牌快摸完了：先求不放槍', '沒有聽牌，又只剩兩三次可以摸，就打安全的牌，等流局。', '<p class="huge">流局，誰都不用付錢</p>'),
  P('能胡就胡', '牌快沒了，別人打出你要的牌，就胡。不要等自己摸到。', big([['別人打', 13], ['胡！']], 48))];
let moodQ = [];
const MOODQ = [
  () => { const [a, b] = any([1, 2, 3]), x = rnd(3) * 9 + 3 + rnd(3), y = (x + 9) % 27; return { h: '兩家都快胡了，打哪一張？', art: scene(rowT(`${WHO[a]}（莊家）打過的`, [28, 30, x]) + rowT(`${WHO[b]}打過的`, [29, 27, y])), o: opt([x, y]), r: [String(x)], why: `放槍給莊家要付比較多。${name(x)}莊家打過，先打它。` }; },
  () => { const [a, b, c] = any([31, 32, 33]), x = pick([0, 8, 9, 17, 18, 26]); return { h: `對家碰了${name(a)}和${name(b)}。${name(c)}桌上一張都沒有，你打哪張？`, art: scene(rowG('對家攤開的', [[a, a, a], [b, b, b]])), o: opt([c, x]), r: [String(x)], why: `${name(c)}給他就可能湊成大牌，先留著。` }; },
  () => { const s = rnd(3) * 9, k = rnd(3), x = s + 3 + rnd(3), y = (s + 9) % 27 + 3 + rnd(3), z = (s + 18) % 27 + 3 + rnd(3); return { h: '下家快胡了，哪一張最危險？', art: scene(rowG('下家攤開的', [[s, s + 1, s + 2], [s + 7, s + 7, s + 7], [s + 6, s + 7 + 1, s + 7].sort(byNo)].map((g, i) => i === 2 ? [s + 2 + k, s + 3 + k, s + 4 + k] : g))), o: opt([x, y, z]), r: [String(x)], why: `他攤開的都是${'萬筒條'[s / 9]}子，可能整副都要${'萬筒條'[s / 9]}子。` }; },
  () => { const n = 2 + rnd(2); return { h: '這時候最重要的是什麼？', art: `<p class="huge">你還差兩張才聽牌<br>只能再摸 ${n} 次</p>`, o: any([['不放槍', '不放槍'], ['拚著胡', '拚著胡']]), r: ['不放槍'], why: `差兩張才聽牌，只能再摸 ${n} 次，幾乎來不及。打安全的牌，等流局。` }; },
  () => { const x = rnd(27), n = 1 + rnd(2); return { h: `你聽牌了，上家打出${name(x)}，剛好可以胡。`, art: big([['上家打', x]], 52) + `<p>只能再摸 ${n} 次</p>`, o: any([['胡', '馬上胡'], ['等', '等自己摸到']]), r: ['胡'], why: `只能再摸 ${n} 次，自己摸到的機會很小。能胡就胡。` }; },
  () => ({ h: '剛開始打，大家都沒有吃碰。你怎麼打？', art: '<p class="huge">牌還很多<br>沒有人攤開</p>', o: any([['做', '做自己的牌'], ['躲', '一直躲']]), r: ['做'], why: '還早，大家的牌都還沒好。先把自己的牌做好。' }),
  () => ({ h: '你是莊家，下家攤開三組。你還差兩張才聽牌。', art: scene(rowG('下家攤開的', [[3, 4, 5], [16, 16, 16], [30, 30, 30]])), o: [['衝', '衝'], ['躲', '躲']], r: ['躲'], why: '莊家放槍要多付，你又還差很遠。先躲。' })];
function qMood() { if (!moodQ.length) moodQ = any(MOODQ.map((_, i) => i)); return MOODQ[moodQ.pop()](); }

Object.assign(LES, { safe: { pages: SAFE, quiz: qSafe }, fast: { pages: FAST, quiz: qFast }, push: { pages: PUSH, quiz: qPush }, plan: { pages: PLAN, quiz: qPlan }, group: { pages: FIVE, quiz: qFive }, pairs: { pages: PAIRS, quiz: qPairs }, multi: { pages: WAITS, quiz: qWaits }, take: { pages: CALLS, quiz: qCalls }, swap: { pages: SWAP, quiz: qSwap }, mood: { pages: MOOD, quiz: qMood } });
const Tt = T;
/* ================= 神人課：比機率。數字都是電腦打兩萬局、再從同一個局面重打很多次量出來的 ================= */
const lvl = id => Math.min(4, S.done[id] || 0); // 答對越多，兩種打法越接近
const cn10 = p => p < .05 ? '不到 1 次' : `${Math.round(p * 10)} 次`, wr = (s, n, T) => MJ.winRate(s, n, T), yuan = t => 100 + 20 * t;
const fam = (h, x) => `<div class="fam"><h4>${h}</h4>${x}</div>`, line = t => `<p class="say2">${t}</p>`, ABC = ['甲', '乙', '丙'];

/* 28 剩幾張 */
const ODDS = [
  P('先數還剩幾張', '等三、六萬，本來有 8 張。桌上看到 3 張，就剩 5 張。', big([['等', 2, 5]], 48) + rowT('桌上看到', [2, 5, 5])),
  pg3('剩越多張，越好胡', '已經聽牌，還能摸 6 次。十次大約胡幾次：', bars([2, 4, 8].map(n => ['', `剩 ${n} 張`, wr(0, n, 6) * 100, cn10(wr(0, n, 6))]))),
  pg3('能摸越多次，也越好胡', '同樣剩 4 張，十次大約胡幾次：', bars([3, 6, 10].map(T => ['', `還能摸 ${T} 次`, wr(0, 4, T) * 100, cn10(wr(0, 4, T))]))),
  P('兩件事一起看', '剩很多張，但牌快摸完了，也不一定好胡。', '<p class="huge">剩幾張＋還能摸幾次</p>')];
function qOdds() {
  const L = lvl('odds'), gap = [.2, .17, .14, .11, .08][L];
  return until(() => {
    const T = 3 + rnd(6), l = seq(0, L < 3 ? 3 : 2).map(() => { const s = rnd(3) * 9, a = s + rnd(6), w = rnd(3) ? [a, a + 3] : [rnd(34)], see = []; w.forEach(t => { for (let i = rnd(4); i--;) see.push(t); }); const n = w.length * 4 - see.length, t = L < 3 ? T : 2 + rnd(9); return { w, see: see.sort(byNo), n, T: t, p: wr(0, n, t) }; }), s = l.slice().sort((a, b) => b.p - a.p);
    if (s[0].p - s[1].p < gap || (L > 1 && s[0].p - s[1].p > gap + .12) || (L > 2 && s[0].n === Math.max(...l.map(x => x.n)) && s[0].T === Math.max(...l.map(x => x.T)))) return;
    return { h: '都聽牌了，哪一種最好胡？', art: scene(l.map((x, i) => fam(ABC[i] + `　還能摸 ${x.T} 次`, rowT('等', x.w) + (x.see.length ? rowT('桌上看到', x.see) : line('桌上一張都沒看到')))).join('')), o: l.map((x, i) => [ABC[i], ABC[i]]), r: [ABC[l.indexOf(s[0])]],
      why: `${ABC[l.indexOf(s[0])]}還剩 ${s[0].n} 張，能摸 ${s[0].T} 次。`, more: '<p>十次大約胡幾次：</p>' + bars(s.map((x, k) => ['', `${ABC[l.indexOf(x)]}　剩 ${x.n} 張，摸 ${x.T} 次`, x.p * 100, cn10(x.p), !k])) };
  });
}

/* 29 直接胡還是等自摸：[剩幾張][還能摸幾次] = [只等自摸成功 %, 平均一局贏多少]，2 台、底 100 每台 20 */
const SELF = { 4: { 3: [6, -6], 5: [10, -8], 8: [15, 13] }, 6: { 3: [11, 20], 5: [17, 29], 8: [22, 52] }, 8: { 3: [12, 21], 5: [21, 53], 8: [26, 75] } };
const ZIMO = [
  P('別人打出你要的牌', '可以馬上胡，一家付錢。也可以不胡，等自己摸到，三家付錢。', big([['別人打', 13]], 60)),
  pg3('可是自己摸到，沒那麼容易', '剩 6 張、還能摸 8 次。只等自己摸，十次成功幾次：', bars([['', '馬上胡', 100, '10 次', 1], ['', '等自己摸', 22, '2 次']])),
  pg3('算一算，十次共贏多少', '2 台的牌，底 100、每台 20。沒等到，還會放槍、被別人自摸。', bars([['', '馬上胡', 100, '1400 元', 1], ['', '等自己摸', 37, '520 元']])),
  P('所以，能胡就胡', '別人打的牌，比自己摸的多三倍。放掉一次，常常就沒有了。', big([['胡！', 13]], 60))];
function qZimo() {
  const L = lvl('zimo'), n = [4, 4, 6, 6, 8][L], T = pick([3, 5, 8]), [p, m] = SELF[n][T], k = rnd(3), ten = Math.max(1, Math.round(p / 10)), st = `<p class="huge">你聽牌，剩 ${n} 張<br>還能摸 ${T} 次</p>`;
  const cmp = '<p>2 台的牌，十次共贏多少：</p>' + bars([['', '馬上胡', 100, '1400 元', 1], ['', '等自己摸', Math.max(2, m / 1.4), m < 0 ? `輸 ${-m * 10} 元` : `${m * 10} 元`]]);
  if (k === 0) return { h: `只等自己摸，十次大約成功幾次？`, art: st, o: [ten, ten + 3, ten + 6].map(x => [String(x), `${x} 次`]), r: [String(ten)], why: `十次大約 ${ten} 次，比想像的少。`, more: cmp };
  if (k === 1) return { h: '聽牌以後，胡的牌大多從哪裡來？', art: st, o: any([['別人', '別人打的'], ['自己', '自己摸的']]), r: ['別人'], why: '三家都在打牌，你只摸一張。', more: '<p>十次胡牌裡：</p>' + bars([['', '別人打的', 75, '7、8 次', 1], ['', '自己摸的', 25, '2、3 次']]) };
  const x = rnd(27); return { h: `上家打出${name(x)}，你可以胡。怎麼做？`, art: st + big([['上家打', x]], 48), o: any([['胡', '馬上胡'], ['等', '等自己摸']]), r: ['胡'], why: `等自己摸，十次只成功約 ${ten} 次。`, more: cmp };
}

/* 30 兩種打法 */
const odd = x => `${x.s ? `差 ${x.s} 張聽牌` : '聽牌了'}，有用的 ${x.n} 張`;
const DUEL = [
  P('比兩個數字', '第一，丟了以後，還差幾張才聽牌。第二，有用的牌還剩幾張。', '<p class="huge">差幾張？<br>有用的剩幾張？</p>'),
  pg3('差一樣多，比有用的張數', '都是差一張才聽牌，還能摸 8 次。十次大約胡幾次：', bars([[8], [24]].map(([n]) => ['', `有用的 ${n} 張`, wr(1, n, 8) * 100, cn10(wr(1, n, 8)), n > 9]))),
  pg3('先聽牌，通常比較好', '還能摸 5 次。十次大約胡幾次：', bars([['', '聽牌，剩 4 張', wr(0, 4, 5) * 100, cn10(wr(0, 4, 5)), 1], ['', '差一張，有用的 20 張', wr(1, 20, 5) * 100, cn10(wr(1, 20, 5))]])),
  pg3('聽的牌快沒了，就不一定', '還能摸 10 次。十次大約胡幾次：', bars([['', '聽牌，只剩 1 張', wr(0, 1, 10) * 100, cn10(wr(0, 1, 10))], ['', '差一張，有用的 24 張', wr(1, 24, 10) * 100, cn10(wr(1, 24, 10)), 1]]))];
function qDuel() {
  const L = lvl('duel'), lo = [.16, .13, .1, .08, .06][L], hi = [1, 1, .22, .16, .12][L];
  return until(() => {
    const T = 5 + rnd(5), gs = [rset(), rset(), rset()], u = rnd(3) * 9, h = [...gs.flat()]; while (h.length < 17) h.push(rnd(4) ? u + rnd(9) : rnd(34)); h.sort(byNo);
    const c = count(h); if (c.some(x => x > 4) || MJ.isWin(c, 0)) return; const s0 = Math.min(...MJ.rankDiscards(c, 0).map(x => x.s)); if (s0 > 1) return;
    const l = MJ.plan({ c, melds: 0, left: leftOf(h), river: [], rest: T * 4, foes: [], me: { dealer: false, tai: 1 }, round: 0, bt: [100, 20], dt: 1, keep: [] }).filter(x => x.s < 3), b = l[0], o = l.filter(x => b.win - x.win >= lo && b.win - x.win <= hi && x.win > .02); if (!o.length || l.filter(x => b.win - x.win < lo).length > 3) return;
    const z = [b, ...any(o).slice(0, 2)].sort((x, y) => y.win - x.win); if (new Set(z.map(x => cn10(x.win))).size < 2 || (L < 4 && cn10(z[0].win) === cn10(z[1].win))) return;
    return { h: `還能摸 ${T} 次。丟哪張，最有機會胡？`, art: big([0, 1, 2, 3].map(s => h.filter(t => (t < 27 ? t / 9 | 0 : 3) === s)).filter(x => x.length), 32), o: opt(z.map(x => x.t)), r: [String(b.t)], why: `丟${name(b.t)}，${b.s ? `差 ${b.s} 張就聽牌，有用的牌有 ${b.n} 張。` : `馬上聽牌，還有 ${b.n} 張可以胡。`}`,
      more: '<p>十次大約胡幾次：</p>' + bars(z.map((x, k) => [Tt(x.t), odd(x), x.win * 100, cn10(x.win), !k])) };
  });
}

/* 31 大牌還是早點胡 */
const WORTH = [
  pg3('大牌多贏多少', '底 100、每台 20。別人放槍時：', bars([[2], [6], [10]].map(([t]) => ['', `${t} 台`, yuan(t) / 3, `${yuan(t)} 元`]))),
  P('台數三倍，錢不到兩倍', '2 台 140 元，6 台 220 元。因為每次胡都有底，早點胡很划算。', '<p class="huge">2 台 140 元<br>6 台 220 元</p>'),
  pg3('一起算：機會 × 錢', '早點胡，十次胡 6 次。做大牌，十次胡 3 次。十次共贏：', bars([['', '早點胡　6 × 140', 840 / 12, '840 元', 1], ['', '做大牌　3 × 220', 660 / 12, '660 元']])),
  P('記一句話', '做大牌以後，機會少掉一半，通常就不划算。只少一點點，就可以做。', '<p class="huge">機會少一半，不做</p>')];
const BIGN = { 5: '碰碰胡', 6: '混一色', 7: '混一色', 9: '清一色', 10: '清一色' };
function qWorth() {
  const L = lvl('worth'), lo = [1.7, 1.45, 1.25, 1.15, 1.08][L], hi = [9, 2.2, 1.7, 1.45, 1.25][L], want = rnd(2);
  return until(() => {
    const a = 3 + rnd(6), b = 1 + rnd(a), t1 = 1 + rnd(3), t2 = +pick(Object.keys(BIGN)), A = a * yuan(t1), B = b * yuan(t2), q = Math.max(A, B) / Math.min(A, B); if (b >= a || q < lo || q > hi || (B > A) !== !!want) return;
    const r = A > B ? '早' : '大', l = [['', `早點胡　${a} × ${yuan(t1)}`, A, `${A} 元`, r === '早'], ['', `${BIGN[t2]}　${b} × ${yuan(t2)}`, B, `${B} 元`, r === '大']].map(x => (x[2] = x[2] / Math.max(A, B) * 95, x));
    return { h: '這兩種做法，哪個比較划算？', art: scene(fam('早點胡', line(`${t1} 台，一次 ${yuan(t1)} 元<br>十次胡 ${a} 次`)) + fam(`做${BIGN[t2]}`, line(`${t2} 台，一次 ${yuan(t2)} 元<br>十次胡 ${b} 次`))), o: [['早', '早點胡'], ['大', `做${BIGN[t2]}`]], r: [r],
      why: r === '早' ? '大牌雖然錢多，但機會少太多。' : '機會沒少很多，錢多不少，可以做。', more: '<p>十次共贏多少：</p>' + bars(l) };
  });
}

/* 32 危險牌值不值得：有人攤開三組時，衝到底和躲到底，十局平均輸贏多少（元）。[差幾張][還能摸幾次] */
const RISK = [
  [{ T: [4, 6], g: 320, f: -330 }, { T: [7, 9], g: 500, f: -370 }, { T: [2, 3], g: 80, f: -230 }],
  [{ T: [10, 12], g: -60, f: -520 }, { T: [7, 9], g: -260, f: -530 }, { T: [1, 3], g: -450, f: -330 }],
  [{ T: [1, 3], g: -640, f: -350 }, { T: [4, 6], g: -630, f: -490 }]];
const mny = v => v < 0 ? `輸 ${-v} 元` : `贏 ${v} 元`, two = r => bars([['衝', r.g], ['躲', r.f]].sort((a, b) => b[1] - a[1]).map(([a, v], k) => ['', a, (v + 700) / 12.5, mny(v), !k]));
const PRICE = [
  P('躲，也會輸錢', '你不放槍，別人還是可能自己摸到，你一樣要付。所以不能每次都躲。', '<p class="huge">別人自摸，三家都付</p>'),
  pg3('已經聽牌：衝比較好', '有人快胡，你也聽牌，還能摸 5 次左右。十局下來大約：', two(RISK[0][0])),
  pg3('差一張聽牌：看能摸幾次', '還能摸 8 次左右，兩種都會輸，但衝輸得少。', two(RISK[1][1])),
  pg3('差一張，又快摸完：躲', '只能再摸 3 次以下，衝了也來不及。', two(RISK[1][2])),
  pg3('差兩張，只剩 6 次以下：躲', '多半來不及胡，只會放槍。', two(RISK[2][1]))];
function qPrice() {
  const L = lvl('price'), [s, k] = pick([[[0, 0], [0, 1], [2, 0]], [[0, 0], [2, 0], [1, 0]], [[0, 2], [1, 0], [2, 1]], [[1, 1], [2, 1], [1, 2]], [[1, 1], [1, 2], [2, 1]]][L]), r = RISK[s][k], T = r.T[0] + rnd(r.T[1] - r.T[0] + 1), f = 1 + rnd(3), g = r.g > r.f;
  const fm = until(() => { const m = [rset(), rset(), rset()]; return apart(m) && m; }), d = rnd(3) * 9 + 3 + rnd(3);
  return { h: `要打危險的${name(d)}，還是躲？`, art: scene(rowG(WHO[f] + '攤開的', fm)) + `<p class="huge">你${steps(s)}<br>還能摸 ${T} 次</p>`, o: [['衝', `打${name(d)}`], ['躲', '躲']], r: [g ? '衝' : '躲'],
    why: s === 0 ? '你也聽牌了，躲反而輸比較多。' : g ? '還能摸很多次。躲也會被別人自摸，衝輸得比較少。' : `${steps(s)}，又只能摸 ${T} 次，來不及。`, more: '<p>電腦試打很多次，十局下來大約：</p>' + two(r) };
}

/* 33 猜他在等什麼：他聽牌時，打 100 次大約放槍幾次 */
const READ = [
  P('他打過四，一和七比較安全', '要等一、四、七萬，手上要有連號的二三或五六。他連四都不要，多半不是在等這些。', rowT('他打過', [3]) + big([['比較安全', 0, 6]], 48)),
  P('五看二八，六看三九', '他打過五，二和八比較安全。他打過六，三和九比較安全。要同一種花色才算。', big([[4], ['安全', 1, 7]], 42) + big([[5], ['安全', 2, 8]], 42)),
  pg3('差多少', '他聽牌時，打 100 次大約放槍幾次：', bars([['', '他打過四，你打七', 45, '5 次', 1], ['', '他沒打過四，你打七', 82, '9 次']])),
  P('隔壁那張看光了，也比較安全', '四張八條都看到了，就沒有人能拿七八條來等九條。', rowT('桌上和你手上', [25, 25, 25, 25]) + big([['比較安全', 26]], 48)),
  P('他一直丟的花色，比較安全', '他丟了很多條子，表示條子用不到。一張都沒丟的花色，要小心。', rowT('他打過', [19, 22, 24, 26]) + big([['小心', 4, 13]], 48))];
function qRead() {
  const L = lvl('read'), k = L < 2 ? 0 : L < 3 ? 1 : rnd(3), [a, b, c] = any([0, 9, 18]), hon = any(seq(27, 7)), f = WHO[1 + rnd(3)];
  let his, o, x, why, extra = '', nums;
  if (k === 0) { const m = 3 + rnd(3), lowS = [m - 3, m + 3], e = pick(lowS); x = a + e; his = [hon[0], a + m, hon[1], hon[2]]; const e2 = L ? e : pick(lowS); o = [x, b + e2, c + e]; why = `${f}打過${name(a + m)}，所以${name(x)}比較安全。`; nums = ['他打過' + name(a + m), 45, '5 次']; }
  else if (k === 1) { const e = rnd(2) ? 8 : 0, n = e ? 7 : 1; x = a + e; his = hon.slice(0, 4); o = [x, b + e, c + e]; extra = rowT('桌上和你手上看到', [a + n, a + n, a + n, a + n, b + n, c + n].sort(byNo)); why = `四張${name(a + n)}都看到了，沒有人能用它來等${name(x)}。`; nums = ['隔壁看光了', 14, '不到 1 次']; }
  else { const e = 4; x = a + e; his = any([a, a + 2 - 1, a + 8, a + 6, hon[0], hon[1]]); o = [x, b + e]; why = `${f}丟了四張${'萬筒條'[a / 9]}子，表示用不太到。`; nums = ['他常丟這種花色', 72, '9 次']; }
  const bad = k === 0 ? [82, '9 次'] : k === 1 ? [50, '3 次'] : [96, '12 次'];
  return { h: `${f}快胡了。哪一張比較安全？`, art: scene(rowT(f + '打過的', his) + extra), o: opt(o), r: [String(x)], why, more: `<p>打 100 次大約放槍幾次：</p>` + bars([[T(x), ...nums, 1], ...o.slice(1).map(t => [T(t), '沒有線索', ...bad])]) };
}

/* 34 一邊躲一邊做 */
const GUARD = [
  P('兩張都用不到，先打安全的', '五筒和北風都是單張。有人快胡時，先打他打過的北風。', rowT('他打過', [30, 8]) + big([['先打', 30], ['晚點打', 13]], 48)),
  P('不要為了躲，拆掉成組的牌', '差一張就聽牌時，拆了會慢很多。先找單張的安全牌。', big([['不要拆', 2, 3, 4], ['先打', 30]], 44)),
  pg3('一樣容易胡，少放槍', '有人攤開三組，你差一張聽牌，還能摸 8 次左右。打 100 次：', bars([['', '不管危險，照打', 92, '放槍 23 次'], ['', '一邊躲一邊做', 72, '放槍 18 次', 1]]) + '<p>兩種都胡 17 次左右。</p>'),
  P('只躲不做，就不會胡', '放槍最少，只有 5 次。可是幾乎都胡不了，別人自摸還是要付。', '<p class="huge">有得選，才躲</p>')];
function qGuard() {
  const L = lvl('guard');
  return until(() => {
    const pr = rnd(34), sets = [rset(), rset(), rset()], safe = L < 2 ? 27 + rnd(7) : rnd(27), risk = rnd(3) * 9 + 2 + rnd(5), gs = [...sets, [pr, pr], both(), both(), [safe], [risk]]; if (!apart(gs)) return; const c = blank(); if (!gs.every(g => sub(c, g))) return;
    const f = 1 + rnd(3), brk = pick(sets[0]), fm = [rset(), rset(), rset()], his = any([safe, brk, ...any(seq(27, 7)).slice(0, 2), pick([0, 8, 9, 17, 18, 26])]); if (his.includes(risk) || !sub(c.slice(), [...fm.flat(), ...his])) return;
    const near = his.some(t => t < 27 && (t / 9 | 0) === (risk / 9 | 0) && Math.abs(t - risk) === 3); if (near) return;
    const l = MJ.plan({ c: count(gs.flat()), melds: 0, left: leftOf(gs, fm, his).map(x => Math.max(0, x)), river: his.map(t => ({ t, i: f })), rest: 32, foes: [{ i: f, m: fm.map(g => ({ k: g[0] === g[1] ? 'pon' : 'chi', t: g[0], tiles: g })), dealer: false, seat: f }], me: { dealer: false, tai: 1 }, round: 0, bt: [100, 20], dt: 1, keep: [] });
    const g = t => l.find(x => x.t === t), A = g(safe), B = g(risk), C = g(brk); if (l[0].t !== safe && l[0].ev - A.ev > .005) return; if (B.s !== A.s || C.s <= A.s || C.hit > .02) return; const D = L > 2 ? g(pick(gs[4])) : null; if (D && D.win > A.win - .04) return;
    return { h: `${WHO[f]}快胡了。你差一張聽牌，打哪張？`, art: big(tidy(gs), 30) + scene(rowG(WHO[f] + '攤開的', fm) + rowT(WHO[f] + '打過的', his)), o: opt([safe, risk, brk, ...(D ? [D.t] : [])]), r: [String(safe)], why: `${name(safe)}是單張，${WHO[f]}又打過。不拆牌，也不會放槍。`,
      more: '<p>還能摸 8 次時，十次大約胡幾次：</p>' + bars([[A, '單張，又安全'], [B, '單張，但危險'], [C, '安全，但拆了一組'], ...(D ? [[D, '拆了搭子']] : [])].map(([x, s], k) => [T(x.t), s, x.win * 100, cn10(x.win), !k])) };
  });
}

/* 35 綜合考：電腦對打的真實局面，每題都從那個局面重打過，確認這個答案最好 */
const EXAM = [[2,[[32,32,32],[19,19,19]],[29,10,22,26,18],[13],[9,29,17,12,29,32,14,33,33,17,9,30,23],[[31,31,31],[28,28,28]],[6,7,19,20,20,20,21,25,25,25,26],9,[[26,0,8,0.684,0.002],[21,1,20,0.279,0.035],[20,1,15,0.246,0.027]],"同",0.74],[1,[[8,8,8],[1,0,2]],[19,10,17,1,19,30,18,20],[17,9],[7,9,18,17,25,18,32,33,31,20,15,15,30,23,33,0,33,10,27],[[31,31,31],[1,2,3],[27,27,27]],[5,5,12,13,16,16,16,20],6,[[20,0,8,0.612,0.004],[12,1,30,0.237,0.043],[5,1,11,0.132,0.091]],"同",0.688],[2,[[28,28,28],[0,0,0]],[27,32,29,31,8,31,4,12,9,10],[19,18],[32,32,32,31,29,29,21,15,33,6,27,10,30,18,2,31,13,30,27,13,9,7,18,20],[[8,8,8],[19,19,19]],[1,1,3,4,5,12,13,16,23,24,25],4,[[16,0,8,0.539,0.045],[12,1,23,0.137,0.04],[23,1,15,0.1,0.057]],"快",0.682],[3,[[22,22,22],[18,18,18]],[29,27,31,6,7,15,9],[30,21],[30,29,30,27,1,10,10,4,32,16,17,16,33,22],[[9,9,9],[32,32,32]],[1,2,3,4,5,5,6,7,13,19,19],8,[[13,0,9,0.685,0.025],[7,1,35,0.294,0.004],[2,1,34,0.291,0.029]],"快",0.645],[3,[[33,33,33],[2,2,2],[27,27,27]],[9,31,28,20,26,30,8,18,1,4],[0,30],[28,28,28,29,29,32,30,32,9,33,22,1,7,17,8,16,8,1,12,9,8,29,29,25,19,10,26],[[24,25,26],[0,1,2]],[6,12,13,15,16,17,19,20,21,22,22],4,[[6,0,8,0.499,0.145],[17,1,10,0.054,0.029],[21,1,13,0.067,0.094]],"快",0.597],[3,[[27,27,27],[30,30,30]],[9,31,18,32,28,25,18],[26,19,19],[28,26,29,28,16,8,18,5,13,25,17,18,15,1,6],[[32,32,32],[10,12,11]],[3,4,11,17,17,21,21,21,22,23,24],7,[[11,0,7,0.614,0.056],[3,1,31,0.296,0.048],[17,1,10,0.165,0.014]],"快",0.536],[1,[[27,27,27],[5,6,7]],[18,30,2,14,10,32,12,22],[2,32],[28,19,30,0,31,31,31,32,26,32,17,18,29,23,1,29,33,0,29,28,13,0],[[6,7,8],[9,10,11]],[1,2,3,5,10,11,19,19,19,25,25],5,[[5,0,6,0.513,0.118],[2,1,11,0.121,0.009],[1,1,12,0.129,0.073]],"快",0.527],[2,[[19,19,19],[28,28,28]],[30,26,27,33,9,16,0,22],[18,13],[17,30,30,6,31,9,26,10,14,31,33,6,14,32,31,11,12,33,0,18,14],[[29,29,29],[13,13,13]],[1,2,3,9,10,11,16,20,20,21,21],6,[[16,0,4,0.426,0.031],[9,1,8,0.116,0.015],[11,1,6,0.095,0.049]],"快",0.515],[3,[[10,10,10],[5,7,6]],[28,32,1,19,29,27],[18,32],[8,11,28,31,27,27,17,31,31,18,32,32,20,9,26,16,33,28,17,6],[[30,30,30],[16,15,17],[10,11,12]],[0,0,19,20,23,23,24,25],6,[[23,0,6,0.552,0.083],[19,1,26,0.257,0.032],[0,1,12,0.165,0.031]],"快",0.453],[3,[[25,25,25],[27,27,27]],[30,28,32,6,24,2,33],[30,30],[33,28,28,26,9,15,17,26,8,16,10,13,27,33,4,23],[[29,29,29],[8,8,8]],[1,2,3,5,5,10,11,12,20,20,22],7,[[22,0,4,0.48,0.061],[2,1,10,0.193,0.006],[11,1,11,0.204,0.039]],"中",0.419],[2,[[14,16,15],[17,17,17]],[29,30,5,33,30,6,9,11,14,25],[5,15],[28,29,29,29,28,30,30,2,18,33,22,18,6,31,10,10,33,6,33,16,12,22,16,16,25],[[0,0,0],[9,11,10]],[4,5,6,12,13,14,19,20,21,26,32],4,[[26,0,3,0.3,0.022],[5,1,7,0.062,0.004],[20,1,9,0.076,0.05]],"中",0.387],[2,[[32,32,32],[31,31,31]],[30,9,20,24,23],[21,18],[10,30,9,18,19,14,23,11],[[33,33,33],[5,5,5]],[1,2,6,6,8,8,20,21,21,22,24],10,[[21,1,12,0.351,0.009],[1,2,47,0.164,0.038],[2,2,43,0.158,0.056]],"安",0.364],[1,[[18,20,19],[2,2,2]],[31,29,28,12,10,21,29,4,10],[14,10,17],[31,7,25,0,26,16,29,27,32,1,28,8,1,0,4,17,28,12,16,30,17],[[8,8,8],[32,32,32],[4,5,6]],[13,14,15,20,22,22,26,26],5,[[22,0,3,0.343,0.097],[14,1,8,0.099,0.018],[13,1,10,0.117,0.097]],"中",0.335],[2,[[0,0,0],[19,19,19]],[32,9,26,33,1,2],[26,32,7,33],[28,28,31,27,26,24,8,8,32],[[31,31,31],[19,20,21]],[2,3,4,4,5,9,10,15,15,29,33],9,[[33,1,11,0.295,0.002],[2,2,24,0.11,0.002],[3,2,11,0.077,0.04]],"安",0.317],[2,[[18,18,18],[26,26,26]],[28,27,27,31,32,17],[8],[30,10,28,8,27,7,17,32,31,31,33,33,19,32,8,7],[[29,29,29],[11,10,12]],[1,1,2,4,5,14,14,15,16,19,20],8,[[14,1,13,0.272,0.016],[1,2,37,0.097,0.012],[20,2,52,0.114,0.051]],"中",0.296],[3,[[27,27,27],[3,4,5],[5,4,6]],[29,30,32,32,29],[33,17],[26,30,28,27,25,33,32,1,20,8,0,17,31,18],[[10,10,10],[22,24,23]],[3,3,4,5,11,12,13,24,25,26,26],8,[[26,0,4,0.511,0.008],[25,1,24,0.352,0.017],[11,1,15,0.285,0.029]],"同",0.286],[1,[[30,30,30],[25,24,26]],[1,27,7,22],[21,10],[29,29,9,4,22,0,10,8,26,8],[[12,12,12],[27,27,27]],[1,15,17,18,19,20,22,25,25,33,33],9,[[22,1,7,0.268,0.007],[19,2,13,0.131,0.041],[20,2,10,0.117,0.061]],"安",0.283],[3,[[27,27,27],[9,9,9]],[1,8,17,18,28,26,17,32,19],[11,14],[8,18,28,31,31,31,16,27,32,32,32,21,17,7,17,0,6,8,10,8,6,7,15,14,28],[[30,30,30],[6,5,7]],[2,3,7,12,13,20,20,23,24,25,25],4,[[7,1,12,0.116,0.028],[3,2,41,0.033,0.071],[23,2,21,0.021,0.071]],"同",0.193],[3,[[28,28,28],[0,0,0]],[33,16,16,29,25,7,8,27],[6],[29,15,29,26,26,33,31,30,33,16,25,18,33,29,19,32,0,31,32,23,2,26],[[23,23,23],[7,6,8]],[3,3,5,10,11,12,18,18,19,20,21],6,[[3,0,4,0.426,0.105],[18,1,26,0.248,0.012],[12,1,14,0.169,0.057]],"快",0.189],[1,[[15,15,15],[11,11,11]],[18,30,29,31,33,33,13,24,18],[3,9],[28,28,28,29,0,9,32,31,32,7,33,32,17,0,29,25,26,28,6,20,9,24],[[30,30,30],[27,27,27]],[3,4,4,4,10,12,14,14,16,16,16],5,[[10,1,26,0.223,0.038],[4,1,11,0.125,0.053],[3,0,0,0,0.006]],"中",0.182],[2,[[32,32,32],[31,31,31]],[0,28,17,32,29,8,9],[17,17],[28,19,27,29,17,26,0,28,15,10,8],[[1,1,1],[14,16,15]],[2,3,4,7,7,12,18,20,22,23,24],8,[[18,1,39,0.437,0.021],[20,1,28,0.385,0.046],[7,1,8,0.218,0.031]],"安",0.128],[3,[[10,10,10],[3,3,3]],[32,26,28,8,33,19,7,0,30],[20,9],[9,32,28,8,28,30,33,33,32,25,9,32,25,20,33,0,23,30,4,26,29,10,29,15],[[31,31,31],[12,11,13],[15,17,16]],[6,7,20,21,21,23,27,27],5,[[20,1,14,0.142,0.014],[7,1,7,0.084,0.032],[6,1,7,0.084,0.096]],"安",0.117],[1,[[27,27,27],[6,5,7]],[33,4,1,1,17,29,25,20],[9],[9,0,30,29,32,32,28,7,16,1,33,9,27,8,7,31,29,0,31],[[26,26,26],[2,1,3]],[2,3,5,6,12,13,14,18,20,23,23],6,[[3,1,8,0.158,0.072],[23,2,23,0.069,0.043],[13,2,11,0.045,0.043]],"中",0.109],[2,[[28,28,28],[5,4,6]],[30,28,18,18,33,29,10,6],[12],[30,27,30,26,29,29,27,27,31,33,33,3,10,16,24,17,27,14,10],[[31,31,31],[12,14,13]],[1,4,15,16,17,17,22,22,23,24,24],6,[[17,1,8,0.158,0.01],[4,1,9,0.17,0.105],[24,2,47,0.096,0.046]],"安",0.107]];
let examQ = [];
const FINAL = [
  P('看自己：還差幾張', '已經聽牌，或差一張、牌還多，就可以拚。差很遠，就躲。', '<p class="huge">第一步　看自己</p>'),
  P('看別人：誰快胡了', '看誰攤開最多組，再看他打過什麼。', '<p class="huge">第二步　看別人</p>'),
  P('選一張：又快又安全', '沒有這種牌，就比一比：多胡的機會，值不值得冒險。', '<p class="huge">第三步　比一比</p>')];
function qFinal() {
  if (!examQ.length) { const n = EXAM.length, a = seq(0, n); const L = lvl('final'); examQ = [...any(a.slice(0, n / 2 | 0)), ...any(a.slice(n / 2 | 0))].reverse(); if (L > 2) examQ = any(a); }
  const [f, ms, his, now, old, my, h, T, o, ty] = EXAM[examQ.pop()], who = WHO[f], b = o[0], hit = x => x[4] < .005 ? '幾乎不會放槍' : `放槍約 ${Math.max(1, Math.round(x[4] * 100))} 次`;
  return { h: `還能摸 ${T} 次，你打哪一張？`, art: scene(rowG(who + '攤開的', ms) + rowT(who + '打過的', his) + rowT('剛剛別家打的', now) + rowT('桌上其他的牌', old)) + scene(rowG('你攤開的', my) + rowT('你手上的', h)), o: opt(o.map(x => x[0])), r: [String(b[0])],
    why: { 快: b[4] > .03 ? `${name(b[0])}有點危險，但打了最有機會胡，值得拚。` : `打${name(b[0])}最有機會胡，也不太危險。`, 安: `${name(b[0])}最安全，胡的機會也還在。`, 中: `${name(b[0])}不是最安全，但胡的機會和安全加起來最好。`, 同: `${name(b[0])}又快又安全。` }[ty],
    more: '<p>打 100 次，大約胡幾次、這張放槍幾次：</p>' + bars(o.map((x, k) => [Tt(x[0]), `胡約 ${Math.round(x[3] * 100)} 次`, x[3] * 100, hit(x), !k])) };
}
Object.assign(LES, { odds: { pages: ODDS, quiz: qOdds }, zimo: { pages: ZIMO, quiz: qZimo }, duel: { pages: DUEL, quiz: qDuel }, worth: { pages: WORTH, quiz: qWorth }, price: { pages: PRICE, quiz: qPrice }, read: { pages: READ, quiz: qRead }, guard: { pages: GUARD, quiz: qGuard }, final: { pages: FINAL, quiz: qFinal } });
function lesson(id) { les = id; pg = 0; qz = ringQ = null; nav('learn'); }
function learn() {
  if (!les && S.at && LES[S.at[0]]) { les = S.at[0]; pg = Math.max(0, Math.min(LES[les].pages.length, S.at[1] | 0)); } // 接著上次看到的那一頁
  if (!les) { const c = nextC(); les = c && LES[c.id] ? c.id : COURSE[0].id; }
  if (!S.at || S.at[0] !== les || S.at[1] !== pg) { S.at = [les, pg]; save(); }
  const L = LES[les], k = COURSE.findIndex(c => c.id === les);
  $('ltitle').textContent = `第 ${k + 1} 課　${COURSE[k].t}`;
  if (pg < L.pages.length) $('lbody').innerHTML = `<div class="card"><div class="steps">${L.pages.map((_, i) => `<i class="${i <= pg ? 'on' : ''}"></i>`).join('')}</div>${L.pages[pg]()}
    <div class="two stick"><button data-l="prev" ${pg ? '' : 'disabled'}>上一步</button><button class="go" data-l="next">${pg < L.pages.length - 1 ? '下一步' : '換我練習'}</button></div></div>`;
  else les === 'wall' ? ringAsk() : ask4();
}
const lfoot = (q, id) => q && passed(id, 'data-l="again"') || `<div class="two"><button data-l="back">看說明</button>${q ? '<button class="go" data-l="again">下一題</button>' : ''}</div>`;
function ringAsk() {
  if (!ringQ) ringQ = { start: rnd(72), head: 65 + rnd(45), tail: rnd(7), want: pick(['head', 'tail']), swap: rnd(2), got: null };
  const q = ringQ, done = q.got, ok = done === q.want, d = q.want === 'head';
  $('lbody').innerHTML = `<div class="card">${prog('wall')}<h3>${d ? '輪到你了，要從哪裡摸牌？' : '你摸到花，要從哪裡補牌？'}</h3>
  <div class="felt table">${ring({ ...q, a: done ? '摸' : q.swap ? '乙' : '甲', b: done ? '補' : q.swap ? '甲' : '乙', hot: done ? q.want : '' })}<div class="lcenter">${d ? '' : TS([34 + q.start % 8])}</div></div>
  <p class="${done ? ok ? 'good' : 'bad' : ''}">${done ? (ok ? '答對了。' : '不是這一頭。') + '看缺口：順時針那一頭是「摸」，另一頭是「補」。' : '直接點牌牆旁邊的「甲」或「乙」。深色的地方是已經拿走的缺口。'}</p>${lfoot(done, 'wall')}</div>`;
}
// 一般選擇題：{h 題目, art, o:[[值, 顯示]], r:[正確值], why}
function ask4() {
  if (!qz) qz = { ...LES[les].quiz(), got: null };
  const q = qz, d = q.got !== null, ok = d && q.r.includes(q.got);
  $('lbody').innerHTML = `<div class="card">${prog(les)}<h3>${q.h}</h3><div class="felt pad">${q.art}</div>${q.p ? `<p>${q.p}</p>` : ''}
  <div class="opts ${q.tall ? 'tall' : ''}">${q.o.map(([v, s]) => `<button data-q="${v}" class="${d && q.r.includes(v) ? 'yes' : ''}" aria-pressed="${q.got === v}" ${d ? 'disabled' : ''}>${s}</button>`).join('')}</div>${d ? `<p class="${ok ? 'good' : 'bad'}">${ok ? '答對了。' : '再看一次。'}${q.why}</p>${q.more || ''}` : ''}${lfoot(d, les)}</div>`;
}
function qTiles() {
  const t = rnd(42), near = t < 27 ? [t % 9, t % 9 + 9, t % 9 + 18, ...seq((t / 9 | 0) * 9, 9)] : t < 34 ? seq(27, 7) : seq(34, 8);
  const o = MJ.shuffle([...new Set(near)].filter(x => x !== t)).slice(0, 3).concat(t);
  return { h: '這張叫什麼？', art: big([[t]], 84), o: MJ.shuffle(o).map(x => [String(x), name(x)]), r: [String(t)], why: `這是${name(t)}。` };
}
function qSets() {
  const k = rnd(5), s = rnd(3) * 9, r = rnd(7), t = rnd(34); let a, v, why;
  if (k < 2) { a = [s + r, s + r + 1, s + r + 2]; v = '順子'; why = '同花色三個連號，是順子。'; }
  else if (k === 2) { a = [t, t, t]; v = '刻子'; why = '三張一模一樣，是刻子。'; }
  else { v = '不是'; [a, why] = pick([[[r, r + 10, r + 20], '號碼有連，但花色不一樣。'], [[s + 7, s + 8, s], '九後面不能接一。'], [[27, 28, 29], '字牌不能連，要三張一樣。'], [[31, 32, 33], '中發白不是順子，要三張一樣。'], [[s + r, s + r, s + r + 1], '兩張一樣加一張，還不成一組。']]); }
  return { h: '這三張算一組嗎？', art: big([a], 64), o: ['順子', '刻子', '不是'].map(x => [x, x]), r: [v], why };
}
function qCall() {
  const kind = pick(['chi', 'chi', 'chiNo', 'pon', 'pon', 'kong', 'no', 'honNo']);
  let t = rnd(27), from = 1 + rnd(3), h = [];
  if (kind === 'chi' || kind === 'chiNo') {
    const r = t % 9, o = []; if (r > 1) o.push([t - 2, t - 1]); if (r && r < 8) o.push([t - 1, t + 1]); if (r < 7) o.push([t + 1, t + 2]);
    h = pick(o).slice(); from = kind === 'chi' ? 3 : pick([1, 2]);
  } else if (kind === 'honNo') { t = 27 + rnd(4); h = [t === 27 ? 28 : 27, t === 30 ? 29 : 30]; from = 3; }
  else { if (rnd(3) === 0) t = 27 + rnd(7); h = Array({ pon: 2, kong: 3, no: 1 }[kind]).fill(t); }
  const far = x => x !== t && !(isNum(x) && isNum(t) && (x / 9 | 0) === (t / 9 | 0));
  while (h.length < 7) { const x = rnd(34); if (far(x) && h.filter(y => y === x).length < 2) h.push(x); }
  h.sort(byNo); const c = count(h), ok = [], link = MJ.chiSets(c, t).length > 0;
  if (from === 3 && link) ok.push('吃'); if (c[t] >= 2) ok.push('碰'); if (c[t] >= 3 && from !== 3) ok.push('槓');

  const why = from === 3 && c[t] >= 3 ? '可以碰。上家打的牌不能槓，只能碰。' : ok.length ? `可以${ok.join('，也可以')}。` + (ok.includes('吃') ? '這張是上家打的，又能連成順子。' : ok.includes('槓') ? '你已經有三張一樣的；碰只用掉兩張，槓要去牌尾補一張。' : '你有兩張一樣的，誰打的都能碰。')
    : link ? `不能喊。雖然連得起來，但只能吃上家的，這張是${WHO[from]}打的。` : t >= 27 && from === 3 ? '不能喊。字牌不能吃，要兩張一樣的才能碰。' : '不能喊。手上湊不成順子，也沒有兩張一樣的。';
  const seat = i => `<div class="s${i}">${WHO[i]}${i === from ? T(t, 'hit') : ''}</div>`;
  return { h: `${WHO[from]}打出${name(t)}，你可以喊什麼？`, art: `<div class="mini">${[2, 3, 1].map(seat).join('')}</div><p>你的手牌（只列一部分）</p>` + big([h], 38), o: ['吃', '碰', '槓', '過'].map(x => [x, x]), r: ok.length ? ok : ['過'], why };
}
function qToss() {
  const ss = MJ.shuffle([0, 9, 18]), a = ss[0] + rnd(7), b = ss[1] + 1 + rnd(5), hon = rnd(3), pr = hon === 1 ? 31 + rnd(3) : ss[0] + (a % 9 < 3 ? 7 + rnd(2) : 0), lone = hon < 2 ? 27 + rnd(4) : ss[2] + pick([0, 8]);
  const h = [a, a + 1, a + 2, b, b + 1, pr, pr, lone].sort(byNo), o = MJ.shuffle([a, b, pr, lone]);
  return { h: '這些牌裡，該先丟哪一張？', art: big([h], 33), o: o.map(x => [String(x), T(x)]), r: [String(lone)], why: `${name(lone)}只有一張，旁邊沒有伴。${TS([a, a + 1, a + 2])}成組，${TS([b, b + 1])}連號，${TS([pr, pr])}成對，都先留著。` };
}
function qWait() {
  for (; ;) {
    const s = rnd(3) * 9, a = [], k = rnd(4), r = rnd(7), e = pick([27 + rnd(7), (s + 9) % 27 + rnd(9)]);
    if (k === 0) a.push(s + r, s + r + 1, e, e); else if (k === 1) a.push(s + r, s + r + 2, e, e); else if (k === 2) a.push(e); else a.push(s + r, s + r, e, e);
    const b = (s + 18) % 27 + rnd(7); a.push(b, b + 1, b + 2);
    const c = count(a), w = MJ.waits(c, 5 - (a.length - (k === 2 ? 1 : 4)) / 3 - (k === 2 ? 0 : 1)); if (!w.length) continue;
    const y = pick(w), o = MJ.shuffle([y - 1, y + 1, y - 2, y + 2, ...a, 27, 31, 9, 20].filter((x, i, l) => x >= 0 && x < 34 && !w.includes(x) && l.indexOf(x) === i)).slice(0, 3).concat(y);
    return { h: '其他組都攤開了，手上剩這些。哪一張來了可以胡？', art: big([a.sort(byNo)], 35), o: MJ.shuffle(o).map(x => [String(x), T(x)]), r: [String(y)], why: `聽${w.map(name).join('、')}。` };
  }
}

/* ================= 算台 ================= */
let tt = 0, tp = 0, tq = null;
const TAB = [
  ['胡法', [['莊家', '1 台', '莊家胡，或是莊家付錢，都多 1 台'], ['連莊拉莊', '每連一次 2 台', '連 1 拉 1 加 2 台，連 2 拉 2 加 4 台'], ['門清', '1 台', '沒有吃、碰、明槓'], ['自摸', '1 台', '自己摸到胡的牌'], ['門清一摸三', '共 3 台', '門清又自摸，合起來算 3 台'], ['單吊', '1 台', '五組都好了，只等一張湊成眼', [31, , 31]], ['中洞、邊張', '1 台', '只等一種牌：四六等五，或一二等三', [3, 5, , 4, , , 0, 1, , 2]]]],
  ['花', [['正花', '1 台', '開門那一家是東，往右依序南、西、北。東對 1 號（春、梅）、南 2 號（夏、蘭）、西 3 號（秋、竹）、北 4 號（冬、菊），對到自己才算', [34, 38, , 35, 39, , 36, 40, , 37, 41]], ['花槓', '2 台', '同一組四張到齊，該組正花不另計', [34, 35, 36, 37]]]],
  ['字牌', [['三元牌', '每組 1 台', '中、發、白，任一種湊成三張', [31, 31, 31]], ['圈風', '1 台', '東風圈的東風三張，南風圈的南風三張', [27, 27, 27]], ['門風', '1 台', '開門那一家是東，往右依序南、西、北。自己是哪一風，那張湊成三張就有台', [28, 28, 28]], ['小三元', '4 台', '中發白兩組三張，一組當眼，三元牌不另計', [31, 31, 31, , 32, 32, 32, , 33, 33]], ['大三元', '8 台', '中發白都三張', [31, 31, 31, , 32, 32, 32, , 33, 33, 33]], ['小四喜', '8 台', '三組風牌加一對風', [27, 27, 27, , 28, 28, 28, , 29, 29, 29, , 30, 30]], ['大四喜', '16 台', '四種風都三張', [27, 27, 27, , 28, 28, 28, , 29, 29, 29, , 30, 30, 30]]]],
  ['牌型', [['平胡', '2 台', '五組都是順子、沒有字和花、聽兩面、別人放槍', [0, 1, 2, , 3, 4, 5, , 11, 12, 13, , 14, 15, 16, , 19, 20, 21, , 6, 6]], ['碰碰胡', '4 台', '五組都是三張一樣', [1, 1, 1, , 5, 5, 5, , 12, 12, 12, , 20, 20, 20, , 28, 28, 28, , 9, 9]], ['混一色', '4 台', '一種花色加字牌', [0, 1, 2, , 3, 4, 5, , 7, 7, 7, , 27, 27, 27, , 32, 32, 32, , 8, 8]], ['清一色', '8 台', '全部同一種花色', [9, 10, 11, , 11, 12, 13, , 14, 14, 14, , 15, 16, 17, , 12, 12, 12, , 9, 9]], ['字一色', '16 台', '全部都是字牌'], ['三暗刻', '2 台', '三組三張都是自己摸來的'], ['四暗刻', '5 台', '四組三張都是自己摸來的'], ['五暗刻', '8 台', '五組三張都是自己摸來的'], ['全求人', '2 台', '五組都吃碰來，最後別人放槍。單吊已經算在裡面'], ['半求人', '2 台', '五組都吃碰來，最後自己摸到。單吊已經算在裡面，自摸 1 台另外加']]],
  ['最後一刻', [['槓上開花', '1 台', '槓完補牌就胡，另加自摸'], ['搶槓', '1 台', '別人加槓的那張你剛好胡'], ['海底撈月', '1 台', '自己摸到最後一張胡，另加自摸'], ['河底撈魚', '1 台', '胡別人打的最後一張']]]];
const BT = [[30, 10], [100, 20], [100, 50], [300, 100]];
function tai() {
  $('tseg').innerHTML = ['台數表', '看牌算台'].map((s, i) => `<button data-tt="${i}" aria-pressed="${i === tt}">${s}</button>`).join('');
  tt ? taiQuiz() : taiTable();
}
function taiTable() {
  const pages = [['底和台', `<h3>贏多少＝底＋台數 × 每台</h3><p>說「${BT[1].join('、')}」，就是底 100、每台 20。胡 5 台：100 ＋ 5 × 20 ＝ 200。</p><p>別人放槍，只有放槍的人付。自摸，三家都付。</p><p>後面每一頁看過就好，不用背。算台的時候可以回來查。</p>`],
    ...TAB.map(g => [g[0], `<h3>${g[0]}</h3>${g[1].map(r => `<div class="tai"><b>${r[0]}</b><em>${r[1]}</em><p>${r[2]}</p>${r[3] ? `<div class="tiles">${[...r[3]].reduce((g, t) => (t === undefined ? g.push([]) : g[g.length - 1].push(t), g), [[]]).map(g => `<span class="g">${g.map(t => T(t)).join('')}</span>`).join('')}</div>` : ''}</div>`).join('')}`]),
    ['先問清楚', `<h3>上桌前先問清楚</h3><p>每一家的算法會有出入，常見的差別有：平胡和全求人算 2 或 3 台、五暗刻 8 或 12 台、大四喜 16 或 24 台、門風看開門還是看莊家、半求人算幾台。</p><p>這裡沒有收錄：天胡、地胡、八仙過海（八張花到齊）、七搶一。遇到時照同桌的規矩算。</p>`]];
  $('tbody').innerHTML = `<div class="opts tabs">${pages.map((p, i) => `<button data-tp="${i}" aria-pressed="${i === tp}">${p[0]}</button>`).join('')}</div><div class="card">${pages[tp][1]}<div class="two"><button data-tp="${tp - 1}" ${tp ? '' : 'disabled'}>上一頁</button>${tp < pages.length - 1 ? `<button class="go" data-tp="${tp + 1}">下一頁</button>` : '<button class="go" data-l="tdone">看完了，去算台</button>'}</div></div>`;
}
// 牌桌上的四家：下方固定是胡牌的人（或你）
const seats = (open, dealer, nm = WHO, extra = {}) => [0, 1, 2, 3].map(i => `<div class="seat s${i}"><b>${nm[i]}</b><span>${open === null ? '' : WIND[(i - open + 4) % 4]}${i === dealer ? '<u>莊</u>' : ''}</span>${extra[i] || ''}</div>`).join('');
// 攤開時的排法：吃進來的那張（got）放中間；m.tiles 本身仍照大小排，算台用
const laid = m => { if (m.k !== 'chi' || m.got === undefined) return m.tiles; const [a, b] = m.tiles.filter(t => t !== m.got); return [a, m.got, b]; };
const KN = { chi: '吃', pon: '碰', kong: '槓', ankan: '暗槓' };
// 胡牌展示：x 是 MJ.score 的輸入，o 是牌桌 {open, dealer, start, head, tail, from, names}
function winCard(x, o) {
  const h = x.hand.slice(); h.splice(h.indexOf(x.win), 1); h.sort(byNo);
  const sp = [x.kong ? '槓完補到的牌' : '', x.rob ? '搶槓' : '', x.last ? '最後一張牌' : ''].filter(Boolean);
  return `<div class="win felt"><div class="table">${ring({ H: 250, start: o.start, head: o.head, tail: o.tail, marks: false, flag: 1 })}<div class="sc">${seats(o.open, o.dealer, o.names, x.self ? {} : { [o.from]: `<div class="out">${T(x.win, 'hit')}<em>打出</em></div>` })}<div class="mid"><b>${WIND[x.round]}風圈</b>${x.self ? `<div class="out">${T(x.win, 'hit')}<em>自摸</em></div>` : ''}${sp.map(t => `<em>${t}</em>`).join('')}</div></div></div>
  <div class="front"><p>門前攤開的牌</p><div class="gs">${x.melds.map(m => `<span class="grp"><span class="g">${laid(m).map((t, k) => T(m.k === 'ankan' && k % 3 === 0 ? 'b' : t)).join('')}</span><em>${KN[m.k]}</em></span>`).join('') || '<span class="none">沒有吃、碰、槓</span>'}${x.flowers.length ? `<span class="grp fw"><span class="g">${x.flowers.map(t => T(t)).join('')}</span><em>花</em></span>` : '<span class="none">沒有花</span>'}</div></div>
  <div class="stand"><p>手上的牌</p><div class="tiles">${h.map(t => T(t)).join('')}<i class="gap"></i>${T(x.win, 'hit')}</div></div></div>`;
}
const splitView = (r, x) => `<p><b>拆開來看</b></p><div class="gs split">${x.melds.map(m => m.tiles).concat(r.split.sets.map(s => s.k === 'c' ? [s.t, s.t + 1, s.t + 2] : [s.t, s.t, s.t]), [[r.split.pair, r.split.pair]]).map(a => `<span class="g">${a.map(t => T(t)).join('')}</span>`).join('')}</div>`;
const itemList = r => (r.items.length ? r.items.map(i => `<div class="tai"><b>${i.n}</b><em>${i.tai} 台</em><p>${i.why}</p></div>`).join('') : '<p>沒有任何台，只收底，俗稱「屁胡」。</p>');
function taiOpts(n) { const s = new Set([n]); for (const d of MJ.shuffle([-3, -2, -1, 1, 2, 3, 4])) if (s.size < 4 && n + d >= 0) s.add(n + d); return [...s].sort(byNo); }
function genWin(hard) {
  for (; ;) {
    const c = Array(34).fill(0), sets = [], kind = pick(!hard && (S.done.tai1 || 0) < 3 ? ['mix'] : hard ? ['mix', 'ping', 'peng', 'hun', 'qing', 'drag', 'an'] : ['mix', 'mix', 'mix', 'ping', 'peng', 'hun']);
    const su = rnd(3) * 9, take = a => { if (a.some(t => c[t] + a.filter(y => y === t).length > 4)) return false; a.forEach(t => c[t]++); return true; };
    const suit = () => kind === 'hun' || kind === 'qing' ? su : rnd(3) * 9;
    const pungs = { peng: 5, an: 3 }[kind] || 0; let hon = { mix: rnd(2), hun: 1 + rnd(2), drag: 2 }[kind] || 0, g = 0;
    if (kind === 'drag') { [31, 32].forEach(t => { take([t, t, t]); sets.push([t, t, t]); }); hon = 0; }
    while (sets.length < 5 && g++ < 60) {
      let a; if (hon) { const t = 27 + rnd(7); a = [t, t, t]; } else if (sets.length < pungs || (kind === 'mix' && rnd(5) === 0)) { const t = suit() + rnd(9); a = [t, t, t]; } else { const t = suit() + rnd(7); a = [t, t + 1, t + 2]; }
      if (take(a)) { sets.push(a); if (hon) hon--; }
    }
    const p = kind === 'drag' ? 33 : kind === 'hun' && rnd(2) ? 27 + rnd(7) : suit() + rnd(9);
    if (sets.length < 5 || !take([p, p])) continue;
    const pr = kind === 'an' ? 0 : pick([0, 0, .5, .8]), melds = [], hand = [p, p];
    sets.forEach(a => Math.random() < pr ? melds.push({ k: a[0] === a[1] ? 'pon' : 'chi', t: a[0], tiles: a }) : hand.push(...a));
    const flowers = kind === 'ping' ? [] : MJ.shuffle([...Array(8).keys()].map(i => 34 + i)).slice(0, rnd(4)).sort(byNo);
    const x = { hand, melds, flowers, win: pick(hand), self: kind !== 'ping' && rnd(3) === 0, round: rnd(2) };
    const dl = rnd(4), n = add3(rollDice()), o = { dealer: dl, open: (dl + n - 1) % 4, start: openAt(dl, n), head: 72 + rnd(40), tail: flowers.length, from: 1 + rnd(3), names: WHO }; x.seat = (4 - o.open) % 4;
    const r = MJ.score(x); const lim = [2, 2, 3, 3, 5, 5][S.done.tai1 || 0] || 9;
    if (r && r.total > 0 && (hard || r.total <= lim)) {
      const dl = o.dealer === 0 || (!x.self && o.from === o.dealer); // 莊家胡，或莊家放槍，要加莊家台
      if (dl) { r.total++; r.items = [...r.items, { n: '莊家', tai: 1, why: o.dealer === 0 ? '你是莊家，胡牌多 1 台' : '放槍的人是莊家，多付 1 台' }]; }
      return { x, r, o, opts: taiOpts(r.total), got: null, more: x.self && !dl }; // more：別人做莊，你自摸，只有莊家多付
    }
  }
}
function taiQuiz() {
  if (!tq) tq = genWin(S.quiz.hard);
  const q = tq, d = q.got !== null, ok = q.got === q.r.total;
  $('tbody').innerHTML = `<div class="card">${prog(S.quiz.hard ? 'tai2' : 'tai1')}<div class="row"><h3 style="flex:1">這副牌幾台？</h3><button data-hard >${S.quiz.hard ? '換基本題' : '換進階題'}</button></div>${winCard(q.x, q.o)}${q.more ? '<p>莊家會多付 1 台。這題先算另外兩家要付幾台。</p>' : ''}
  ${d ? '' : q.how ? '<p>1. 門前有沒有吃碰？沒有就是門清。<br>2. 是不是自己摸到？<br>3. 花的號碼有沒有對到自己：東 1、南 2、西 3、北 4。<br>4. 字牌有沒有三張一樣。<br>5. 看是不是大牌。<br>6. 你是莊家，或放槍的人是莊家，再加 1 台。</p>' : '<button data-t="how">提示：怎麼算</button>'}<div class="opts ${d ? '' : 'stick'}">${q.opts.map(o => `<button data-t="${o}" aria-pressed="${q.got === o}" ${d ? 'disabled' : ''}>${o} 台</button>`).join('')}</div>
  ${d ? `<h3 id="ans" class="${ok ? 'good' : 'bad'}">${ok ? '答對了' : `正確答案是 ${q.r.total} 台`}</h3>${splitView(q.r, q.x)}${itemList(q.r)}<div class="sum"><span>合計</span><span>${q.r.total} 台</span></div><p>底 ${BT[S.set.bt][0]}、每台 ${BT[S.set.bt][1]}，${q.more ? '另外兩家各付' : q.x.self ? '每家付' : '放槍的人付'} ${BT[S.set.bt][0] + q.r.total * BT[S.set.bt][1]}${q.more ? `，莊家多 1 台，付 ${BT[S.set.bt][0] + (q.r.total + 1) * BT[S.set.bt][1]}` : ''}。</p>${passed(S.quiz.hard ? 'tai2' : 'tai1', 'data-t="next"') || '<button class="go" data-t="next">下一題</button>'}` : ''}</div>`;
}

/* ================= 快速選牌 ================= */
let dq = null, fast = false;
const did = () => fast ? 'five' : 'drill', dsec = () => fast ? 8 : Math.max(8, S.drill.sec);
function drill() {
  if (!dq) $('dbody').innerHTML = `<div class="card">${prog(did())}<h3>17 張裡丟哪一張最好？</h3><p>${fast ? '每題 8 秒。先看單張的字牌，再看孤單的一和九。想好就點同一張牌兩下，馬上丟出去。' : '答對，下一題的時間就短一點；答錯或超時會放寬。目標是練到 8 秒。同一張牌點兩下，就丟出去。'}</p><p>目前限時</p><p class="big">${Math.round(dsec())} 秒</p><p>最多連對 ${S.drill.best} 題</p><button class="go" data-d="start">開始</button></div>`;
  else drawDrill();
}
function newDrill(run = 0) {
  const w = MJ.newWall().filter(t => t < 34), c = count(w.splice(0, 17)), goal = pick([0, 1, 1, 2]);
  let r; for (let i = 0; i < 25; i++) { r = MJ.rankDiscards(c, 0); if (r[0].s <= goal && MJ.shanten(c) >= 0) break; if (MJ.shanten(c) < 0) return newDrill(run); c[r[0].t]--; c[w.pop()]++; }
  const h = []; c.forEach((n, t) => { while (n--) h.push(t); }); r = MJ.rankDiscards(c, 0); if (MJ.shanten(c) < 0) return newDrill(run);
  dq = { h, r, sel: -1, got: null, el: 0, max: dsec() * 1000, run };
}
const reason = (x, c) => (x.near || (c && c[x.t] > 1) ? '' : '單張沒有伴。') +
  (x.s === 0 ? `打了就聽${x.tiles.map(name).join('、')}，剩 ${x.n} 張` : `再進 ${x.s} 張就聽牌`);
function drawDrill() {
  const q = dq, d = q.got !== null, best = q.r[0], g = d && q.r.find(x => x.t === q.got), ok = g && g.n >= best.n * .85;
  $('dbody').innerHTML = `<div class="card"><div class="row"><h3 style="flex:1">丟哪一張？</h3><b>連對 ${q.run} 題</b></div><div class="clock"><i id="dclock"></i></div>
  <div class="hand">${q.h.map((t, i) => `<button data-dh="${i}" class="${q.sel === i ? 'sel' : ''} ${d && i === q.h.indexOf(best.t) ? 'tip' : ''}" ${d ? 'disabled' : ''}>${T(t)}</button>`).join('')}</div>
  ${d ? `<h3 class="${ok ? 'good' : 'bad'}">${ok ? '好選擇' : q.got === -1 ? '時間到' : '有更好的'}</h3><p>建議打${name(best.t)}。${reason(best, count(q.h))}</p>${TS(best.tiles)}${g && g.t !== best.t ? `<p>你打${name(g.t)}：幫得上忙的有 ${g.n} 張。</p>` : !g && q.got >= 0 ? `<p>打${name(q.got)}會拆掉已經有用的牌，離聽牌變遠。</p>` : ''}${prog(did())}<p>下一題限時 ${Math.round(dsec())} 秒。</p>${passed(did(), 'data-d="next"') || '<div class="two"><button data-d="stop">休息</button><button class="go" data-d="next">下一題</button></div>'}`
      : `<button class="go" data-d="ok" ${q.sel < 0 ? 'disabled' : ''}>${q.sel < 0 ? '先點一張牌' : '丟' + name(q.h[q.sel])}</button>`}</div>`;
  drillClock();
}
const drillClock = () => { const e = $('dclock'); if (e) e.style.width = Math.max(0, 100 - dq.el / dq.max * 100) + '%'; };
function endDrill(t) {
  const q = dq; q.got = t; const g = q.r.find(x => x.t === t), ok = g && g.n >= q.r[0].n * .85;
  q.run = ok ? q.run + 1 : 0; S.drill.best = Math.max(S.drill.best, q.run);
  if (!fast) S.drill.sec = Math.min(40, Math.max(8, S.drill.sec * (ok ? .88 : 1.12))); save(); if (ok) bump(did()); drawDrill();
}

/* ================= 對局 ================= */
let G = null, paused = false, nap = 0;
const cfg = () => G && G.guide ? GUIDE : prac >= 0 ? PRAC[prac] : LV[S.lv], quick = () => cfg().sec > 0 && cfg().sec <= 10;
const hintMode = () => S.set.hint === 'on' ? 1 : S.set.hint === 'off' ? 0 : cfg().hint;
const tenOn = () => S.set.tenpai === 'on' || (S.set.tenpai === 'auto' && cfg().ten);
const wind = i => (i - G.open + 4) % 4; // 開門那一家是東
const frozen = () => paused || (G && G.pend) || view !== 'play' || document.hidden || $('sheet').open;
const TICK = 100;
setInterval(() => {
  if (view === 'drill' && dq && dq.got === null && !document.hidden) { dq.el += TICK; drillClock(); if (dq.el >= dq.max) endDrill(-1); }
  if (!G || frozen()) return;
  if (nap > 0) nap -= TICK;
  const a = G.ask; if (!a) return;
  a.el += TICK;
  if (a.max) { $('pclock').firstElementChild.style.width = Math.max(0, 100 - a.el / a.max * 100) + '%'; $('pclock').classList.toggle('hurry', a.max - a.el < Math.max(2000, a.max * .3)); if (a.el >= a.max) { G.late++; if (a.kind === 'turn') G.auto = true; answer(a.def, true); } }
}, TICK);
async function sleep(ms) { const g = G; nap = ms; while (nap > 0 || frozen() || SOUND.busy()) { // 等人聲講完才輪下一個動作
    await new Promise(r => setTimeout(r, 40)); if (g !== G) throw 'stop'; } }
function ask(a) {
  const sec = cfg().sec; G.showHint = false; G.sel = -1;
  return new Promise(res => { G.ask = { ...a, el: 0, max: sec ? (a.kind === 'call' ? Math.max(4, sec * .6) : sec) * 1000 : 0, res }; draw(); });
}
function answer(v, late) { const a = G && G.ask; if (!a) return; G.ask = G.pend = null; if (!late && (a.kind === 'turn' || a.kind === 'call')) G.times.push(a.el); G.sel = -1; G.showHint = false; draw(); a.res(v); }

function play() {
  const a = auto; auto = '';
  if (a === 'guide') guide(); else if (a === 'hand' || (G && G.held)) hand(); else if (G) draw(); else show(null, 'home'); // 沒有牌局就回首頁照課程走
}
const seen = me => { const l = Array(34).fill(4); G.s[me].hand.forEach(t => t < 34 && l[t]--); G.s.forEach(s => s.melds.forEach(m => (m.k !== 'ankan' || s === G.s[me]) && m.tiles.forEach(t => l[t]--))); G.river.forEach(r => l[r.t]--); return l; };
const cnt = i => count(G.s[i].hand);
const values = i => [31, 32, 33, 27 + G.m.round, 27 + wind(i)];

const newG = (wall, d, m) => ({ m, s: [0, 1, 2, 3].map(() => ({ hand: [], melds: [], flowers: [] })), wall, dice: d, open: (m.dealer + add3(d) - 1) % 4, start: openAt(m.dealer, add3(d)), head: 0, tail: 0, river: [], cur: m.dealer, msg: '', ask: null, sel: -1, times: [], late: 0, err: [], newF: [], rn: 0, fresh: false, drawn: -1, over: false });
const fresh0 = () => ({ dealer: 0, streak: 0, round: 0, sc: [0, 0, 0, 0], no: 1 });
async function hand() {
  const k = prac < 0 ? 'm' : 'pm'; if (!S[k]) { S[k] = fresh0(); save(); } paused = false; // 課程和實戰練習的分數分開記
  if (!(G && G.held)) { dropGame(); G = newG(MJ.newWall(), rollDice(), S[k]); }
  const g = G;
  try { await loop(); } catch (e) { if (e !== 'stop') throw e; if (g === G) G = null; }
}
// 打到一半的牌局：每一手都存進手機，關掉再打開可以接著打。課程和實戰分開存，兩邊都留得住
const GAMEKEY = ['slow-mahjong-game-c', 'slow-mahjong-game']; // 0 課程、1 實戰
const mode = () => prac >= 0 ? 1 : 0;
const dropGame = (w = mode()) => { try { localStorage.removeItem(GAMEKEY[w]); } catch (e) { } };
const keepGame = at => { if (!G || G.guide || G.over) return; try { const { m, ask, pend, ...g } = G; localStorage.setItem(GAMEKEY[mode()], JSON.stringify({ v: 1, prac, lv: S.lv, at, g: { ...g, sel: -1, fresh: false } })); } catch (e) { } };
function heldGame(w) { // 讀出存著的牌局，張數不對就不要用
  try {
    const o = JSON.parse(localStorage.getItem(GAMEKEY[w])); if (!o || o.v !== 1) return null;
    const n = o.g.wall.length + o.g.river.length + o.g.s.reduce((a, p) => a + p.hand.length + p.flowers.length + p.melds.reduce((b, m) => b + m.tiles.length, 0), 0);
    if (n === 144 && S[w ? 'pm' : 'm'] && o.at && (w ? PRAC[o.prac] : o.prac < 0 && LV[o.lv])) return o;
  } catch (e) { }
  dropGame(w); return null;
}
const liveGame = w => G && !G.over && !G.guide && mode() === w; // 還在畫面裡、沒關掉的那一局
const hasGame = w => liveGame(w) || !!heldGame(w);
function backGame(w) { // 回到剛剛的牌局
  if (!liveGame(w)) { const o = heldGame(w); if (!o) return home(); prac = o.prac; if (!w) S.lv = o.lv; G = { ...o.g, m: S[w ? 'pm' : 'm'], ask: null, pend: null, rolling: false, held: o.at }; }
  auto = ''; nav('play');
}
const takeHead = () => { G.head++; return G.wall.shift(); }, takeTail = () => { G.tail++; return G.wall.pop(); };
const syncSound = () => { SOUND.opt.sfx = S.set.sfx !== false; SOUND.opt.voice = S.set.call !== false; };
syncSound();
// 真人喊法，慢的時候變化多一點，快的時候只喊重點
const WORDS = {
  chi: ['吃！', '我吃！', '吃，謝謝！'], pon: ['碰！', '碰啦！', '等一下，碰！'], kong: ['槓！', '槓啦！', '開槓！'],
  hu: ['胡了！', '哈哈，胡啦！', '不好意思，胡了！'], self: ['自摸！', '哈哈，自摸啦！', '自摸，三家都要付！'], shot: ['哎呀，放槍了！', '唉唷，放槍了啦！', '糟糕，我放槍了！']
};
// 喊一聲：人聲＋那個人面前跳出大字
// 別家吃碰槓：把那一組放大跳出來，讓人看清楚
let claimT = 0;
function claimed(who, m) {
  const n = $('claim'); n.innerHTML = `<b>${WHO[who]}${m.k === 'ankan' ? '暗槓' : KN[m.k]}</b><span>${laid(m).map(t => T(m.k === 'ankan' ? 'b' : t)).join('')}</span>`;
  n.className = ''; void n.offsetWidth; n.className = m.tiles.length > 3 ? 'go four' : 'go'; clearTimeout(claimT); claimT = setTimeout(() => { n.className = ''; }, 2200);
}
// 補花：跳出是誰、補了哪幾張花
function flowered(who, f, more) {
  const n = $('claim'); n.innerHTML = `<i>${TABLE.avatar(who)}</i><b>${WHO[who]}${more ? '又補到花' : '補花'}</b><span>${f.map(t => T(t)).join('')}</span>`;
  n.className = ''; void n.offsetWidth; n.className = 'go fl' + (f.length > 4 ? ' lots' : ''); clearTimeout(claimT); claimT = setTimeout(() => { n.className = ''; }, 2400);
}
// 實戰時講牌友的好笑台詞（talk.js）；from 是打出那張牌的人，t 是槓的牌
function cry(who, big, k, from, t) {
  const got = who > 0 && ['chi', 'pon', 'kong'].includes(k) && G.s[who].melds.filter(m => k === 'kong' ? m.tiles.length > 3 && m.t === t : m.k === k).pop();
  if (got) claimed(who, got); else if (big) { const n = $('shout'); n.textContent = big; n.className = ''; void n.offsetWidth; n.className = `p${who} go`; }
  if (prac >= 0 && !G.guide) return SOUND.call(TALK.line(who, k, from), who, true);
  const w = WORDS[k]; SOUND.call(w ? pick(w) : k, who);
}
function say(m) { G.msg = m; draw(); }

// 花牌一拿到就擺到門前，不留在手牌裡；回傳擺了幾張
function lay(i) {
  const p = G.s[i], f = p.hand.filter(isFlower);
  if (f.length) { p.hand = p.hand.filter(t => !isFlower(t)); p.flowers.push(...f); (p.got = p.got || []).push(...f); p.flowers.sort(byNo); if (i === 0) G.newF = f; }
  return f.length;
}
async function fixFlowers(i) {
  const p = G.s[i], man = i === 0 && cfg().man;
  let owe = lay(i) + (p.owe || 0), again = ''; p.owe = 0;
  if (i || !man) { // 別家（和自動補花時的自己）：一次補完，跳出來讓人看清楚是誰、是哪幾張
    let f = p.flowers.slice().sort((a, b) => p.got.indexOf(a) - p.got.indexOf(b)).slice(-owe), more = false;
    while (owe > 0) {
      flowered(i, f.sort(byNo), more); cry(i, '', '補花'); say(`${WHO[i]}${more ? '又補到花' : '補花'}`);
      let full = true; f = []; for (; owe > 0; owe--) { if (G.wall.length <= 16) { full = false; break; } const t = takeTail(); p.hand.push(t); if (isFlower(t)) f.push(t); else if (i === 0) G.drawn = t; }
      lay(i); if (i === 0 && f.length) G.drawn = -1; owe = full ? f.length : 0; more = true; draw(); await sleep(1800); if (!full) return false;
    }
    if (i === 0 && G.drawn >= 0) say(`補到${name(G.drawn)}`);
    return true;
  }
  while (owe-- > 0) {
    if (G.wall.length <= 16) return false; // 只剩 16 張，不能再補，流局
    if (man) { G.msg = again || `前面有${'零一兩三四五六七八'[owe + 1]}張花，請補牌`; await ask({ kind: 'tail', def: 1 }); }
    const t = takeTail(); p.hand.push(t); const more = lay(i); owe += more; again = more ? `又補到花，再補${'零一兩三四五六七八'[owe]}張` : '';
    if (i === 0) G.drawn = more ? -1 : t;
    cry(i, '', '補花');
    say(i ? `${WHO[i]}補花` : more ? `又補到花` : `補到${name(t)}`);
    await sleep(cfg().bot * .5);
  }
  return true;
}
async function loop() {
  const M = G.m, dl = M.dealer; let at = G.held; G.held = null;
  let need = false, kong = false, called = false;
  if (at) { ({ need, kong, called } = at); if (at.t === undefined) at = null; draw(); await sleep(400); }
  else {
  G.msg = `${WHO[dl]}做莊，你是${WIND[wind(0)]}`; G.rolling = true; draw(); SOUND.play('dice'); if (prac >= 0) cry(1 + rnd(3), '', 'hello');
  await sleep(cfg().bot + 900); G.rolling = false;
  for (let k = 0; k < 16; k++) for (let j = 0; j < 4; j++) for (let q = 0; q < 4 && k % 4 === 0; q++) G.s[(dl + j) % 4].hand.push(takeHead());
  for (let j = 0; j < 4; j++) G.s[j].owe = lay(j);
  // 每人 16 張後，莊家先摸第 17 張，再從莊家開始補花
  G.cur = dl;
  if (!dl && cfg().man) { G.msg = G.s[0].owe ? '你是莊，要先摸牌再補牌' : '你是莊，要先摸牌'; await ask({ kind: 'head', def: 1 }); }
  else { say(`${WHO[dl]}是莊，先摸牌`); await sleep(cfg().bot * .6); }
  const t17 = takeHead(); G.s[dl].hand.push(t17); G.s[dl].owe += lay(dl); if (!dl && !isFlower(t17)) G.drawn = t17;
  SOUND.play('draw');
  if (!dl) say(isFlower(t17) ? '摸到花' : `摸到${name(t17)}`); else draw(); await sleep(500);
  for (let j = 0; j < 4; j++) { G.cur = (dl + j) % 4; if (G.cur) G.drawn = -1; await fixFlowers(G.cur); } // 輪到誰補花，誰的頭像就亮起來
  G.cur = dl; if (dl) G.drawn = -1;
  }
  for (; ;) {
    const i = G.cur, s = G.s[i]; let t, last;
    if (at) { ({ t, last } = at); at = null; } else { // 接著打：這張已經打出去了，直接問要不要吃碰胡
    keepGame({ need, kong, called });
    if (need) {
      if (G.wall.length <= 16) return finish(null);
      if (kong) { if (i === 0 && cfg().man) { G.msg = '槓了，請補牌'; await ask({ kind: 'tail', def: 1 }); } const t = takeTail(); s.hand.push(t); if (i === 0) G.drawn = t; }
      else { if (i === 0 && cfg().man) { G.msg = '請摸牌'; await ask({ kind: 'head', def: 1 }); } const t = takeHead(); s.hand.push(t); if (i === 0) G.drawn = t; }
      if (i === 0 && !isFlower(G.drawn)) { SOUND.play('draw'); say(`摸到${name(G.drawn)}${G.wall.length <= 16 ? '，最後一張' : ''}`); } else draw();
      if (!await fixFlowers(i)) return finish(null);
    }
    last = G.wall.length <= 16; const c = cnt(i), n = s.melds.length;
    // 自己這一手
    let mv;
    const canHu = !called && MJ.isWin(c, n), an = called ? [] : c.flatMap((x, t) => x === 4 ? [t] : []), ad = called ? [] : s.melds.filter(m => m.k === 'pon' && c[m.t]).map(m => m.t), kongs = last ? [] : [...an, ...ad];
    if (i === 0) {

      // 時間到就打剛摸的；吃碰後沒有摸牌，打最沒用的
      const dt = G.drawn >= 0 && s.hand.includes(G.drawn) ? G.drawn : MJ.rankDiscards(c, n, seen(0), values(0))[0].t;
      if (called) G.msg = '請打一張牌'; else if (!G.river.length && !s.melds.length) G.msg = '請打一張牌';
      keepGame({ need: false, kong, called });
      mv = await ask({ kind: 'turn', hu: canHu, kongs, def: canHu ? { k: 'hu' } : { k: 'd', t: dt } });
    } else { await sleep(cfg().bot); mv = botTurn(i, c, n, canHu, kongs); }
    if (mv.k === 'hu') return finish({ w: i, self: true, win: s.hand[s.hand.length - 1], kong, last });
    if (mv.k === 'kong') {
      const t = mv.t, added = !an.includes(t);
      if (added) {
        for (let j = 1; j < 4; j++) { const p = (i + j) % 4, pc = cnt(p); pc[t]++; if (MJ.isWin(pc, G.s[p].melds.length)) { const go = p || (await ask({ kind: 'call', t, from: i, hu: true, chi: [], def: { k: 'hu' }, rob: true })).k === 'hu'; if (go) { s.hand.splice(s.hand.indexOf(t), 1); G.s[p].hand.push(t); return finish({ w: p, self: false, from: i, win: t, rob: true }); } } }
        s.hand.splice(s.hand.indexOf(t), 1); const m = s.melds.find(m => m.k === 'pon' && m.t === t); m.k = 'kong'; m.tiles.push(t);
      } else { s.hand = s.hand.filter(x => x !== t); s.melds.push({ k: 'ankan', t, tiles: [t, t, t, t] }); }
      say(`${WHO[i]}${added ? '加槓' + name(t) : i ? '暗槓' : '暗槓' + name(t)}`); cry(i, '槓', 'kong', undefined, t); await sleep(i ? Math.max(1500, cfg().bot * .6) : cfg().bot * .6);
      need = kong = true; called = false; continue;
    }
    // 打牌
    t = mv.t; s.hand.splice(s.hand.lastIndexOf(t), 1); if (i === 0) { s.hand.sort(byNo); G.drawn = -1; G.newF = []; }
    G.river.push({ t, i }); say(i === 0 && G.auto ? `時間到，打${name(t)}` : `${WHO[i]}打${name(t)}`); SOUND.play('toss'); cry(i, '', name(t)); if (i === 0) G.auto = false; kong = false; keepGame({ need: false, kong: false, called: false, t, last });
    }
    const r = await claims(i, t, last);
    if (!r) { await sleep(cfg().bot * .35); G.cur = (i + 1) % 4; need = true; called = false; continue; }
    const p = G.s[r.i]; G.river.pop();
    if (r.k === 'hu') { p.hand.push(t); return finish({ w: r.i, self: false, from: i, win: t, last }); }
    const rm = r.k === 'chi' ? r.set : Array(r.k === 'pon' ? 2 : 3).fill(t); rm.forEach(x => p.hand.splice(p.hand.indexOf(x), 1));
    p.melds.push({ k: r.k, t: Math.min(t, ...rm), tiles: [t, ...rm].sort(byNo), got: t });
    G.cur = r.i; G.drawn = -1; say(`${WHO[r.i]}${KN[r.k]}${name(t)}`); SOUND.play('toss'); cry(r.i, KN[r.k], r.k, i); await sleep(r.i ? Math.max(1500, cfg().bot * .5) : cfg().bot * .5);
    need = kong = r.k === 'kong'; called = !need;
  }
}
function botTurn(i, c, n, hu, kongs) {
  if (hu) return { k: 'hu' };
  const s0 = MJ.shanten(c, n);
  for (const t of kongs) { const k = c.slice(), a = k[t] === 4; k[t] = 0; if (MJ.shanten(k, a ? n + 1 : n) <= s0) return { k: 'kong', t }; }
  const l = MJ.rankDiscards(c, n, seen(i), values(i)), { slip = 0, wide, guard = 0 } = cfg();
  // 階數低的電腦常挑不到最好的那張；課程裡的電腦不會故意打錯
  if (Math.random() < slip) return { k: 'd', t: pick(l.slice(0, wide)).t };
  // 階數高的會防守：別人快胡了、自己還差得遠，就改打安全牌
  if (Math.random() < guard) {
    const foe = [0, 1, 2, 3].filter(j => j !== i && (G.s[j].melds.length > 2 || (G.s[j].melds.length > 1 && G.wall.length < 45) || G.wall.length < 28));
    if (foe.length && l[0].s >= (G.wall.length < 30 ? 1 : 2)) { const v = seen(i); return { k: 'd', t: l.map((x, k) => [risk(x.t, v) + k * .05, x.t]).sort((a, b) => a[0] - b[0])[0][1] }; }
  }
  return { k: 'd', t: l[0].t };
}
// 這張有多危險：只看桌上看得到的牌。剛有人打過沒人胡最安全，再看還有幾張沒出現
function risk(t, v) {
  if (G.river.slice(-4).some(r => r.t === t)) return 0;
  if (t >= 27) return [0, .5, 2, 4][Math.min(3, v[t])];
  const n = t % 9, side = (a, b) => (a >= 0 && b < 9 && v[t - n + a] && v[t - n + b] ? 1 : 0);
  return .5 * v[t] + 1.5 * (side(n - 2, n - 1) + side(n + 1, n + 2)) + side(n - 1, n + 1);
}
// 吃碰後離聽牌還有幾步
function after(c, n, use) { const k = c.slice(); use.forEach(t => k[t]--); return MJ.rankDiscards(k, n + 1)[0]; }
function wantCall(i, t, o) {
  const c = cnt(i), n = G.s[i].melds.length, s0 = MJ.shanten(c, n);
  if (o.pon) { const a = after(c, n, [t, t]); if (a.s < s0 || (values(i).includes(t) && a.s <= s0)) return { k: 'pon' }; }
  for (const st of o.chi) { const a = after(c, n, st); if (a.s < s0 && (n || s0 < 3)) return { k: 'chi', set: st }; }
  return null;
}
async function claims(from, t, last) {
  const O = [];
  for (let j = 1; j < 4; j++) { const i = (from + j) % 4, c = cnt(i), h = c.slice(); h[t]++; O.push({ i, hu: MJ.isWin(h, G.s[i].melds.length), pon: !last && c[t] >= 2, kong: !last && j !== 1 && c[t] >= 3, chi: j === 1 && !last ? MJ.chiSets(c, t) : [] }); }
  const me = O.find(o => o.i === 0), hus = O.filter(o => o.hu);
  const bot = O.filter(o => o.i).map(o => { const w = Math.random() < cfg().skill && wantCall(o.i, t, o); return w && { ...w, i: o.i }; }).filter(Boolean);
  const bp = bot.find(b => b.k === 'pon');
  if (hus.length && hus[0].i) return { k: 'hu', i: hus[0].i };
  if (me && (me.hu || me.pon || me.kong || (me.chi.length && !bp && !hus.length))) {
    if (bp || hus.length) me.chi = [];

    const a = await ask({ kind: 'call', t, from, ...me, def: { k: me.hu ? 'hu' : 'pass' } });
    if (a.k !== 'pass' && !(hus.some(h => h.i) && a.k !== 'hu')) return { ...a, i: 0 };
  }
  const h2 = hus.find(h => h.i); if (h2) return { k: 'hu', i: h2.i };
  return bp || bot[0] || null;
}

/* ================= 教學局：牌是排好的，一步一步帶 ================= */
const GUIDE = { ...LV[0], n: '教學局', hint: 0, ten: 0, bot: 1500 };
async function guide() {
  const others = [9, 8, 6, 27, 31, 28, 33, 28, 38, 26, 21], tail = [22, 29]; // 依序摸到的牌；牌尾先補西、再補五條
  const mine = [[1, 2, 3, 28], [4, 5, 31, 37], [31, 13, 14, 15], [19, 19, 23, 25]], extra = 17;
  const pool = MJ.newWall(), use = t => pool.splice(pool.indexOf(t), 1);
  [...mine.flat(), extra, ...others, ...tail].forEach(use);
  const pf = pool.filter(isFlower), pn = pool.filter(t => !isFlower(t)), w = [];
  mine.forEach(m => w.push(...m, ...pn.splice(0, 12))); w.push(extra, ...others, ...pn, ...pf, ...tail);
  paused = false; G = newG(w, [4, 2, 4], { dealer: 0, streak: 0, round: 0, sc: [0, 0, 0, 0], no: 1 }); G.guide = true;
  const g = G, me = G.s[0];
  const tell = (m, lab) => { G.msg = m; return ask({ kind: 'tell', def: 1, lab }); };
  const tap = (k, m) => { G.msg = m; return ask({ kind: k, def: 1 }); };
  const toss = async (t, m) => { G.msg = m; G.cur = 0; await ask({ kind: 'turn', hu: false, kongs: [], want: t, def: { k: 'd', t } }); me.hand.splice(me.hand.indexOf(t), 1); me.hand.sort(byNo); G.drawn = -1; G.river.push({ t, i: 0 }); say(`你打${name(t)}`); SOUND.play('toss'); cry(0, '', name(t)); await sleep(1100); };
  const bot = async i => { G.cur = i; const t = takeHead(); G.s[i].hand.push(t); draw(); await sleep(900); G.s[i].hand.pop(); G.river.push({ t, i }); say(`${WHO[i]}打${name(t)}`); SOUND.play('toss'); cry(i, '', name(t)); await sleep(1300); return t; };
  const claim = (k, t, use) => { G.river.pop(); use.forEach(x => me.hand.splice(me.hand.indexOf(x), 1)); me.melds.push({ k, t: Math.min(t, ...use), tiles: [t, ...use].sort(byNo), got: t }); G.cur = 0; G.drawn = -1; };
  try {
    G.flag = 0; G.quiet = true;
    await tell('你是莊，由你擲骰子', '擲骰子'); G.quiet = false; G.rolling = true; SOUND.play('dice');
    await tell('10 點。從自己往右數，數到<b>下家</b>');
    G.rolling = false; G.flag = true;
    await tell('下家開門，下家是東，<b>你是北</b>（看骰盅）');
    await tell('留 10 墩，從白色「摸」開始拿'); G.flag = false;
    for (let k = 0; k < 4; k++) {
      G.cur = 0; await tap('head', k ? `再拿 4 張（第 ${k + 1} 次）` : '點「摸」，一次拿 4 張');
      for (let j = 0; j < 4; j++) { G.cur = j; for (let q = 0; q < 4; q++) G.s[j].hand.push(takeHead()); if (!j) lay(0); draw(); await sleep(j ? 350 : 500); }
    }
    G.cur = 0; await tap('head', '你是莊，再多摸一張');
    G.drawn = takeHead(); SOUND.play('draw'); me.hand.push(G.drawn); draw(); await sleep(700);
    await tap('tail', '前面有一張花，請補牌');
    me.hand.push(takeTail()); G.drawn = 29; draw();
    await tell('你是北，冬是 4 號花：<b>正花 1 台</b>');
    await tell('已有兩組：二三四萬、五六七筒');
    await toss(28, '<b>南風</b>沒有伴，打掉它');
    await bot(1); await bot(2); const c = await bot(3);
    G.msg = '上家打七萬，可以吃';
    await ask({ kind: 'call', t: c, from: 3, chi: [[4, 5]], want: 'chi', def: 1 });
    claim('chi', c, [4, 5]); say('吃：五六七萬'); SOUND.play('toss'); cry(0, '吃', 'chi'); await sleep(1400);
    await toss(29, '不用摸牌，打掉<b>西風</b>');
    await bot(1); const p = await bot(2);
    G.msg = '對家打紅中，可以碰';
    await ask({ kind: 'call', t: p, from: 2, chi: [], pon: true, want: 'pon', def: 1 });
    claim('pon', p, [31, 31]); say('碰：紅中 1 台'); SOUND.play('toss'); cry(0, '碰', 'pon'); await sleep(1400);
    await tell('碰了換你打，上家跳過一次');
    await toss(17, '打掉<b>九筒</b>');
    await tell('<b>聽牌</b>了！等七條');
    await bot(1); await bot(2); await bot(3);
    G.cur = 0; await tap('head', '請摸牌');
    me.hand.push(takeHead()); lay(0); draw();
    await tap('tail', '前面有一張花，請補牌');
    G.drawn = takeTail(); me.hand.push(G.drawn); draw();
    await tell('梅是 1 號花，你是北，沒有台');
    await toss(25, '打<b>八條</b>，改等四條、七條');
    await bot(1); const h = await bot(2);
    G.msg = '對家打四條，可以胡！';
    await ask({ kind: 'call', t: h, from: 2, chi: [], hu: true, want: 'hu', def: 1 });
    G.river.pop(); me.hand.push(h); bump('guide');
    finish({ w: 0, self: false, from: 2, win: h });
  } catch (e) { if (e !== 'stop') throw e; if (g === G) G = null; }
}

/* ---- 畫面 ---- */
const meld = (m, mine) => `<span class="m">${laid(m).map((t, k) => T(m.k === 'ankan' && (!mine || k % 3 === 0) ? 'b' : t)).join('')}</span>`;
// 把牌局現況交給綜合判斷：剩幾張、誰攤了什麼、誰是莊、桌上打過什麼
const goodTai = i => { const s = G.s[i], v = values(i); return s.melds.filter(m => m.k !== 'chi').reduce((a, m) => a + v.filter(t => t === m.t).length, 0) + s.flowers.filter(t => (t - 34) % 4 === wind(i)).length; };
const situ = (c, n, melds) => ({ c, melds: n, left: seen(0).map(x => Math.max(0, x)), river: G.river, rest: Math.max(0, G.wall.length - 16),
  foes: [1, 2, 3].map(i => ({ i, m: G.s[i].melds, dealer: i === G.m.dealer, seat: wind(i) })), me: { dealer: G.m.dealer === 0, tai: goodTai(0) + (melds || 0) }, round: G.m.round, bt: BT[S.set.bt], dt: MJ.dealerTai(G.m.streak), keep: values(0) });
const NEAR = .012; // 分數差這麼少，就當作一樣好
const turnsLeft = () => Math.max(0, Math.floor((G.wall.length - 16) / 4));
function whySafe(t, p) {
  const k = G.river.slice(-4).some(r => r.t === t), l = seen(0)[t];
  return k ? '剛有人打過，沒人胡' : l < 1 ? '四張都看到了，沒人能胡' : p.hit < .02 ? '桌上打過，比較安全' : '比其他牌安全';
}
const hotFoe = p => { const k = p.hits.indexOf(Math.max(...p.hits)); return WHO[k + 1]; };
// 吃碰之後最好能到幾分；不喊的分數是 pass
function callPlan(a) {
  const c = cnt(0), n = G.s[0].melds.length, L = seen(0).map(x => Math.max(0, x)), s = MJ.improves(c, n, L), pass = 1.6 * MJ.winRate(s.s, s.n, Math.max(0, G.wall.length - 16) / 4) * tallGain(0);
  const f = (use, more, v) => { const k = c.slice(); use.forEach(t => k[t]--); const b = MJ.plan(situ(k, n + 1, more))[0]; return { v, ev: !more && s.s > 0 && b.s >= s.s ? Math.min(b.ev, pass - .02) : b.ev, s: b.s }; }; // 沒有多一組、也沒有台的吃碰，不建議（實際對打量過，只有一對還去碰，胡牌機會會變少）
  const o = a.chi.map(st => f(st, 0, { k: 'chi', set: st })); if (a.pon) o.push(f([a.t, a.t], values(0).filter(t => t === a.t).length, { k: 'pon' }));
  return { pass, s0: s.s, best: o.sort((x, y) => y.ev - x.ev)[0], o };
}
const tallGain = more => { const [b, p] = BT[S.set.bt]; return (b + (1.5 + goodTai(0) + more + (G.m.dealer ? 0 : MJ.dealerTai(G.m.streak))) * p) / (b + 2 * p); };
function advise(a) {
  const s = G.s[0], c = cnt(0), n = s.melds.length;
  if (a.kind === 'turn') {
    if (a.hu) return ['可以胡了！', -1];
    const l = MJ.plan(situ(c, n)), b = l[0], e = MJ.rankDiscards(c, n, seen(0), values(0)), eq = l.filter(x => x !== b && b.ev - x.ev < NEAR && x.hit < b.hit + .01).slice(0, 2);
    const also = eq.length ? `，打${eq.map(x => name(x.t)).join('、')}也差不多` : '';
    // 為了安全，沒有選最快的那張
    if (e[0].t !== b.t && !e.some(x => x.t === b.t && x.n >= e[0].n * .8)) return [`打<b>${name(b.t)}</b>${also}。${turnsLeft() < 3 && b.win < .08 ? `剩 ${turnsLeft()} 次摸牌，先求不放槍。` : ''}${whySafe(b.t, b)}`, b.t];
    const g = e.find(x => x.t === b.t) || b;
    return [`打<b>${name(b.t)}</b>${also}。${reason(g, c)}${b.hit > .08 ? '。有點危險，但值得拚' : ''}`, b.t];
  }
  if (a.hu) return ['可以胡了！', -1];
  const p = callPlan(a), w = p.best;
  if (w && w.ev > p.pass + NEAR) return [`建議${w.v.k === 'pon' ? '碰' : a.chi.length > 1 ? `用${nm(w.v.set)}吃` : '吃'}：${w.s < p.s0 ? '離聽牌更近' : '有台'}`, -1, w.v.set];
  return [p.s0 === 0 ? '已經聽牌，建議過' : turnsLeft() < 3 ? '快沒牌了，留著安全牌，建議過' : '沒有比較好，建議過', -1];
}
// 在 w×h 裡放得下 n 張牌的最大牌寬
function fitW(w, h, n, max, gap = 2) { for (let t = max; t > 9; t--) if (Math.floor((w + gap) / (t + gap)) * Math.floor((h + gap) / (t * 4 / 3 + gap)) >= n) return t; return 9; }
// 頭像旁的格子裡，放得下所有吃碰槓的最大牌寬；槓的第四張疊在中間，寬度算三張
function headW(ms, w, h) {
  for (let t = 26; t > 7; t--) { let rows = 1, x = 0; for (const m of ms) { const l = 3 * (t + 1); if (x && x + l > w) { rows++; x = 0; } x += l + 4; if (l > w) rows = 99; } if (rows * (t * 4 / 3 + 3) <= h) return t; }
  return 7;
}
let sceneH = 250;
// 牌桌用滿剩下的寬和高
function fit() { const b = $('pbox'), w = b.clientWidth, h = b.clientHeight; if (h < 50) return; sceneH = Math.max(110, Math.min(330, 360 * h / w)); b.firstElementChild.style.width = w + 'px'; }
function zoom() {
  const last = G.river.length - 1;
  sheet(`<h2>看牌桌</h2><p>牌局先停著，看完再繼續。</p><h3>打出來的牌</h3>${last < 0 ? '<p>還沒有人打牌。</p>' : `<div class="tiles zoom">${G.river.map((r, k) => T(r.t, G.fresh && k === last ? 'hit' : '')).join('')}</div>`}
  ${[3, 2, 1].map(i => `<h3 class="who">${TABLE.avatar(i)}${WHO[i]}（${WIND[wind(i)]}${i === G.m.dealer ? '，莊家' : ''}）</h3>${G.s[i].melds.length + G.s[i].flowers.length ? `<div class="tiles zoom">${G.s[i].melds.map(m => meld(m)).join('')}<span class="m">${G.s[i].flowers.map(t => T(t)).join('')}</span></div>` : '<p>還沒有吃碰槓，也沒有花。</p>'}`).join('')}<button class="go" style="position:sticky;bottom:0;width:100%" data-x="close">回到牌局</button>`);
}
new ResizeObserver(() => { if (G && view === 'play') draw(); }).observe($('play'));
function draw() {
  if (!G || view !== 'play') return;
  const M = G.m, a = G.ask, me = G.s[0], hot = a && (a.kind === 'head' || a.kind === 'tail') ? a.kind : '';
  $('ptitle').innerHTML = `${cup(G.open, M.dealer, M.round)}<span>${WIND[M.round]}風圈<br>剩 ${G.wall.length} 張</span>`; $('pause').textContent = paused ? '繼續' : '暫停';
  const tag = i => `<u class="wd">${WIND[wind(i)]}</u>${i === M.dealer ? `<u class="dl">莊${M.streak ? (i ? '' : '連') + M.streak : ''}</u>` : ''}`;
  // 現在輪到誰：-1 表示沒有特定的人（說明中、剛打完牌）
  const live = !G.rolling && !G.quiet && !G.over, act = !live || (a && a.kind === 'tell') ? -1 : a ? 0 : G.cur || -1, call = a && a.kind === 'call';
  const mineNow = act === 0 && !call; $('play').classList.toggle('me', act === 0); $('play').classList.toggle('others', act > 0);
  if (mineNow && !G.was && !G.guide) { const n = $('ban'); n.classList.remove('go'); void n.offsetWidth; n.classList.add('go'); SOUND.play('turn'); }
  if (act > 0) $('ban').classList.remove('go');
  if (act !== -1) G.was = mineNow;
  // 門前：吃碰槓和花。手牌剩一排時，門前就放大成兩排
  const fr = $('mine'), one = me.hand.length <= 9, mt = me.melds.reduce((x, m) => x + m.tiles.length + .6, 0) + me.flowers.length;
  fr.classList.toggle('two', one && mt > 0); $('phand').classList.toggle('one', one && mt > 0);
  fr.innerHTML = `<b>${TABLE.avatar(0)}你 ${tag(0)}</b><div class="fr">${me.melds.map(m => meld(m, 1)).join('')}<span class="m">${me.flowers.map(t => T(t, G.newF.includes(t) ? 'nf' : '')).join('')}</span>${mt ? '' : '<i>吃、碰、花都放這裡</i>'}</div>`;
  { const f = fr.lastElementChild, H = f.clientHeight - 4, W = f.clientWidth - 4; let k = Math.min(40, H * .75); for (; k > 11; k--) { f.style.setProperty('--w', k + 'px'); if (f.scrollHeight <= f.clientHeight + 1 && f.scrollWidth <= f.clientWidth + 1) break; } }
  // 手牌：剛摸的放最後
  const h = me.hand.slice(); let nw = -1;
  if (G.drawn >= 0 && h.includes(G.drawn)) { h.splice(h.indexOf(G.drawn), 1); h.sort(byNo); h.push(G.drawn); nw = h.length - 1; } else h.sort(byNo);
  G.view = h;
  let tip = -1, msg = G.msg;
  if (a && (a.kind === 'turn' || a.kind === 'call')) {
    if (a.want !== undefined) { if (a.kind === 'turn') tip = a.want; }
    else if (a.kind === 'call') msg = a.rob ? `${WHO[a.from]}加槓${name(a.t)}，要胡嗎？` : `${WHO[a.from]}打${name(a.t)}，要${[a.hu && '胡', a.kong && '槓', a.pon && '碰', a.chi.length && '吃'].filter(Boolean).join('、')}嗎？`;
    if (G.showHint) { const v = advise(a); tip = v[1]; msg = v[0]; }
    else if (a.hu && a.want === undefined) msg = '可以胡了！';
  }
  const c = cnt(0); let w = [];
  if (tenOn() && !me.hand.some(isFlower) && me.hand.length % 3 === 1) w = MJ.waits(c, me.melds.length);
  if (w.length) { const l = seen(0); msg += `<br><b class="good">聽牌</b> ${TS(w)} 剩 ${w.reduce((x, t) => x + Math.max(0, l[t]), 0)} 張`; }
  const pd = a && G.pend; if (pd) msg = `<span class="bad">等一下！</span>${pd.e.t}`;
  $('say').innerHTML = `<p>${paused ? '暫停中' : msg}</p>`;
  $('say').classList.toggle('long', !!w.length || (!paused && msg.replace(/<[^>]*>/g, '').length > 22));
  const tk = h.indexOf(tip);
  $('phand').innerHTML = h.map((t, k) => `<button data-h="${k}" class="${G.sel === k ? 'sel' : ''} ${tk === k ? 'tip' : ''} ${pd && pd.e.toss === t && (G.sel === k || (G.sel < 0 && h.indexOf(t) === k)) ? 'badt' : ''} ${pd && pd.e.best === t && h.indexOf(t) === k ? 'goodt' : ''} ${nw === k ? 'new' : ''}" aria-label="${name(t)}">${T(t)}</button>`).join('');
  if (!a || !a.el) $('pclock').classList.remove('hurry');
  $('pclock').style.visibility = a && a.max ? '' : 'hidden'; if (a && a.max) $('pclock').firstElementChild.style.width = 100 - a.el / a.max * 100 + '%';
  let b = '';
  if (paused) b = '<button class="go" data-a="resume">繼續</button>';
  else if (pd) { const { v, e } = pd; b = `<button class="go" data-e="${e.hu ? 'hu' : 'back'}">${e.hu ? '胡' : v.k === 'd' ? '換一張' : '再想想'}</button><button data-e="ins">${v.k === 'd' ? `還是打${name(v.t)}` : v.k === 'pass' ? '還是過' : `還是${KN[v.k]}`}</button>`; }
  else if (a && a.kind === 'tell') b = '<button class="go" data-a="tell">' + (a.lab || '下一步') + '</button>';
  else if (hot) b = '';
  else if (a && a.kind === 'turn') {
    if (a.hu) b += '<button class="go" data-a="hu">胡</button>';
    a.kongs.forEach(t => b += `<button data-a="kong" data-v="${t}">槓${T(t)}</button>`);
    b += `<button class="${a.hu ? '' : 'go'}" data-a="d" ${G.sel < 0 ? 'disabled' : ''}>${G.sel < 0 ? '先點一張牌' : '打' + name(h[G.sel])}</button>`;
    if (!G.showHint && hintMode() === 1) b += '<button data-a="tip">提示</button>';
  } else if (a) {
    // 吃法有兩種以上時排成兩排：上排是怎麼吃，下排是其他選擇
    const pickSet = G.showHint ? advise(a)[2] : null;
    const eat = a.chi.map((s, k) => `<button class="eat ${a.want === 'chi' ? 'go' : ''} ${pickSet && String(pickSet) === String(s) ? 'best' : ''}" data-a="chi" data-v="${k}">吃${s.map(t => T(t)).join('')}</button>`).join('');
    let o = ''; if (a.hu) o += '<button class="go" data-a="hu">胡</button>';
    if (a.kong) o += '<button data-a="ckong">槓</button>'; if (a.pon) o += `<button class="${a.want === 'pon' ? 'go' : ''}" data-a="pon">碰</button>`;
    o += '<button data-a="pass">過</button>'; if (!G.showHint && hintMode() === 1) o += '<button data-a="tip">提示</button>';
    b = eat ? `<div class="arow">${eat}</div><div class="arow">${o}</div>` : o;
  } else if (G.over) b = '<button class="go" data-a="next">看結果</button>';
  $('act').innerHTML = b; $('play').classList.toggle('nobtn', !b); $('play').classList.toggle('many', !!(!paused && !pd && a && a.kind === 'call' && a.chi && a.chi.length > 1));
  // 牌桌最後畫：剩多少高度就用多少
  if (hot && $('play').scrollHeight > innerHeight) $('pbox').scrollIntoView({ block: 'nearest' });
  fit();
  // 三家的頭像，旁邊排他們攤開的吃碰槓；花只寫幾張，點一下可以放大看
  const pw = $('pbox').clientWidth, ph = sceneH * pw / 360, bh = ph < 240 ? 48 : 58, bw = pw / 3 - 42;
  $('heads').innerHTML = G.rolling ? '' : [3, 2, 1].map((i, k) => {
    const p = G.s[i];
    return `<div class="hd ${act === i || (call && a.from === i) ? 'on' : ''}" data-zoom="1" style="left:${pw / 3 * k}px;width:${pw / 3 - 3}px;height:${bh}px"><span class="face">${TABLE.avatar(i)}${p.flowers.length ? `<u>花${p.flowers.length}</u>` : ''}</span><div class="out3" style="--w:${headW(p.melds, bw - 4, bh - 4)}px">${p.melds.map(m => meld(m)).join('')}</div></div>`;
  }).join('');
  if (G.river.length !== G.rn) G.fresh = G.river.length > G.rn;
  $('pring').innerHTML = TABLE.draw({ fresh: G.fresh, dead: G.wall.length < 45, H: sceneH, pad: bh * 360 / pw - 4, start: G.start, head: G.head, tail: G.tail, hot, marks: !G.rolling && !G.flag && !G.quiet, flag: G.flag, turn: call ? -1 : act, river: G.river, opp: [1, 2, 3].map(i => G.s[i].hand.length) });
  $('river').innerHTML = G.rolling ? `<div style="flex:1;display:grid;place-content:center">${dice(G.dice)}</div>${G.guide ? '' : seats(G.open, M.dealer)}` : '';
  $('river').hidden = !G.rolling;
  // 剛打出的牌，在打牌的人那邊放大跳出來；要決定吃碰時一直留著
  const lt = G.river[G.river.length - 1], pop = $('pop');
  if (!lt || hot || G.river.length < G.rn) pop.className = ''; else if (G.river.length > G.rn) { pop.innerHTML = T(lt.t); pop.className = ''; void pop.offsetWidth; pop.className = 'p' + lt.i + ' go'; $('claim').className = ''; }
  G.rn = G.river.length; pop.classList.toggle('stay', !!call && !a.rob);
}

/* ---- 指出明顯的錯誤 ----
   胡牌機會、放槍風險、剩幾張、誰可能聽牌一起算（engine.js 的 plan），差很多才說 */
const nm = a => a.map(name).join('、');
function broken(c, t) {   // 這張牌原本跟誰一組
  if (c[t] >= 3) return `三張${name(t)}`;
  if (isNum(t)) for (const d of [-2, -1, 0]) { const a = t + d; if (a >= 0 && a % 9 < 7 && (a / 9 | 0) === (t / 9 | 0) && c[a] && c[a + 1] && c[a + 2]) return nm([a, a + 1, a + 2]) + '這一組'; }
  if (c[t] === 2) return `一對${name(t)}`;
  if (isNum(t)) for (const d of [1, -1, 2, -2]) { const k = t + d; if (k >= 0 && k < 27 && (k / 9 | 0) === (t / 9 | 0) && c[k]) return nm([t, k].sort(byNo)) + '這個搭子'; }
  return '';
}
const GAP = .06; // 分數差超過這麼多（大約是一副普通牌的 6%）才算明顯
function judgeToss(t) {
  const a = G.ask, c = cnt(0), n = G.s[0].melds.length, hand = G.s[0].hand.slice().sort(byNo);
  if (a.hu) return { hu: 1, hand, w: 9, t: `現在就可以胡` };
  const l = MJ.plan(situ(c, n)), b = l[0], g = l.find(x => x.t === t), e = { hand, toss: t, best: b.t };
  const lone = l.find(x => x.t !== t && c[x.t] === 1 && !x.near && x.s <= g.s);
  // 有台的對子要留：單張不丟卻拆它
  if (c[t] === 2 && values(0).includes(t) && lone && turnsLeft() > 3 && lone.ev > g.ev - .02) return { ...e, best: lone.t, w: 4, t: `${name(lone.t)}沒有伴，先丟它。${name(t)}有一對，要留著` };
  if (b.ev - g.ev < (b.s > 3 ? GAP * 2 : GAP)) return null; // 開局還很遠，差別不大就不說
  if (g.lose - b.lose > (b.ev - g.ev) / 2) return { ...e, w: 4, t: `${name(t)}有點危險，${hotFoe(g)}可能聽牌了。${name(b.t)}${whySafe(b.t, b)}` };
  if (g.s > b.s) return { ...e, w: b.s === 0 ? 5 : 3, t: `打${name(t)}會拆掉${broken(c, t) || '有用的牌'}${b.s === 0 ? `。打${name(b.t)}就聽牌` : ''}` };
  return { ...e, w: 2, t: `打${name(b.t)}，有用的牌比較多（${b.n} 張比 ${g.n} 張）` };
}
function judgeCall(v) {
  const a = G.ask, c = cnt(0), n = G.s[0].melds.length, hand = G.s[0].hand.slice().sort(byNo), s0 = MJ.shanten(c, n);
  if (v.k === 'pass' && !a.hu && a.pon && values(0).includes(a.t) && after(c, n, [a.t, a.t]).s < s0 && turnsLeft() > 2) return { hand, w: 3, t: `${name(a.t)}碰了就有 1 台` };
  if (v.k === 'pass') return a.hu ? { hu: 1, hand, w: 9, t: `${name(a.t)}可以胡` } : null;
  if (v.k === 'hu') return null;
  if (a.kind === 'call' && a.hu) return { hu: 1, hand, w: 9, t: `${name(a.t)}可以胡` };
  if (a.kind === 'turn') { const k = c.slice(), t = v.t, an = k[t] === 4; if (a.hu) return { hu: 1, hand, w: 9, t: '現在就可以胡' }; k[t] = 0; return MJ.shanten(k, an ? n + 1 : n) > Math.min(...MJ.rankDiscards(c, n).map(x => x.s)) ? { hand, w: 3, t: `槓${name(t)}會離聽牌變遠` } : null; }
  if (v.k === 'kong') return null;
  if (after(c, n, v.k === 'pon' ? [a.t, a.t] : v.set).s > s0) return { hand, w: 3, t: `${KN[v.k]}${name(a.t)}會離聽牌變遠` };
  const p = callPlan(a), m = p.o.find(x => x.v.k === v.k && String(x.v.set) === String(v.set));
  return m && p.pass - m.ev > GAP ? { hand, w: 3, t: m.s < p.s0 ? `${KN[v.k]}了要打危險牌，過比較好` : `${KN[v.k]}${name(a.t)}沒有比較快` } : null;
}
// 送出玩家的決定；有明顯錯誤時先說，或記到局末
function decide(v) {
  const e = G.guide || S.set.err === 'off' ? null : v.k === 'd' ? judgeToss(v.t) : judgeCall(v);
  if (!e) return answer(v);
  if (!e.hu && (S.set.err === 'end' || quick())) { G.err.push(e); return answer(v); }
  G.pend = { v, e }; G.showHint = false; $('ban').classList.remove('go'); draw(); // 不彈視窗，手牌和牌桌都留著看
}
function review() {
  if (R.guide || S.set.err === 'off') return '';
  const l = R.err.slice().sort((a, b) => b.w - a.w).slice(0, 3);
  return l.length ? `<h3>這局可以更好的地方${R.err.length > 3 ? `（${R.err.length} 處，先看 3 處）` : ''}</h3>${l.map(e => `<div class="rev"><p>${e.t}</p><div class="tiles">${e.hand.map(t => T(t, t === e.toss ? 'no' : t === e.best ? 'ok' : '')).join('')}</div>${e.toss === undefined ? '' : '<p class="sm">紅框是你打的，綠框是建議打的</p>'}</div>`).join('')}` : '<p class="good">這局沒有明顯的錯誤。</p>';
}

/* ---- 結算 ---- */
let R = null;
function finish(f) {
  const M = G.m, g = G, bt = BT[S.set.bt]; g.over = true; g.ask = null; g.drawn = -1; dropGame();
  const avg = g.times.length ? g.times.reduce((a, b) => a + b, 0) / g.times.length / 1000 : 0;
  R = { f, avg, late: g.late, got: null, guide: g.guide, m: M, err: g.err }; R.pass = !g.guide && prac < 0 && !!f && f.w === 0 && g.late <= cfg().ok;
  if (prac >= 0 && !g.guide) { // 實戰練習自動升降階，下一局才生效
    const old = pracLv(), win = f && f.w === 0; S.miss = win ? 0 : (S.miss || 0) + 1; S.rk = old;
    if (win && old < 7) S.rk++; else if (S.miss >= 4) { S.miss = 0; if (old) S.rk--; }
    const up = S.rk > old, left = 4 - S.miss;
    R.lv = `<div class="rank ${up ? 'rise' : ''}"><b>${up ? '升階了！' : S.rk < old ? '放慢一點，回到' : ''}${rank(S.rk)}</b><span>每張 ${PRAC[S.rk].sec} 秒。${S.rk < 7 ? '胡一局就升階' : '已經是最高階'}${S.rk && S.miss ? `。再 ${left} 局沒胡會降一階` : ''}。</span>${ladder(S.rk)}</div>`;
  }
  if (R.pass) bump('lv' + S.lv); // 自己胡牌、又沒超時太多才算完成
  if (f) {
    const s = g.s[f.w]; R.x = { hand: s.hand.slice(), melds: s.melds, flowers: s.flowers, win: f.win, self: f.self, seat: wind(f.w), round: M.round, kong: f.kong, rob: f.rob, last: f.last };
    R.r = MJ.score(R.x); R.dt = MJ.dealerTai(M.streak); R.dealer = M.dealer; R.all = R.r.total + (f.w === M.dealer || f.from === M.dealer ? R.dt : 0); R.opts = taiOpts(R.all); // all 含莊家台
    R.o = { open: (g.open - f.w + 4) % 4, dealer: (M.dealer - f.w + 4) % 4, start: g.start - sideOf(f.w) * 18, head: g.head, tail: g.tail, from: f.from === undefined ? 0 : (f.from - f.w + 4) % 4, names: [0, 1, 2, 3].map(i => WHO[(f.w + i) % 4]) }; R.streak = M.streak;
    R.pay = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) if (i !== f.w && (f.self || i === f.from)) { const n = R.r.total + (i === M.dealer || f.w === M.dealer ? R.dt : 0), p = bt[0] + n * bt[1]; R.pay[i] -= p; R.pay[f.w] += p; }
    R.pay.forEach((p, i) => M.sc[i] += p);
    say(`${WHO[f.w]}${f.self ? '自摸' : '胡了'}！`);
    cry(f.w, f.self ? '自摸' : '胡', f.self ? 'self' : 'hu', f.from);
    if (!f.self) setTimeout(() => { if (G === g) cry(f.from, '放槍', 'shot'); }, 1250);
  } else { say('剩 16 張，流局'); cry(prac >= 0 && !g.guide ? 1 + rnd(3) : 0, '流局', '流局'); }
  if (!f || f.w === M.dealer) M.streak++; else { M.streak = 0; M.dealer = (M.dealer + 1) % 4; if (M.dealer === 0) M.round = (M.round + 1) % 4; }
  M.no++; save(); tag();
  setTimeout(() => { if (G === g && view === 'play' && !$('sheet').open) result(); }, f ? 3200 : 1500);
}
function result() {
  const { f, r } = R, bt = BT[S.set.bt], sp = R.avg ? `<p>你平均 <b>${R.avg.toFixed(1)} 秒</b>決定一次${R.late ? `，超時 ${R.late} 次` : ''}。${R.avg < 8.05 ? '已經在 8 秒以內了！' : '最後的目標是 8 秒。'}</p>` : '';
  const cs = COURSE.find(c => c.id === (R.guide ? 'guide' : 'lv' + S.lv)), k = COURSE.indexOf(cs), nx = COURSE[k + 1], pass = full(cs) && nx;
  const cb = full(cs) ? `<p class="good">第 ${k + 1} 課完成了！</p>` : `<p>第 ${k + 1} 課進度：${got(cs)}／${cs.need} 局${R.pass ? '，這局算完成' : f && f.w === 0 ? `。超時 ${R.late} 次，這局不算` : '。要自己胡牌才算'}</p>`;
  // 平常只有「下一局」；這一課過關了，才多出「下一課」
  let foot = `${sp}${pass ? passed(cs.id, R.guide ? `data-course="${k}"` : 'data-x="next"') : cb}${pass ? '' : '<button class="go" style="width:100%" data-x="next">下一局</button>'}`;
  if (prac >= 0 && !R.guide) foot = `${sp}${R.lv}<div class="two"><button data-go="home">回首頁</button><button class="go" data-x="next">下一局</button></div>`;
  if (!f) return sheet(`<h2>流局</h2><p>牌牆剩 16 張（8 墩），沒有人胡。莊家連莊，下一局多算連莊台。</p>${review()}${foot}`);
  const head = `<h2>${WHO[f.w]}${f.self ? '自摸' : '胡了'}${f.from !== undefined ? `，${WHO[f.from]}放槍` : ''}</h2>${winCard(R.x, R.o)}`;
  if (R.got === null && !R.guide && !S.done.table) R.got = 'skip'; // 還沒學算台，先看答案
  if (R.got === null) return sheet(`${head}<h3>你來算，這副牌幾台？</h3>${f.self && f.w !== R.dealer ? '<p>莊家會多付，先算另外兩家要付幾台。</p>' : R.streak && R.all > r.total ? `<p>莊家連 ${R.streak} 拉 ${R.streak}，記得加上去。</p>` : ''}<div class="opts stick">${R.opts.map(o => `<button data-r="${o}">${o} 台</button>`).join('')}</div><button data-r="skip">直接看答案</button>`);
  const ok = R.got === R.all, wd = f.w === R.dealer, dl = wd || f.self || f.from === R.dealer;
  sheet(`${head}${R.got === 'skip' ? '' : `<h3 class="${ok ? 'good' : 'bad'}">${ok ? '算對了' : `你算 ${R.got} 台，正確是 ${R.all} 台`}</h3>`}${splitView(r, R.x)}${itemList(r)}
  ${dl ? `<div class="tai"><b>莊家${R.streak ? `，連 ${R.streak} 拉 ${R.streak}` : ''}</b><em>${R.dt} 台</em><p>${wd ? '莊家胡牌，付錢的人都多算' : '只有莊家多付，其他人不用'}</p></div>` : ''}
  <div class="sum"><span>合計</span><span>${R.all} 台${dl && !wd && f.self ? `（莊家付 ${r.total + R.dt} 台）` : ''}</span></div>
  <p>底 ${bt[0]}、每台 ${bt[1]}</p><div class="pay"><b>輸贏</b><b>這局</b><b>累計</b>${[0, 1, 2, 3].map(i => `<span>${WHO[i]}</span><span class="${R.pay[i] < 0 ? 'bad' : 'good'}">${R.pay[i] > 0 ? '+' : ''}${R.pay[i]}</span><span>${R.m.sc[i]}</span>`).join('')}</div>${review()}${foot}`);
}
function sheet(h) { const s = $('sheet'); s.innerHTML = h; s.tabIndex = -1; s.setAttribute('autofocus', ''); if (!s.open) s.showModal ? s.showModal() : s.setAttribute('open', ''); s.focus({ preventScroll: true }); s.scrollTop = 0; }
function shut() { const s = $('sheet'); s.close ? s.close() : s.removeAttribute('open'); }
function settings() {
  const row = (t, k, o) => `<h3>${t}</h3><div class="opts">${o.map(([v, n]) => `<button style="font-size:18px" data-s="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${S.set[k] === v}">${n}</button>`).join('')}</div>`;
  const y = $('sheet').scrollTop;
  sheet(`<h2>設定</h2>${row('敲牌聲、骰子聲', 'sfx', [[true, '開'], [false, '關']])}${row('人聲（報牌名、吃碰槓胡、放槍）', 'call', [[true, '開'], [false, '關']])}${SOUND.hasVoice ? '' : '<p>這個瀏覽器不能喊牌，換用 Safari 或 Chrome 開啟就可以。</p>'}<button data-x="hear" style="width:100%;margin-top:12px">試聽：按這裡，應該聽到「聽得到嗎」</button><p id="heard" aria-live="polite"></p>${row('提示按鈕（按了才顯示）', 'hint', [['auto', '自動'], ['on', '都有'], ['off', '不要']])}${row('聽牌提醒', 'tenpai', [['auto', '自動'], ['on', '一直開'], ['off', '關']])}${row('指出明顯錯誤', 'err', [['auto', '馬上說'], ['end', '打完再說'], ['off', '不要']])}${row('打牌方式', 'fast', [[false, '點兩下'], [true, '點一下']])}${row('底和台', 'bt', BT.map((b, i) => [i, b.join('／')]))}
  <button data-x="reset" style="width:100%;margin-bottom:10px">分數歸零，重打一局</button><button class="go" data-x="close">完成</button>`); $('sheet').scrollTop = y;
}
$('sheet').addEventListener('cancel', e => { if (!G || G.over) e.preventDefault(); });

/* ================= 點擊 ================= */
const nope = m => { G.sel = -1; G.msg = m; draw(); };
function throwTile(k) { const a = G.ask, t = G.view[k]; if (!a || a.kind !== 'turn' || t === undefined) return; if (a.want !== undefined && t !== a.want) return nope(`請打${name(a.want)}`); decide({ k: 'd', t }); }
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-mk],[data-zoom],#river'); if (!b || b.disabled) return; const D = b.dataset;
  if (b.id === 'river' || D.zoom) { if (G && !G.rolling && !G.over && G.river.length) zoom(); }
  else if (D.go) { if ($('sheet').open) shut(); location.hash = D.go; }
  else if (D.carry) useCarry(D.carry === '1');
  else if (D.stage) { const i = +D.stage, on = !openSt.has(i); on ? openSt.add(i) : openSt.delete(i); b.setAttribute('aria-expanded', on); b.nextElementSibling.hidden = !on; }
  else if (D.backto) { if (D.backto === '1') backGame(1); else backCourse(); }
  else if (D.course) openCourse(+D.course);
  else if (D.l) {
    if (D.l === 'tdone') { bump('table'); S.last = 'tai1'; save(); return quizAt(false); }
    if (D.l === 'prev') pg--; if (D.l === 'next') pg++; if (D.l === 'dice') dc = rollDice(); if (D.l === 'back') pg = 0; if (D.l !== 'dice') qz = ringQ = null;
    learn(); if (D.l !== 'dice') scrollTo(0, 0);
  }
  else if (D.q) { qz.got = D.q; if (qz.r.includes(D.q)) bump(les); ask4(); }
  else if (D.mk) {
    if (view === 'learn' && ringQ && !ringQ.got) { ringQ.got = D.mk; if (D.mk === ringQ.want) bump('wall'); ringAsk(); }
    if (view === 'play' && G && G.ask && !paused && (G.ask.kind === 'head' || G.ask.kind === 'tail')) { if (G.ask.kind === D.mk) answer(1); else { G.msg = G.ask.kind === 'head' ? '要點白色的「摸」' : '要點黃色的「補」'; draw(); } }
  }
  else if (D.tp) { tp = +D.tp; taiTable(); scrollTo(0, 0); }
  else if (D.tt) { tt = +D.tt; tai(); scrollTo(0, 0); }
  else if ('hard' in D) { S.quiz.hard = !S.quiz.hard; tq = null; save(); taiQuiz(); }
  else if (D.t) { if (D.t === 'how') tq.how = true; else if (D.t === 'next') { tq = null; scrollTo(0, 0); } else { tq.got = +D.t; S.quiz.n++; if (tq.got === tq.r.total) { S.quiz.ok++; bump(S.quiz.hard ? 'tai2' : 'tai1'); } save(); } taiQuiz(); if (tq.got !== null) $('ans').scrollIntoView({ block: 'start' }); }
  else if (D.dh) { const k = +D.dh; if (dq.sel === k) endDrill(dq.h[k]); else { dq.sel = k; drawDrill(); } }
  else if (D.d) { if (D.d === 'start') { newDrill(); drawDrill(); } if (D.d === 'next') { newDrill(dq.run); drawDrill(); } if (D.d === 'stop') { dq = null; drill(); } if (D.d === 'ok') endDrill(dq.h[dq.sel]); }
  else if (D.find) findSheet(+D.find);
  else if (D.fco) { COURSE.slice(0, +D.fco + 1).forEach(c => { S.done[c.id] = Math.max(S.done[c.id] || 0, c.need); S.fin[c.id] = 1; }); carry = null; save(); shut(); home(); tag(); scrollTo(0, 0); }
  else if (D.frk) { S.rk = +D.frk; S.miss = 0; carry = null; save(); shut(); home(); tag(); scrollTo(0, 0); }
  else if (D.hm) { S.hm = +D.hm; save(); home(); }
  else if ('prac' in D) { prac = pracLv(); G = null; auto = 'hand'; nav('play'); }
  else if (D.h) { if (paused || !G) return; const k = +D.h, a = G.ask; if (!a || a.kind !== 'turn') return; if (G.pend) { G.pend = null; G.sel = -1; } if (S.set.fast || G.sel === k) throwTile(k); else { G.sel = k; draw(); } }
  else if (b.id === 'pause' || D.a === 'resume') { paused = !paused; draw(); }
  else if (b.id === 'cfg') settings();
  else if (b.id === 'ptitle') { if (G && !G.rolling && !G.quiet) cupSheet(); }
  else if (D.a && G) {
    const a = G.ask, v = D.a;
    if (v === 'next') return result();
    if (!a) return;
    if (typeof a.want === 'string' && v !== a.want) return nope(`這次先按「${{ chi: '吃', pon: '碰', hu: '胡' }[a.want]}」`);
    if (v === 'tell') answer(1); if (v === 'hu') answer({ k: 'hu' }); if (v === 'kong') decide({ k: 'kong', t: +D.v }); if (v === 'd') throwTile(G.sel);
    if (v === 'ckong') decide({ k: 'kong' }); if (v === 'pon') decide({ k: 'pon' }); if (v === 'chi') decide({ k: 'chi', set: a.chi[+D.v] }); if (v === 'pass') decide({ k: 'pass' });
    if (v === 'tip') { G.showHint = true; draw(); }
  }
  else if (D.e) {
    const p = G.pend; G.pend = null; if (!p || !G.ask) return;
    if (D.e === 'hu') answer({ k: 'hu' }); else if (D.e === 'ins') { G.err.push(p.e); answer(p.v); } else { G.sel = -1; draw(); }
  }
  else if (D.r) { R.got = D.r === 'skip' ? 'skip' : +D.r; if (R.got !== 'skip') { S.quiz.n++; if (R.got === R.all) S.quiz.ok++; save(); } result(); }
  else if (D.s) { S.set[D.s] = JSON.parse(D.v); save(); syncSound(); if (D.s === 'sfx' && S.set.sfx) SOUND.play('toss'); if (D.s === 'call') S.set.call ? SOUND.call('碰！', 0) : SOUND.hush(); settings(); if (G) { if (!hintMode()) G.showHint = false; draw(); } }
  else if (D.x) {
    if (D.x === 'close') { shut(); draw(); }
    if (D.x === 'next') { shut(); if (prac >= 0) prac = pracLv(); hand(); }
    if (D.x === 'hear') { $('heard').textContent = '播放中……'; SOUND.test(r => { const n = $('heard'); if (n) n.innerHTML = `${r.voice ? '手機說它有講話。如果你沒聽到，請把音量調大，並關掉靜音模式。' : '手機的人聲沒有反應。請把網頁整個關掉再打開。'}<br><small>${r.info}</small>`; }); }
    if (D.x === 'reset') { S[prac < 0 ? 'm' : 'pm'] = fresh0(); save(); shut(); G && G.guide ? draw() : hand(); }
  }
});
// 舊版把兩種牌局存在同一個名稱，課程的搬到自己的位置
try { const o = localStorage.getItem(GAMEKEY[1]); if (o && JSON.parse(o).prac < 0) { localStorage.setItem(GAMEKEY[0], o); dropGame(1); } } catch (e) { }
readTag(); show();
}