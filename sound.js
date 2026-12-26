/* 喊牌、吃碰槓胡、放槍都用手機內建的國語人聲；敲牌聲和骰子聲即時合成 */
const SOUND = (() => {
  let ac = null, out = null, warm = false;
  const opt = { sfx: true, voice: true };
  const bus = c => { const g = c.createGain(), k = c.createDynamicsCompressor(); g.gain.value = .75; g.connect(k); k.connect(c.destination); return g; };
  // 一個音：t 秒後開始，f 頻率（可滑到 f2），d 長度
  function tone(c, o, t, f, d, v = .3, type = 'sine', f2 = 0) {
    const s = c.createOscillator(), g = c.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (f2) s.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(o); s.start(t); s.stop(t + d + .02);
  }
  function noise(c, o, t, d, v, freq, q = 1.2) {
    const n = Math.ceil(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = v; s.connect(f); f.connect(g); g.connect(o); s.start(t);
  }
  const clack = (c, o, t, v = 1) => { noise(c, o, t, .05, 1.6 * v, 2600); tone(c, o, t, 900, .05, .35 * v, 'triangle', 420); tone(c, o, t, 190, .09, .4 * v, 'sine', 110); };
  const pluck = (c, o, t, f, v = .3) => { tone(c, o, t, f, .45, v, 'triangle'); tone(c, o, t, f * 2, .22, v * .4); };
  const FX = {
    toss: (c, o, t) => clack(c, o, t),
    draw: (c, o, t) => clack(c, o, t, .4),
    dice: (c, o, t) => { for (let i = 0; i < 11; i++) clack(c, o, t + i * .075 + Math.random() * .03, .35 + Math.random() * .3); },
    turn: (c, o, t) => { pluck(c, o, t, 784, .16); pluck(c, o, t + .11, 1047, .16); }
  };
  const play = n => { if (opt.sfx && ac && ac.state === 'running') FX[n](ac, out, ac.currentTime + .01); };
  // 四個人的聲音高低不同：你、下家大姐、對家阿伯、上家阿嬤
  const PITCH = [1, 1.45, .55, 1.2], synth = window.speechSynthesis;
  // 實戰的角色配音：先找手機裡聽起來像的聲音，找不到就用同一個聲音調高低。[要找的名字, 有專屬聲音時的高低, 沒有時的高低, 語速]
  const CAST = [
    [/mei-?jia|美佳|hsiao-?chen|曉臻/i, 1, 1, 1],
    [/flo\b|shelley|sandy|hsiao-?yu|曉雨|xiaoyi/i, 1.25, 1.7, 1.05],
    [/grandpa|爺爺|爷爷|阿公|rocko|reed|eddy|yun-?jhe|雲哲|li-?mu|yunyang/i, .8, .35, .95],
    [/grandma|奶奶|阿嬤|sandy|hanhan|yating|ting-?ting|婷婷/i, .95, 1.3, .9]];
  function cast(vs, who) {
    const tw = vs.filter(v => /zh[-_]TW|cmn[-_]TW/i.test(v.lang)), cn = vs.filter(v => /zh[-_]CN|cmn/i.test(v.lang)), re = CAST[who][0];
    const alt = re.source.split('|');
    for (const l of [tw, cn]) for (const n of alt) { const v = l.find(v => new RegExp(n, 'i').test(v.name)); if (v) return [v, true]; }
    return [tw[0] || cn[0] || vs.find(v => /^zh/i.test(v.lang)), false];
  }
  /* 自己排隊，一次只交一句給手機。手機的人聲有時會卡住（切換 App、鎖螢幕、來電之後特別容易），
     不說「講完了」，後面的句子就全部悶住，所以每一句都有看門的：太久沒開口或太久沒講完，就重設再講。 */
  let line = [], cur = null, till = 0, bad = new Set(), stale = false;
  const need = t => 500 + t.length * 260; // 估計這一句要講多久
  const busy = () => !!(opt.voice && synth && (cur || line.length) && Date.now() < till);
  function speak(q) {
    const u = new SpeechSynthesisUtterance(q.text), vs = synth.getVoices(), who = q.who; u.lang = 'zh-TW'; u.pitch = PITCH[who]; u.rate = 1;
    const v = vs.find(v => /zh[-_]TW/i.test(v.lang)) || vs.find(v => /^(zh|cmn)/i.test(v.lang)); if (v) u.voice = v;
    if (q.act) { const [c, own] = q.plain ? [v, false] : cast(vs.filter(x => !bad.has(x.name)), who); if (c) { u.voice = c; u.lang = c.lang; } u.pitch = CAST[who][own ? 1 : 2]; u.rate = CAST[who][3]; q.voice = own ? c.name : ''; }
    q.t0 = Date.now(); q.on = q.end = false; q.u = u; // 留著 u，免得講到一半被清掉
    u.onstart = () => { if (q.u === u) q.on = true; }; u.onend = u.onerror = () => { if (q.u === u) q.end = true; };
    synth.speak(u);
  }
  function reset() { try { synth.cancel(); synth.resume(); } catch (e) { } }
  function next() { cur = line.shift() || null; if (cur) { till = Date.now() + need(cur.text) + line.reduce((a, q) => a + need(q.text), 0) + 1500; try { speak(cur); } catch (e) { cur = null; } } }
  function again() { // 這一句沒講出來：重設，換一般的聲音再講一次；已經試過或太舊就算了
    const q = cur; reset(); if (q.voice && !q.on) bad.add(q.voice);
    if (q.tries || Date.now() - q.at > 6000) { cur = null; return; }
    q.tries = 1; q.plain = true; q.t0 = Date.now(); q.u = null; q.end = false; setTimeout(() => { if (cur === q) speak(q); }, 120);
  }
  function watch() {
    if (!synth || document.hidden) return; if (!cur) return next();
    if (!cur.u) return; const age = Date.now() - cur.t0; if (synth.speaking && !synth.pending) cur.on = true;
    if (cur.end || (age > 700 && !synth.speaking && !synth.pending)) { if (!cur.on || (age < 120 && cur.text.length > 1)) return again(); cur = null; return next(); }
    if (synth.paused && age > 300) { try { synth.resume(); } catch (e) { } }
    if (!cur.on && age > 1800) return again();                       // 一直沒開口
    if (age > need(cur.text) * 2 + 2500) { reset(); cur = null; }    // 開口了卻講不完，放掉
  }
  if (synth) setInterval(watch, 100);
  // 前面積了兩句以上，就放掉還沒講的舊句子
  function call(text, who = 0, act = false) { // act：用實戰的角色聲音
    if (!opt.voice || !synth || !text) return;
    if (line.length > (act ? 1 : 0)) line = line.slice(-1);
    line.push({ text, who, act, at: Date.now() });
    if (!cur) next(); else till = cur.t0 + need(cur.text) + line.reduce((a, q) => a + need(q.text), 0) + 1500;
  }
  // 手機要先點過畫面才准出聲；離開再回來也要重來一次
  function unlock() {
    try {
      if (stale) { stale = false; warm = false; if (ac) { try { ac.close(); } catch (e) { } ac = null; } }
      if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (A) { ac = new A(); out = bus(ac); } }
      if (ac && ac.state !== 'running') ac.resume();
      if (synth && synth.paused) synth.resume();
      if (!warm && synth) { warm = true; if (!cur) { const u = new SpeechSynthesisUtterance('。'); u.volume = 0; u.lang = 'zh-TW'; synth.speak(u); } }
    } catch (e) { }
  }
  const back = () => { if (document.hidden) { stale = true; return; } if (!synth || !stale) return; line = []; cur = null; reset(); };
  document.addEventListener('visibilitychange', back); window.addEventListener('pageshow', e => { if (e.persisted) { stale = true; back(); } });
  document.addEventListener('click', unlock, true);
  const hush = () => { line = []; cur = null; try { if (synth) synth.cancel(); } catch (e) { } };
  return { cast, play, call, busy, hush, opt, FX, bus, hasVoice: !!synth };
})();
