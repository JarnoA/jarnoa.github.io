// ============================================================================
// SLOPAGANDA (3.12.2026, x:7065 "Slopaganda", Oxfordin vuoden sana 2026)
// Käyttö esitys-data.js:ssä: `slopaganda: true`.
//
// Monty Python -henkinen leikekuva-animaatio. Derrerin suvun mies ja nainen
// (Getty, CC0, kuvat/slopaganda/) seisovat oikealla. Päälaet aukeavat
// saranasta nykien, ylhäältä laskeutuu messinkinen kone, jonka kourassa on
// iso lasi. Lasi kallistuu ja kaataa tahmeaa vihertävää töhnää ensin miehen,
// sitten naisen päähän. Kone vetäytyy, kannet läpsähtävät kiinni ja saumoista
// tihkuu töhnää. Leikekuvat ja kone liikkuvat nykien (12 askelta/s),
// töhnä valuu sulavasti. Ihmiset kuvina, kone ja töhnä koodilla.
// Tekstin alla (z 4).
// ============================================================================
(function(){
'use strict';

// Kuvien mitat ja leikkauskohdat kuvan omina pikseleinä (mitattu 3.12.2026)
const HAHMOT = [
  { nimi:'nainen', src:'kuvat/slopaganda/nainen.png', iw:1118, ih:1291, fx:.83,
    leikkaus:215, vasen:390, oikea:780, sarana:+1, ontto:585, rx:175, ry:28 },
  { nimi:'mies',   src:'kuvat/slopaganda/mies.png',   iw:1027, ih:1225, fx:.60,
    leikkaus:120, vasen:350, oikea:655, sarana:-1, ontto:502, rx:140, ry:24 },
];
HAHMOT.forEach(h => { h.img = new Image(); h.img.src = h.src; });

// Aikataulu sekunteina
const AJAT = {
  kansiMies:[.8,1.15], kansiNainen:[1.3,1.65],
  kiskoAlas:[1.8,2.2], varsiAlas:[2.2,2.8],
  kaatoMies:{ kallistus:[2.9,3.5], virta:[3.4,3.75], irtoaa:[6.4,6.9], takaisin:[6.5,7.0], maara:[3.5,6.4] },
  siirto:[7.1,8.0],
  kaatoNainen:{ kallistus:[8.1,8.7], virta:[8.6,8.95], irtoaa:[11.2,11.7], takaisin:[11.3,11.8], maara:[8.7,11.2] },
  varsiYlos:[12.0,12.7], kiskoYlos:[12.7,13.0],
  kiinniMies:[13.2,13.35], kiinniNainen:[13.6,13.75],
};
const KALLISTUS = 1.9;          // kaatokulma radiaaneina (~109°)
const AUKI = 1.95;              // kansien avautumiskulma
const NYKIMINEN = 12;           // leikekuvien askeleet sekunnissa

const MUSTE = '#20160a';
const TOHNA = '#7d8b2e', TOHNA_TUMMA = '#3f4814', TOHNA_VAALEA = '#c9d46e';

const cv = document.createElement('canvas');
cv.id = 'slopaganda';
cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;opacity:0;transition:opacity .6s ease;';
const ctx = cv.getContext('2d');
document.addEventListener('DOMContentLoaded', () => document.body.appendChild(cv));

let W = 0, H = 0, DPR = 1;
function koko(){
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR);
}
addEventListener('resize', koko); koko();

const rajaa = v => v < 0 ? 0 : v > 1 ? 1 : v;
const vali = (t, [a, b]) => rajaa((t - a) / (b - a));
const porras = (p, n) => p >= 1 ? 1 : Math.floor(p * n) / n;
const pehmea = p => p * p * (3 - 2 * p);
const lerp = (a, b, p) => a + (b - a) * p;
const kierra = (x, y, k) => ({ x: x*Math.cos(k) - y*Math.sin(k), y: x*Math.sin(k) + y*Math.cos(k) });

// ---------- mitoitus ----------
let s = 1, G = 1;
function mitoita(){
  s = Math.min(H * .64 / 1225, W * .30 / 1027);
  G = 1225 * s / 700;
  HAHMOT.forEach(h => {
    h.vas = W * h.fx - h.iw * s / 2;
    h.yla = H - h.ih * s;
    h.sx = ix => h.vas + ix * s;
    h.sy = iy => h.yla + iy * s;
    h.C = { x: h.sx(h.ontto), y: h.sy(h.leikkaus) };
  });
}

// ---------- lasi (G-yksiköissä, napa = lasin keskipiste) ----------
const LASI = [[-60,-95],[50,-95],[68,-108],[58,-82],[52,95],[-52,95]];
const NOKKA = [68,-108];
function lasiMaailmassa(napa, k){
  return LASI.map(([x,y]) => { const r = kierra(x*G, y*G, k); return { x: napa.x + r.x, y: napa.y + r.y }; });
}
function ala(pts){ let a = 0; for (let i=0;i<pts.length;i++){ const p = pts[i], q = pts[(i+1)%pts.length]; a += p.x*q.y - q.x*p.y; } return Math.abs(a) / 2; }
function alaViivanAlla(pts, yl){          // monikulmion osa, jossa y >= yl
  const out = [];
  for (let i=0;i<pts.length;i++){
    const p = pts[i], q = pts[(i+1)%pts.length], pin = p.y >= yl, qin = q.y >= yl;
    if (pin) out.push(p);
    if (pin !== qin){ const u = (yl - p.y) / (q.y - p.y); out.push({ x: p.x + (q.x - p.x)*u, y: yl }); }
  }
  return out.length > 2 ? ala(out) : 0;
}
function pinta(pts, osuus){               // vaakasuora nestepinta, joka täyttää osuuden lasista
  const koko = ala(pts); let a = Math.min(...pts.map(p=>p.y)), b = Math.max(...pts.map(p=>p.y));
  for (let i=0;i<22;i++){ const m = (a+b)/2; if (alaViivanAlla(pts, m) > koko*osuus) a = m; else b = m; }
  return (a+b)/2;
}
function napaKaadolle(C){                 // mihin napa asetetaan, jotta nokka on ontelon yläpuolella
  const r = kierra(NOKKA[0]*G, NOKKA[1]*G, KALLISTUS);
  return { x: C.x - r.x - 8*G, y: C.y - 110*G - r.y };
}

// ---------- messinkiosat (kaiverrustyyli: liukuväri, muste, viivoitus) ----------
function messinki(x0, x1){
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, '#5e4418'); g.addColorStop(.35, '#d9b35a'); g.addColorStop(.6, '#b08a3e'); g.addColorStop(1, '#4a3510');
  return g;
}
function putki(x, y0, y1, w){
  if (y1 <= y0) return;
  ctx.fillStyle = messinki(x - w/2, x + w/2); ctx.fillRect(x - w/2, y0, w, y1 - y0);
  ctx.strokeStyle = MUSTE; ctx.lineWidth = 2*G; ctx.strokeRect(x - w/2, y0, w, y1 - y0);
  ctx.lineWidth = .8*G; ctx.beginPath();
  for (let i=1;i<4;i++){ const xx = x + w/2 - i*w*.09; ctx.moveTo(xx, y0 + 2*G); ctx.lineTo(xx, y1 - 2*G); }
  ctx.stroke();
  ctx.lineWidth = 1.6*G; ctx.beginPath();
  for (let y = y0 + 22*G; y < y1 - 6*G; y += 34*G){ ctx.moveTo(x - w/2, y); ctx.lineTo(x + w/2, y); }
  ctx.stroke();
}
function niitti(x, y, r){
  ctx.fillStyle = '#e8c878'; ctx.strokeStyle = MUSTE; ctx.lineWidth = 1.2*G;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill(); ctx.stroke();
}
function kisko(y){
  const x0 = HAHMOT[1].C.x - 200*G, h = 16*G;
  const g = ctx.createLinearGradient(0, y - h/2, 0, y + h/2);
  g.addColorStop(0, '#e2c06a'); g.addColorStop(.5, '#a07a30'); g.addColorStop(1, '#4a3510');
  ctx.fillStyle = g; ctx.fillRect(x0, y - h/2, W - x0 + 10, h);
  ctx.strokeStyle = MUSTE; ctx.lineWidth = 2*G; ctx.strokeRect(x0, y - h/2, W - x0 + 10, h);
  for (let x = x0 + 30*G; x < W; x += 80*G) niitti(x, y, 3.2*G);
  ctx.beginPath(); ctx.arc(x0, y, h*.75, 0, Math.PI*2); ctx.fillStyle = '#8a6526'; ctx.fill(); ctx.stroke();
}
function vaunu(x, y){
  ctx.strokeStyle = MUSTE; ctx.lineWidth = 2*G;
  [-20, 20].forEach(dx => { ctx.beginPath(); ctx.arc(x + dx*G, y - 10*G, 9*G, 0, Math.PI*2); ctx.fillStyle = '#6b4f1d'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + dx*G - 6*G, y - 10*G); ctx.lineTo(x + dx*G + 6*G, y - 10*G); ctx.stroke(); });
  ctx.fillStyle = messinki(x - 36*G, x + 36*G);
  ctx.fillRect(x - 36*G, y + 6*G, 72*G, 32*G); ctx.strokeRect(x - 36*G, y + 6*G, 72*G, 32*G);
  niitti(x - 29*G, y + 13*G, 2.6*G); niitti(x + 29*G, y + 13*G, 2.6*G); niitti(x - 29*G, y + 31*G, 2.6*G); niitti(x + 29*G, y + 31*G, 2.6*G);
}

// ---------- töhnä ----------
function tohnaPallo(x, y, r){
  ctx.fillStyle = TOHNA_TUMMA; ctx.beginPath(); ctx.arc(x, y, r + 1.6*G, 0, Math.PI*2); ctx.fill();
}
function virta(alku, C, s0, s1, t){
  if (s1 <= s0) return;
  const ohj = { x: alku.x + 22*G, y: alku.y + (C.y - alku.y) * .12 };
  const P = u => ({ x: (1-u)*(1-u)*alku.x + 2*(1-u)*u*ohj.x + u*u*C.x, y: (1-u)*(1-u)*alku.y + 2*(1-u)*u*ohj.y + u*u*C.y });
  const N = 34, pisteet = [];
  for (let i=0;i<=N;i++){ const u = s0 + (s1 - s0) * i / N; const p = P(u);
    p.r = G * (12 - 4*u) * (1 + .2 * Math.sin(u*15 - t*8)); pisteet.push(p); }
  pisteet.forEach(p => tohnaPallo(p.x, p.y, p.r));
  ctx.fillStyle = TOHNA; pisteet.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill(); });
  ctx.fillStyle = 'rgba(214,224,120,.55)';
  pisteet.forEach((p, i) => { if (i % 2) return; ctx.beginPath(); ctx.arc(p.x - p.r*.35, p.y - p.r*.2, p.r*.28, 0, Math.PI*2); ctx.fill(); });
}

let roiskeet = [], kuplat = [], tihkuAika = 0;
function roiske(h){
  const r = h.rx * s;
  roiskeet.push({ h, x: h.C.x + (Math.random()*2 - 1) * r * .35, y: h.C.y - 4*G,
    vx: (Math.random()*2 - 1) * 70*G, vy: -(80 + Math.random()*110)*G,
    r: (3 + Math.random()*3.5)*G, kiinni: false, lasku: h.C.y + (4 + Math.random()*26)*s, ika: 0, nopeus: (5 + Math.random()*10)*G });
}
function tihku(h){
  const x = h.sx(lerp(h.ontto - h.rx*.85, h.ontto + h.rx*.85, Math.random()));
  roiskeet.push({ h, x, y: h.C.y, vx: 0, vy: 0, r: (2.6 + Math.random()*2.6)*G, kiinni: true, lasku: h.C.y, ika: 0, nopeus: (4 + Math.random()*7)*G, tihku: true });
}
function paivitaRoiskeet(dt, dx){
  roiskeet.forEach(p => {
    p.ika += dt;
    if (!p.kiinni){ p.vy += 900*G*dt; p.x += p.vx*dt; p.y += p.vy*dt;
      if (p.vy > 0 && p.y >= p.lasku){ p.kiinni = true; p.y = p.lasku; p.ika = 0; } }
    else p.y += p.nopeus * dt * Math.max(.15, 1 - p.ika / 7);
  });
  roiskeet = roiskeet.filter(p => !(p.kiinni && p.ika > 7));
  if (roiskeet.length > 60) roiskeet.splice(0, roiskeet.length - 60);
  roiskeet.forEach(p => {
    const a = p.kiinni ? Math.min(1, (7 - p.ika) / 1.5) : 1, x = p.x + (dx[p.h.nimi] || 0);
    ctx.globalAlpha = a;
    if (p.kiinni && p.y > p.lasku + 1){
      ctx.strokeStyle = TOHNA_TUMMA; ctx.lineCap = 'round'; ctx.lineWidth = p.r*1.2 + 2*G;
      ctx.beginPath(); ctx.moveTo(x, p.lasku); ctx.lineTo(x, p.y); ctx.stroke();
      ctx.strokeStyle = TOHNA; ctx.lineWidth = p.r*1.2;
      ctx.beginPath(); ctx.moveTo(x, p.lasku); ctx.lineTo(x, p.y); ctx.stroke();
    }
    tohnaPallo(x, p.y, p.r); ctx.fillStyle = TOHNA; ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = 'rgba(214,224,120,.6)'; ctx.beginPath(); ctx.arc(x - p.r*.3, p.y - p.r*.3, p.r*.3, 0, Math.PI*2); ctx.fill();
    ctx.globalAlpha = 1;
  });
}

// ---------- hahmo: vartalo, ontelo, kansi ----------
function piirraHahmo(h, kulma, taytto, dx, t){
  if (!h.img.complete || !h.img.naturalWidth) return;
  const L = h.vas, w = h.iw * s, hh = h.ih * s, cy = h.C.y;
  ctx.save(); ctx.translate(dx, 0);
  // vartalo leikkauksen alapuolelta
  ctx.save(); ctx.beginPath(); ctx.rect(L - 2, cy, w + 4, hh); ctx.clip();
  ctx.drawImage(h.img, L, h.yla, w, hh); ctx.restore();
  // ontelo
  const auki = Math.min(1, Math.abs(kulma) / .7);
  if (auki > .02){
    const rx = h.rx * s, ry = h.ry * s * auki;
    const g = ctx.createRadialGradient(h.C.x, cy + ry*.3, 1, h.C.x, cy, rx);
    g.addColorStop(0, '#120806'); g.addColorStop(1, '#4a2216');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(h.C.x, cy, rx, ry, 0, 0, Math.PI*2); ctx.fill();
    if (taytto > 0){
      const f = pehmea(Math.min(1, taytto));
      const grx = rx * (.45 + .5*f), gry = ry * (.35 + .55*f), gy = cy + ry * (1 - f) * .35;
      ctx.fillStyle = TOHNA; ctx.beginPath(); ctx.ellipse(h.C.x, gy, grx, gry, 0, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = TOHNA_TUMMA; ctx.lineWidth = 1.5*G; ctx.stroke();
      ctx.fillStyle = 'rgba(214,224,120,.5)';
      ctx.beginPath(); ctx.ellipse(h.C.x - grx*.3, gy - gry*.3, grx*.25, gry*.22, 0, 0, Math.PI*2); ctx.fill();
      kuplat.filter(k => k.h === h).forEach(k => {
        const kr = k.r * Math.min(1, k.ika / k.max * 1.3);
        ctx.strokeStyle = TOHNA_VAALEA; ctx.lineWidth = 1.2*G;
        ctx.beginPath(); ctx.arc(h.C.x + k.x*grx, gy + k.y*gry, kr, 0, Math.PI*2); ctx.stroke();
      });
    }
    ctx.strokeStyle = '#c98f6e'; ctx.lineWidth = 3*G; ctx.beginPath(); ctx.ellipse(h.C.x, cy, rx, ry, 0, 0, Math.PI*2); ctx.stroke();
    ctx.strokeStyle = MUSTE; ctx.lineWidth = 1.2*G; ctx.stroke();
  }
  // kansi saranan ympäri
  const hx = h.sx(h.sarana > 0 ? h.oikea : h.vasen);
  ctx.save(); ctx.translate(hx, cy); ctx.rotate(kulma); ctx.translate(-hx, -cy);
  ctx.beginPath(); ctx.rect(L - 2, h.yla - 4, w + 4, cy - h.yla + 4); ctx.clip();
  ctx.drawImage(h.img, L, h.yla, w, hh);
  if (auki > .02){ ctx.strokeStyle = '#7a3a24'; ctx.lineWidth = 4*G; ctx.beginPath(); ctx.moveTo(h.sx(h.vasen), cy - 1); ctx.lineTo(h.sx(h.oikea), cy - 1); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

function kanteenKulma(h, t){
  const [avaa, sulje] = h.nimi === 'mies' ? [AJAT.kansiMies, AJAT.kiinniMies] : [AJAT.kansiNainen, AJAT.kiinniNainen];
  const p = porras(vali(t, avaa), 4) * (1 - porras(vali(t, sulje), 2));
  return h.sarana * AUKI * p;
}
function ravistus(h, t){
  const k = h.nimi === 'mies' ? AJAT.kiinniMies[1] : AJAT.kiinniNainen[1], d = t - k;
  return d > 0 && d < .3 ? Math.sin(d * 70) * 4*G * (1 - d/.3) : 0;
}

// ---------- kone + lasi ----------
function kone(t, maara){
  const M = HAHMOT[1], N = HAHMOT[0];
  const napaM = napaKaadolle(M.C), napaN = napaKaadolle(N.C);
  const nyk = p => porras(p, 8);
  const kiskoY = lerp(-50*G, 34*G, nyk(vali(t, AJAT.kiskoAlas)) * (1 - nyk(vali(t, AJAT.kiskoYlos))));
  if (kiskoY < -40*G) return null;
  const x = lerp(napaM.x, napaN.x, nyk(vali(t, AJAT.siirto)));
  const ylhaalla = kiskoY + 38*G - 120*G;
  const alas = nyk(vali(t, AJAT.varsiAlas)) * (1 - nyk(vali(t, AJAT.varsiYlos)));
  const napa = { x, y: lerp(ylhaalla, lerp(napaM.y, napaN.y, nyk(vali(t, AJAT.siirto))), alas) };
  const kM = AJAT.kaatoMies, kN = AJAT.kaatoNainen;
  const kulma = KALLISTUS * (porras(vali(t, kM.kallistus), 6) * (1 - porras(vali(t, kM.takaisin), 5))
                           + porras(vali(t, kN.kallistus), 6) * (1 - porras(vali(t, kN.takaisin), 5)));

  // varsi lasin takana (lasi on läpinäkyvä)
  kisko(kiskoY);
  const varsiAlku = kiskoY + 38*G;
  putki(x, varsiAlku, Math.min(napa.y, varsiAlku + 70*G), 28*G);
  putki(x, varsiAlku + 60*G, napa.y, 18*G);
  vaunu(x, kiskoY);

  // lasi ja neste
  const pts = lasiMaailmassa(napa, kulma);
  const polku = () => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };
  polku(); ctx.fillStyle = 'rgba(215,232,240,.2)'; ctx.fill();
  if (maara > .005){
    const yl = pinta(pts, .82 * maara);
    ctx.save(); polku(); ctx.clip();
    const g = ctx.createLinearGradient(0, yl, 0, yl + 200*G); g.addColorStop(0, TOHNA); g.addColorStop(1, TOHNA_TUMMA);
    ctx.fillStyle = g; ctx.fillRect(x - 200*G, yl, 400*G, 400*G);
    ctx.strokeStyle = TOHNA_VAALEA; ctx.lineWidth = 2.5*G; ctx.beginPath();
    for (let xx = x - 200*G; xx <= x + 200*G; xx += 6*G) ctx.lineTo(xx, yl + Math.sin(xx*.05/G + t*4) * 1.6*G);
    ctx.stroke(); ctx.restore();
  }
  // asteikko
  ctx.save(); ctx.translate(napa.x, napa.y); ctx.rotate(kulma);
  ctx.strokeStyle = 'rgba(30,30,40,.6)'; ctx.lineWidth = 1.4*G; ctx.beginPath();
  [-60,-30,0,30,60].forEach(y => { ctx.moveTo(-50*G, y*G); ctx.lineTo(-36*G, y*G); });
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 4*G; ctx.beginPath(); ctx.moveTo(-42*G, -80*G); ctx.lineTo(-38*G, 70*G); ctx.stroke();
  ctx.restore();
  polku(); ctx.strokeStyle = 'rgba(20,20,30,.75)'; ctx.lineWidth = 4*G; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.strokeStyle = 'rgba(235,245,255,.9)'; ctx.lineWidth = 1.6*G; ctx.stroke();

  // puristin ja napa
  ctx.save(); ctx.translate(napa.x, napa.y); ctx.rotate(kulma);
  ctx.fillStyle = messinki(-60*G, 60*G); ctx.strokeStyle = MUSTE; ctx.lineWidth = 2*G;
  ctx.fillRect(-62*G, -11*G, 122*G, 22*G); ctx.strokeRect(-62*G, -11*G, 122*G, 22*G);
  niitti(-54*G, 0, 3*G); niitti(52*G, 0, 3*G);
  ctx.restore();
  ctx.fillStyle = messinki(napa.x - 17*G, napa.x + 17*G); ctx.strokeStyle = MUSTE; ctx.lineWidth = 2*G;
  ctx.beginPath(); ctx.arc(napa.x, napa.y, 17*G, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(napa.x, napa.y); ctx.rotate(kulma); ctx.beginPath(); ctx.moveTo(-9*G, 0); ctx.lineTo(9*G, 0); ctx.stroke(); ctx.restore();

  const n = kierra(NOKKA[0]*G, NOKKA[1]*G, kulma);
  return { x: napa.x + n.x, y: napa.y + n.y };
}

// ---------- silmukka ----------
let aktiivinen = false, rafId = 0, alku = 0, edellinen = 0, roiskeAika = 0;
function piirra(t, dt){
  ctx.setTransform(DPR,0,0,DPR,0,0); ctx.clearRect(0,0,W,H);
  mitoita();
  const tq = Math.floor(t * NYKIMINEN) / NYKIMINEN;    // leikekuvien nykivä aika
  const [N, M] = HAHMOT;
  const ppM = pehmea(vali(t, AJAT.kaatoMies.maara)), ppN = pehmea(vali(t, AJAT.kaatoNainen.maara));
  const dx = { mies: ravistus(M, t), nainen: ravistus(N, t) };

  // kuplat ontelossa
  [[M, ppM], [N, ppN]].forEach(([h, f]) => {
    if (f > .2 && Math.random() < dt * 2.5) kuplat.push({ h, x: Math.random()*1.2 - .6, y: Math.random()*.8 - .4, r: (2 + Math.random()*3)*G, ika: 0, max: .5 + Math.random()*.6 });
  });
  kuplat.forEach(k => k.ika += dt); kuplat = kuplat.filter(k => k.ika < k.max);

  piirraHahmo(N, kanteenKulma(N, tq), ppN, dx.nainen, t);
  piirraHahmo(M, kanteenKulma(M, tq), ppM, dx.mies, t);

  // kone ja virrat
  const maara = 1 - .42 * ppM - .5 * ppN;
  const nokka = kone(tq, maara);
  const kM = AJAT.kaatoMies, kN = AJAT.kaatoNainen;
  if (nokka){
    const virtaa = (k, h) => {
      const s1 = pehmea(vali(t, k.virta)), s0 = pehmea(vali(t, k.irtoaa));
      virta(nokka, h.C, s0, s1, t);
      if (s1 >= 1 && s0 < .5){ roiskeAika += dt; if (roiskeAika > .16){ roiskeAika = 0; roiske(h); } }
    };
    virtaa(kM, M); virtaa(kN, N);
  }
  // kansien jälkeen saumoista tihkuu
  if (t > AJAT.kiinniNainen[1] + .3){
    tihkuAika += dt;
    if (tihkuAika > 1.1){ tihkuAika = 0; tihku(Math.random() < .5 ? M : N); }
  }
  paivitaRoiskeet(dt, dx);
}

function silmukka(ms){
  if (!aktiivinen) return;
  const dt = Math.min(.05, (ms - edellinen) / 1000); edellinen = ms;
  const t = (ms - alku) / 1000;
  if (t >= 0) piirra(t, dt);
  rafId = requestAnimationFrame(silmukka);
}

window.naytaSlopaganda = function(p){
  if (!(p && p.slopaganda)) {
    if (!aktiivinen) return;
    aktiivinen = false; cancelAnimationFrame(rafId); cv.style.opacity = 0;
    return;
  }
  koko(); roiskeet = []; kuplat = []; tihkuAika = 0; roiskeAika = 0;
  aktiivinen = true; cv.style.opacity = 1;
  alku = performance.now() + 300; edellinen = performance.now();
  cancelAnimationFrame(rafId); rafId = requestAnimationFrame(silmukka);
};
})();
