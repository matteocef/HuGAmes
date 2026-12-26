'use strict';
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('tombola-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tombola-' + k, JSON.stringify(v)); } catch {} } };
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const rid = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => ABC[x % ABC.length]).join('');
const euro = c => (c / 100).toLocaleString('it-IT', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
const fic = s => s?.pot.cur === 'fic';
const eur = c => fic(S) ? fn(c) + ' fiche' : euro(c); // 1 fiche = 100, come 1 euro; il pezzo più piccolo è mezza fiche
const fn = c => (c / 100).toLocaleString('it-IT');
const cents = s => { const n = parseFloat(String(s).replace(/\s|€/g, '').replace(',', '.')); return n > 0 ? Math.min(Math.round(n * 100), 1e8) : 0; };
const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`;

// ---------- cartelle: 100 fisse, la 37 è sempre la stessa. 27 caselle, cifra = unità, X = 90 ----------
const CARDS = '%%CARDS%%'.split(' ').map(s => [...s].map((c, i) => c === '.' ? 0 : c === 'X' ? 90 : (i % 9) * 10 + +c));
const MAX = 4;

// ---------- la smorfia ----------
const NAP = `L'Italia|'A piccerella|'A gatta|'O puorco|'A mano|Chella ca guarda 'nterra|'O vasetto|'A Maronna|'A figliata|'E fasule|'E suricille|'O surdato|Sant'Antonio|'O mbriaco|'O guaglione|'O culo|'A disgrazia|'O sanghe|'A resata|'A festa|'A femmena annura|'O pazzo|'O scemo|'E gguardie|Natale|Nanninella|'O cantero|'E zzizze|'O pate d''e criature|'E ppalle d''o tenente|'O padrone 'e casa|'O capitone|Ll'anne 'e Cristo|'A capa|L'aucelluzzo|'E castagnelle|'O monaco|'E mmazzate|'A funa 'nganna|'A paposcia|'O curtiello|'O ccafè|'Onna Pereta fore 'o barcone|'E ccancelle|'O vino buono|'E denare|'O muorto|'O muorto che parla|'O piezzo 'e carne|'O ppane|'O ciardino|'A mamma|'O viecchio|'O cappiello|'A museca|'A caruta|'O scartellato|'O paccotto|'E pile|'O lamento|'O cacciatore|'O muorto acciso|'A sposa|'A sciammeria|'O chianto|'E ddoje zetelle|'O totaro int''a chitarra|'A zuppa cotta|Sott'e 'ncoppa|'O palazzo|L'ommo 'e merda|'A meraviglia|'O spitale|'A rotta|Pulecenella|'A funtana|'E riavulille|'A bella figliola|'O mariuolo|'A vocca|'E sciure|'A tavula 'mbandita|'O maletiempo|'A chiesa|Ll'aneme 'o priatorio|'A puteca|'E perucchie|'E casecavalle|'A vecchia|'A paura`.split('|');
const ROM = `L'Italia|'A regazzina|'A gatta|Er porco|'A mano|Quella che guarda pe' tera|Er vaso|'A Madonna|'A fijata|Li facioli|Li sorcetti|Er sordato|Sant'Antonio|L'imbriaco|Er pischello|Er culo|'A disgrazzia|Er sangue|'A risata|'A festa|'A donna ignuda|Er matto|Er tonto|'E guardie|Natale|Nannarella|Er pitale|'E zinne|Er padre de li fiji|'E palle der tenente|Er padrone de casa|Er capitone|L'anni de Cristo|'A capoccia|L'ucelletto|'E nacchere|Er frate|'E botte|'A corda ar collo|L'ernia|Er cortello|Er caffè|'A pettegola ar barcone|Er gabbio|Er vino bono|Li sordi|Er morto|Er morto che parla|Er pezzo de carne|Er pane|Er giardino|'A mamma|Er vecchietto|Er cappello|'A musica|'A cascata|Er gobbo|Er pacco|Li peli|Er lamento|Er cacciatore|Er morto ammazzato|'A sposa|'A marsina|Er pianto|'E du' zitelle|Er totano ne 'a chitara|'A zuppa cotta|Sottosopra|Er palazzo|L'omo de merda|'A maravija|L'ospedale|'A grotta|Rugantino|'A fontana|'E gambe de le donne|'A bella fija|Er ladro|'A bocca|Li fiori|'A tavola apparecchiata|Er tempaccio|'A chiesa|L'anime der Purgatorio|'A bottega|Li pidocchi|'E caciotte|'A vecchia|'A paura`.split('|');
const NU = 'uno duje tre quatto cinche seje sette otto nove diece unnice durice tridice quattuordice quinnice sidice diciassette diciotto diciannove'.split(' ');
const NT = ', ,vinte,trenta,quaranta,cinquanta,sissanta,settanta,uttanta,nuvanta'.split(',');
const napNum = n => { if (n < 20) return NU[n - 1]; const t = NT[n / 10 | 0], u = n % 10; return !u ? t : (u === 1 || u === 8 ? t.slice(0, -1) : t === 'vinte' ? 'vinti' : t) + NU[u - 1]; };
const phrase = (n, v) => !n ? '' : v === 'rom' ? ROM[n - 1] : v === 'nap' || v === 'off' ? NAP[n - 1] : '';
// alla voce arriva il testo senza apostrofi e raddoppi iniziali, che altrimenti inciampa
const spoken = s => s.toLowerCase().replace(/''/g, '').replace(/\bll'/g, "l'").replace(/(^|\s)'/g, '$1').replace(/'(?=\s|$)/g, '').replace(/(^|\s)([bcdfgmnpz])\2/g, '$1$2').replace(/j/g, 'i');

// ---------- premi ----------
const PZ = ['Ambo', 'Terno', 'Quaterna', 'Cinquina', 'Tombola', 'Tombolino'];
const W = { cresc: [7, 11, 15, 20, 32, 15], pari: [1, 1, 1, 1, 1, 1] };
const taken = s => Object.keys(s.own).map(Number);
const potOf = s => (fic(s) ? null : s.pot.total) ?? s.pot.price * taken(s).length;
function split(T, w, chips) { // monete da 50 centesimi (da 10 se il totale è piccolo); gli spiccioli vanno alla tombola
  const st = chips ? 50 : T >= 3000 && T % 100 === 0 ? 100 : T >= 600 ? 50 : 10, U = Math.floor(T / st), sum = w.reduce((a, b) => a + b);
  const q = w.map(x => x * U / sum), r = q.map(Math.floor);
  let left = U - r.reduce((a, b) => a + b);
  const ord = q.map((x, i) => [x - r[i], i === 4 ? 1 : 0, i]).sort((a, b) => b[0] - a[0] || b[1] - a[1] || b[2] - a[2]);
  if (w[0] === w[4]) ord.sort((a, b) => b[1] - a[1] || b[2] - a[2]);
  for (let i = 0; left > 0; i++, left--) r[ord[i % 6][2]]++;
  const c = r.map(x => x * st); c[4] += T - U * st; return c;
}
const prizes = s => s.pot.man || split(potOf(s), W[s.pot.mode], fic(s));

// s.wins = premi assegnati, in ordine. Chi segna in automatico vince da solo, chi segna a mano deve chiamare.
// Chi chiama lo stesso premio prima del numero successivo divide. Se nessuno chiama, il premio resta in palio.
const hits = s => { const h = Object.fromEntries(taken(s).map(c => [c, [0, 0, 0]])); for (const n of s.drawn) for (const c in h) { const i = CARDS[c - 1].indexOf(n); if (i >= 0) h[c][i / 9 | 0]++; } return h; };
const cur = s => s.wins.at(-1)?.t === s.tn && s.wins.length ? s.wins.length - 1 : s.wins.length;
function qual(s, id, p, h = hits(s)) {
  return taken(s).filter(c => s.own[c] === id).flatMap(c => { const m = Math.max(...h[c]), full = h[c][0] + h[c][1] + h[c][2] === 15;
    return p < 4 ? (m >= p + 2 ? [{ c, r: h[c].indexOf(m) }] : []) : full && !(p === 5 && s.wins[4].w.some(y => y.c === c)) ? [{ c, r: 0 }] : []; });
}
const noMore = s => s.wins.length > 5 || (s.wins.length === 5 && taken(s).length <= s.wins[4].w.length);
function calc(s) {
  const wins = s.wins.map(x => ({ ...x, w: x.w.map(y => ({ ...y })) })), pi = wins.length, done = noMore(s) || s.over || s.phase === 'end';
  const pr = prizes(s).slice(); if (done && pi) for (let i = pi; i < 6; i++) { pr[pi - 1] += pr[i]; pr[i] = 0; } // premi rimasti: all'ultimo vinto
  const u = fic(s) ? 50 : 1;
  wins.forEach((x, i) => {
    const k = x.w.length, b = Math.floor(pr[i] / u / k) * u; let m = pr[i] - b * k;
    const to = i < 4 ? 4 : i === 4 ? 5 : -1; // la fiche che non si può dividere passa alla tombola (o al tombolino)
    if (u > 1 && m && to > 0 && (to < pi || !done)) { pr[to] += m; pr[i] -= m; m = 0; }
    x.w.forEach((y, j) => y.e = b + (j * u < m ? u : 0));
  });
  return { wins, pi, done, pr, hit: hits(s) };
}
const nameOf = (s, c) => s.players[s.own[c]]?.name || 'Ospite';
// fiche: quante ne ha adesso un giocatore = partenza + aggiunte + saldo delle partite finite + partita in corso
const acc = (s, id) => s.acc[id] || { x: 0, net: 0 };
const mineOf = (s, id) => taken(s).filter(c => s.own[c] === id).length;
const wonBy = (s, id, R = calc(s)) => R.wins.reduce((t, x) => t + x.w.reduce((a, y) => a + (s.own[y.c] === id ? y.e : 0), 0), 0);
const netOf = (s, id) => acc(s, id).net + (s.phase === 'end' || (s.over && !s.wins.length) ? 0 : wonBy(s, id) - mineOf(s, id) * s.pot.price);
const bal = (s, id) => s.pot.stack + acc(s, id).x + netOf(s, id);
const names = (s, w) => [...new Set(w.map(x => nameOf(s, x.c)))].join(', ');

// ---------- collegamento: tre server MQTT pubblici in parallelo, dati cifrati col codice ----------
const BROKERS = window.BROKERS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt'];
let net = [], key, base = '', code = '', S = null, host = false, heard = 0, opened = 0;
async function send(t, o, retain) {
  if (!key) return;
  const iv = crypto.getRandomValues(new Uint8Array(12)), d = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(o))));
  let s = ''; for (const b of [...iv, ...d]) s += String.fromCharCode(b);
  const m = btoa(s); net.forEach(c => c.connected && c.publish(base + t, m, { qos: 1, retain: !!retain }));
}
// dal codice si ricavano chiave e stanza con un calcolo lento apposta: indovinare i codici a tentativi non conviene
async function derive(c) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(c), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('tombola-natale-v2'), iterations: 300000 }, k, 384));
}
const CODE = 7, ID = /^[A-Z0-9]{12}$/;
async function connect(onMsg, onUp) {
  net.forEach(c => c.end(true)); net = []; opened = Date.now();
  const bits = await derive(code);
  key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  base = `tombola-natale-v2/${[...bits.slice(32, 44)].map(x => x.toString(16).padStart(2, '0')).join('')}/`;
  net = BROKERS.map(u => {
    const c = mqtt.connect(u, { clientId: 'tom_' + Math.random().toString(16).slice(2, 14), keepalive: 25, reconnectPeriod: 2500, connectTimeout: 8000, clean: true });
    c.on('connect', () => c.subscribe(base + (host ? 'r' : 's'), { qos: 1 }, () => { onUp(); status(); }));
    c.on('close', status); c.on('error', status);
    c.on('message', async (t, m) => {
      if (m.length > 90000) return;
      let d; try { const u8 = Uint8Array.from(atob(m.toString()), x => x.charCodeAt(0)); d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8.slice(0, 12) }, key, u8.slice(12)))); } catch { return; }
      onMsg(d);
    });
    return c;
  });
}
function status() {
  const on = net.some(c => c.connected), late = Date.now() - opened > 5000;
  const t = !code || !late ? '' : !on ? 'Collegamento perso, sto riprovando' : host ? '' : !S ? 'Non trovo questa tombola: controlla che il tabellone sia aperto' : Date.now() - heard > 45000 ? 'Il tabellone non risponde: controlla che sia aperto' : '';
  if ($('off').textContent !== t) $('off').textContent = t; $('off').hidden = !t;
}
setInterval(status, 1500);
let toastT; const toast = t => { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => $('toast').hidden = true, 3200); };
const show = id => ['home', 'lobby', 'tab', 'phone'].forEach(x => $(x).hidden = x !== id);
let lock; const awake = async () => { try { lock = await navigator.wakeLock.request('screen'); } catch {} };
document.addEventListener('visibilitychange', () => { if (!document.hidden && code) awake(); });

// ================= TABELLONE =================
let voices = [], nextAt = 0, busyTill = 0, lastDraw = 0, ac, shown = -1, winT;
const pref = LS.get('voce', { v: 'nap', uri: '' });
const say = (parts, cb, queue) => {
  const y = window.speechSynthesis; if (!y || pref.v === 'off') return cb?.();
  if (!queue) y.cancel(); const vo = voices.find(v => v.voiceURI === pref.uri) || voices[0];
  parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p); u.lang = 'it-IT'; if (vo) u.voice = vo; u.rate = S?.drunk ? .72 : .9; if (S?.drunk) u.pitch = .8; if (cb && i === parts.length - 1) u.onend = u.onerror = cb; y.speak(u); });
};
// ---------- voci registrate: 1-90 i numeri, 91-96 i premi; restano nel browser e si esportano in un file ----------
let clips = {}, clipD = 'nap', playing = 0, src;
const idb = f => new Promise((ok, no) => { const q = indexedDB.open('tombola-voci', 1); q.onupgradeneeded = () => q.result.createObjectStore('v'); q.onerror = () => no(q.error); q.onsuccess = () => { const t = q.result.transaction('v', 'readwrite'), g = f(t.objectStore('v')); t.oncomplete = () => { q.result.close(); ok(g?.result); }; t.onerror = () => no(t.error); }; });
const putClips = () => idb(o => o.put({ clips, d: clipD }, 'voci')).catch(() => toast('Questo browser non riesce a conservare le voci: scarica il file'));
const loadClips = idb(o => o.get('voci')).then(x => { if (x?.clips) { clips = x.clips; clipD = x.d; } }).catch(() => {}).then(() => host && drawHost());
const nClips = () => Object.keys(clips).length;
const b64 = async b => { const u = new Uint8Array(await b.arrayBuffer()); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(t); };
const unb = t => Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer;
async function play(k) { // toglie il silenzio ai bordi e pareggia il volume
  ac ??= new (window.AudioContext || window.webkitAudioContext)(); await ac.resume();
  const a = await ac.decodeAudioData(unb(clips[k])), d = a.getChannelData(0), R = a.sampleRate; let pk = 0; for (const x of d) pk = Math.max(pk, Math.abs(x));
  if (pk < .005) throw 0; let i = 0, j = d.length - 1; while (Math.abs(d[i]) < pk * .06) i++; while (Math.abs(d[j]) < pk * .04) j--;
  const from = Math.max(0, i / R - .08), len = Math.min(a.duration, j / R + .15) - from, g = ac.createGain(); g.gain.value = Math.min(8, .9 / pk);
  try { src?.stop(); } catch {} src = ac.createBufferSource(); src.buffer = a; src.connect(g).connect(ac.destination); src.start(0, from, len); playing = Date.now() + len * 1000;
  await new Promise(ok => src.onended = ok);
}
let sayId = 0;
const parts = n => [dia() === 'nap' ? napNum(n) : String(n), ...(!S?.lr && phrase(n, dia()) ? [spoken(phrase(n, dia()))] : [])];
const sayNum = async (ns, then = [], pz) => {
  ns = [].concat(ns); const my = ++sayId;
  if (S?.lr || pref.v !== 'reg' || !ns.some(n => clips[n])) return say([...ns.flatMap(parts), ...then]);
  window.speechSynthesis?.cancel();
  for (const n of ns) { if (clips[n]) { try { await play(n); } catch { await new Promise(ok => say(parts(n), ok)); } } else await new Promise(ok => say(parts(n), ok)); if (my !== sayId) return; }
  if (then.length) sayWin(then, pz);
};
const sayWin = async (then, pz) => { const my = ++sayId; if (pref.v === 'reg' && clips[91 + pz]) { try { await play(91 + pz); if (my === sayId) say(then.slice(1)); return; } catch {} } say(then); };
const dia = () => pref.v === 'reg' ? clipD : pref.v;

function loadVoices() {
  voices = (window.speechSynthesis?.getVoices() || []).filter(v => /^it/i.test(v.lang));
  $('vox').innerHTML = voices.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)}</option>`).join('') || '<option>Nessuna voce italiana su questo dispositivo</option>';
  if (pref.uri && voices.some(v => v.voiceURI === pref.uri)) $('vox').value = pref.uri;
}
function tone(seq) {
  if (!ac || pref.v === 'off') return; const t0 = ac.currentTime;
  for (const [f, t, d] of seq) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t0 + t); g.gain.linearRampToValueAtTime(.16, t0 + t + .015); g.gain.exponentialRampToValueAtTime(.001, t0 + t + d); o.connect(g).connect(ac.destination); o.start(t0 + t); o.stop(t0 + t + d); }
}
function noise(dur, f) { // applausi e bussolotti
  if (!ac || pref.v === 'off') return; const n = ac.sampleRate * dur | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); f(d, ac.sampleRate, n);
  const q = ac.createBufferSource(), g = ac.createGain(); g.gain.value = .35; q.buffer = b; q.connect(g).connect(ac.destination); q.start();
}
const claps = (count, dec) => (d, R, n) => { for (let k = 0; k < count; k++) { const o = Math.random() * n * .85 | 0, a = .3 + Math.random() * .5; for (let i = 0; i < R * .03 && o + i < n; i++) d[o + i] += (Math.random() * 2 - 1) * a * Math.exp(-i / (R * dec)); } };
function sweep(fs, dur, type = 'sine', v = .14) { if (!ac || pref.v === 'off') return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(fs[0], t); fs.slice(1).forEach((f, i) => o.frequency.linearRampToValueAtTime(f, t + dur * (i + 1) / (fs.length - 1))); g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + dur * .8); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(g).connect(ac.destination); o.start(); o.stop(t + dur); }
const RX = [['Fischia', n => `${n} fischia`, () => sweep([1500, 2600, 2500, 1400, 2900, 1700], .9)], ['Applaudi', n => `${n} applaude`, () => noise(1.8, claps(130, .006))], ['Mescola!', n => `${n}: \u00abMescola!\u00bb`, () => noise(1.1, claps(26, .0025))], ['Nooo!', n => `${n}: \u00abNooo!\u00bb`, () => sweep([330, 311, 233, 116], 1.2, 'sawtooth', .07)]];
let fxN = 0;
function bubble(t) { const e = document.createElement('p'); e.textContent = t; e.style.left = 4 + (fxN++ * 23) % 60 + '%'; $('fx').append(e); setTimeout(() => e.remove(), 4200); while ($('fx').children.length > 8) $('fx').firstChild.remove(); }
const rxAt = {};
const fresh = () => ({ v: 1, phase: 'lobby', round: 1, players: {}, own: {}, drawn: [], wins: [], tn: 0, grp: [], fake: null, over: false, drunk: false, lr: false, dir: '', acc: {}, pot: { cur: 'fic', price: 50, stack: 1000, val: 0, total: null, mode: 'cresc', man: null }, auto: false, sec: 8, voce: 'nap', cond: '' });
function commit() { S.v++; S.voce = dia(); LS.set('banco', { code, S, at: Date.now() }); send('s', S, true); drawHost(); }
function openHost(saved) {
  host = true; code = saved ? saved.code : rid(CODE); S = saved ? { ...fresh(), ...saved.S } : fresh(); S.pot = { ...fresh().pot, ...S.pot }; S.auto = false; S.fake = null;
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch {}
  try { speechSynthesis.speak(new SpeechSynthesisUtterance('')); } catch {}
  const k = qrcode(0, 'M'); k.addData(location.origin + location.pathname + '?t=' + code); k.make();
  $('qr').innerHTML = k.createSvgTag({ cellSize: 4, margin: 0, scalable: true }).replaceAll('black', '#3a0424').replaceAll('white', '#fff8ee') + `<b>${code}</b>`;
  potFields();
  shown = S.drawn.length; loadVoices(); awake(); commit(); connect(onReq, () => send('s', S, true)); if (S.over && S.phase === 'play') finish(); if (S.lr && S.phase === 'play') reveal();
}
const num = c => c ? String(c / 100).replace('.', ',') : '';
function potFields() { $('price').value = num(S.pot.price); $('total').value = S.pot.total != null ? num(S.pot.total) || '0' : ''; $('stack').value = num(S.pot.stack); $('val').value = num(S.pot.val); }
const seenR = new Set();
function onReq(d) {
  if (!d || !ID.test(d.id) || typeof d.id !== 'string' || typeof d.r !== 'string' || d.r.length > 12 || seenR.has(d.r)) return;
  seenR.add(d.r); if (seenR.size > 4000) seenR.delete(seenR.values().next().value); // la stessa richiesta arriva da tre server
  const p = S.players[d.id], n = d.n | 0;
  if (d.op === 'hello') {
    const name = String(d.name || 'Ospite').trim().slice(0, 14) || 'Ospite';
    const auto = !!d.auto; if (p?.name === name && !!p.auto === auto) return void send('s', S, true);
    if (!p && Object.keys(S.players).length >= 100) return;
    S.players[d.id] = { name, auto }; return commit();
  }
  if (!p) return;
  if (d.op === 'take' && S.phase === 'lobby' && n >= 1 && n <= 100 && !S.own[n] && mineOf(S, d.id) < MAX && (!fic(S) || bal(S, d.id) >= S.pot.price)) { S.own[n] = d.id; return commit(); }
  if (d.op === 'drop' && S.phase === 'lobby' && S.own[n] === d.id) { delete S.own[n]; return commit(); }
  if (d.op === 'take' || d.op === 'drop') return void send('s', S, true);
  if (d.op === 'rx') { const x = RX[n]; if (!x || Date.now() - (rxAt[d.id] || 0) < 1500) return; rxAt[d.id] = Date.now(); bubble(x[1](p.name)); return x[2](); }
  if (d.op === 'call') return called(d.id);
  if (d.id !== S.cond) return; // comandi di chi conduce dal telefono
  if (d.op === 'go' && S.phase === 'lobby') start(); else if (d.op === 'draw') draw(); else if (d.op === 'auto') setAuto(!!d.on); else if (d.op === 'ok') closeWin();
}
setInterval(() => host && send('s', S, true), 15000);
const broke = () => fic(S) ? Object.keys(S.players).filter(id => mineOf(S, id) && bal(S, id) < 0) : [];
const clean = () => Object.assign(S, { drawn: [], wins: [], tn: 0, grp: [], fake: null, over: false, dir: '' });
function start() { if (S.phase !== 'lobby' || (!taken(S).length && !S.lr) || broke().length) return; S.phase = 'play'; clean(); shown = 0; commit(); if (S.lr) setAuto(true); }
const rand = n => { const lim = 4294967296 - 4294967296 % n; let x; do x = crypto.getRandomValues(new Uint32Array(1))[0]; while (x >= lim); return x % n; };
const pick = a => a[rand(a.length)];
const inSack = () => Array.from({ length: 90 }, (_, i) => i + 1).filter(n => !S.drawn.includes(n));
let winPend = false, finT, fakeT, dirT, nearSaid = '';
// ---------- destra o sinistra: si legge solo il numero, dopo 3 secondi la direzione (pari destra, dispari sinistra) ----------
const WAIT = 3000;
function reveal() {
  clearTimeout(dirT); const n = S.grp.at(-1); if (!S.lr || S.phase === 'lobby' || !n || S.dir) return;
  S.dir = n % 2 ? 'sinistra' : 'destra'; commit(); tone(n % 2 ? [[660, 0, .15], [440, .13, .4]] : [[440, 0, .15], [660, .13, .4]]); say([S.dir + '!'], null, winOpen != null);
}
// ---------- tombolata ubriaca: chi estrae si confonde. Il numero sbagliato non vale mai. ----------
const OOPS = {
  no: { nap: ["Anze no, aggio sbagliato!", "No no, chisto nun vale!", "Scusate, aggio visto doppio!"], rom: ["Anzi no, me so' sbajato!", "No no, questo nun vale!", "Scusate, ce vedo doppio!"], ita: ['Anzi no, ho sbagliato!', 'No no, questo non vale!', 'Scusate, ci vedo doppio!'] },
  gira: { nap: ["Aspe', 'o tenevo a capa sotto!"], rom: ["Aspe', lo tenevo ar contrario!"], ita: ['Aspetta, lo tenevo al contrario!'] },
  gia: { nap: ["Ah, chisto è già asciuto!"], rom: ["Ah, questo è già uscito!"], ita: ['Ah, questo è già uscito!'] },
  tanti: { nap: ["Pigliateve chiste tutte 'nzieme!"], rom: ["Tiè, pijateveli tutti insieme!"], ita: ['Prendeteli tutti insieme!'] },
};
const oops = k => pick(OOPS[k][dia()] || OOPS[k].ita);
function draw() {
  if (S.phase !== 'play' || S.over || S.fake || winPend || (S.lr && S.grp.length && !S.dir) || S.drawn.length >= 90 || Date.now() - lastDraw < 1200) return;
  closeWin(); lastDraw = Date.now(); const x = S.drunk && S.tn ? rand(100) : 99;
  if (x < 28) { // annuncia un numero e poi ci ripensa
    const sack = inSack(); let k = 'no', n = pick(sack);
    if (x < 9 && S.drawn.length > 3) { k = 'gia'; n = pick(S.drawn); }
    else if (x < 17) { const g = sack.filter(m => m > 9 && m % 10 && m % 11 && sack.includes(m % 10 * 10 + (m / 10 | 0))); if (g.length) { k = 'gira'; n = pick(g); } }
    S.fake = { n, no: '' }; nextAt = Date.now() + 1e6; commit(); tone([[520, 0, .12], [660, .1, .12], [880, .2, .3]]); sayNum(n);
    fakeT = setTimeout(() => { S.fake.no = oops(k); commit(); sweep([420, 180], .5, 'sawtooth', .05); say([spoken(S.fake.no)]); fakeT = setTimeout(() => { S.fake = null; pull(k === 'gira' ? [n % 10 * 10 + (n / 10 | 0)] : null); }, 2600); }, 2900);
    return;
  }
  pull(null, x < 50 ? 3 + rand(2) : 1);
}
function pull(fixed, many = 1) {
  const got = fixed || []; while (got.length < many && S.drawn.length + got.length < 90) got.push(pick(inSack().filter(n => !got.includes(n))));
  S.drawn.push(...got); S.grp = got; S.tn++; S.dir = '';
  const h = hits(S), p = S.wins.length, w = p > 5 ? [] : Object.keys(S.players).filter(id => S.players[id].auto).flatMap(id => qual(S, id, p, h));
  if (w.length) S.wins.push({ t: S.tn, w });
  const near = suspense(S), tail = got.length > 1 ? [spoken(oops('tanti'))] : [];
  nextAt = Date.now() + (S.lr ? Math.max(7, S.sec) : S.sec) * 1000 + (w.length ? 7000 : 0) + (got.length - 1) * 2500;
  commit(); tone([[520, 0, .12], [660, .1, .12], [880, .2, .3]]);
  if (S.lr) {
    sayNum(got); dirT = setTimeout(reveal, WAIT);
    if (w.length) { winPend = true; winT = setTimeout(() => { winPend = false; openWin(p); sayWin([`${PZ[p]}!`, `${names(S, w)}!`], p); }, WAIT + 2000); }
  } else if (w.length) { winPend = true; sayNum(got, [`${PZ[p]}!`, `${names(S, w)}!`], p); winT = setTimeout(() => { winPend = false; openWin(p); }, 2600 + (got.length - 1) * 1500); }
  else if (near && near !== nearSaid) { nearSaid = near; sayNum(got, [near]); sweepBeat(); } else sayNum(got, tail);
  ending(w.length ? 10500 : 12000);
}
const sweepBeat = () => tone([[90, .9, .18], [80, 1.12, .25], [90, 1.9, .18], [80, 2.12, .25]]);
function ending(ms) { // la partita si chiude da sola, lasciando il tempo di chiamare a chi ha fatto lo stesso premio
  if (!noMore(S) && S.drawn.length < 90) return;
  if (!S.over) { S.over = true; S.auto = false; commit(); } clearTimeout(finT); finT = setTimeout(finish, ms);
}
function finish() {
  if (S.phase !== 'play' || !S.over) return;
  if (fic(S)) { const a = Object.keys(S.players).map(id => [id, { x: acc(S, id).x, net: netOf(S, id) }]); for (const [id, v] of a) S.acc[id] = v; }
  S.phase = 'end'; closeWin(); commit(); finale();
}
const callAt = {};
function called(id) {
  const p = cur(S); if (S.phase !== 'play' || S.fake || p > 5 || !mineOf(S, id) || Date.now() - (callAt[id] || 0) < 2500) return;
  const x = S.wins[p]; if (x?.w.some(y => S.own[y.c] === id)) return; callAt[id] = Date.now();
  const w = qual(S, id, p); if (!w.length) { bubble(`${S.players[id].name} chiama ${PZ[p].toLowerCase()}, ma non ce l'ha!`); return sweep([330, 311, 233, 116], 1.2, 'sawtooth', .07); }
  if (x) x.w.push(...w); else S.wins.push({ t: S.tn, w, q: 1 });
  nextAt = Math.max(nextAt, Date.now() + S.sec * 1000 + 6000); commit(); if (!winPend) { clearTimeout(winT); openWin(p); }
  sayWin([`${PZ[p]}!`, `${S.players[id].name}!`], p); ending(8000);
}
// a chi manca poco, dalla tombola in poi
function suspense(s) {
  const p = s.wins.length; if (s.phase !== 'play' || s.over || p < 4 || p > 5) return '';
  const h = hits(s), m = {}; for (const c of taken(s)) { if (p === 5 && s.wins[4].w.some(y => y.c === c)) continue; const k = 15 - h[c][0] - h[c][1] - h[c][2], id = s.own[c]; if (k > 0) m[id] = Math.min(m[id] ?? 99, k); }
  const b = Math.min(...Object.values(m)); if (b > 2) return ''; const who = Object.keys(m).filter(id => m[id] === b).map(id => s.players[id]?.name || 'Ospite');
  return `A ${who.length > 3 ? `${who.length} giocatori` : who.join(who.length === 2 ? ' e ' : ', ')} ${b === 1 ? 'manca un numero' : 'mancano due numeri'}!`;
}
const setAuto = on => { S.auto = on && S.phase === 'play' && !S.over; if (!S.fake) nextAt = Date.now() + (S.drawn.length ? 1500 : 300); commit(); };
setInterval(() => { if (!host || !S.auto || S.phase !== 'play' || $('dlg').open || Date.now() < nextAt) return; if ((window.speechSynthesis?.speaking || Date.now() < playing) && Date.now() < nextAt + 8000) return; draw(); }, 250);
let winOpen = null;
function winHTML(i, x, s) {
  const c = ['#ffc93c', '#fff8ee', '#e5118f', '#28a36f', '#ff7a45'];
  return `<h2>${PZ[i]}!</h2>` + x.w.map(y => `<p>${esc(nameOf(s, y.c))}, cartella ${y.c}${y.e ? `: ${eur(y.e)}` : ''}</p>`).slice(0, 6).join('') + Array.from({ length: 44 }, (_, j) => `<i style="left:${(j * 37) % 100}%;background:${c[j % 5]};animation-delay:-${(j * .53 % 3.6).toFixed(2)}s"></i>`).join('');
}
function openWin(i) { winOpen = i; $('win').innerHTML = winHTML(i, calc(S).wins[i], S); $('win').hidden = false; tone([[523, 0, .25], [659, .15, .25], [784, .3, .25], [1047, .45, .8]]); winT = setTimeout(closeWin, 6500); }
function closeWin() { if (!winPend) clearTimeout(winT); winOpen = null; $('win').hidden = true; }
function totals(s) { const t = {}; for (const x of calc(s).wins) for (const y of x.w) { const id = s.own[y.c]; t[id] = (t[id] || 0) + y.e; } return Object.entries(t).sort((a, b) => b[1] - a[1]); }
const signed = (c, f) => (c > 0 ? '+' : c < 0 ? '\u2212' : '') + f(Math.abs(c));
const totHTML = s => fic(s) ? `<ul class="tot">${Object.keys(s.players).filter(id => mineOf(s, id) || netOf(s, id)).sort((a, b) => netOf(s, b) - netOf(s, a)).map(id => `<li><span>${esc(s.players[id].name)}<small>${wonBy(s, id) ? `Vince ${eur(wonBy(s, id))}` : 'Nessun premio'}${s.pot.val ? `, conto della serata ${signed(Math.round(netOf(s, id) * s.pot.val / 100), euro)}` : ''}</small></span><span><i class="chip"></i>${fn(bal(s, id))}</span></li>`).join('')}</ul>` : `<ul class="tot">${totals(s).map(([id, e]) => `<li><span>${esc(s.players[id]?.name || 'Ospite')}</span><span>${potOf(s) || s.pot.man ? eur(e) : ''}</span></li>`).join('')}</ul>`;
function finale() {
  if (!host || S.phase !== 'end') return;
  $('dlg').innerHTML = `<h2>${S.lr && !taken(S).length ? 'Numeri finiti' : 'Tombola finita'}</h2>${totHTML(S)}<div class="row"><button class="main" data-n="1">Rigioca con le stesse cartelle</button><button data-n="0">Nuova partita, cartelle nuove</button><button data-x>Guarda il tabellone</button></div>`;
  if (!$('dlg').open) $('dlg').showModal();
}
function again(keep) { clearTimeout(finT); clearTimeout(fakeT); clearTimeout(dirT); clearTimeout(winT); winPend = false; closeWin(); S.phase = 'lobby'; S.round++; clean(); if (!keep) S.own = {}; shown = 0; $('dlg').close(); commit(); }
const pplHTML = () => Object.entries(S.players).map(([id, p]) => {
  const k = taken(S).filter(c => S.own[c] === id), a = [];
  if (fic(S)) a.push(eur(bal(S, id))); else if (k.length && S.pot.total == null && S.pot.price) a.push(eur(k.length * S.pot.price)); if (p.auto) a.push('segna in automatico'); a.push(k.length ? `cartelle ${k.join(', ')}` : 'sta scegliendo');
  return `<li><div><b>${esc(p.name)}</b><span class="soft">${a.join(', ')}</span></div>${fic(S) ? `<button data-g="${id}">Dai fiche</button>` : ''}<button data-c="${id}" class="${S.cond === id ? 'on' : ''}">${S.cond === id ? 'Conduce' : 'Fai condurre'}</button>${S.phase === 'lobby' ? `<button data-k="${id}" aria-label="Togli ${esc(p.name)}">Togli</button>` : ''}</li>`;
}).join('');
function drawPot() {
  const a = prizes(S), T = potOf(S), f = document.activeElement;
  if (!$('pz').children.length) $('pz').innerHTML = PZ.map((p, i) => `<label for="z${i}">${p}</label><input id="z${i}" inputmode="decimal">`).join('');
  a.forEach((c, i) => { const e = $('z' + i); if (e !== f) e.value = fic(S) ? fn(c) : (c / 100).toFixed(2).replace('.', ','); });
  $('total').placeholder = (S.pot.price * taken(S).length / 100).toFixed(2).replace('.', ',');
  document.querySelectorAll('[data-cur]').forEach(x => x.hidden = x.dataset.cur !== S.pot.cur); $('cur').querySelectorAll('button').forEach(b => b.className = b.dataset.u === S.pot.cur ? 'on' : '');
  const d = T - a.reduce((x, y) => x + y, 0), e = $('diff'); e.className = d ? 'bad' : '';
  e.textContent = d > 0 ? `Restano ${eur(d)} da assegnare` : d < 0 ? `I premi superano il totale di ${eur(-d)}` : T ? `Totale in palio ${eur(T)}. In caso di pareggio il premio si divide.` : 'I premi si riempiono con le cartelle prese.';
  $('mode').querySelectorAll('button').forEach(b => b.className = !S.pot.man && b.dataset.m === S.pot.mode ? 'on' : '');
}
function drawHost() {
  if (!host) return;
  const lob = S.phase === 'lobby', k = taken(S); show(lob ? 'lobby' : 'tab');
  if (lob) {
    $('cnt').textContent = `Cartelle prese: ${k.length} su 100`;
    $('grid').innerHTML = CARDS.map((_, i) => S.own[i + 1] ? `<span class="mine">${i + 1}<small>${esc(nameOf(S, i + 1))}</small></span>` : `<span>${i + 1}</span>`).join('');
    $('ppl').innerHTML = pplHTML(); const no = broke(); $('go').disabled = (!k.length && !S.lr) || !!no.length; $('go').textContent = no.length ? `Mancano fiche a ${no.map(id => S.players[id].name).join(', ')}` : S.lr ? 'Via!' : 'Inizia la tombola'; $('kindP').hidden = !S.lr; drawPot();
    $('kind').querySelectorAll('button').forEach(b => b.className = +b.dataset.w === (S.lr ? 2 : S.drunk ? 1 : 0) ? 'on' : ''); document.body.classList.toggle('drunk', S.drunk);
    $('voce').querySelectorAll('button').forEach(b => b.className = b.dataset.v === pref.v ? 'on' : ''); return;
  }
  const g = S.grp, F = S.fake, n = g.at(-1), R = calc(S), key = F ? 'f' + F.n + !!F.no : S.tn; document.body.classList.toggle('drunk', S.drunk);
  $('board').innerHTML = Array.from({ length: 90 }, (_, i) => `<b class="${g.includes(i + 1) && !F ? 'now' : S.drawn.includes(i + 1) ? 'on' : ''}">${i + 1}</b>`).join('');
  if (shown !== key || !$('ballBox').children.length) { $('ballBox').className = g.length > 1 && !F ? 'many' : ''; $('ballBox').innerHTML = F ? `<div class="ball ${F.no ? 'oops' : 'new'}">${F.n}</div>` : n ? g.map(x => `<div class="ball new">${x}</div>`).join('') : '<div class="ball idle">Si parte!</div>'; }
  shown = key;
  const near = suspense(S); $('sus').textContent = near; $('sus').hidden = !near;
  $('dir').hidden = !S.lr; $('say').hidden = S.lr; $('prz').hidden = S.lr && !taken(S).length; if (S.lr && $('dir').dataset.k !== S.tn + S.dir) { $('dir').dataset.k = S.tn + S.dir; $('dir').className = S.dir; $('dir').innerHTML = dirHTML(S); }
  $('say').textContent = F ? F.no || phrase(F.n, dia()) : g.length > 1 ? 'Tutti insieme!' : phrase(n, dia()); $('last').innerHTML = S.drawn.slice(0, F ? undefined : -g.length || undefined).slice(-6).reverse().map(x => `<b>${x}</b>`).join('');
  $('prz').innerHTML = przHTML(R, S);
  $('draw').disabled = S.phase !== 'play' || S.over || !!F; $('auto').disabled = S.phase !== 'play' || S.over; $('rep').disabled = !n;
  $('auto').textContent = S.auto ? 'Metti in pausa' : 'Estrazione automatica'; $('auto').className = S.auto ? 'on' : '';
  $('sec').min = S.lr ? 7 : 4; $('sec').value = S.sec; $('secO').textContent = S.sec + ' s'; $('voce2').value = pref.v;
  if ($('dlg').open && $('dlg').querySelector('.ppl')) $('dlg').querySelector('.ppl').innerHTML = pplHTML();
}
const dirHTML = s => s.dir ? `<svg viewBox="0 0 200 80" aria-hidden="true"><path d="M8 27H122V5L192 40 122 75V53H8Z"/></svg><b>${s.dir === 'destra' ? 'Destra!' : 'Sinistra!'}</b>` : s.grp.length ? '<i></i>' : '<small>Pari a destra, dispari a sinistra</small>';
const przHTML = (R, s) => PZ.map((p, i) => { const x = R.wins[i]; return `<li class="${x ? 'won' : i === R.pi && s.phase === 'play' ? 'next' : ''}"><b><span style="all:unset">${p}</span>${R.pr[i] ? `<span style="all:unset">${eur(R.pr[i])}</span>` : ''}</b><span>${x ? esc(names(s, x.w)) : i === R.pi && s.phase === 'play' ? 'si gioca ora' : '&nbsp;'}</span></li>`; }).join('');

$('new').onclick = () => openHost();
$('res').onclick = () => openHost(LS.get('banco'));
const val = e => fic(S) ? Math.round(cents(e.target.value) / 50) * 50 : cents(e.target.value);
$('cur').onclick = e => { const u = e.target.dataset.u; if (!u || u === S.pot.cur) return; Object.assign(S.pot, { cur: u, price: u === 'fic' ? 50 : 100, total: null, man: null }); potFields(); commit(); };
$('kind').onclick = e => { const w = e.target.dataset.w; if (w) { S.drunk = w === '1'; S.lr = w === '2'; if (S.lr) S.sec = Math.max(8, S.sec); commit(); } };
$('stack').oninput = e => { S.pot.stack = val(e); commit(); };
$('val').oninput = e => { S.pot.val = cents(e.target.value); commit(); };
$('price').oninput = e => { S.pot.price = val(e); S.pot.man = null; S.pot.total = null; $('total').value = ''; commit(); };
$('total').oninput = e => { S.pot.total = e.target.value.trim() ? cents(e.target.value) : null; S.pot.man = null; commit(); };
$('mode').onclick = e => { const m = e.target.dataset.m; if (m) { S.pot.mode = m; S.pot.man = null; commit(); } };
$('pz').oninput = e => { const a = prizes(S).slice(); a[+e.target.id.slice(1)] = val(e); S.pot.man = a; commit(); };
$('pz').addEventListener('focusout', () => setTimeout(drawPot));
const setV = v => { pref.v = v; LS.set('voce', pref); if (host) commit(); };
$('voce').onclick = e => { const v = e.target.dataset.v; if (!v) return; if (v === 'reg' && !nClips()) recorder(); else setV(v); };
$('voce2').onchange = e => { if (e.target.value === 'reg' && !nClips()) { toast('Non ci sono ancora voci registrate'); e.target.value = pref.v; } else setV(e.target.value); };
$('vox').onchange = e => { pref.uri = e.target.value; LS.set('voce', pref); };
$('try').onclick = () => { if (pref.v === 'off') setV('nap'); sayNum(pref.v === 'reg' && !clips[48] ? +Object.keys(clips)[0] : 48); };
$('recB').onclick = $('recH').onclick = () => recorder();
// registratore: un tocco per numero, ogni tocco salva e passa al successivo
let mic, mr, at = 1;
const what = k => k > 90 ? PZ[k - 91] + '!' : `${k}`;
function recorder() {
  at = 1; while (at < 96 && clips[at]) at++;
  $('dlg').innerHTML = '<div id="rec"></div>'; recDraw(); if (!$('dlg').open) $('dlg').showModal();
}
function recDraw() {
  const on = mr?.state === 'recording', n = nClips();
  $('rec').innerHTML = `<h2>Registra la tua voce</h2><div class="seg"><button data-rd="nap" class="${clipD === 'nap' ? 'on' : ''}">Napoletano</button><button data-rd="rom" class="${clipD === 'rom' ? 'on' : ''}">Romano</button></div>
<div class="say ${on ? 'live' : ''}"><b>${what(at)}</b><p>${at < 91 ? esc(phrase(at, clipD)) : 'Dillo come se avessi vinto'}</p><small>${on ? 'Sto registrando' : clips[at] ? 'Già registrato' : 'Da registrare'}</small></div>
<button class="main" data-r="go" style="width:100%;min-height:64px;font-size:20px">${on ? (at < 96 ? 'Salva e vai al prossimo' : 'Salva') : clips[at] ? 'Registra di nuovo' : 'Registra'}</button>
<div class="row" style="margin:10px 0 16px"><button data-r="prev" ${at < 2 ? 'disabled' : ''}>Indietro</button><button data-r="hear" ${on || !clips[at] ? 'disabled' : ''}>Ascolta</button>${on ? '<button data-r="stop">Pausa</button>' : `<button data-r="next" ${at > 95 ? 'disabled' : ''}>Avanti</button>`}</div>
<p>Registrati ${n} su 96. Quelli che mancano li legge la voce del computer.</p>
<div class="row" style="margin-top:14px"><button data-r="save" ${n && !on ? '' : 'disabled'}>Salva il file delle voci</button><label class="btn">Carica un file<input type="file" id="vf" accept=".json,application/json"></label><button data-x data-r="close">Chiudi</button></div>`;
}
async function recGo() {
  try { mic ??= await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true } }); } catch { return toast('Serve il permesso per il microfono'); }
  const k = at, parts = []; mr = new MediaRecorder(mic, { audioBitsPerSecond: 48000 }); const t0 = Date.now();
  mr.ondataavailable = e => e.data.size && parts.push(e.data);
  const me = mr; mr.onstop = async () => { if (me.keep && Date.now() - t0 > 350 && parts.length) { clips[k] = await b64(new Blob(parts, { type: me.mimeType })); putClips(); if ($('rec')) recDraw(); } };
  mr.start(); recDraw();
}
const recStop = keep => { if (mr?.state === 'recording') { mr.keep = keep; mr.stop(); } mr = null; };
const micOff = () => { recStop(false); mic?.getTracks().forEach(t => t.stop()); mic = null; if (host) drawHost(); };
async function recClick(d) {
  if (d.rd) { clipD = d.rd; putClips(); return recDraw(); }
  if (d.r === 'go') { if (mr?.state === 'recording') { recStop(true); if (at < 96) { at++; return recGo(); } recDraw(); } else recGo(); }
  else if (d.r === 'stop') { recStop(false); recDraw(); }
  else if (d.r === 'prev' || d.r === 'next') { recStop(false); at = Math.min(96, Math.max(1, at + (d.r === 'next' ? 1 : -1))); recDraw(); }
  else if (d.r === 'hear') play(at).catch(() => toast('Non riesco a leggere questa registrazione'));
  else if (d.r === 'save') {
    const f = new File([JSON.stringify({ tombola: 1, d: clipD, clips })], 'voci-tombola.json', { type: 'application/json' });
    if (/iPhone|iPad|Android/.test(navigator.userAgent) && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch {} }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); }
  } else if (d.r === 'close') $('dlg').close();
}
$('dlg').addEventListener('close', micOff);
$('dlg').addEventListener('change', async e => {
  if (e.target.id !== 'vf' || !e.target.files[0]) return;
  try { const j = JSON.parse(await e.target.files[0].text()); if (!j.tombola || !j.clips) throw 0;
    const ok = {}; for (let k = 1; k <= 96; k++) if (typeof j.clips[k] === 'string' && /^[A-Za-z0-9+/=]+$/.test(j.clips[k])) ok[k] = j.clips[k];
    if (!Object.keys(ok).length) throw 0; recStop(false); clips = ok; clipD = j.d === 'rom' ? 'rom' : 'nap'; await putClips(); if (host) setV('reg'); recDraw(); toast(`Caricate ${nClips()} voci`);
  } catch { toast('Questo non è un file di voci della tombola'); }
});
$('go').onclick = start; $('draw').onclick = draw; $('auto').onclick = () => setAuto(!S.auto);
$('rep').onclick = () => S.fake || sayNum(S.grp);
$('sec').oninput = e => { S.sec = +e.target.value; $('secO').textContent = S.sec + ' s'; }; $('sec').onchange = commit;
$('full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});
$('who').onclick = () => { $('dlg').innerHTML = `<h2>Giocatori</h2><p class="soft">Codice ${code}. Chi conduce può estrarre anche dal suo telefono.</p><ul class="ppl">${pplHTML()}</ul><div class="row" style="margin-top:16px"><button class="main" data-x>Torna al gioco</button>${S.phase === 'end' ? '<button data-n="1">Nuova partita</button>' : '<button data-q>Interrompi la partita</button>'}</div>`; $('dlg').showModal(); };
const onPpl = e => { const { c, k, g } = e.target.dataset; if (g) { S.acc[g] = { net: acc(S, g).net, x: acc(S, g).x + (S.pot.stack || 1000) }; commit(); } if (c) { S.cond = S.cond === c ? '' : c; commit(); } if (k) { delete S.players[k]; for (const x of taken(S)) if (S.own[x] === k) delete S.own[x]; if (S.cond === k) S.cond = ''; commit(); } };
$('ppl').onclick = onPpl;
$('dlg').onclick = e => { const d = e.target.dataset; if (d.r || d.rd) return recClick(d); if (d.n) again(d.n === '1'); else if ('x' in d) $('dlg').close(); else if ('q' in d) { if (e.target.dataset.q) { S.auto = false; again(true); } else { d.q = '1'; e.target.textContent = 'Sicuro? Tocca ancora'; } } else if (host) onPpl(e); };
$('win').onclick = () => { if (host) closeWin(); else { winOpen = null; $('win').hidden = true; } };
document.addEventListener('keydown', e => { if (host && e.code === 'Space' && S.phase === 'play' && !$('dlg').open && !/INPUT|SELECT/.test(e.target.tagName)) { e.preventDefault(); if (!e.repeat) draw(); } });
document.addEventListener('keyup', e => { if (host && e.code === 'Space' && e.target.tagName === 'BUTTON' && S.phase === 'play' && !$('dlg').open) e.preventDefault(); });
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = loadVoices;

// ================= TELEFONO =================
const io = LS.get('io', null), me = { id: ID.test(io?.id) ? io.id : rid(12), name: String(io?.name || '').slice(0, 14) };
let look = 0, pend = {}, lastV = -1, sawWin = -1, edit = false, marks = {}, last = '';
const byHand = () => LS.get('mano2', true);
const STY = [['finestra', 'Finestrella'], ['bucce', 'Bucce'], ['fagioli', 'Fagioli']], style = () => LS.get('stile', 'finestra');
let old = new Set(), now = new Set();
const hello = () => me.name && req({ op: 'hello', name: me.name, auto: !byHand() });
const optHTML = () => `<div class="opt"><div class="seg"><button data-h="1" class="${byHand() ? 'on' : ''}">Segno io</button><button data-h="0" class="${byHand() ? '' : 'on'}">Automatico</button></div><p class="hint">${byHand() ? 'Quando fai un premio devi chiamarlo tu col pulsante, prima degli altri!' : 'Numeri e premi si segnano da soli.'}</p><div class="sty">${STY.map(([k, t], i) => `<button data-y="${k}" class="${style() === k ? 'on' : ''}"><span class="g ${k}"><span class="m" style="--r:${i * 40 - 30}deg">${[34, 7, 72][i]}</span></span>${t}</button>`).join('')}</div></div>`;
const pile = c => { // qualche mezza fiche resta sempre in vista, il resto nei pezzi più grandi
  let n = Math.max(0, c / 100), o = ''; const h = Math.min(n * 2, n % 1 ? 3 : 2); n -= h / 2;
  for (const [v, k] of [[50, 'a'], [10, 'd'], [5, 'b'], [1, 'c']]) { const q = Math.floor(n / v); n -= q * v; if (q) o += `<span class="${k}">${'<i></i>'.repeat(Math.min(q, 8))}<em>${v}</em></span>`; }
  return `<div class="pile" aria-hidden="true">${o}${h ? `<span class="h">${'<i></i>'.repeat(h)}<em>0,5</em></span>` : ''}</div>`; };
const purse = () => fic(S) ? `<div class="purse"><p><b>${fn(bal(S, me.id))}</b> fiche<small>${mine().length && S.phase !== 'end' ? `Puntate ${fn(mine().length * S.pot.price)} in questa partita` : 'Nessuna puntata in corso'}</small></p>${pile(bal(S, me.id))}</div>` : '';
const req = o => send('r', { id: me.id, r: rid(8), ...o });
const mine = () => S ? taken(S).filter(c => S.own[c] === me.id) : [];
const int = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
function safe(d) {
  try {
    const N = (x, a, b, z = 0) => int(x, a, b) ? x : z, nums = a => [...new Set(a.filter(x => int(x, 1, 90)))], has = (l, x, z) => l.includes(x) ? x : z;
    if (!int(d.v, 1, 1e9) || !['lobby', 'play', 'end'].includes(d.phase)) return null;
    const o = { v: d.v, phase: d.phase, round: N(d.round, 1, 1e6, 1), tn: N(d.tn, 0, 1000), sec: N(d.sec, 1, 99, 8), auto: !!d.auto, over: !!d.over, drunk: !!d.drunk, lr: !!d.lr, dir: has(['destra', 'sinistra'], d.dir, ''), voce: has(['nap', 'rom', 'ita', 'off'], d.voce, 'nap'), cond: ID.test(d.cond) ? d.cond : '', players: {}, own: {}, acc: {}, drawn: nums(d.drawn), grp: nums(d.grp).slice(0, 4), wins: [], fake: null };
    for (const [id, p] of Object.entries(d.players).slice(0, 100)) if (ID.test(id)) o.players[id] = { name: String(p.name).slice(0, 14), auto: !!p.auto };
    for (const [c, id] of Object.entries(d.own)) if (int(+c, 1, 100) && o.players[id]) o.own[+c] = id;
    for (const [id, a] of Object.entries(d.acc || {})) if (ID.test(id)) o.acc[id] = { x: N(a.x, -1e12, 1e12), net: N(a.net, -1e12, 1e12) };
    if (d.fake) o.fake = { n: N(d.fake.n, 1, 90, 1), no: String(d.fake.no || '').slice(0, 80) };
    const q = d.pot; o.pot = { cur: has(['fic', 'eur'], q.cur, 'fic'), mode: has(['cresc', 'pari'], q.mode, 'cresc'), price: N(q.price, 0, 1e9), stack: N(q.stack, 0, 1e9), val: N(q.val, 0, 1e9), total: int(q.total, 0, 1e9) ? q.total : null, man: Array.isArray(q.man) && q.man.length === 6 && q.man.every(x => int(x, 0, 1e9)) ? q.man : null };
    for (const x of d.wins.slice(0, 6)) { const w = x.w.filter(y => o.own[y.c] && int(y.r, 0, 2)).map(y => ({ c: +y.c, r: y.r })); if (!w.length) return null; o.wins.push({ t: N(x.t, 0, 1000), q: x.q ? 1 : 0, w }); }
    return o;
  } catch { return null; }
}
function openPhone(c) {
  code = c.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE); LS.set('io', me);
  try { history.replaceState(null, '', '?t=' + code); } catch {}
  show('phone'); phone(); awake(); connect(d => {
    d = safe(d); if (!d) return;
    heard = Date.now(); if (S && d.v < S.v) return;
    const nu = !S || d.v > S.v; const o = S; S = d; if (!nu) return;
    if (me.name && !S.players[me.id]) hello();
    for (const n in pend) { const w = S.own[n]; if (pend[n].op === 'drop' ? w !== me.id : w) { if (pend[n].op === 'take' && w !== me.id) toast(`La ${n} l'ha appena presa ${nameOf(S, n)}`); delete pend[n]; } }
    if (look && S.own[look] && S.own[look] !== me.id) look = 0;
    const R = calc(S), k = R.wins.length, x = R.wins[k - 1], ours = !!x?.w.some(y => S.own[y.c] === me.id), was = !!o?.wins[k - 1]?.w.some(y => o.own[y.c] === me.id);
    if (!o || o.round !== S.round) sawWin = k; else if (k > sawWin || (k && ours && !was)) {
      sawWin = k; setTimeout(() => { if (ours) { $('win').innerHTML = winHTML(k - 1, x, S); $('win').hidden = false; clearTimeout(winT); winT = setTimeout(() => $('win').hidden = true, 6500); navigator.vibrate?.([200, 100, 200, 100, 400]); } else toast(`${PZ[k - 1]} a ${names(S, x.w)}`); }, x.q ? 0 : 2600);
    }
    if (o && S.phase === 'lobby') $('win').hidden = true;
    phone();
  }, hello);
}
setInterval(() => { for (const n in pend) { const p = pend[n]; if (Date.now() - p.t > 12000) { delete pend[n]; toast('Il tabellone non risponde, riprova'); phone(); } else if (Date.now() - p.s > 2500) { p.s = Date.now(); req({ op: p.op, n: +n }); } } }, 500);
const ask = (op, n) => { pend[n] = { op, t: Date.now(), s: Date.now() }; req({ op, n }); look = 0; phone(); };
function cardHTML(c, o = {}) {
  const g = CARDS[c - 1], dr = new Set(S.drawn), hand = byHand(), mk = marks[c] || [];
  return `<div class="card"><header><b>Cartella ${c}</b>${o.head || ''}</header><div class="g ${style()}">${g.map((n, i) => {
    if (!n) return '<i></i>'; const m = o.play && (hand ? mk.includes(n) : dr.has(n)), k = c + '-' + n; if (m) now.add(k);
    return `<button data-m="${c},${n}" style="--r:${(n * 47 + c * 31) % 140 - 70}deg" class="${m ? 'm' : ''} ${m && !old.has(k) ? 'nw' : ''} ${o.win?.has(i / 9 | 0) ? 'w' : ''}" ${m ? 'aria-pressed="true"' : ''} ${o.play && hand ? '' : 'tabindex="-1"'}>${n}</button>`;
  }).join('')}</div></div>`;
}
function phone() {
  const P = $('phone'), my = mine(); let h; now = new Set();
  if (!me.name || edit) h = `<h1>Tombola di Natale</h1><form id="nm" class="row"><label style="flex:1 1 100%">Come ti chiami?<input id="nome" maxlength="14" value="${esc(me.name)}" autocomplete="given-name" style="margin-top:8px"></label><button class="main" style="flex:1">Scegli le cartelle</button></form>`;
  else if (!S) h = `<h1>Ciao ${esc(me.name)}</h1><p>Mi collego al tabellone ${esc(code)}</p>`;
  else if (S.phase === 'lobby') {
    const poor = fic(S) && bal(S, me.id) < S.pot.price * (1 + Object.values(pend).filter(p => p.op === 'take').length), full = poor || my.length + Object.values(pend).filter(p => p.op === 'take').length >= MAX;
    h = `<div class="row"><h1 style="flex:1">Ciao ${esc(me.name)}</h1><button data-a="nome">Cambia nome</button></div>
<p>${my.length ? `Hai ${pl(my.length, 'cartella', 'cartelle')}${!fic(S) && S.pot.total == null && S.pot.price ? `, ${eur(my.length * S.pot.price)}` : ''}. ${poor && my.length < MAX ? 'Non hai fiche per un\'altra: chiedile a chi tiene il tabellone.' : full ? 'Sei al massimo: aspetta che si cominci.' : `Puoi prenderne ancora ${MAX - my.length}.`}` : poor ? 'Non hai abbastanza fiche: chiedile a chi tiene il tabellone.' : `Tocca un numero per vedere la cartella, poi prendila. Massimo quattro${fic(S) && S.pot.price ? `, ${eur(S.pot.price)} l'una` : ''}.`}</p>
${purse()}
${S.cond === me.id ? `<button class="main" data-a="go" ${taken(S).length || S.lr ? '' : 'disabled'}>${S.lr ? 'Via!' : 'Inizia la tombola'}</button>` : ''}
${my.map(c => cardHTML(c, { head: `<button data-d="${c}">${pend[c] ? 'Attendi' : 'Restituisci'}</button>` })).join('')}
${my.length ? `<div><h2 style="margin-bottom:10px">Come segni i numeri</h2>${optHTML()}</div>` : ''}
${full ? '' : '<button data-a="caso">Prendine una a caso</button>'}
<div class="hund">${CARDS.map((_, i) => { const n = i + 1, w = S.own[n]; return `<button data-n="${n}" class="${w === me.id || n === look ? 'mine' : w ? 't' : ''} ${pend[n] ? 'wait' : ''}" ${w || full ? 'disabled style="opacity:1"' : ''}>${n}</button>`; }).join('')}</div>
${look && !full ? `<div id="prev" class="card">${cardHTML(look).replace('class="card"', '')}<div class="row"><button class="no" data-a="no">Guardane un'altra</button><button class="main" data-t="${look}">Prendi la ${look}</button></div></div>` : ''}`;
  } else {
    const F = S.fake, g = F ? [F.n] : S.grp, n = g.at(-1), R = calc(S), rows = {}, p = cur(S); let best = 9;
    R.wins.forEach((x, i) => x.w.forEach(y => { (rows[y.c] ??= new Set()); if (i < 4) rows[y.c].add(y.r); else [0, 1, 2].forEach(r => rows[y.c].add(r)); }));
    for (const c of my) best = Math.min(best, R.pi < 4 ? R.pi + 2 - Math.max(...R.hit[c]) : 15 - R.hit[c].reduce((a, b) => a + b) || 9);
    h = `<div id="now"><div class="bigs k${g.length}">${(g.length ? g : ['']).map(x => `<span class="big ${F?.no ? 'oops' : ''}">${x}</span>`).join('')}</div><div><p>${S.lr && n ? S.dir ? `<span class="pdir ${S.dir}">${dirHTML(S)}</span>` : 'Da che parte?' : F?.no ? esc(F.no) : g.length > 1 ? 'Tutti insieme!' : n ? esc(phrase(n, S.voce) || 'Ultimo numero') : 'Si parte!'}</p><div class="last">${S.drawn.slice(0, F ? undefined : -g.length || undefined).slice(-5).reverse().map(x => `<b>${x}</b>`).join('')}</div></div></div>
${S.cond === me.id && S.phase === 'play' ? `<div id="cmd"><button class="main" data-a="draw">Estrai</button><button data-a="auto">${S.auto ? 'Pausa' : 'Automatica'}</button></div>` : ''}
${S.phase === 'end' ? `<div><h2 style="margin-bottom:8px">Tombola finita</h2>${totHTML(S)}</div>` : ''}
${!my.length && S.lr ? '<p>Segui la direzione: pari a destra, dispari a sinistra.</p>' : !my.length ? '<p>Questa partita è già cominciata. Potrai prendere le cartelle alla prossima.</p>' : S.phase === 'play' && !byHand() && best === 1 ? `<p style="font-weight:600;color:var(--gold)">Ti manca un numero per ${['l\'ambo', 'il terno', 'la quaterna', 'la cinquina', 'la tombola', 'il tombolino'][R.pi]}!</p>` : ''}
<div class="rx">${RX.map((x, i) => `<button data-x="${i}">${x[0]}</button>`).join('')}</div>
${my.map(c => cardHTML(c, { play: 1, win: rows[c] })).join('')}
${purse()}
${my.length ? optHTML() : ''}
<ul class="prz">${przHTML(R, S)}</ul>
${S.drawn.length ? `<div><h2>Usciti finora: ${S.drawn.length}</h2><p class="out">${[...S.drawn].sort((a, b) => a - b).join('  ')}</p></div>` : ''}
${my.length && byHand() && S.phase === 'play' && p < 6 ? `<button id="call" class="main" data-a="call" ${n && !F && !S.wins[p]?.w.some(y => S.own[y.c] === me.id) ? '' : 'disabled'}>${PZ[p]}!</button>` : ''}`;
  }
  old = now; if (h === last) return; last = h; P.innerHTML = h; if (edit || !me.name) $('nome').focus();
}
$('phone').onsubmit = e => { e.preventDefault(); const v = $('nome').value.trim(); if (!v) return; me.name = v.slice(0, 14); LS.set('io', me); edit = false; hello(); phone(); };
$('phone').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.h) { const a = d.h === '1'; if (a && !byHand() && S.phase !== 'lobby') { const dr = new Set(S.drawn); for (const c of mine()) marks[c] = CARDS[c - 1].filter(n => dr.has(n)); LS.set('segni', { code, r: S.round, marks }); } LS.set('mano2', a); hello(); phone(); }
  else if (d.y) { LS.set('stile', d.y); phone(); }
  else if (d.n) { look = +d.n; phone(); } else if (d.t) ask('take', +d.t); else if (d.d) pend[d.d] || ask('drop', +d.d);
  else if (d.m && S.phase === 'play' && byHand()) {
    const [c, n] = d.m.split(',').map(Number); if (!S.own[c]) return; if (!S.drawn.includes(n)) return toast(S.fake?.n === n ? `Aspetta, sul ${n} ci sta ripensando` : `Il ${n} non è ancora uscito`);
    const a = marks[c] ??= []; a.includes(n) ? a.splice(a.indexOf(n), 1) : a.push(n); LS.set('segni', { code, r: S.round, marks }); phone();
  } else if (d.a === 'nome') { edit = true; phone(); } else if (d.a === 'no') { look = 0; phone(); }
  else if (d.a === 'caso') { const f = CARDS.map((_, i) => i + 1).filter(n => !S.own[n] && !pend[n]); if (f.length) { look = f[Math.random() * f.length | 0]; phone(); } else toast('Le cartelle sono finite'); }
  else if (d.a === 'call') { b.disabled = true; setTimeout(() => { b.disabled = false; last = ''; phone(); }, 2600); req({ op: 'call' }); }
  else if (d.x) { document.querySelectorAll('.rx button').forEach(z => z.disabled = true); setTimeout(() => { last = ''; phone(); }, 1600); req({ op: 'rx', n: +d.x }); }
  else if (d.a === 'go') req({ op: 'go' }); else if (d.a === 'draw') { b.disabled = true; setTimeout(() => b.disabled = false, 1300); req({ op: 'draw' }); } else if (d.a === 'auto') req({ op: 'auto', on: !S.auto });
};
const markLoad = setInterval(() => { if (!S || host) return; clearInterval(markLoad); const m = LS.get('segni', null); if (m && m.code === code && m.r === S.round) { marks = { ...m.marks, ...marks }; phone(); } }, 300);
let rnd = 0; setInterval(() => { if (S && !host && S.round !== rnd) { if (rnd) { marks = {}; phone(); } rnd = S.round; } }, 400);

// ---------- ghirlanda ----------
{
  let p = '', l = ''; const y = x => 8 + 34 * Math.abs(Math.sin(x * Math.PI / 400));
  for (let x = -10; x < 1610; x += 3) for (const s of [-1, 1]) { const a = s * (.7 + (x * 7 % 11) / 14), q = 11 + x * 13 % 7; p += `M${x} ${y(x).toFixed(1)}l${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }
  const c = ['#ffc93c', '#fff8ee', '#ff5fb4', '#ffc93c', '#ff7a45'];
  for (let i = 0, x = 30; x < 1600; x += 57, i++) l += `<circle cx="${x}" cy="${(y(x) + 10).toFixed(1)}" r="7" fill="${c[i % 5]}"/>`;
  $('fir').innerHTML = `<path d="${p}" stroke="#0f6b45" stroke-width="2.6" stroke-linecap="round"/>${l}`;
}
$('join').onsubmit = e => { e.preventDefault(); const c = $('code').value.trim(); if (c.replace(/[^A-Za-z0-9]/g, '').length === CODE) openPhone(c); else toast('Il codice ha 7 caratteri: è sotto il QR del tabellone'); };
const t = new URLSearchParams(location.search).get('t');
if (t) openPhone(t); else { show('home'); const b = LS.get('banco', null); if (b && Date.now() - b.at < 432e5) { $('res').hidden = false; $('res').textContent = `Riprendi la tombola ${b.code}`; } }
if (window.TEST) window.T = { send, safe, prizes, suspense, cur, qual, get clips() { return clips; }, bal, netOf, calc, split, CARDS, NAP, ROM, napNum, spoken, get S() { return S; } };
}
