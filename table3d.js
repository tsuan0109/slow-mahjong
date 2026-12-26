/* 立體牌桌：自己算透視，用 SVG 畫。世界座標 x 右、y 遠、z 高，桌心在原點 */
const TABLE = (() => {
  const PH = 54 * Math.PI / 180, SN = Math.sin(PH), CS = Math.cos(PH), D = 640, HW = 130; // HW：牌牆離桌心的左右距離
  let cx = 180, cy = 0, S = 1;
  const P = (x, y, z = 0) => { const k = S * D / (D + y * CS - z * SN); return [cx + x * k, cy - (y * SN + z * CS) * k]; };
  const pt = p => p.map(v => v.toFixed(1)).join(' ');
  const poly = (a, c, x = '') => `<path d="M${a.map(pt).join('L')}z" fill="${c}"${x}/>`;
  const flat = (x0, x1, y0, y1, z, c, x) => poly([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], c, x);
  const front = (x0, x1, y, z0, z1, c) => poly([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)], c);
  const side = (x, y0, y1, z0, z1, c) => poly([P(x, y0, z0), P(x, y1, z0), P(x, y1, z1), P(x, y0, z1)], c);
  const IV = '#f3ead0', IV2 = '#d8cba6', BK = '#2f74c4', BK2 = '#20569a';
  // 一墩：蓋著的牌，上藍下白，n 張
  function stack(x0, x1, y0, y1, n, dead) { // dead：最後 16 張，灰色
    const BK = dead ? '#8b8f8d' : '#2f74c4', BK2 = dead ? '#686c6a' : '#20569a';
    let o = '';
    for (let i = 0; i < n; i++) {
      const z = i * 8, sx = (x0 + x1) / 2 > 0 ? x0 : x1;
      if (Math.abs(x0 + x1) > 60) o += side(sx, y0, y1, z, z + 4, IV2) + side(sx, y0, y1, z + 4, z + 8, BK2);
      o += front(x0, x1, y0, z, z + 4, IV) + front(x0, x1, y0, z + 4, z + 8, BK2);
    }
    return o + flat(x0, x1, y0, y1, n * 8, BK, ' stroke="#8db9ec" stroke-width=".5"');
  }
  // 牌面貼到桌上
  function face(t, x, y, w, z, cls) {
    const d = w * 4 / 3, A = P(x, y, z), B = P(x + w, y, z), C = P(x, y - d, z);
    return `<g class="${cls}" transform="matrix(${[(B[0] - A[0]) / 60, (B[1] - A[1]) / 60, (C[0] - A[0]) / 80, (C[1] - A[1]) / 80, A[0], A[1]].map(v => v.toFixed(4)).join(' ')})">${cls.includes('last') ? '<rect x="-5" y="-5" width="70" height="90" rx="11" fill="#ffd21f"/>' : ''}<use href="#t${t}" width="60" height="80"/></g>`;
  }
  function draw(o) {
    const H = o.H, HEAD = o.pad; let hd = 50; // HEAD：上方留給三家頭像和吃碰牌
    const top = () => P(0, hd + 38, 26)[1], bot = () => P(0, -hd - 25, -9)[1];
    const RX = HW + 50, scale = () => { S = 1; S = Math.min(1, 178 / (P(RX + 9, -hd - 24, 0)[0] - cx)); }; // 近的那一邊不要超出畫面
    cy = 0; scale(); while (bot() - top() < H - 6 - HEAD && hd < 175) { hd += 1; scale(); } cy = 3 + HEAD - top() + Math.max(0, (H - 6 - HEAD - bot() + top()) / 2);
    const yy = hd, w1 = 2 * (HW - 13) / 18, h1 = 2 * (hd - 11) / 18, RY = hd + 31;
    let s = `<defs><radialGradient id="fg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#3d9a72"/><stop offset=".6" stop-color="#1f7354"/><stop offset="1" stop-color="#125140"/></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d3c1e"/><stop offset="1" stop-color="#b87439"/></linearGradient></defs>`;
    // 木框、桌布
    s += front(-RX - 9, RX + 9, -yy - 24, -9, 3, '#6b3a1a') + flat(-RX - 9, RX + 9, -yy - 24, RY + 8, 3, 'url(#wd)', ' stroke="#e0a765" stroke-width="1" stroke-linejoin="round"') + flat(-RX, RX, -yy - 15, RY, 1, 'url(#fg)', ' stroke="#0a3a2c" stroke-width="2"');
    // 第 g 墩（自己右手邊起，順時針）的位置
    const at = g => { g = (g % 72 + 72) % 72; const q = g / 18 | 0, k = g % 18; return q === 0 ? { q, x: HW - 13 - (k + 1) * w1, y: -hd, w: w1, d: 19 } : q === 1 ? { q, x: -HW - 1, y: -hd + 11 + k * h1, w: 19, d: h1 } : q === 2 ? { q, x: -HW + 13 + k * w1, y: hd - 19, w: w1, d: 19 } : { q, x: HW - 18, y: hd - 11 - (k + 1) * h1, w: 19, d: h1 }; };
    const cell = k => { let n = 0; for (const i of [k * 2, k * 2 + 1]) if (i >= o.head && i < 144 - o.tail) n++; const p = at(o.start + k); return { ...p, n, dead: o.dead && k * 2 + 1 >= 144 - o.tail - 16 }; };
    const all = [...Array(72).keys()].map(cell), put = c => c.n ? stack(c.x + .5, c.x + c.w - .5, c.y + (c.q % 2 ? .4 : 0), c.y + c.d - (c.q % 2 ? .4 : 0), c.n, c.dead) : flat(c.x + .8, c.x + c.w - .8, c.y + .6, c.y + c.d - .6, 1.2, '#0c4a38', ' opacity=".45"');
    // 另外三家：立著的手牌（吃碰槓和花排在頭像旁邊）
    { const n = o.opp[1], w = 11.5; let x = -n * w / 2; for (let i = 0; i < n; i++, x += w) s += front(x + .4, x + w - .4, hd + 14, 0, 19, BK) + flat(x + .4, x + w - .4, hd + 14, hd + 21, 19, IV); }
    // 輪到的那一家：桌布亮一條
    if (o.turn >= 0) { const a = hd - 25, b = HW - 24, f = '#ffd21f', q = ' class="turn3"'; s += [flat(-b, b, -a - 1, -a + 4, 1.5, f, q), flat(b - 1, b + 4, -a, a, 1.5, f, q), flat(-b, b, a - 2, a + 3, 1.5, f, q), flat(-b - 4, -b + 1, -a, a, 1.5, f, q)][o.turn]; }
    s += all.filter(c => c.q === 2).map(put).join('');
    for (const [n, L] of [[o.opp[2], 1], [o.opp[0], 0]]) {
      const e = Math.min(11.5, (2 * hd + 16) / Math.max(1, n)), x = L ? -HW - 28 : HW + 21; let y = n * e / 2;
      for (let i = 0; i < n; i++, y -= e) s += side(x + (L ? 7 : 0), y - e + .6, y, 0, 19, BK) + front(x, x + 7, y - e + .6, 0, 19, IV2) + flat(x, x + 7, y - e + .6, y, 19, IV);
    }
    s += all.filter(c => c.q % 2).sort((a, b) => b.y - a.y).map(put).join('');
    // 摸、補的標籤放在牌牆的缺口裡，緊貼要拿的那一墩；逐一檢查，不壓到任何一墩牌
    const mid = (g, z) => { const c = at(g); return P(c.x + c.w / 2, c.y + c.d / 2, z); };
    const hk = o.start + (o.head >> 1), tk = o.start + 71 - (o.tail >> 1), R = 13, open3 = (o.head >> 1) + (o.tail >> 1) < 14;
    const pts = o.marks ? all.filter(c => c.n).flatMap(c => [0, .5, 1].flatMap(u => [0, .5, 1].flatMap(v => [0, c.n * 8].map(z => P(c.x + c.w * u, c.y + c.d * v, z))))) : [];
    const spot = (g, dir) => {
      const m = mid(g, 4), near = p => Math.min(...pts.map(a => Math.hypot(a[0] - p[0], a[1] - p[1])));
      if (open3) { const c = P(0, 0), d = Math.hypot(c[0] - m[0], c[1] - m[1]) || 1, e = mid(g + dir * 3, 4); return { x: m[0] + (c[0] - m[0]) * 36 / d + (e[0] - m[0]) * .5, y: m[1] + (c[1] - m[1]) * 36 / d + (e[1] - m[1]) * .5, q: -1 }; }
      let best = null;
      for (let k = 1; k < 9; k += .25) {
        const p = mid(g + dir * k, 2), q = at(g + dir * k).q, x = p[0] + (q === 1 ? 3 : q === 3 ? -3 : 0), y = p[1] + (q === 0 ? 3 : 0), n = near([x, y]);
        if (!best || n > best.n) best = { x, y, q, n };
        if (n > R + 3) break; // 多留一點，跳動放大時也不碰到
      }
      return best;
    };
    const sp = o.marks ? { head: spot(hk, -1), tail: spot(tk, 1) } : {};
    // 打出來的牌
    if (o.river.length) {
      // 標籤旁邊的牌讓開一點
      let W = 2 * (HW - 27), top0 = hd - 22, bot0 = 22 - hd;
      Object.values(sp).forEach(l => {
        if (l.q === 2) while (P(0, top0, 4)[1] < l.y + R + 1.5 && top0 > 0) top0 -= 1;
        if (l.q === 0) while (P(0, bot0)[1] > l.y - R - 1.5 && bot0 < 0) bot0 += 1;
        if (l.q === 1 || l.q === 3) { const yy = Math.max(bot0, Math.min(top0, (cy - l.y) / S / SN)); while (Math.abs(P(W / 2, yy, 4)[0] - cx) > Math.abs(l.x - cx) - R - 1.5 && W > 120) W -= 1; }
      });
      const dep = top0 - bot0, n = o.river.length; let w = 34;
      for (; w > 11; w--) if (Math.floor(W / (w + 1.5)) * Math.floor((dep + 2) / (w * 4 / 3 + 2)) >= n) break;
      const cols = Math.floor(W / (w + 1.5)), gx = w + 1.5, gy = w * 4 / 3 + 2;
      s += `<g class="rv" data-zoom="1"><path d="M${pt(P(-W / 2, top0))}L${pt(P(W / 2, top0))}L${pt(P(W / 2, bot0))}L${pt(P(-W / 2, bot0))}z" fill="transparent"/>`;
      o.river.forEach((r, i) => { const x = -W / 2 + (i % cols) * gx, y = top0 - (i / cols | 0) * gy; s += flat(x + 1, x + w + 2, y - w * 4 / 3 - 2, y, 1, '#062c21', ' opacity=".5"') + face(r.t, x, y, w, 4, o.fresh && i === n - 1 ? 't3 last' : 't3'); });
      s += '</g>';
    }
    s += all.filter(c => !c.q).map(put).join('');
    // 開門、摸、補
    const box = (g, n, col) => { const c = at(g); return flat(c.x - 1, c.x + c.w + 1, c.y - 1, c.y + c.d + 1, n * 8 + .5, 'none', ` stroke="${col}" stroke-width="3.5" stroke-linejoin="round"`); };
    if (o.flag) { const m = mid(o.start, 16), y = Math.max(m[1] - 25, 13); s += box(o.start, 2, '#ff5a4d') + `<path d="M${pt(m)}L${m[0] - 6} ${y + 8}h12z" fill="#c3261d"/><rect x="${m[0] - 21}" y="${y - 12}" width="42" height="23" rx="7" fill="#c3261d" stroke="#fff" stroke-width="1.5"/><text class="fl" x="${m[0]}" y="${y + 5}">開門</text>`; }
    if (o.marks) {
      // 不畫框：只有輪到要拿的那一墩，牌面柔柔地亮起來
      const lit = (g, n, c) => { const b = at(g); return flat(b.x + .5, b.x + b.w - .5, b.y + .3, b.y + b.d - .3, n * 8 + .3, c, ' class="lit"'); };
      const pin = (g, txt, id, bg, ink) => {
        const n = cell((g - o.start) % 72).n || 1, { x, y } = sp[id];
        return `<g class="mk ${o.hot === id ? 'hot' : ''}" data-mk="${id}">${o.hot === id ? lit(g, n, bg) : ''}<circle cx="${x}" cy="${y}" r="18" fill="transparent"/><g class="p"><circle cx="${x}" cy="${y}" r="${R}" fill="${bg}" stroke="#083a30" stroke-width="1.2"/><text x="${x}" y="${y + 5.5}" fill="${ink}">${txt}</text></g></g>`;
      };
      if (o.hot) { const q = sp[o.hot]; s += `<circle data-mk="${o.hot}" cx="${q.x}" cy="${q.y}" r="42" fill="transparent"/>`; }
      s += pin(tk, '補', 'tail', '#f6c945', '#1c211f') + pin(hk, '摸', 'head', '#fff', '#c3261d');
    }
    // 輪到誰，就在他面前放一塊會跳的金色令牌
    if (o.turn >= 0 && !(o.turn === 0 && o.hot)) {
      const [x, y, a] = [[0, -hd - 13, 0], [HW - 9, 0, -90], [0, hd - 9, 180], [-HW + 9, 0, 90]][o.turn], c = P(x, y, 22);
      s += `<ellipse cx="${c[0]}" cy="${c[1] + 17}" rx="17" ry="6" fill="#000" opacity=".35"/><g class="puck"><g transform="translate(${c[0].toFixed(1)} ${c[1].toFixed(1)})"><ellipse cy="6" rx="21" ry="17" fill="#a86a00"/><ellipse rx="21" ry="17" fill="#ffd21f" stroke="#fff3b0" stroke-width="2"/><path d="M-6 -10h12v9h7L0 11L-13 -1h7z" transform="rotate(${a}) scale(.9)" fill="#c3261d"/></g></g>`;
    }
    return `<svg class="ring" viewBox="0 0 360 ${H.toFixed(1)}" role="img" aria-label="牌桌">${s}</svg>`;
  }
  /* 原創人物：0 你、1 下家、2 對家、3 上家 */
  const skin = '#f6cfa8', AV = [
    ['#f6c945', `<path d="M12 30Q10 10 32 10T52 30L50 22Q32 16 14 22z" fill="#e8e4dc"/><path d="M12 32Q8 12 32 10Q56 12 52 32Q48 20 32 20T12 32z" fill="#e8e4dc"/>`, `<circle cx="23" cy="33" r="7" fill="none" stroke="#3b2a20" stroke-width="2"/><circle cx="41" cy="33" r="7" fill="none" stroke="#3b2a20" stroke-width="2"/><path d="M30 33h4" stroke="#3b2a20" stroke-width="2"/>`, '#3f8f6b'],
    ['#7cc0d8', `<path d="M10 40Q6 8 32 8T54 40Q56 22 44 20Q30 26 18 20Q8 24 10 40z" fill="#3a2a24"/><circle cx="12" cy="30" r="7" fill="#3a2a24"/><circle cx="52" cy="30" r="7" fill="#3a2a24"/><circle cx="17" cy="16" r="8" fill="#3a2a24"/><circle cx="32" cy="11" r="8" fill="#3a2a24"/><circle cx="47" cy="16" r="8" fill="#3a2a24"/>`, `<circle cx="12" cy="42" r="2.6" fill="#f6c945"/><circle cx="52" cy="42" r="2.6" fill="#f6c945"/>`, '#c84b6a'],
    ['#e9a15f', `<path d="M13 28Q14 12 32 12T51 28Q46 20 32 20T13 28z" fill="#8d8a86"/>`, `<path d="M20 43Q26 38 32 42Q38 38 44 43Q38 47 32 45Q26 47 20 43z" fill="#8d8a86"/><path d="M18 26l9 1M46 26l-9 1" stroke="#6d6a66" stroke-width="2.6"/>`, '#4a5f9a'],
    ['#b7d28d', `<path d="M11 34Q8 9 32 9T53 34Q50 18 32 21T11 34z" fill="#c9c6c4"/><circle cx="32" cy="7" r="7" fill="#c9c6c4"/><path d="M25 6h14" stroke="#c3261d" stroke-width="3"/>`, `<circle cx="20" cy="40" r="3.6" fill="#f0a08a" opacity=".8"/><circle cx="44" cy="40" r="3.6" fill="#f0a08a" opacity=".8"/>`, '#8a4fa0']];
  const avatar = i => { const [bg, hair, extra, cl] = AV[i]; return `<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><clipPath id="ac${i}"><circle cx="32" cy="32" r="30"/></clipPath><g clip-path="url(#ac${i})"><rect width="64" height="64" fill="${bg}"/><path d="M8 66Q10 52 32 52T56 66z" fill="${cl}"/><rect x="26" y="46" width="12" height="10" fill="#e6b98e"/><ellipse cx="32" cy="34" rx="19" ry="19" fill="${skin}"/>${hair}<circle cx="24" cy="33" r="2.4" fill="#2a1d16"/><circle cx="40" cy="33" r="2.4" fill="#2a1d16"/>${i === 2 ? '' : '<path d="M25 42Q32 48 39 42" fill="none" stroke="#a03a2c" stroke-width="2.4" stroke-linecap="round"/>'}${extra}</g><circle cx="32" cy="32" r="30" fill="none" stroke="#f2d9a0" stroke-width="3"/></svg>`; };
  return { draw, avatar };
})();
