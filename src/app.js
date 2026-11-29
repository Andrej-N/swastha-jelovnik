(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { Pen } = PenLib, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mix = (a, b, t) => a + (b - a) * t, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = t => { t = cl(t); return t * t * t * (t * (t * 6 - 15) + 10); };

/* ---------- podaci (ovde se menja jelovnik) ---------- */
const D = {
  rizoto:   { w: 'rižoto',   n: 'Rižoto sa tikvicama', d: 'Kremast, sa hrskavo pečenim kockicama tikvice i mladim biljem.', t: 'bez mesa', c: 'glavno', i: 'rizoto' },
  losos:    { w: 'losos',    n: 'Losos i špargle', d: 'Pečen file, zelene špargle i umak u posebnoj posudi.', t: 'riba', c: 'glavno', i: 'losos' },
  nar:      { w: 'salata',   n: 'Salata sa narom', d: 'Zelena salata, paprika u tri boje i zrna nara.', t: 'bez mesa', c: 'salata', i: 'nar' },
  smoothie: { w: 'smoothie', n: 'Zeleni smoothie', d: 'U bočici, hladan, uz ručak ili za pauzu.', t: 'bez mesa', c: 'napitak', i: 'smoothie' },
  avokado:  { w: 'avokado',  n: 'Salata sa avokadom', d: 'Avokado, čeri paradajz, lešnik i naš preliv u bočici.', t: 'bez mesa', c: 'salata', i: 'avokado' },
  potaz:    { w: 'potaž',    n: 'Potaž sa semenkama', d: 'Gladak i topao, sa semenkama bundeve i vlascem.', t: 'bez mesa', c: 'potaz', i: 'potaz' },
  meso:     { w: 'meso',  n: 'Meso, mladi krompir i spanać', d: 'Sa listićima tvrdog sira i pečenim krompirićima.', t: 'meso', c: 'glavno', i: 'meso' },
  tunj:     { n: 'Tunjevina sa susamom', d: 'Zapečena, na zelenom umaku, sa belim i crnim susamom.', t: 'riba', c: 'glavno', i: 'tunj' },
  potaz2:   { n: 'Potaž sa mikrobiljem', d: 'Za poneti, sa mladim listićima i crnim biberom.', t: 'bez mesa', c: 'potaz', i: 'potaz2' },
  sarg:     { n: 'Šargarepa, cvekla i tikvice', d: 'Sitno rezano povrće sa pečurkama.', t: 'bez mesa', c: 'salata', i: 'sargarepa' },
  ceri:     { n: 'Pečeni čeri paradajz', d: 'Crveni i žuti, polako pečen sa majčinom dušicom.', t: 'bez mesa', c: 'salata', i: 'ceri' },
};
/* ---------- jelovnik nedelje (menja se svake nedelje) ----------
   oznake: p = posno, v = vegetarijansko, m = meso, r = riba, rp = riba i posno */
const WEEK_DATES = '30. novembar – 4. decembar';
const GROUPS = [['s', 'Supa i potaž'], ['g', 'Glavno jelo'], ['v', 'Prilog'], ['l', 'Salata']];
const WEEK = [
  { d: 'Pon', dt: '30.11.', full: 'Ponedeljak', m: {
    s: [['Potaž od graška', 'Gladak potaž od zelenog graška.', 'p'], ['Krem supa od pečuraka', 'Kremasta supa od pečuraka, posna.', 'p']],
    g: [['Zapečeni pileći file sa mocarelom', 'Pileći file zapečen u rerni pod mocarelom.', 'm'], ['Rižoto sa povrćem', 'Kremast rižoto sa sezonskim povrćem.', 'p']],
    v: [['Zapečene njoke sa parmezanom', 'Njoke iz rerne sa koricom od parmezana.', 'v'], ['Pire od batata', 'Gladak pire od slatkog krompira.', 'p']],
    l: [['Paradajz sa sirom', 'Paradajz i beli sir.', 'v'], ['Crveni kupus sa jabukom', 'Sitno sečen crveni kupus sa jabukom.', 'p']] } },
  { d: 'Uto', dt: '1.12.', full: 'Utorak', m: {
    s: [['Potaž od cvekle sa indijskim orahom', 'Potaž od cvekle, zaokružen indijskim orahom.', 'p'], ['Pileća supa sa flekicama', 'Bistra pileća supa sa flekicama.', 'm']],
    g: [['Dimljena butkica', 'Dimljena butkica, polako pečena.', 'm'], ['Rolat od mlevenog mesa sa jajima', 'Rolat od mlevenog mesa sa kuvanim jajima u sredini.', 'm'], ['Prepečeni hleb sa kremastim pečurkama i poširanim jajetom', 'Hrskav hleb, kremaste pečurke i poširano jaje.', 'v'], ['Sicilijanska caponata', 'Patlidžan, paprika i paradajz, na sicilijanski način.', 'p']],
    v: [['Pire krompir', 'Klasičan, gladak pire.', 'v'], ['Kaserol sa brokolijem', 'Brokoli zapečen u kremastom sosu.', 'v'], ['Pirinač', 'Kuvani pirinač.', 'p']],
    l: [['Coleslaw', 'Kupus i šargarepa u kremastom prelivu.', 'v'], ['Cvekla sa fetom i orasima', 'Cvekla, feta sir i orasi.', 'v'], ['Cvekla sa orasima', 'Cvekla i orasi, posna verzija.', 'p']] } },
  { d: 'Sre', dt: '2.12.', full: 'Sreda', m: {
    s: [['Potaž od brokolija sa čedarom', 'Potaž od brokolija sa čedar sirom.', 'v'], ['Potaž od praziluka i krompira', 'Blag potaž od praziluka i krompira.', 'p']],
    g: [['Juneći gulaš sa testeninom', 'Junetina u gustom sosu, uz testeninu.', 'm'], ['Pileća krilca u rerni', 'Pileća krilca pečena u rerni.', 'm'], ['Riblji gulaš sa testeninom', 'Riblji gulaš uz testeninu, posna verzija.', 'rp']],
    v: [['Krompir u rerni', 'Pečeni krompir iz rerne.', 'p'], ['Grilovano povrće', 'Sezonsko povrće sa grila.', 'p']],
    l: [['Kus kus salata', 'Kus kus sa svežim povrćem.', 'p'], ['Pečena paprika', 'Pečena paprika sa prelivom.', 'p']] } },
  { d: 'Čet', dt: '3.12.', full: 'Četvrtak', m: {
    s: [['Potaž od šargarepe sa đumbirom', 'Potaž od šargarepe sa svežim đumbirom.', 'p'], ['Minestrone', 'Italijanska supa od povrća.', 'p']],
    g: [['Grašak sa laks kareom', 'Varivo od graška sa laks kareom.', 'm'], ['Kapreze orzo pasta sa avokadom', 'Orzo pasta sa paradajzom, bosiljkom i avokadom.', 'p']],
    v: [['Gnječeni pečeni krompir', 'Pečen pa zgnječen krompir, hrskavih ivica.', 'p'], ['Prepečena bundeva sa sočivom, fetom i semenkama', 'Pečena bundeva, sočivo, feta i semenke.', 'v'], ['Prepečena bundeva sa sočivom i semenkama', 'Pečena bundeva, sočivo i semenke, posna verzija.', 'p']],
    l: [['Kupus salata', 'Sveže sečen kupus.', 'p'], ['Kinoa salata', 'Kinoa sa svežim povrćem.', 'p']] } },
  { d: 'Pet', dt: '4.12.', full: 'Petak', m: {
    s: [['Potaž od paradajza', 'Gladak potaž od paradajza.', 'p'], ['Detox supa', 'Lagana supa od povrća.', 'p']],
    g: [['Zapečena pasta sa piletinom', 'Pasta sa piletinom, zapečena u rerni.', 'm'], ['Riblji štapići', 'Pohovani riblji štapići.', 'rp']],
    v: [['Kremasti spanać', 'Spanać u kremastom sosu.', 'v'], ['Palačinke od pire krompira', 'Male palačinke od pire krompira, zlatne sa obe strane.', 'v'], ['Pomfrit', 'Pržen krompir.', 'p']],
    l: [['Krompir salata', 'Krompir salata, posna.', 'p'], ['Mix zelenih sa zrnevljem', 'Mešana zelena salata sa zrnevljem.', 'p']] } },
];
const TAG = { p: 'posno', v: 'vegetarijansko', m: 'meso', r: 'riba', rp: 'riba, posno' };
const DISH = {}; // kljuc 'd1-g-0' -> { i, n, d, t }
WEEK.forEach((w, i) => GROUPS.forEach(([g]) => w.m[g].forEach(([n, d, t], j) => { DISH[`d${i}-${g}-${j}`] = { i, g, n, d, t }; })));

/* ---------- izbor ---------- */
const label = k => k === 'event' ? 'Meni za događaj' : DISH[k] && `${WEEK[DISH[k].i].d} ${WEEK[DISH[k].i].dt} · ${DISH[k].n}`;
let sel = new Set(), ppl = 10, note = '';
try { const s = JSON.parse(localStorage.getItem('sw-izbor-' + WEEK[0].dt) || 'null'); if (s) { sel = new Set(s.sel.filter(label)); ppl = s.ppl || 10; note = s.note || ''; } } catch (e) {}
const toggle = k => { sel.has(k) ? sel.delete(k) : sel.add(k); sync(); };
const order = () => [...sel].sort((a, b) => (a === 'event') - (b === 'event') || Object.keys(DISH).indexOf(a) - Object.keys(DISH).indexOf(b));
const message = () => 'Dobar dan, poručujemo za nedelju ' + WEEK_DATES + ':\n' + order().map(k => '- ' + label(k)).join('\n') + '\nBroj osoba: ' + ppl + (note.trim() ? '\nNapomena: ' + note.trim() : '');
const wordN = n => n + (n % 10 === 1 && n % 100 !== 11 ? ' stavka' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? ' stavke' : ' stavki');
function sync() {
  $$('[data-k]').forEach(b => { const on = sel.has(b.dataset.k); b.setAttribute('aria-pressed', on); const t = $('.t', b); if (t) t.textContent = on ? (b.dataset.on || 'Dodato') : (b.dataset.off || 'Dodaj'); });
  $('#bar').classList.toggle('on', sel.size > 0); $('#count').textContent = wordN(sel.size); $('#ppl').textContent = ppl;
  $('#picked').replaceChildren(...order().map(k => { const li = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button'); s.textContent = label(k); b.textContent = 'Ukloni'; b.onclick = () => { toggle(k); if (!sel.size) $('#sheet').close(); }; li.append(s, b); return li; }));
  $('#wa').href = 'https://wa.me/38163662827?text=' + encodeURIComponent(message());
  try { localStorage.setItem('sw-izbor-' + WEEK[0].dt, JSON.stringify({ sel: [...sel], ppl, note })); } catch (e) {}
}
document.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) toggle(b.dataset.k); });

/* ---------- rukopis ---------- */
function paint(cv, L, head, color) {
  const { line, thin, thick } = L, r = Math.min(3, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
  const c = cv.getContext('2d'); c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); c.strokeStyle = c.fillStyle = color; c.lineCap = c.lineJoin = 'round';
  const P = line.pts;
  for (let i = 1; i < P.length && P[i - 1].l < head; i++) { const a = P[i - 1], b = P[i], t = Math.min(1, (head - a.l) / (b.l - a.l || 1)); c.lineWidth = thin + thick * b.w; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(mix(a.x, b.x, t), mix(a.y, b.y, t)); c.stroke(); }
  for (const e of line.extras) {
    const p = cl((head - e.at - 14) / 90); if (p <= 0) continue;
    if (e.pts.length === 1) { c.beginPath(); c.arc(e.pts[0].x, e.pts[0].y, (thin + thick) * .62 * p, 0, 7); c.fill(); continue; }
    c.lineWidth = thin + thick * .28; let tot = 0, acc = 0; const S = e.pts.slice(1).map((b, i) => { const l = Math.hypot(b.x - e.pts[i].x, b.y - e.pts[i].y); tot += l; return l; }); c.beginPath();
    S.forEach((l, i) => { const a = e.pts[i], b = e.pts[i + 1], s = Math.min(1, (p * tot - acc) / l); if (s > 0) { c.moveTo(a.x, a.y); c.lineTo(mix(a.x, b.x, s), mix(a.y, b.y, s)); } acc += l; }); c.stroke();
  }
}
/* linija ulazi sa ivice ekrana, ispise rec i izadje na drugu stranu */
function wordLine(cv, word, left, max, cap) {
  const w = cv.clientWidth, h = cv.clientHeight, u = Pen.width(word, 100) + 70, s = Math.min(cap, h * .285, (max / u) * 100);
  const x = left + s * .12, y = h * .5 + s * .62, p = new Pen(), e = x + Pen.width(word, s);
  p.via([[-30, y - s * 1.7], [x * .3, y - s * 1.5], [Math.max(6, x - s * .55), y - s * .5], [x - s * .2, y + s * .02]]);
  p.word(word, x, y, s);
  p.via(e > w - s * 1.6 ? [[w + 30, y - s * .55]] : [[mix(e, w, .34), y - s * .52], [mix(e, w, .7), y + s * .06], [w + 30, y - s * .5]]);
  return { line: p.build(), thin: Math.max(1.3, s * .03), thick: s * .098 };
}
function play(cv, color, ms) {
  cancelAnimationFrame(cv._r); const L = cv._L; if (calm) return paint(cv, L, 1e9, color);
  const t0 = performance.now(), step = n => { const t = cl((n - t0) / ms), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; paint(cv, L, L.line.len * e + (t === 1 ? 400 : 0), color); if (t < 1) cv._r = requestAnimationFrame(step); };
  step(t0);
}
const GREEN = '#2d4a22', CREAM = '#fdfcf8', gutter = () => Math.max(24, (innerWidth - 1120) / 2 + 24);
const heads = $$('canvas[data-word]');
function layHeads() { heads.forEach(cv => { cv._L = wordLine(cv, cv.dataset.word, gutter(), Math.min(innerWidth, 1120) - 48, +cv.dataset.cap || 76); paint(cv, cv._L, 1e9, GREEN); }); }
const seen = new WeakSet(), io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !seen.has(e.target)) { seen.add(e.target); play(e.target, GREEN, 1900); } }), { threshold: .55 });
heads.forEach(h => io.observe(h));

/* ---------- sto: kamera i linija ---------- */
const el = (cx, cy, rx, ry, a0) => Array.from({ length: 13 }, (_, i) => { const a = (a0 + i * 30) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
const STOPS = [
  { k: 'rizoto', c: [514, 322], w: 500, o: el(514, 322, 236, 207, 190), in: [[120, -60], [60, 120], [190, 260]] },
  { k: 'losos', c: [790, 718], w: 410, o: [[612, 600], [642, 543], [790, 539], [944, 547], [975, 600], [977, 720], [969, 850], [930, 892], [780, 894], [640, 888], [603, 842], [601, 720], [612, 598]], in: [[300, 520], [400, 620], [530, 640]] },
  { k: 'nar', c: [1121, 768], w: 300, o: el(1121, 768, 119, 120, 200), in: [[640, 470], [860, 480], [990, 600]] },
  { k: 'smoothie', c: [1366, 806], w: 330, o: [[1262, 830], [1300, 775], [1345, 712], [1388, 698], [1402, 676], [1440, 670], [1477, 694], [1472, 738], [1462, 770], [1456, 830], [1402, 922], [1360, 940], [1300, 918], [1252, 882], [1262, 828]], in: [[1100, 930], [1180, 960], [1230, 900]] },
  { k: 'avokado', c: [1684, 918], w: 430, o: [[1489, 870], [1490, 790], [1502, 745], [1542, 725], [1700, 737], [1822, 747], [1864, 782], [1870, 920], [1876, 1060], [1850, 1102], [1700, 1110], [1560, 1087], [1505, 1057], [1488, 1005], [1489, 868]], in: [[1300, 990], [1400, 1030], [1470, 960]] },
  { k: 'potaz', c: [1477, 525], w: 370, o: el(1477, 525, 158, 143, 60), in: [[1560, 700], [1600, 690]] },
  { k: 'meso', c: [1441, 187], w: 450, o: [[1336, 332], [1290, 250], [1244, 165], [1238, 124], [1262, 97], [1450, 17], [1500, 13], [1536, 40], [1641, 200], [1647, 245], [1602, 286], [1420, 359], [1370, 361], [1334, 330]], in: [[1290, 560], [1250, 440]] },
];
const N = STOPS.length, pen = new Pen();
STOPS.forEach((s, i) => { pen.via(s.in); pen.mark('a' + i); pen.via(s.o); pen.mark('b' + i); });
pen.via([[1500, 330], [1760, 260], [1960, 120]]);
const tl = pen.build(), M = tl.marks;
/* Sto se crta u canvas velicine ekrana: slika i linija u jednom potezu, bez ponovnog iscrtavanja ogromnog sloja.
   (Ranije je SVG linija bila u istom sloju kao slika od 4096 px, pa je svaki pomeraj linije presnimavao celu sliku.) */
const scv = $('#stageCv'), sc = scv.getContext('2d', { alpha: false });
let pic = null, picHalf = null, seg = [0, 0];
const im = new Image(); im.decoding = 'async'; im.src = 'img/sto.jpg';
const ready = () => { pic = im; frame(); if (window.createImageBitmap) createImageBitmap(im, { resizeWidth: 2048, resizeHeight: 1341, resizeQuality: 'high' }).then(b => { picHalf = b; frame(); }).catch(() => {}); };
im.decode ? im.decode().then(ready, () => { im.complete ? ready() : (im.onload = ready); }) : (im.onload = ready);
const slice = (a, b) => { seg = [a, b]; };
function draw(x, y, k) {
  const w = scv.clientWidth, h = scv.clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (scv.width !== Math.round(w * r) || scv.height !== Math.round(h * r)) { scv.width = Math.round(w * r); scv.height = Math.round(h * r); }
  sc.setTransform(1, 0, 0, 1, 0, 0); sc.fillStyle = '#82887f'; sc.fillRect(0, 0, scv.width, scv.height);
  sc.setTransform(r * k, 0, 0, r * k, r * x, r * y); sc.imageSmoothingEnabled = true; sc.imageSmoothingQuality = 'high';
  const src = picHalf && r * k * 4096 / 1900 < .62 ? picHalf : pic; if (src) sc.drawImage(src, 0, 0, 1900, 1244);
  const gr = sc.createLinearGradient(0, 1154, 0, 2344); gr.addColorStop(0, 'rgba(74,77,73,0)'); gr.addColorStop(.076, '#4a4d49'); gr.addColorStop(1, '#2b2c29');
  sc.fillStyle = gr; sc.fillRect(-10, 1154, 1920, 1190);
  const P = tl.pts, [a, b] = seg; let on = false; sc.beginPath();
  for (let i = 0; i < P.length; i += 2) { const p = P[i]; if (p.l < a) continue; if (p.l > b) break; on ? sc.lineTo(p.x, p.y) : sc.moveTo(p.x, p.y); on = true; }
  sc.strokeStyle = '#fdfcf8'; sc.lineWidth = 2.6 / k; sc.lineCap = sc.lineJoin = 'round'; sc.stroke();
}
const sec = $('#sto'), pin = $('.pin'), cap = $('#capInk'); let cur = -1;
const VH = () => pin.clientHeight, STEP = .85;
const focus = () => { const W = innerWidth, H = VH(), wide = W >= 900; return { W, H, wide, fx: W * (wide ? .68 : .5), fy: H * (wide ? .52 : .31), cover: Math.max(W / 1900, H / 1244) * 1.01 }; };
function frame() {
  const F = focus(), { W, H, wide, fx, fy, cover } = F, top = sec.getBoundingClientRect().top;
  const p = cl(-top / (H * STEP), -.6, N), q = cl(p - .12, 0, N - 1), i = Math.min(N - 2, Math.floor(q)), f = sm((q - i - .3) / .6);
  const zoom = s => Math.max(cover, wide ? Math.min(W * .4, H * .72) / s.w : Math.min(W * .82, H * .4) / s.w);
  const a = STOPS[i], b = STOPS[i + 1], k = Math.max(cover, mix(zoom(a), zoom(b), f) * (1 - Math.sin(Math.PI * f) * .1));
  const cx = mix(a.c[0], b.c[0], f), cy = mix(a.c[1], b.c[1], f), x = cl(fx - cx * k, W - 1900 * k, 0), y = cl(fy - cy * k, wide ? H - 1244 * k : H * .56 - 1244 * k, 0);
  // linija stigne do posude pre kamere i zatvori je dok ste na njoj
  const g = cl(p + .55, 0, N - .001), j = Math.floor(g), t = g - j, from = j ? M['b' + (j - 1)] : 0;
  let head = t < .3 ? mix(from, M['a' + j], t / .3) : mix(M['a' + j], M['b' + j], sm((t - .3) / .62));
  if (p < -.2) head = Math.max(head, M.b0); // prvo jelo je ocrtano i pre skrola
  if (p > N - .45) head = mix(M['b' + (N - 1)], tl.len, sm((p - N + .45) / .4));
  slice(j > 1 ? mix(M['b' + (j - 2)], M['a' + (j - 1)], cl(t / .5)) : 0, Math.max(head, p < .4 ? M.b0 : 0));
  if (top < H && top > -sec.offsetHeight) draw(x, y, k); // van ekrana ne crtamo
  const n = cl(Math.round(q - .1), 0, N - 1); if (n !== cur) setCap(n);
  const on = top < 40 && top > -sec.offsetHeight + 60; $('#top').classList.toggle('on-photo', on); $('#top').classList.toggle('solid', !on && scrollY > 60);
}
function setCap(n) {
  cur = n; const s = STOPS[n], d = D[s.k], wide = innerWidth >= 900;
  $('#capName').textContent = d.n; $('#capDesc').textContent = d.d; $('#capTag').textContent = d.t;
  $$('#dots button').forEach((x, i) => x.setAttribute('aria-current', i === n));
  cap._L = wordLine(cap, d.w, wide ? Math.max(24, innerWidth * .05) : 24, cap.clientWidth - (wide ? 110 : 60), wide ? 92 : 58); play(cap, CREAM, 1150);
}
$('#dots').append(...STOPS.map((s, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', D[s.k].n); b.append(document.createElement('i')); b.onclick = () => scrollTo({ top: sec.offsetTop + (i + .2) * VH() * STEP, behavior: calm ? 'auto' : 'smooth' }); return b; }));
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; frame(); }); }, { passive: true });
let lw = 0;
function relay() { sec.style.height = VH() * (N * STEP + 1) + 'px'; if (innerWidth !== lw) { lw = innerWidth; layHeads(); if (cur >= 0) { const c = cur; cur = -1; setCap(c); } } frame(); }
addEventListener('resize', relay);

/* ---------- nedelja ---------- */
/* dani (Pon–Pet + cela nedelja) i filter (posno, vege, riba, meso) rade zajedno */
const FL = [['Sve', () => 1], ['Posno', t => t === 'p' || t === 'rp'], ['Vegetarijansko', t => t === 'p' || t === 'v'], ['Riba', t => t[0] === 'r'], ['Meso', t => t === 'm']];
const NOUN = ['', 'posnih jela', 'vegetarijanskih jela', 'jela sa ribom', 'jela sa mesom'];
const ALL = WEEK.length;
const today = (() => { const t = new Date(), k = t.getDate() + '.' + (t.getMonth() + 1) + '.'; const i = WEEK.findIndex(w => w.dt === k); return i < 0 ? 0 : i; })();
let day = today, fi = 0;
const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
function row(k) {
  const x = DISH[k], a = mk('article', 'dish noimg'), t = mk('div'), p = mk('p', null, x.d + ' '), b = mk('button', 'add');
  p.append(mk('em', 't-' + x.t, TAG[x.t])); t.append(mk('h3', null, x.n), p);
  b.dataset.k = k; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Dodaj: ' + x.n); b.append(mk('span', 'plus'));
  a.append(t, b); return a;
}
function render() {
  $$('#days button').forEach((b, j) => { b.setAttribute('aria-selected', j === day); b.tabIndex = j === day ? 0 : -1; });
  $$('#chips button').forEach((b, j) => b.setAttribute('aria-pressed', j === fi));
  const f = FL[fi][1], out = [];
  (day === ALL ? WEEK.map((_, i) => i) : [day]).forEach(i => {
    const blocks = GROUPS.map(([g, gl]) => {
      const ks = WEEK[i].m[g].map((x, j) => [x, `d${i}-${g}-${j}`]).filter(([x]) => f(x[2])).map(([, k]) => k);
      if (!ks.length) return null; const s = mk('div', 'grp'); s.append(mk('h4', null, gl), ...ks.map(row)); return s;
    }).filter(Boolean);
    if (!blocks.length) { if (day !== ALL) out.push(mk('p', 'empty', `Za ${WEEK[i].full.toLowerCase()} nema ${NOUN[fi]}. Pogledajte celu nedelju.`)); return; }
    const box = mk('section', 'dayblock'); if (day === ALL) box.append(mk('h3', 'dayh', `${WEEK[i].full}, ${WEEK[i].dt}`)); box.append(...blocks); out.push(box);
  });
  if (!out.length) out.push(mk('p', 'empty', 'Ove nedelje nema takvih jela.'));
  $('#menu').replaceChildren(...out); sync();
}
$('#days').append(...[...WEEK, { d: 'Sve', dt: 'nedelja' }].map((w, i) => { const b = mk('button'); b.id = 'dan' + i; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'menu'); b.append(w.d, mk('span', null, w.dt)); b.onclick = () => { day = i; render(); }; return b; }));
$('#days').addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { day = (day + d + ALL + 1) % (ALL + 1); render(); $('#dan' + day).focus(); } });
$('#chips').append(...FL.map((f, i) => { const b = mk('button', null, f[0]); b.onclick = () => { fi = i; render(); }; return b; }));
$('.hero .date').textContent = WEEK_DATES;

/* ---------- upit ---------- */
Object.assign($('#evAdd').dataset, { k: 'event', off: 'Tražim meni za događaj', on: 'Dodato u upit' });
$('#openSheet').onclick = () => { $('#sheet').showModal(); const cv = $('#sheetInk'); cv._L = wordLine(cv, 'vaš izbor', 24, cv.clientWidth - 90, 54); play(cv, GREEN, 1300); };
$('#closeSheet').onclick = () => $('#sheet').close();
$('#sheet').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
const st = d => { ppl = cl(ppl + d, 1, 999); sync(); };
$('#minus').onclick = () => st(ppl > 20 ? -5 : -1); $('#plusB').onclick = () => st(ppl >= 20 ? 5 : 1);
$('#note').value = note; $('#note').addEventListener('input', e => { note = e.target.value; sync(); });
$('#copy').onclick = async () => { const b = $('#copy'); try { await navigator.clipboard.writeText(message()); b.textContent = 'Poruka je kopirana'; } catch (e) { b.textContent = 'Kopiranje nije dozvoljeno u ovom prikazu'; } setTimeout(() => { b.textContent = 'Kopiraj poruku'; }, 2200); };

/* video za dogadjaje: ucitava se i pusta tek kad je na ekranu, staje kad izadje */
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!calm) v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
$$('.ev video').forEach(v => vio.observe(v));

render(); relay(); sync();
})();
