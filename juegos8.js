// Celubichos: explorar, atrapar y pelear con criaturas propias. 10 zonas.
// [nombre, evolución, tipo, color, color oscuro, adorno de cabeza, cola]
const CB = [
 ["Chispila","Baterión","energia","#fbbf24","#b45309","borne","rayo"],
 ["Wifito","Routerón","senal","#a78bfa","#5b21b6","pico","antena"],
 ["Gotín","Maremoto","agua","#5eead4","#0f766e","gota","aleta"],
 ["Brotito","Arboleón","planta","#86efac","#15803d","hoja","hoja"],
 ["Flamín","Volcanor","fuego","#fb923c","#b91c1c","llama","llama"],
 ["Pixelín","Megapix","senal","#f9a8d4","#be185d","redondas","antena"],
 ["Cablito","Serpilón","energia","#fde047","#4d7c0f","antenas","rayo"],
 ["Nubila","Tormentina","agua","#bae6fd","#0369a1","redondas","aleta"],
 ["Musguín","Pantanudo","planta","#bef264","#3f6212","cuernos","hoja"],
 ["Brasita","Incendrio","fuego","#fca5a5","#991b1b","cuernos","llama"],
 ["Satelín","Orbitón","senal","#cbd5e1","#334155","antena1","antena"],
 ["Turbito","Rayotauro","energia","#93c5fd","#1e3a8a","cuernos","rayo"]
];
const CB_TIPO = {energia:["⚡","Energía","Descarga"], senal:["📶","Señal","Pulso"], agua:["💧","Agua","Chorro"], planta:["🌿","Planta","Látigo"], fuego:["🔥","Fuego","Llamarada"]};
const CB_GANA = {agua:"fuego", fuego:"planta", planta:"agua", energia:"senal", senal:"agua"};
const CB_ZONAS = [["El barrio","#6cbb4a","#4d9a32"],["La plaza","#74c365","#3f9142"],["El parque","#5aa84a","#357a2c"],["La laguna","#5fb58a","#2f8461"],["El campo","#a9b84a","#7f8f2a"],["La ruta","#b7a45a","#8c7a34"],["El monte","#4f8f4a","#2d6332"],["Las vías","#9aa06a","#6d7345"],["Atardecer","#b98a4e","#8a5f2c"],["La noche","#33566e","#1f3a52"]];

function cbDibujo(id, evo, tam, sombra){
  const [, , , c, o, cab, cola] = CB[id], g = "cbg" + id + (evo ? "e" : "") + tam;
  const L = `stroke="${o}" stroke-width="3" stroke-linejoin="round"`;
  const colas = {
    rayo:`<path d="M92 82l26-14-10 16 18-4-30 26 8-18-14 2z" fill="#facc15" ${L}/>`,
    antena:`<path d="M92 86q24-2 22-30" fill="none" ${L}/><circle cx="114" cy="52" r="7" fill="${c}" ${L}/>`,
    aleta:`<path d="M90 84q30-20 32 4q-14-4-14 14q-8-10-20-6z" fill="${c}" ${L}/>`,
    hoja:`<path d="M92 88q8-36 32-32q2 28-32 32z" fill="#4ade80" ${L}/>`,
    llama:`<path d="M92 90q6-14 14-16q-2-12 8-22q0 14 8 20q8 22-16 28z" fill="#f97316" ${L}/>`};
  const cabezas = {
    borne:`<rect x="50" y="12" width="30" height="16" rx="4" fill="${o}"/><path d="M65 15v10M60 20h10" stroke="#fff" stroke-width="3"/>`,
    pico:`<path d="M36 50L26 10l32 24zM94 50l10-40-32 24z" fill="${c}" ${L}/>`,
    gota:`<path d="M65 6q18 22 0 32q-18-10 0-32z" fill="${c}" ${L}/>`,
    hoja:`<path d="M65 34q-4-26-34-24q4 24 34 24zM65 34q4-30 32-28q-2 26-32 28z" fill="#4ade80" ${L}/>`,
    llama:`<path d="M45 40q-2-18 10-28q0 12 8 14q2-16 14-22q-4 16 8 26q8 6 2 14z" fill="#f97316" ${L}/>`,
    redondas:`<circle cx="34" cy="40" r="17" fill="${c}" ${L}/><circle cx="96" cy="40" r="17" fill="${c}" ${L}/><circle cx="34" cy="40" r="7" fill="${o}"/><circle cx="96" cy="40" r="7" fill="${o}"/>`,
    antenas:`<path d="M50 36Q44 14 30 12M80 36q6-22 20-24" fill="none" ${L}/><circle cx="28" cy="12" r="6" fill="${o}"/><circle cx="102" cy="12" r="6" fill="${o}"/>`,
    cuernos:`<path d="M42 44Q20 34 24 10q8 18 28 20zM88 44q22-10 18-34q-8 18-28 20z" fill="#fef3c7" ${L}/>`,
    antena1:`<path d="M65 34V12" ${L}/><path d="M48 8q17 18 34 0z" fill="${c}" ${L}/>`};
  return `<svg viewBox="-6 -8 142 142" width="${tam}" height="${tam}"${sombra ? ' style="filter:brightness(0);opacity:.35"' : ""}>
    <defs><radialGradient id="${g}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="${c}"/><stop offset="1" stop-color="${o}"/></radialGradient></defs>
    <ellipse cx="65" cy="123" rx="42" ry="7" fill="#000" opacity=".28"/>
    ${evo ? `<path d="M30 70Q-2 40 4 22q14 24 34 28zM100 70q32-30 26-48q-14 24-34 28z" fill="${o}" opacity=".9"/>` : ""}
    ${colas[cola]}
    <ellipse cx="44" cy="116" rx="14" ry="9" fill="${o}"/><ellipse cx="86" cy="116" rx="14" ry="9" fill="${o}"/>
    ${cabezas[cab]}
    <ellipse cx="65" cy="74" rx="40" ry="44" fill="url(#${g})" ${L}/>
    <ellipse cx="65" cy="94" rx="24" ry="20" fill="#fff" opacity=".45"/>
    <ellipse cx="50" cy="64" rx="11" ry="13" fill="#fff"/><ellipse cx="80" cy="64" rx="11" ry="13" fill="#fff"/>
    <circle cx="52" cy="66" r="7" fill="#111"/><circle cx="78" cy="66" r="7" fill="#111"/>
    <circle cx="55" cy="63" r="2.6" fill="#fff"/><circle cx="81" cy="63" r="2.6" fill="#fff"/>
    ${evo ? `<path d="M37 49l24 8M93 49l-24 8" stroke="${o}" stroke-width="5" stroke-linecap="round"/>` : ""}
    <path d="M55 82q10 10 20 0" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/></svg>`;
}

function celubichos(campo){
  const E = api.etapa(), META = api.t([1,1,2,2,2,2,3,3,3,3]), [zona, pasto, mata] = CB_ZONAS[E - 1];
  let d = leer("pj_celu", null);
  if (!d || !d.eq || !d.eq.length) d = {eq:[], act:0};
  const grabar = () => guardar("pj_celu", d);
  let pociones = 3, cofre = true, audio = null;
  const bip = (f, t = .09, tipo = "square", cuando = 0) => {
    if (leer("pj_mudo", false)) return;
    try { audio = audio || new AudioContext(); audio.resume(); const o = audio.createOscillator(), v = audio.createGain(), a = audio.currentTime + cuando; o.type = tipo; o.frequency.value = f; v.gain.setValueAtTime(.06, a); v.gain.exponentialRampToValueAtTime(.001, a + t); o.connect(v).connect(audio.destination); o.start(a); o.stop(a + t); } catch {}
  };
  const fanfarria = () => [523, 659, 784, 1046].forEach((f, i) => bip(f, .16, "triangle", i * .11));
  api.on(window, "pagehide", () => audio?.close()); api.on(window, "hashchange", () => audio?.close(), {once:true});
  const falta = m => 8 + m.nv * 3;
  const evo = m => m.nv >= 9, nombre = m => CB[m.id][evo(m) ? 1 : 0], tope = m => 30 + m.nv * 5;
  let atrapados = 0, fin = false, modo = "mapa";
  const caja_ = nodo("div"); campo.append(caja_);
  const vidas = {};
  const vida = i => vidas[i] ?? tope(d.eq[i]);
  const curar = () => { for (const k in vidas) delete vidas[k]; };

  // mapa de 10 × 10
  const OSCURO = "background:#17171f;color:#fff;border:1px solid #333;border-radius:12px;cursor:pointer;";
  const T = 36, LOCAL = [1, 1], RIVAL = [8, 1], M = [];
  let sem = E * 97;
  const alea = () => (sem = (sem * 9301 + 49297) % 233280) / 233280;
  for (let y = 0; y < 10; y++) { M[y] = []; for (let x = 0; x < 10; x++) M[y][x] = "."; }
  for (let i = 0; i < 10; i++) M[2][i] = M[i][4] = "c";
  M[1][1] = M[1][8] = "c";
  for (let y = 3; y < 10; y++) for (let x = 0; x < 10; x++) if (M[y][x] == ".") { const r = alea(); if ((x > 4 && y > 3 && y < 8) || (x < 4 && y > 5) || r < .16) M[y][x] = "m"; else if (r > .9) M[y][x] = E == 4 ? "a" : "t"; }
  for (const x of [3, 5, 6]) M[0][x] = "t";
  let px = 4, py = 3, vx = 4, vy = 3, cv = null, cuadro = 0, apretado = null, espera = 0;
  const GENTE = [[2, 4, "#0d9488", "#fff", "Vecina: «Bajale la vida antes de tirar el chip, así no se escapa»."], [7, 9, "#d97706", "#365314", "Pescador: «El agua le gana al fuego, el fuego a las plantas y las plantas al agua»."]], COFRE = [9, 3];
  for (const [x, y] of [...GENTE, COFRE]) M[y][x] = ".";

  function pintarMapa(cv){
    const g = cv.getContext("2d"), R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const C = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) {
      const X = x * T, Y = y * T, k = M[y][x];
      R(X, Y, T, T, pasto);
      for (let i = 0; i < 4; i++) R(X + (x * 13 + y * 7 + i * 11) % 32, Y + (x * 5 + y * 17 + i * 9) % 32, 2, 3, "rgba(255,255,255,.16)");
      if (k == "c") { R(X, Y, T, T, "#d9c08c"); for (let i = 0; i < 5; i++) C(X + (x * 11 + i * 13) % 34 + 1, Y + (y * 7 + i * 17) % 34 + 1, 1.5, "#b89c66"); }
      if (k == "m") { g.strokeStyle = mata; g.lineWidth = 3; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const a = X + 6 + i * 12, b = Y + 16 + j * 17; g.beginPath(); g.moveTo(a - 5, b - 9); g.lineTo(a, b); g.lineTo(a + 1, b - 13); g.moveTo(a, b); g.lineTo(a + 6, b - 8); g.stroke(); } }
      if (k == "a") { R(X, Y, T, T, "#3b9bd8"); R(X + 6, Y + 10, 12, 2, "#bfe6ff"); R(X + 18, Y + 24, 12, 2, "#bfe6ff"); }
      if (k == "t") { C(X + 18, Y + 31, 11, "rgba(0,0,0,.25)"); R(X + 15, Y + 20, 7, 13, "#7a4a22"); C(X + 18, Y + 15, 15, "#1f5e2a"); C(X + 14, Y + 11, 9, "#2f8a3d"); C(X + 11, Y + 8, 3, "#54b364"); }
    }
    for (const [gx, gy, r, go] of GENTE) persona(g, gx * T + 18, gy * T + 18, r, go);
    if (cofre) { const X = COFRE[0] * T, Y = COFRE[1] * T; R(X + 7, Y + 14, 22, 16, "#92400e"); R(X + 7, Y + 11, 22, 6, "#b45309"); R(X + 16, Y + 16, 4, 6, "#facc15"); }
    // local Pedlar (cura) y rival
    const [lx, ly] = LOCAL; R(lx * T - 22, ly * T - 12, 80, 46, "#f5f5f4"); R(lx * T - 26, ly * T - 20, 88, 14, "#e3202b"); R(lx * T + 8, ly * T + 10, 20, 24, "#334155");
    g.textAlign = "center"; g.fillStyle = "#111"; g.font = "bold 12px system-ui"; g.fillText("PEDLAR", lx * T + 18, ly * T + 5);
    persona(g, RIVAL[0] * T + 18, RIVAL[1] * T + 18, "#7c3aed", "#111");
    g.font = "bold 16px system-ui"; g.fillStyle = atrapados >= META ? "#facc15" : "rgba(255,255,255,.6)"; g.fillText(atrapados >= META ? "!" : "…", RIVAL[0] * T + 18, RIVAL[1] * T - 6);
    const camina = Math.abs(vx - px) + Math.abs(vy - py) > .01, salto = camina ? Math.abs(Math.sin(cuadro * .9)) * 4 : 0;
    persona(g, vx * T + 18, vy * T + 18 - salto, "#e3202b", "#1d4ed8");
    if (M[py][px] == "m") for (let i = 0; i < 6; i++) { const mece = Math.sin(cuadro * .35 + i) * 3; g.strokeStyle = mata; g.lineWidth = 3; g.beginPath(); g.moveTo(vx * T + 5 + i * 5, vy * T + 35); g.lineTo(vx * T + 5 + i * 5 + mece, vy * T + 22); g.stroke(); }
  }
  function persona(g, x, y, remera, gorra){
    const R = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(x + a, y + b, w, h); };
    g.fillStyle = "rgba(0,0,0,.3)"; g.beginPath(); g.ellipse(x, y + 16, 11, 4, 0, 0, 7); g.fill();
    R(-7, 8, 5, 8, "#1e293b"); R(2, 8, 5, 8, "#1e293b"); R(-9, -4, 18, 13, remera);
    g.fillStyle = "#f3c9a0"; g.beginPath(); g.arc(x, y - 10, 8, 0, 7); g.fill();
    R(-9, -19, 18, 7, gorra); R(-4, -11, 2, 3, "#111"); R(3, -11, 2, 3, "#111");
  }

  function hud(){ api.puntos(0, atrapados < META ? `${zona} · atrapados ${atrapados} de ${META}` : `${zona} · ¡buscá al rival!`); }

  function elegirInicial(){
    modo = "inicio";
    caja_.innerHTML = '<p class="aviso" style="font-size:1.1rem">Elegí tu primer Celubicho</p>';
    const f = nodo("div"); f.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:8px";
    for (const id of [0, 2, 4]) {
      const b = nodo("button", "opcion", `${cbDibujo(id, false, 96)}<b style="display:block">${CB[id][0]}</b><span style="font-size:.75rem">${CB_TIPO[CB[id][2]].slice(0, 2).join(" ")}</span>`);
      b.style.cssText = OSCURO + "padding:6px 2px;text-align:center"; b.onclick = () => { d = {eq:[{id, nv:5}], act:0}; grabar(); fanfarria(); mapa(`¡${CB[id][0]} va con vos! Los Celubichos se escaparon de los celulares: salí a juntarlos`); };
      f.append(b);
    }
    caja_.append(f);
  }

  function mapa(msg){
    if (fin) return; modo = "mapa"; hud(); api.aviso(msg || "");
    caja_.innerHTML = "";
    cv = nodo("canvas"); cv.width = cv.height = 360; cv.style.cssText = "display:block;width:100%;max-width:420px;margin:0 auto;border-radius:14px;border:2px solid #333;touch-action:none";
    caja_.append(cv); pintarMapa(cv);
    cv.onclick = e => { const r = cv.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width * 360 - (px * T + 18), dy = (e.clientY - r.top) / r.height * 360 - (py * T + 18); mover(...(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)])); };
    const cruz = nodo("div"); cruz.style.cssText = "display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin-top:10px";
    [["", 0, 0], ["▲", 0, -1], ["", 0, 0], ["◀", -1, 0], ["▼", 0, 1], ["▶", 1, 0]].forEach(([t, x, y]) => {
      if (!t) return cruz.append(nodo("span"));
      const b = nodo("button", "opcion", t); b.style.cssText = OSCURO + "height:52px;font-size:1.3rem;text-align:center;touch-action:none;user-select:none";
      b.onpointerdown = e => { e.preventDefault(); apretado = [x, y]; espera = 6; mover(x, y); };
      b.onpointerup = b.onpointerleave = b.onpointercancel = () => apretado = null;
      b.onclick = e => { if (!e.detail) mover(x, y); }; cruz.append(b);
    });
    const acc = nodo("div", "acciones"); const son = boton(leer("pj_mudo", false) ? "🔇" : "🔊", () => { guardar("pj_mudo", !leer("pj_mudo", false)); son.textContent = leer("pj_mudo", false) ? "🔇" : "🔊"; }, "opcion"); son.style.cssText = OSCURO + "width:auto;padding:8px 14px;margin:0";
    acc.append(boton("🎒 Mis Celubichos", coleccion, "r"), son);
    const bolso = nodo("p", "aviso", `🧪 Pociones: ${pociones} · Curan media vida en la pelea`); bolso.style.fontSize = ".85rem"; caja_.append(cruz, acc, bolso);
  }

  function mover(dx, dy){
    if (modo != "mapa" || fin || Math.abs(vx - px) + Math.abs(vy - py) > .05) return;
    const x = px + dx, y = py + dy;
    if (x < 0 || y < 0 || x > 9 || y > 9 || "ta".includes(M[y][x])) return;
    const g_ = GENTE.find(p => p[0] == x && p[1] == y); if (g_) { bip(330); return api.aviso(g_[4]); }
    px = x; py = y; api.aviso("");
    if (cofre && x == COFRE[0] && y == COFRE[1]) { cofre = false; pociones += 2; fanfarria(); const p = caja_.lastChild; p.textContent = `🧪 Pociones: ${pociones} · Curan media vida en la pelea`; return api.aviso("🎁 ¡Encontraste 2 pociones!"); }
    if (x == LOCAL[0] && y == LOCAL[1]) { curar(); return api.aviso("🔧 En Pedlar quedaron todos como nuevos"); }
    if (x == RIVAL[0] && y == RIVAL[1]) {
      if (atrapados < META) return api.aviso(`Rival: «Volvé cuando atrapes ${META - atrapados} más»`);
      const n = E < 4 ? 1 : E < 8 ? 2 : 3;
      return pelea(Array.from({length:n}, () => ({id:azar(Math.min(12, 4 + E)), nv:Math.round(2 + E * 1.4)})), true);
    }
    if (M[y][x] == "m" && Math.random() < .25) {
      modo = "encuentro"; apretado = null; bip(220, .12); bip(330, .12, "square", .12); bip(440, .2, "square", .24);
      cv.animate([{filter:"none"}, {filter:"brightness(3)"}, {filter:"brightness(.2)"}, {filter:"brightness(3)"}, {filter:"brightness(.1)", transform:"scale(1.08)"}], {duration:500, fill:"forwards"});
      api.after(520, () => pelea([{id:azar(Math.min(12, 4 + E)), nv:Math.max(2, Math.round(1 + E * 1.2 + azar(3) - 1))}], false));
    }
  }

  function pelea(rivales, jefe){
    modo = "pelea"; let n = 0, r = rivales[0], vr = tope(r), turno = true;
    if (vida(d.act) <= 0) d.act = d.eq.findIndex((_, i) => vida(i) > 0);
    if (d.act < 0) { curar(); d.act = 0; }
    caja_.innerHTML = "";
    const arena = nodo("div"); const noche = E >= 9;
    const colinas = `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" preserveAspectRatio="none"><path d="M0 140Q60 80 130 135T280 125T360 120V300H0Z" fill="${mata}"/><path d="M0 160Q120 130 220 162T360 150V300H0Z" fill="${pasto}"/><ellipse cx="282" cy="150" rx="66" ry="16" fill="#000" opacity=".15"/><ellipse cx="86" cy="270" rx="80" ry="20" fill="#000" opacity=".15"/><circle cx="180" cy="34" r="18" fill="${noche ? "#f8fafc" : "#fde047"}"/><g fill="#fff" opacity="${noche ? .15 : .8}"><ellipse cx="80" cy="95" rx="30" ry="10"/><ellipse cx="210" cy="75" rx="36" ry="11"/></g></svg>`)}')`;
    arena.style.cssText = "position:relative;overflow:hidden;border-radius:14px;padding:8px;color:#111;border:2px solid #333";
    arena.style.background = `${colinas} center/100% 100% no-repeat, linear-gradient(${noche ? "#0b1b3a,#243b6b" : E > 7 ? "#fb923c,#fde68a" : "#7cc8ff,#d6f0ff"})`;
    const acc = nodo("div"); acc.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px";
    const msg = nodo("p", "aviso"); caja_.append(arena, msg, acc);
    const cartel = (m, v) => `<div style="background:#fff;border-radius:10px;padding:5px 9px;min-width:130px;box-shadow:0 2px 0 #0004"><div style="font-weight:800;font-size:.85rem">${CB_TIPO[CB[m.id][2]][0]} ${nombre(m)} <span style="font-weight:600">nv ${m.nv}</span></div><div style="font-size:.72rem;font-weight:700">Vida ${Math.max(0, Math.round(v))} / ${tope(m)}</div><div style="height:8px;border-radius:4px;background:#ddd;margin-top:3px"><div style="height:8px;border-radius:4px;width:${Math.max(0, v / tope(m)) * 100}%;background:${v / tope(m) > .5 ? "#22c55e" : v / tope(m) > .2 ? "#eab308" : "#ef4444"};transition:width .4s"></div></div>${m.xp != null ? `<div style="height:4px;border-radius:2px;background:#ddd;margin-top:3px"><div style="height:4px;width:${Math.min(100, m.xp / falta(m) * 100)}%;background:#3b82f6"></div></div>` : ""}</div>`;
    const pintar = () => {
      const m = d.eq[d.act]; m.xp = m.xp || 0;
      arena.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:flex-start">${cartel(r, vr)}<div class="cb-r">${cbDibujo(r.id, evo(r), 120)}</div></div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end"><div class="cb-y">${cbDibujo(m.id, evo(m), 140)}</div>${cartel(m, vida(d.act))}</div>`;
      arena.querySelectorAll(".cb-r svg, .cb-y svg").forEach((s, i) => s.animate([{transform:"translateY(0) scale(1,1)"}, {transform:"translateY(-5px) scale(.98,1.03)"}], {duration:850 + i * 120, iterations:Infinity, direction:"alternate", easing:"ease-in-out"}));
    };
    const golpe = (sel, x) => arena.querySelector(sel)?.animate([{transform:"none"}, {transform:`translate(${x}px,${-x / 2}px)`}, {transform:"none"}], {duration:320});
    const parpadeo = sel => arena.querySelector(sel)?.animate([{opacity:1}, {opacity:.15}, {opacity:1}, {opacity:.15}, {opacity:1}], {duration:450});
    const efecto = (aMio, icono, n, fuerte) => {
      const desde = arena.querySelector(aMio ? ".cb-y" : ".cb-r"), hasta = arena.querySelector(aMio ? ".cb-r" : ".cb-y"); if (!desde || !hasta) return;
      const x1 = desde.offsetLeft + 55, y1 = desde.offsetTop + 55, x2 = hasta.offsetLeft + 55, y2 = hasta.offsetTop + 55;
      const chispa = (t, css) => { const s = nodo("div", "", t); s.style.cssText = "position:absolute;left:0;top:0;pointer-events:none;" + css; arena.append(s); return s; };
      for (let i = 0; i < (fuerte ? 7 : 1); i++) chispa(icono, "font-size:28px").animate([{transform:`translate(${x1}px,${y1}px) scale(.5)`, opacity:0}, {opacity:1, offset:.15}, {transform:`translate(${x2 + (i - 3) * 9}px,${y2 + (i % 3 - 1) * 16}px) scale(1.3)`, opacity:0}], {duration:360, delay:i * 25, fill:"both"});
      chispa("-" + n, "font:900 26px system-ui;color:#fff;-webkit-text-stroke:1.5px #b91c1c").animate([{transform:`translate(${x2 - 20}px,${y2}px)`, opacity:0}, {opacity:1, offset:.2}, {transform:`translate(${x2 - 20}px,${y2 - 48}px)`, opacity:0}], {duration:520, delay:180, fill:"both"});
      if (fuerte) api.after(260, () => arena.animate([{transform:"translateX(0)"}, {transform:"translateX(-6px)"}, {transform:"translateX(6px)"}, {transform:"translateX(0)"}], {duration:220}));
      bip(fuerte ? 180 : 140, .14, "sawtooth", .22);
    };
    const dano = (a, b, fuerte) => { const t = CB[a.id][2], k = fuerte && CB_GANA[t] == CB[b.id][2] ? 1.6 : 1; return [Math.round((7 + a.nv * 1.5) * (fuerte ? 1.25 : 1) * k * (.85 + Math.random() * .3)), k > 1]; };
    const botones = () => {
      acc.innerHTML = ""; const m = d.eq[d.act], tipo = CB_TIPO[CB[m.id][2]];
      const b = (t, f) => { const x = boton(t, () => { if (turno && !fin) f(); }, "opcion"); x.style.textAlign = "center"; acc.append(x); };
      b("👊 Golpe", () => atacar(false));
      const pocion = () => b(`🧪 Poción (${pociones})`, () => {
        if (!pociones) return void (msg.textContent = "No te quedan pociones");
        if (vida(d.act) >= tope(m)) return void (msg.textContent = `${nombre(m)} ya tiene toda la vida`);
        turno = false; pociones--; vidas[d.act] = Math.min(tope(m), vida(d.act) + Math.round(tope(m) / 2)); bip(660, .2, "sine"); bip(880, .2, "sine", .14); pintar(); botones(); msg.textContent = `${nombre(m)} recuperó vida`; api.after(900, contra);
      });
      b(`${tipo[0]} ${tipo[2]}`, () => atacar(true));
      b(jefe ? "🔁 Cambiar" : "📱 Atrapar", jefe ? cambiar : atrapar);
      b(jefe ? "🏃 Salir" : "🔁 Cambiar", jefe ? () => mapa("Saliste de la pelea") : cambiar);
      pocion();
      if (!jefe) b("🏃 Huir", () => mapa("Escapaste"));
      const pista = nodo("p", "aviso", `Tu ataque ${tipo[2]} es muy fuerte contra ${CB_TIPO[CB_GANA[CB[m.id][2]]][0]} ${CB_TIPO[CB_GANA[CB[m.id][2]]][1]}`); pista.style.cssText = "grid-column:1/-1;font-size:.8rem;margin:0"; acc.append(pista);
    };
    function atacar(especial){
      turno = false; const m = d.eq[d.act];
      if (especial && Math.random() < .2) { msg.textContent = "¡El ataque especial falló!"; return api.after(800, contra); }
      let [x, super_] = dano(m, r, especial); const critico = Math.random() < .1; if (critico) x = Math.round(x * 1.5);
      golpe(".cb-y", 40); api.after(220, () => parpadeo(".cb-r")); efecto(true, especial ? CB_TIPO[CB[m.id][2]][0] : "💥", x, especial);
      vr -= x; msg.textContent = `${nombre(m)} hizo ${x} de daño${critico ? " · ¡golpe crítico!" : ""}${super_ ? " · ¡súper efectivo!" : ""}`;
      api.after(550, () => { pintar(); if (vr <= 0) return cae(); api.after(500, contra); });
    }
    function atrapar(){
      turno = false; const prob = .3 + .65 * (1 - Math.max(0, vr) / tope(r));
      msg.textContent = "Lanzaste un chip atrapador…";
      arena.querySelector(".cb-r").animate([{transform:"none"}, {transform:"scale(.2) rotate(360deg)", opacity:.4}, {transform:"scale(.3) rotate(-20deg)"}, {transform:"scale(.3) rotate(20deg)"}], {duration:1100, fill:"forwards"});
      api.after(1200, () => {
        if (Math.random() > prob) { pintar(); msg.textContent = "¡Se escapó del chip! Debilitalo más"; return api.after(700, contra); }
        const ya = d.eq.find(m => m.id == r.id);
        if (ya) ya.nv = Math.min(30, Math.max(ya.nv, r.nv) + 1); else d.eq.push({id:r.id, nv:r.nv});
        atrapados++; grabar(); fanfarria(); msg.textContent = `¡Atrapaste a ${nombre(r)}!`; acc.innerHTML = "";
        api.after(1500, () => mapa(atrapados == META ? "¡Ya podés enfrentar al rival! Está arriba a la derecha" : ""));
      });
    }
    function cae(){
      const m = d.eq[d.act], antes = nombre(m);
      const xp = 14 + r.nv * 6, previo = m.nv; m.xp = (m.xp || 0) + xp; n++;
      while (m.nv < 30 && m.xp >= falta(m)) { m.xp -= falta(m); m.nv++; vidas[d.act] = vida(d.act) + 5; }
      grabar(); pintar(); arena.querySelector(".cb-r").style.opacity = 0;
      msg.textContent = nombre(m) != antes ? `✨ ¡${antes} evolucionó a ${nombre(m)}!` : `¡Ganaste! +${xp} de experiencia${m.nv > previo ? ` · ${nombre(m)} sube a nivel ${m.nv}` : ""}`;
      if (m.nv > previo) fanfarria();
      if (n < rivales.length) return api.after(1300, () => { r = rivales[n]; vr = tope(r); pintar(); msg.textContent = `El rival manda a ${nombre(r)}`; turno = true; });
      acc.innerHTML = "";
      api.after(1500, () => { if (!jefe) return mapa(); fin = true; msg.textContent = "🏆 ¡Le ganaste al rival de la zona!"; api.fin(true); });
    }
    function contra(){
      const fuerte = Math.random() < .4, [x, super_] = dano(r, d.eq[d.act], fuerte); golpe(".cb-r", -40); api.after(220, () => parpadeo(".cb-y")); efecto(false, fuerte ? CB_TIPO[CB[r.id][2]][0] : "💥", Math.round(x * .75), fuerte);
      vidas[d.act] = vida(d.act) - Math.round(x * .75);
      msg.textContent = `${nombre(r)} te hizo ${Math.round(x * .75)}${super_ ? " · ¡súper efectivo!" : ""}`;
      api.after(550, () => {
        pintar(); if (vida(d.act) > 0) return void (turno = true);
        const i = d.eq.findIndex((_, k) => vida(k) > 0);
        if (i >= 0) { d.act = i; pintar(); botones(); msg.textContent = `Entra ${nombre(d.eq[i])}`; return void (turno = true); }
        acc.innerHTML = ""; curar();
        if (jefe) { fin = true; msg.textContent = "El rival te ganó"; return api.fin(false); }
        px = 1; py = 2; vx = 1; vy = 2; api.after(1400, () => mapa("Tus bichos se cansaron. Volvieron curados desde Pedlar"));
      });
    }
    function cambiar(){
      const libres = d.eq.map((_, i) => i).filter(i => i != d.act && vida(i) > 0);
      if (!libres.length) return void (msg.textContent = "No tenés otro para cambiar: atrapá más");
      acc.innerHTML = "";
      libres.forEach(i => acc.append(boton(`${CB_TIPO[CB[d.eq[i].id][2]][0]} ${nombre(d.eq[i])} nv ${d.eq[i].nv}`, () => { d.act = i; grabar(); pintar(); botones(); }, "opcion")));
    }
    pintar(); botones();
    msg.textContent = jefe ? `El rival de ${zona} te desafía` : `¡Apareció un ${nombre(r)} salvaje!`;
  }

  function coleccion(){
    modo = "bolso"; api.aviso("");
    caja_.innerHTML = `<p class="aviso">Tenés ${d.eq.length} de ${CB.length}. Tocá uno para que vaya primero.</p>`;
    const f = nodo("div"); f.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:8px";
    CB.forEach((c, id) => {
      const i = d.eq.findIndex(m => m.id == id), m = d.eq[i];
      const b = nodo("button", "opcion", m ? `${cbDibujo(id, evo(m), 84)}<b style="display:block;font-size:.8rem">${nombre(m)}</b><span style="font-size:.72rem">nv ${m.nv}${i == d.act ? " · ⭐" : ""}</span>` : `${cbDibujo(id, false, 84, true)}<b style="display:block;font-size:.8rem">???</b>`);
      b.style.cssText = OSCURO + "padding:6px 2px;text-align:center" + (m && i == d.act ? ";border-color:#facc15" : "");
      if (m) b.onclick = () => { d.act = i; grabar(); coleccion(); };
      f.append(b);
    });
    const acc = nodo("div", "acciones"); acc.append(boton("← Volver al mapa", () => mapa(), "r")); caja_.append(f, acc);
  }

  api.on(window, "keydown", e => { const v = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[e.key]; if (v && modo == "mapa") { e.preventDefault(); mover(...v); } });
  api.every(33, () => {
    if (modo != "mapa" || !cv?.isConnected) { apretado = null; return; }
    cuadro++;
    const paso = v => Math.abs(v) <= .22 ? v : Math.sign(v) * .22;
    vx += paso(px - vx); vy += paso(py - vy);
    if (apretado && --espera <= 0) mover(...apretado);
    if (modo == "mapa") pintarMapa(cv);
  });
  api.meta(`atrapá ${META} y ganale al rival`);
  hud(); d.eq.length ? mapa() : elegirInicial();
  ayuda(campo, "Caminá por el pasto alto para encontrar Celubichos. Debilitalos antes de atraparlos. En Pedlar se curan.");
}
