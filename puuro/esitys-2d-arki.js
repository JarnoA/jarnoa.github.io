// ============================================================================
// ARKI (Puuro 8.12.2026, x:2050, silta Huoli = välittämistä -> Katso kauempaa).
// Jarno: "ei tekstiä, vain kuvia kuvittamaan ajatuksia: vesipullo, puhelin,
// jonka ruudulle videoita ehdotetaan, tekoälychatti arvaa seuraavan sanan."
// Ajatus (muistiinpanot): Vesi oli yksi kysymys. Et käytä tekoälyä vain
// silloin, kun avaat ChatGPT:n.
//
// Kolme kuvaa tulevat peräkkäin (AJAT) ja jäävät rinnakkain:
//  1. vasemmalla sama vesipullo kuin alussa (esitys-2d-pullo.js, pienempänä)
//  3. oikealla puhelin, jonka syöte vaihtaa videoita itsestään (tiktok-tyyli)
//  2. keskellä chatti: "Vesi on" kirjoittuu, kolme sanaehdotusta ponnahtaa,
//     korostus hyppii ja valitsee "märkää" (sanat Sanakoneesta)
// Teksti moottorin fontilla (Georgia), ei omia reunoja.
// Käyttö esitys-data.js:ssä: `arki: true`.
// ============================================================================
(function(){
'use strict';
// 8.12.2026 (Jarno: "vaihda järjestys"): chatti toiseksi, puhelin viimeiseksi, kuten puheessa
// (näkyvä chatti -> piilossa toimiva algoritmi -> Katso kauempaa). Chatin "märkää" valmis ~4,1 s.
const AJAT = [0.3, 3.2, 7.6];              // s: pullo, chatti, puhelin
const POOLI = ['🎮','💄','🚗','🍕','🎵','🏀','🐶','😂','⚽','📚'];
const VARIT = ['#3b2f5c','#1f4a5c','#5c2f45','#2f5c3b','#5c4a2f','#2f3b5c'];
const SANAT = ['märkää', 'kylmää', 'kirkasta'];   // Sanakoneen kolme todennäköisintä
const ALKU = 'Vesi on';
const FONTTI = 'Georgia,Garamond,"Times New Roman",serif';

const cv = document.createElement('canvas');
cv.id = 'arki';
cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;opacity:0;transition:opacity .6s ease;';
const ctx = cv.getContext('2d');
function liita(){ document.body.appendChild(cv); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', liita); else liita();

// 8.12.2026 (Jarno: "vain tähti"): robot.png-kuvake pois, tilalle Gemini-sivujen (esitys-2d-gemini.js) nelisakarainen liukuväritähti
function tahti(x, y, k){
  const P = [[.5,0],[.61,.39],[1,.5],[.61,.61],[.5,1],[.39,.61],[0,.5],[.39,.39]];
  let g;
  if (ctx.createConicGradient) g = ctx.createConicGradient(110 * Math.PI/180, x + k/2, y + k/2);   // CSS "from 200deg" = canvas 110°
  else g = ctx.createLinearGradient(x, y, x + k, y + k);
  g.addColorStop(0, '#4285f4'); g.addColorStop(.33, '#9b72cb'); g.addColorStop(.66, '#d96570'); g.addColorStop(1, '#4285f4');
  ctx.fillStyle = g; ctx.beginPath();
  P.forEach(([px, py], i) => { const X = x + px*k, Y = y + py*k; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
  ctx.closePath(); ctx.fill();
}

let W = 0, H = 0, DPR = 1;
function koko(){ DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR); }
addEventListener('resize', koko); koko();

// ---------- apurit ----------
function pyorea(x, y, w, h, r){
  ctx.beginPath(); ctx.moveTo(x+r, y); ctx.arcTo(x+w, y, x+w, y+h, r); ctx.arcTo(x+w, y+h, x, y+h, r);
  ctx.arcTo(x, y+h, x, y, r); ctx.arcTo(x, y, x+w, y, r); ctx.closePath();
}
function emoji(e, x, y, k){
  ctx.font = `${Math.round(k)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, x, y);
}
const hidas = e => 1 - Math.pow(1 - Math.max(0, Math.min(1, e)), 3);
// sisääntulo: haalistuu ja nousee hieman
function sisaan(t, alku){ const e = hidas((t - alku) / .7); return { a: e, dy: (1 - e) * H * .03 }; }

// ---------- 1. vesipullo (sama muoto kuin esitys-2d-pullo.js) ----------
const PW = 36, PH = 100, SISA = 8;
const pcv = document.createElement('canvas'); pcv.width = PW; pcv.height = PH;
const pctx = pcv.getContext('2d');
function leveys(y){
  if (y < 22) return 10;
  if (y < 34) return 10 + Math.round((y - 22) / 12 * 20);
  if (y < PH - 3) return 30;
  return 28;
}
let kuplat = [];
function piirraPullo(t, dt, alku){
  const { a, dy } = sisaan(t, alku); if (a <= 0) return;
  const taytto = hidas((t - alku) / 1.6);
  if (Math.random() < .25) kuplat.push({ x: 4 + Math.random()*(PW - 8), y: PH - 3, v: 6 + Math.random()*8 });
  kuplat.forEach(k => { k.y -= k.v*dt; });
  kuplat = kuplat.filter(k => k.y > SISA + 2);
  pctx.clearRect(0, 0, PW, PH);
  const pohja = PH - 1, pinta = Math.round(pohja - (pohja - SISA) * taytto);
  for (let y = 0; y < PH; y++) {
    const w = leveys(y), x0 = Math.round((PW - w) / 2);
    if (y < 6) { pctx.fillStyle = '#c8202c'; pctx.fillRect(x0, y, w, 1); continue; }
    const aalto = Math.round(Math.sin(t*3 + y*.3) * .6);
    const vedessa = y >= pinta + aalto;
    pctx.fillStyle = vedessa ? (y === pinta ? '#bfe9ff' : '#4fb6ec') : 'rgba(210,235,255,0.18)';
    pctx.fillRect(x0 + 1, y, w - 2, 1);
    pctx.fillStyle = 'rgba(230,245,255,0.9)'; pctx.fillRect(x0, y, 1, 1); pctx.fillRect(x0 + w - 1, y, 1, 1);
    if (y > 24 && y < PH - 6) { pctx.fillStyle = 'rgba(255,255,255,0.55)'; pctx.fillRect(x0 + 3, y, 1, 1); }
  }
  const ey = 50, eh = 26, ex = Math.round((PW - 30) / 2);
  pctx.fillStyle = '#d42a2f'; pctx.fillRect(ex, ey, 30, eh);
  pctx.fillStyle = '#ffffff'; pctx.fillRect(ex, ey + 2, 30, 1); pctx.fillRect(ex, ey + eh - 3, 30, 1);
  pctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const k of kuplat) if (k.y > pinta + 1) pctx.fillRect(Math.round(k.x), Math.round(k.y), 1, 1);

  const h = H*.42, s = h / PH, w = PW*s, x = W*.17 - w/2, y = H*.93 - h + dy;
  ctx.globalAlpha = a; ctx.imageSmoothingEnabled = false;
  ctx.drawImage(pcv, x, y, w, h);
  const kx = x + w/2, fy = y + (ey + eh/2) * s;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f2c94c';
  ctx.font = `800 ${Math.round(s*6.2)}px "Courier New",monospace`; ctx.fillText('500 ml', kx, fy - s*4.2);
  ctx.font = `700 ${Math.round(s*4.4)}px "Courier New",monospace`; ctx.fillText('= 50 kehotetta', kx, fy + s*4.6);
  ctx.globalAlpha = 1;
}

// ---------- 2. puhelin, syöte vaihtaa videoita itsestään ----------
let syote = null;
function uusiKortti(){ return { ikoni: POOLI[Math.floor(Math.random()*POOLI.length)], vari: VARIT[Math.floor(Math.random()*VARIT.length)] }; }
function piirraKortti(k, s, oy, edist){
  ctx.save(); ctx.beginPath(); ctx.rect(s.x, s.y, s.w, s.h); ctx.clip();
  const gr = ctx.createLinearGradient(0, s.y + oy, 0, s.y + oy + s.h);
  gr.addColorStop(0, k.vari); gr.addColorStop(1, '#101218');
  ctx.fillStyle = gr; ctx.fillRect(s.x, s.y + oy, s.w, s.h);
  emoji(k.ikoni, s.x + s.w/2, s.y + oy + s.h*.42, s.w*.42);
  ctx.globalAlpha *= .75; ctx.fillStyle = '#e8eaf0';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(s.x + s.w*.88, s.y + oy + s.h*(.55 + i*.1), s.w*.035, 0, Math.PI*2); ctx.fill(); }
  ctx.globalAlpha /= .75;
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(s.x, s.y + oy + s.h - 4, s.w, 3);
  ctx.fillStyle = '#ff3b5c'; ctx.fillRect(s.x, s.y + oy + s.h - 4, s.w * edist, 3);
  ctx.restore();
}
function piirraPuhelin(t, alku){
  const { a, dy } = sisaan(t, alku); if (a <= 0) return;
  const ph = H*.5, pw = ph*.5, px = W*.82 - pw/2, py = H*.2 + dy, r = pw*.12, ru = pw*.07;
  const s = { x: px + ru, y: py + ru*1.6, w: pw - 2*ru, h: ph - ru*3.2 };
  ctx.globalAlpha = a;
  ctx.fillStyle = '#0c0d12'; pyorea(px, py, pw, ph, r); ctx.fill();
  ctx.strokeStyle = '#3a3f4c'; ctx.lineWidth = 2; ctx.stroke();
  if (!syote) syote = { kortti: uusiKortti(), seuraava: null, kAlku: t, sAlku: 0 };
  const KESTO = 1.5, SIIRTO = .35;
  if (!syote.seuraava && t - syote.kAlku > KESTO) { syote.seuraava = uusiKortti(); syote.sAlku = t; }
  if (syote.seuraava) {
    const e = hidas((t - syote.sAlku) / SIIRTO);
    piirraKortti(syote.kortti, s, -s.h*e, 1); piirraKortti(syote.seuraava, s, s.h*(1 - e), 0);
    if (e >= 1) { syote.kortti = syote.seuraava; syote.seuraava = null; syote.kAlku = t; }
  } else piirraKortti(syote.kortti, s, 0, Math.min(1, (t - syote.kAlku) / KESTO));
  ctx.globalAlpha = 1;
}

// ---------- 3. chatti arvaa seuraavan sanan ----------
function piirraChatti(t, alku){
  const { a, dy } = sisaan(t, alku); if (a <= 0) return;
  const cw = H*.42, ch = H*.30, cx = W*.56 - cw/2, cy = H*.30 + dy, fs = Math.round(H*.034);
  const e = t - alku;
  ctx.globalAlpha = a;
  ctx.fillStyle = '#0c0d12'; pyorea(cx, cy, cw, ch, cw*.05); ctx.fill();
  ctx.strokeStyle = '#3a3f4c'; ctx.lineWidth = 2; ctx.stroke();
  // tähti vasemmassa yläkulmassa (ent. robotti)
  const rk = ch*.22;
  tahti(cx + cw*.05, cy + ch*.07, rk);
  // kirjoitettava kupla
  const n = Math.min(ALKU.length, Math.floor(Math.max(0, e - .5) / .12));
  const valinta = valittu(e);
  let teksti = ALKU.slice(0, n);
  if (valinta >= 0 && e > VALITSE + .5) teksti = ALKU + ' ' + SANAT[valinta];
  const kursori = (Math.floor(e*2.5) % 2 === 0) ? '|' : ' ';
  ctx.font = `${fs}px ${FONTTI}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const bw = Math.max(ctx.measureText(ALKU + ' kirkasta').width, ctx.measureText(teksti).width) + fs*1.4;
  const bh = fs*2, bx = cx + cw*.94 - bw, by = cy + ch*.38;
  ctx.fillStyle = '#3d7bd9'; pyorea(bx, by, bw, bh, bh*.35); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.fillText(teksti + (valinta >= 0 && e > VALITSE + .5 ? '' : kursori), bx + fs*.7, by + bh/2);
  // sanaehdotukset alarivillä
  if (n >= ALKU.length) {
    const ea = e - (.5 + ALKU.length*.12);
    const kfs = Math.round(fs*.75);
    ctx.font = `${kfs}px ${FONTTI}`;
    const vali = cw*.03, lev = SANAT.map(sn => ctx.measureText(sn).width + kfs*1.2);
    let x = cx + (cw - lev.reduce((p, q) => p + q, 0) - vali*(SANAT.length - 1)) / 2;
    const y = cy + ch*.74, hh = kfs*1.8;
    const korostus = korostettu(e);
    SANAT.forEach((sn, i) => {
      const ai = hidas((ea - i*.2) / .35); if (ai <= 0) { x += lev[i] + vali; return; }
      const nousu = (1 - ai) * hh*.6;
      ctx.globalAlpha = a * ai;
      ctx.fillStyle = i === korostus ? '#B0CB40' : 'rgba(255,255,255,.14)';
      pyorea(x, y + nousu, lev[i], hh, hh*.4); ctx.fill();
      ctx.fillStyle = i === korostus ? '#0c0d12' : '#e8eaf0'; ctx.textAlign = 'center';
      ctx.fillText(sn, x + lev[i]/2, y + nousu + hh/2);
      x += lev[i] + vali;
    });
  }
  ctx.globalAlpha = 1;
}
// korostus hyppii ehdotuksissa ja pysähtyy ensimmäiseen ("märkää")
const HYPPY = 2.0, VALITSE = 3.6;
function korostettu(e){
  if (e < HYPPY) return -1;
  if (e >= VALITSE) return 0;
  return Math.floor((e - HYPPY) / .22) % SANAT.length;
}
function valittu(e){ return e >= VALITSE ? 0 : -1; }

// ---------- silmukka ----------
let aktiivinen = false, rafId = 0, alkuT = 0, edT = 0;
function silmukka(ms){
  if (!aktiivinen) return;
  const nyt = ms/1000, dt = Math.min(.05, nyt - edT || 0); edT = nyt;
  const t = nyt - alkuT;
  ctx.setTransform(DPR,0,0,DPR,0,0); ctx.clearRect(0,0,W,H);
  piirraPullo(t, dt, AJAT[0]);
  piirraPuhelin(t, AJAT[2]);
  piirraChatti(t, AJAT[1]);
  rafId = requestAnimationFrame(silmukka);
}

// Kutsutaan esitys-2d.html:n siirry():stä joka pysähdyksellä.
window.naytaArki = function(p){
  if (p && p.arki) {
    if (!aktiivinen) { koko(); alkuT = performance.now()/1000; edT = alkuT; kuplat = []; syote = null; }
    aktiivinen = true; cv.style.opacity = 1;
    cancelAnimationFrame(rafId); rafId = requestAnimationFrame(silmukka);
    return;
  }
  if (!aktiivinen) return;
  aktiivinen = false; cancelAnimationFrame(rafId); cv.style.opacity = 0;
};
})();
