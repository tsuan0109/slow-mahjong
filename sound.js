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
  // 看門的：平常不插手；手機的人聲卡住（一直沒有新的開始或結束）才重設，再補講最新那一句
  let moved = 0, last = null; const bad = new Set(), log = { start: 0, end: 0, err: '', fix: 0 };
  function watch() {
    if (!synth || document.hidden || !(synth.speaking || synth.pending)) return;
    const idle = Date.now() - moved; if (idle < (synth.pending && !synth.speaking ? 2500 : 8000)) return;
    log.fix++; moved = Date.now(); try { synth.cancel(); synth.resume(); } catch (e) { }
    const q = last; last = null; if (q && Date.now() - q.at < 9000) setTimeout(() => call(...q.a), 300);
  }
  if (synth) setInterval(watch, 500);
  let till = 0; // 估計講到什麼時候，避免瀏覽器卡住時一直等
  const busy = () => !!(opt.voice && synth && (synth.speaking || synth.pending) && Date.now() < till);
  // 語速固定。前一句還在講就排隊，只有積了兩句以上才放掉舊的
  const keep = []; // 留著還沒講的，免得被手機清掉
  function call(text, who = 0, act = false) { // act：用實戰的角色聲音
    if (!opt.voice || !synth || !text) return;
    try {
      const cut = synth.pending && till - Date.now() > (act ? 7000 : 0); if (cut) synth.cancel(); till = Math.max(Date.now(), cut ? 0 : till) + 500 + text.length * 260;
      const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-TW'; u.pitch = PITCH[who]; u.rate = 1;
      const vs = synth.getVoices(), v = vs.find(v => /zh[-_]TW/i.test(v.lang)) || vs.find(v => /^(zh|cmn)/i.test(v.lang)); if (v) u.voice = v;
      if (act) { const [c, own] = cast(vs.filter(v => !bad.has(v.name)), who); if (c) { u.voice = c; u.lang = c.lang; } u.pitch = CAST[who][own ? 1 : 2]; u.rate = CAST[who][3]; }
      if (!synth.speaking && !synth.pending) moved = Date.now();
      const at = Date.now(), free = !synth.speaking && !synth.pending; let t0 = 0; u.onstart = () => { log.start++; t0 = moved = Date.now(); }; u.onend = () => { log.end++; moved = Date.now(); if (last && last.u === u) last = null; if (act && u.voice && text.length > 1 && (t0 ? moved - t0 < 80 : free && moved - at < 80)) bad.add(u.voice.name); }; // 一眨眼就講完＝那個聲音其實沒有出聲，下次換別的
      u.onerror = e => { log.err = e.error || '?'; moved = Date.now(); };
      last = { u, at: Date.now(), a: [text, who, act] }; keep.push(u); if (keep.length > 6) keep.shift(); cut ? setTimeout(() => synth.speak(u), 60) : synth.speak(u);
    } catch (e) { }
  }
  let back = false; document.addEventListener('visibilitychange', () => { if (!document.hidden) { back = true; moved = Date.now(); } });
  // 手機要先點過畫面才准出聲
  function unlock() {
    try {
      if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (A) { ac = new A(); out = bus(ac); } }
      if (ac && ac.state !== 'running') ac.resume();
      if (synth && synth.paused) synth.resume();
      if (back && ac) { back = false; const c = ac, t = c.currentTime; setTimeout(() => { if (ac === c && c.currentTime === t) { ac = null; } }, 600); } // 回來後音效時鐘不走了，下次點就換一個新的
      if (!warm && synth) { warm = true; const u = new SpeechSynthesisUtterance('。'); u.volume = 0; u.lang = 'zh-TW'; synth.speak(u); }
    } catch (e) { }
  }
  document.addEventListener('click', unlock, true);
  // 試聽：在點下去的當下出聲，三秒後回報手機有沒有反應
  function test(done) {
    const a = log.start, f = log.end; log.err = ''; if (synth && (synth.speaking || synth.pending)) hush(); play('toss');
    const v = opt.voice; opt.voice = true; call('聽得到嗎？', 0); opt.voice = v;
    setTimeout(() => done({ voice: log.start > a || log.end > f, sfx: !!ac && ac.state === 'running', info: `聲音${synth ? synth.getVoices().filter(v => /zh|cmn/i.test(v.lang)).length : '無'}個 開始${log.start} 結束${log.end} 重設${log.fix} 音效${ac ? ac.state : '無'}${log.err ? ' 錯誤' + log.err : ''}${synth ? ` ${+synth.speaking}${+synth.pending}${+synth.paused}` : ''}` }), 3000);
  }
  const hush = () => { try { if (synth) synth.cancel(); } catch (e) { } };
  return { cast, play, call, busy, hush, test, opt, FX, bus, hasVoice: !!synth };
})();
