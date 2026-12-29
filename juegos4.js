// Costa Neón: ciudad vista desde arriba, personaje editable y misiones
const CN = {
  piel:["#ffdfc4","#f0c097","#d99b6c","#b2714a","#80492c","#56301f"],
  pelo:["#17110f","#5a3220","#c98a3a","#f2d675","#c23a2e","#ff4fa3","#3cc8e8","#e8e8e8"],
  remera:["#ff3d8b","#ff8a3d","#ffd93d","#3ddc84","#38b6ff","#8b5cf6","#f4f4f4","#1d1b22"],
  pantalon:["#2a4a80","#1d1b22","#c8b088","#6b6f7a","#7c2d3a","#f4f4f4"],
  peinado:["Corto","Largo","Rodete","Cresta","Rulos","Pelado"],
  contextura:["Delgada","Media","Robusta"]
};
// muñeco de frente (para el creador)
function cnMuneco(p){
  const w = [34,42,52][p.contextura], x = 60 - w/2, piel = CN.piel[p.piel], pelo = CN.pelo[p.pelo], rem = CN.remera[p.remera];
  const atras = p.peinado == 1 ? `<rect x="34" y="20" width="52" height="66" rx="24" fill="${pelo}"/>` : p.peinado == 2 ? `<circle cx="60" cy="14" r="12" fill="${pelo}"/>` : "";
  const arriba = [`<path d="M37 40Q36 16 60 16Q84 16 83 40Q70 26 37 40Z" fill="${pelo}"/>`, `<path d="M37 40Q36 16 60 16Q84 16 83 40Q70 26 37 40Z" fill="${pelo}"/>`, `<path d="M37 38Q38 18 60 18Q82 18 83 38Q60 26 37 38Z" fill="${pelo}"/>`,
    `<path d="M52 28L48 8L57 16L60 2L64 16L73 8L68 28Z" fill="${pelo}"/>`, [40,50,60,70,80].map((cx, i) => `<circle cx="${cx}" cy="${i % 4 ? 20 : 28}" r="10" fill="${pelo}"/>`).join(""), ""][p.peinado];
  return `<svg viewBox="0 0 120 170" width="110" height="156" style="display:block;margin:0 auto"><ellipse cx="60" cy="160" rx="34" ry="7" fill="#0005"/>${atras}
<rect x="${60 - w/2 + 4}" y="108" width="${w/2 - 6}" height="46" rx="4" fill="${CN.pantalon[p.pantalon]}"/><rect x="62" y="108" width="${w/2 - 6}" height="46" rx="4" fill="${CN.pantalon[p.pantalon]}"/>
<rect x="${60 - w/2 + 2}" y="150" width="${w/2 - 2}" height="10" rx="5" fill="#f4f4f4"/><rect x="60" y="150" width="${w/2 - 2}" height="10" rx="5" fill="#f4f4f4"/>
<rect x="${x - 9}" y="72" width="10" height="42" rx="5" fill="${piel}"/><rect x="${x + w - 1}" y="72" width="10" height="42" rx="5" fill="${piel}"/>
<rect x="${x}" y="68" width="${w}" height="46" rx="10" fill="${rem}" stroke="#0003"/><rect x="${x - 10}" y="70" width="14" height="18" rx="5" fill="${rem}"/><rect x="${x + w - 4}" y="70" width="14" height="18" rx="5" fill="${rem}"/>
<rect x="54" y="60" width="12" height="12" fill="${piel}"/><circle cx="60" cy="42" r="24" fill="${piel}"/>${arriba}<circle cx="52" cy="44" r="3" fill="#201a18"/><circle cx="69" cy="44" r="3" fill="#201a18"/><path d="M52 53Q60 61 68 53" stroke="#7a3328" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
}
function neon(campo){
  const P = 520, R = 160, N = 5, FIN = N*P + R;
  const s = leer("pj_neon", {nombre:"", piel:1, peinado:0, pelo:0, contextura:1, remera:0, pantalon:0, plata:0, hechas:[], zoom:1});
  const salvar = () => guardar("pj_neon", s);
  const capa = nodo("div"); capa.style.cssText = "position:fixed;inset:0;z-index:60;background:#241048;color:#fff;overflow:hidden;touch-action:manipulation";
  campo.append(capa);
  const antes = document.body.style.overflow; document.body.style.overflow = "hidden"; limpiar.push(() => document.body.style.overflow = antes);
  const btn = (txt, css, f) => { const b = nodo("button", "", txt); b.type = "button"; b.style.cssText = "border:0;color:#fff;font:inherit;font-weight:800;cursor:pointer;" + css; b.onclick = f; return b; };
  const salir = () => btn("✕ Salir", "position:absolute;left:10px;bottom:auto;top:10px;z-index:5;background:#000a;border-radius:12px;padding:8px 12px", () => location.hash = "");
  let jugando = false, raf = 0; limpiar.push(() => cancelAnimationFrame(raf));

  // ---- creador de personaje ----
  function creador(){
    jugando = false; cancelAnimationFrame(raf); capa.innerHTML = "";
    const h = nodo("div"); h.style.cssText = "position:absolute;inset:0;overflow-y:auto;padding:14px 18px 90px;background:linear-gradient(#241048,#7b2160 60%,#e0605a)";
    const dentro = nodo("div"); dentro.style.cssText = "max-width:460px;margin:0 auto";
    dentro.innerHTML = '<h2 style="margin:30px 0 0;text-align:center;letter-spacing:4px;text-shadow:0 0 18px #ff3d8b">COSTA NEÓN</h2><p style="text-align:center;margin:2px 0 6px;opacity:.85">Creá tu personaje</p>';
    const vista = nodo("div"); vista.style.cssText = "position:sticky;top:-14px;z-index:2;padding:4px 0;background:#4a1a58e6;border-radius:14px";
    const pintar = () => vista.innerHTML = cnMuneco(s);
    const titulo = t => dentro.append(nodo("div", "", `<b style="display:block;margin:12px 0 6px;font-size:.9rem">${t}</b>`));
    const nom = nodo("input"); nom.value = s.nombre; nom.maxLength = 12; nom.placeholder = "Tu nombre"; nom.setAttribute("aria-label", "Nombre");
    nom.style.cssText = "width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:11px;font:inherit;background:#fff;color:#111;user-select:text;-webkit-user-select:text";
    nom.oninput = () => { s.nombre = nom.value; salvar(); };
    dentro.append(vista); titulo("Nombre"); dentro.append(nom);
    for (const [clave, t] of [["piel","Piel"], ["peinado","Peinado"], ["pelo","Color de pelo"], ["contextura","Contextura"], ["remera","Remera"], ["pantalon","Pantalón"]]) {
      titulo(t); const fila = nodo("div"); fila.style.cssText = "display:flex;flex-wrap:wrap;gap:8px";
      CN[clave].forEach((v, i) => {
        const color = v[0] == "#";
        const b = btn(color ? "" : v, color ? `width:40px;height:40px;border-radius:50%;background:${v}` : "background:#0004;border-radius:12px;padding:10px 14px", () => { s[clave] = i; salvar(); marcar(); pintar(); });
        b.setAttribute("aria-label", `${t} ${color ? i + 1 : v}`); fila.append(b);
      });
      const marcar = () => [...fila.children].forEach((b, i) => { b.style.boxShadow = i == s[clave] ? "0 0 0 3px #fff, 0 0 14px #fff" : "none"; b.setAttribute("aria-pressed", i == s[clave]); });
      marcar(); dentro.append(fila);
    }
    pintar(); h.append(dentro);
    const jugar = btn("Jugar ▶", "position:absolute;left:18px;right:18px;bottom:14px;z-index:5;background:#ff3d8b;border-radius:16px;padding:15px;font-size:1.1rem;box-shadow:0 0 22px #ff3d8b99", mundo);
    jugar.id = "cnJugar"; capa.append(h, salir(), jugar);
  }

  // ---- la ciudad ----
  const PARQUES = ["0,0","3,1","1,3","4,4"];
  const bloques = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) bloques.push({i, j, x:i*P + R, y:j*P + R, t:P - R, parque:PARQUES.includes(i + "," + j), local:i == 2 && j == 2,
    color:["#f6e7a4","#8fdcd2","#f2a0a0","#b8a4f4","#ffb26b","#e9e4da","#9bc4ff"][(i*3 + j*5) % 7]});
  const muros = bloques.filter(b => !b.parque).map(b => ({x:b.x + 34, y:b.y + 34, w:b.t - 68, h:b.t - 68}));
  const LOCAL = {x:2*P + R + 180, y:2*P + R + 360 - 14}; // puerta de Pedlar Cell
  const esquina = (i, j) => ({x:i*P + R + 16, y:j*P + R + 16});
  const enCalle = (i, j) => ({x:i*P + R/2, y:j*P + R + 180});
  const MISIONES = [
    {n:"Primer día", d:"Andá hasta el local Pedlar Cell.", $:100, pasos:[{...LOCAL, t:"Andá a Pedlar Cell"}]},
    {n:"Celular a domicilio", d:"Retirá un equipo arreglado y llevalo al cliente.", $:200, pasos:[{...LOCAL, t:"Retirá el celular en Pedlar Cell"}, {...esquina(4,1), t:"Entregá el celular al cliente"}]},
    {n:"Chofer", d:"Con un auto, buscá a un pasajero y llevalo.", $:300, pasos:[{...enCalle(1,1), auto:true, t:"Buscá al pasajero (en auto)"}, {...enCalle(4,3), auto:true, t:"Llevalo a destino"}]},
    {n:"Repuestos perdidos", d:"Juntá las 5 cajas de repuestos.", $:300, juntar:true, pasos:[esquina(0,1), esquina(3,0), esquina(4,2), esquina(1,4), esquina(2,3)].map(p => ({...p, t:"Juntá las cajas"}))},
    {n:"Contrarreloj", d:"Pasá por los 6 puntos en auto antes de que se acabe el tiempo.", $:500, seg:75, pasos:[[1,2],[1,0],[3,1],[4,3],[2,4],[2,2]].map(([i,j]) => ({...enCalle(i,j), auto:true, t:"Pasá por el punto"}))},
    {n:"Entrega urgente", d:"Tres clientes esperan sus equipos.", $:600, seg:90, pasos:[{...LOCAL, t:"Cargá los equipos en Pedlar Cell"}, {...esquina(0,3), t:"Cliente 1"}, {...esquina(4,0), t:"Cliente 2"}, {...esquina(3,4), t:"Cliente 3"}]}
  ];
  function mundo(){
    s.nombre = s.nombre.trim() || "Vos"; salvar();
    capa.innerHTML = ""; jugando = true;
    const c = nodo("canvas"); c.style.cssText = "display:block;width:100%;height:100%;touch-action:none"; capa.append(c);
    const g = c.getContext("2d");
    const yo = {x:LOCAL.x - 120, y:LOCAL.y + 30, a:0};
    const carro = (x, y, a, color, v = 0) => ({x, y, a, color, v, vel:v});
    const parados = [carro(2*P + R - 30, 3*P - 90, Math.PI/2, "#e3202b"), carro(P + 30, P + R + 90, Math.PI/2, "#ffd93d"), carro(3*P + 300, 2*P + 30, 0, "#3ddc84")];
    const trafico = [];
    for (let k = 0; k <= N; k++) {
      const col = ["#ff3d8b","#38b6ff","#f4e9a0","#8b5cf6","#ff8a3d","#f4f4f4"];
      trafico.push(carro((k*877) % FIN, k*P + R*.68, 0, col[k], 95 + k*7), carro(k*P + R*.32, (k*1433 + 400) % FIN, Math.PI/2, col[(k+3) % 6], 85 + k*9));
    }
    const gente = Array.from({length:18}, (_, k) => ({i:k % N, j:(k*2 + 1) % N, p:k*97 % 1300, v:18 + k % 4 * 6, color:CN.remera[k % 8], piel:CN.piel[k % 6]}));
    let auto = null, mis = null, paso = 0, quedan = [], reloj = 0, corre = false, palanca = null, antes_ = null, msg = `Hola, ${s.nombre}. Movete con la palanca y tocá 🎯 Misiones`, tMsg = 5;
    const teclas = {}, dedos = new Map(); let pellizco = null;
    const zoom = k => { s.zoom = Math.max(.5, Math.min(2.2, k)); salvar(); };
    const hud = nodo("div"); hud.style.cssText = "position:absolute;left:10px;top:54px;background:#000b;border-radius:14px;padding:8px 12px;max-width:58%;font-size:.85rem;pointer-events:none";
    const cartel = nodo("div"); cartel.style.cssText = "position:absolute;left:8%;right:8%;top:30%;background:#000d;border:2px solid #ff3d8b;border-radius:16px;padding:12px;text-align:center;pointer-events:none";
    const mini = nodo("canvas"); mini.width = mini.height = 110; mini.style.cssText = "position:absolute;right:10px;top:10px;width:96px;height:96px;border:2px solid #ff3d8b;border-radius:14px;background:#3b3946";
    const gm = mini.getContext("2d");
    const bMis = btn("🎯 Misiones", "position:absolute;right:10px;top:114px;background:#000b;border-radius:12px;padding:10px 12px", () => menu());
    const bPer = btn("👕 Personaje", "position:absolute;right:10px;top:160px;background:#000b;border-radius:12px;padding:10px 12px", () => creador());
    const redondo = "position:absolute;right:18px;width:92px;height:92px;border-radius:50%;border:2px solid #fff5;touch-action:none;";
    const bCorre = btn("Correr", redondo + "bottom:130px;background:#000a", null);
    bCorre.onpointerdown = e => { e.preventDefault(); corre = true; }; bCorre.onpointerup = bCorre.onpointerleave = bCorre.onpointercancel = () => corre = false;
    const bAuto = btn("", redondo + "bottom:24px;background:#ff3d8bdd", () => subirBajar());
    const lista = nodo("div"); lista.style.cssText = "position:absolute;inset:0;background:#160a30f2;overflow-y:auto;padding:18px;display:none;z-index:8";
    const lupa = "position:absolute;left:10px;width:44px;height:44px;border-radius:12px;background:#000b;font-size:1.5rem;line-height:1;touch-action:manipulation;";
    const bMas = btn("+", lupa + "top:150px", () => zoom(s.zoom*1.25)), bMenos = btn("−", lupa + "top:200px", () => zoom(s.zoom/1.25));
    bMas.setAttribute("aria-label", "Acercar"); bMenos.setAttribute("aria-label", "Alejar");
    const bPant = btn("⛶", "position:absolute;left:102px;top:10px;width:40px;height:38px;border-radius:12px;background:#000a", () => {
      try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.()?.catch(() => {}); } catch {} });
    bPant.setAttribute("aria-label", "Pantalla completa"); bPant.hidden = !document.documentElement.requestFullscreen;
    limpiar.push(() => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
    capa.append(hud, cartel, mini, bMis, bPer, bMas, bMenos, bCorre, bAuto, bPant, salir(), lista);
    const avisar = (t, seg = 3) => { msg = t; tMsg = seg; };
    const cerca = () => [...parados, ...trafico].find(a => Math.hypot(a.x - yo.x, a.y - yo.y) < 70 && parados.includes(a));
    function subirBajar(){
      if (auto) { auto.v = 0; yo.x = auto.x + Math.cos(auto.a + Math.PI/2)*38; yo.y = auto.y + Math.sin(auto.a + Math.PI/2)*38; chocar(yo, 13); auto = null; return; }
      const a = cerca(); if (a) { auto = a; a.v = 0; } else avisar("Acercate a un auto estacionado (marcados en el mapa)");
    }
    function menu(){
      lista.style.display = "block"; lista.innerHTML = "";
      const d = nodo("div"); d.style.cssText = "max-width:460px;margin:0 auto"; d.innerHTML = `<h2 style="margin:0 0 10px">🎯 Misiones</h2>`;
      MISIONES.forEach((m, i) => d.append(btn(`${s.hechas.includes(i) ? "✅ " : ""}${m.n} · $${m.$}<br><small style="font-weight:400">${m.d}</small>`, "display:block;width:100%;text-align:left;background:#3a1d6e;border-radius:14px;padding:12px;margin-bottom:9px", () => empezar(i))));
      d.append(btn("Cerrar", "display:block;width:100%;background:#000a;border-radius:14px;padding:12px", () => lista.style.display = "none"));
      lista.append(d);
    }
    function empezar(i){ mis = i; paso = 0; const m = MISIONES[i]; quedan = m.pasos.slice(); reloj = m.seg || 0; lista.style.display = "none"; avisar(`${m.n}: ${m.d}`, 4); }
    function cumplir(){
      const m = MISIONES[mis]; s.plata += m.$; if (!s.hechas.includes(mis)) s.hechas.push(mis); salvar(); mis = null;
      avisar(s.hechas.length == MISIONES.length ? `¡Completaste TODAS las misiones! 🏆 +$${m.$}` : `¡Misión cumplida! +$${m.$}`, 4); api.fin();
    }
    const objetivo = () => mis == null ? null : MISIONES[mis].juntar ? quedan.slice().sort((a, b) => Math.hypot(a.x - yo.x, a.y - yo.y) - Math.hypot(b.x - yo.x, b.y - yo.y))[0] : quedan[0];
    function chocar(o, r){
      let toco = false;
      o.x = Math.max(r, Math.min(FIN - r, o.x)); o.y = Math.max(r, Math.min(FIN - r, o.y));
      for (const m of muros) {
        const dx = o.x - Math.max(m.x, Math.min(o.x, m.x + m.w)), dy = o.y - Math.max(m.y, Math.min(o.y, m.y + m.h)), d = Math.hypot(dx, dy);
        if (d < r && d > 0) { o.x += dx/d*(r - d); o.y += dy/d*(r - d); toco = true; }
      }
      return toco;
    }
    // palanca: aparece donde apoyás el dedo
    const separacion = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
    const soltar = e => { dedos.delete(e.pointerId); if (dedos.size < 2) pellizco = null; if (palanca?.id == e.pointerId) palanca = null; };
    c.onwheel = e => { e.preventDefault(); zoom(s.zoom*(e.deltaY < 0 ? 1.1 : 1/1.1)); };
    c.onpointerdown = e => { e.preventDefault(); dedos.set(e.pointerId, [e.offsetX, e.offsetY]); try { c.setPointerCapture(e.pointerId); } catch {}
      // dos dedos = zoom con pellizco
      if (dedos.size == 2) { palanca = null; pellizco = {d:separacion(), z:s.zoom}; return; }
      if (palanca || dedos.size > 2) return; palanca = {id:e.pointerId, x:e.offsetX, y:e.offsetY, dx:0, dy:0}; };
    c.onpointermove = e => { if (dedos.has(e.pointerId)) dedos.set(e.pointerId, [e.offsetX, e.offsetY]); if (pellizco) return zoom(pellizco.z*separacion()/pellizco.d); if (palanca?.id != e.pointerId) return; let dx = e.offsetX - palanca.x, dy = e.offsetY - palanca.y; const d = Math.hypot(dx, dy); if (d > 48) { dx *= 48/d; dy *= 48/d; } palanca.dx = dx/48; palanca.dy = dy/48; };
    c.onpointerup = c.onpointercancel = soltar;
    api.on(window, "keydown", e => { if (!jugando) return; if (e.key.startsWith("Arrow") || e.key == " ") e.preventDefault(); teclas[e.key] = true; if (e.key == " ") subirBajar(); });
    api.on(window, "keyup", e => teclas[e.key] = false);
    function mover(dt){
      let dx = palanca?.dx || 0, dy = palanca?.dy || 0;
      if (teclas.ArrowLeft) dx = -1; if (teclas.ArrowRight) dx = 1; if (teclas.ArrowUp) dy = -1; if (teclas.ArrowDown) dy = 1;
      const fuerza = Math.min(1, Math.hypot(dx, dy)), correr = corre || teclas.Shift;
      if (auto) {
        if (fuerza > .15) {
          const giro = Math.atan2(Math.sin(Math.atan2(dy, dx) - auto.a), Math.cos(Math.atan2(dy, dx) - auto.a));
          auto.a += Math.max(-3.6*dt, Math.min(3.6*dt, giro));
          auto.v += ((correr ? 430 : 270)*fuerza*(Math.abs(giro) > 2 ? .35 : 1) - auto.v)*Math.min(1, dt*2.2);
        } else auto.v *= Math.max(0, 1 - dt*3);
        auto.x += Math.cos(auto.a)*auto.v*dt; auto.y += Math.sin(auto.a)*auto.v*dt;
        if (chocar(auto, 24)) auto.v *= .9;
        yo.x = auto.x; yo.y = auto.y; yo.a = auto.a;
      } else if (fuerza > .1) {
        yo.a = Math.atan2(dy, dx); const v = (correr ? 210 : 125)*fuerza; yo.x += Math.cos(yo.a)*v*dt; yo.y += Math.sin(yo.a)*v*dt; chocar(yo, 13);
      }
      for (const a of trafico) {
        const ex = Math.cos(a.a), ey = Math.sin(a.a), adelante = (yo.x - a.x)*ex + (yo.y - a.y)*ey, costado = Math.abs((yo.y - a.y)*ex - (yo.x - a.x)*ey);
        // el tránsito frena antes de tocarte: nadie sale lastimado
        const frenar = adelante > -10 && adelante < 95 && costado < 36;
        a.v += ((frenar ? 0 : a.vel) - a.v)*Math.min(1, dt*(frenar ? 12 : 2));
        a.x = (a.x + ex*a.v*dt + FIN) % FIN; a.y = (a.y + ey*a.v*dt + FIN) % FIN;
      }
      for (const p of gente) p.p = (p.p + p.v*dt) % 1320;
      const o = objetivo();
      if (o && Math.hypot(o.x - yo.x, o.y - yo.y) < (auto ? 62 : 44)) {
        if (o.auto && !auto) avisar("Para esto necesitás un auto", 1.5);
        else { quedan.splice(quedan.indexOf(o), 1); if (!quedan.length) cumplir(); else avisar(MISIONES[mis].juntar ? `Quedan ${quedan.length}` : "¡Bien! Seguí", 1.5); }
      }
      if (mis != null && MISIONES[mis].seg) { reloj -= dt; if (reloj <= 0) { mis = null; avisar("⏱ Se acabó el tiempo. Probá de nuevo desde Misiones", 4); } }
      if (tMsg > 0) tMsg -= dt;
    }
    const rect = (x, y, w, h, color, r = 0) => { g.fillStyle = color; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
    const bola = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    function dibujarAuto(a){
      g.save(); g.translate(a.x, a.y); g.rotate(a.a);
      rect(-31, -15, 66, 38, "#0004", 10);
      for (const [x, y] of [[-24,-22],[10,-22],[-24,16],[10,16]]) rect(x, y, 14, 6, "#111", 2);
      rect(-33, -19, 66, 38, a.color, 10); rect(-18, -15, 9, 30, "#1c2740", 3); rect(8, -15, 11, 30, "#1c2740", 3);
      rect(30, -15, 4, 8, "#fff7c2"); rect(30, 7, 4, 8, "#fff7c2"); rect(-34, -15, 3, 8, "#e3202b"); rect(-34, 7, 3, 8, "#e3202b");
      g.restore();
    }
    function persona(x, y, a, remera, piel, pelo, ancho){
      bola(x + 3, y + 4, ancho, "#0004");
      g.save(); g.translate(x, y); g.rotate(a);
      bola(3, -ancho, 4.5, piel); bola(3, ancho, 4.5, piel); rect(-7, -ancho, 14, ancho*2, remera, 7); bola(1, 0, 9, piel);
      if (pelo) pelo(); g.restore();
    }
    const miPelo = () => { const k = CN.pelo[s.pelo], p = s.peinado; if (p == 5) return; if (p == 1) rect(-14, -9, 13, 18, k, 6); if (p == 2) bola(-10, 0, 5, k); if (p == 3) return rect(-8, -2.5, 17, 5, k, 2); if (p == 4) { for (const [x, y] of [[-5,-5],[-5,5],[2,-6],[2,6],[-8,0],[0,0]]) bola(x, y, 4.5, k); return; } bola(-2, 0, 8.5, k); };
    function dibujar(t){
      const dpr = Math.min(2, devicePixelRatio || 1), W = capa.clientWidth, H = capa.clientHeight;
      if (c.width != Math.round(W*dpr) || c.height != Math.round(H*dpr)) { c.width = Math.round(W*dpr); c.height = Math.round(H*dpr); }
      const z = Math.max(.55, Math.min(1.1, Math.min(W, H)/480))*s.zoom;
      const cx = Math.max(0, Math.min(FIN - W/z, yo.x - W/z/2)), cy = Math.max(0, Math.min(FIN - H/z, yo.y - H/z/2));
      g.setTransform(dpr*z, 0, 0, dpr*z, -cx*dpr*z, -cy*dpr*z);
      const visto = (x, y, w, h) => x + w > cx && y + h > cy && x < cx + W/z && y < cy + H/z;
      rect(cx, cy, W/z + 2, H/z + 2, "#3b3946");
      g.strokeStyle = "#ffe27a"; g.lineWidth = 4; g.setLineDash([28, 26]);
      for (let k = 0; k <= N; k++) { const m = k*P + R/2; g.beginPath(); g.moveTo(m, 0); g.lineTo(m, FIN); g.moveTo(0, m); g.lineTo(FIN, m); g.stroke(); }
      g.setLineDash([]);
      for (const b of bloques) {
        if (!visto(b.x, b.y, b.t, b.t)) continue;
        rect(b.x, b.y, b.t, b.t, "#b9b3c4");
        if (b.parque) { rect(b.x + 14, b.y + 14, b.t - 28, b.t - 28, "#4cae60", 14); for (const [x, y] of [[60,60],[260,90],[110,250],[280,270],[170,160]]) { bola(b.x + x + 6, b.y + y + 8, 30, "#0003"); bola(b.x + x, b.y + y, 30, "#23744a"); bola(b.x + x - 8, b.y + y - 8, 14, "#36a066"); } continue; }
        rect(b.x + 34, b.y + 34, b.t - 68, b.t - 68, "#0005"); rect(b.x + 34, b.y + 34, b.t - 68, b.t - 84, b.local ? "#e3202b" : b.color, 4);
        g.fillStyle = "#fff3"; g.fillRect(b.x + 54, b.y + 54, b.t - 108, b.t - 124);
        if (b.local) {
          g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 38px sans-serif"; g.fillText("PEDLAR CELL", b.x + 180, b.y + 140); g.font = "54px serif"; g.fillText("📱", b.x + 180, b.y + 215);
          rect(b.x + 154, b.y + 308, 52, 30, "#35e0ff", 4);
        } else rect(b.x + 80, b.y + 76, 48, 36, "#0004");
      }
      for (const p of gente) {
        const bx = p.i*P + R + 16, by = p.j*P + R + 16, L = 328, k = p.p % (L*4) % 1320, lado = Math.floor(k/330), f = (k % 330)/330*L;
        const [x, y] = [[bx + f, by], [bx + L, by + f], [bx + L - f, by + L], [bx, by + L - f]][lado % 4];
        if (visto(x - 15, y - 15, 30, 30)) persona(x, y, lado*Math.PI/2, p.color, p.piel, () => bola(-2, 0, 7, "#3a2416"), 9);
      }
      for (const a of [...trafico, ...parados]) if (visto(a.x - 40, a.y - 40, 80, 80)) dibujarAuto(a);
      if (!auto) for (const a of parados) { g.font = "20px serif"; g.textAlign = "center"; g.fillText("🔑", a.x, a.y - 34 + Math.sin(t/250)*4); }
      const obj = objetivo();
      if (mis != null) for (const o of MISIONES[mis].juntar ? quedan : [obj]) {
        g.strokeStyle = "#ffe14d"; g.lineWidth = 6; g.beginPath(); g.arc(o.x, o.y, 30 + Math.sin(t/160)*5, 0, 7); g.stroke();
        g.font = "28px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(MISIONES[mis].juntar ? "📦" : o.auto ? "🏁" : "⭐", o.x, o.y);
      }
      if (!auto) persona(yo.x, yo.y, yo.a, CN.remera[s.remera], CN.piel[s.piel], miPelo, [10,12,15][s.contextura]);
      g.font = "bold 15px sans-serif"; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineWidth = 3; g.strokeStyle = "#000"; g.strokeText(s.nombre, yo.x, yo.y - 30); g.fillStyle = "#fff"; g.fillText(s.nombre, yo.x, yo.y - 30);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (obj) { const x = (obj.x - cx)*z, y = (obj.y - cy)*z; if (x < 0 || y < 0 || x > W || y > H) { const a = Math.atan2(obj.y - yo.y, obj.x - yo.x); g.save(); g.translate((yo.x - cx)*z + Math.cos(a)*90, (yo.y - cy)*z + Math.sin(a)*90); g.rotate(a); g.fillStyle = "#ffe14d"; g.beginPath(); g.moveTo(18, 0); g.lineTo(-10, -13); g.lineTo(-10, 13); g.fill(); g.restore(); } }
      const px = palanca?.x ?? 80, py = palanca?.y ?? H - 90;
      bola(px, py, 56, "#ffffff2e"); bola(px + (palanca?.dx || 0)*40, py + (palanca?.dy || 0)*40, 24, "#ffffffcc");
      // mapa chico
      const e = 110/FIN; gm.clearRect(0, 0, 110, 110);
      for (const b of bloques) { gm.fillStyle = b.local ? "#e3202b" : b.parque ? "#4cae60" : "#8d8a9c"; gm.fillRect(b.x*e, b.y*e, b.t*e, b.t*e); }
      const punto = (p, col, r) => { gm.fillStyle = col; gm.beginPath(); gm.arc(p.x*e, p.y*e, r, 0, 7); gm.fill(); };
      for (const a of parados) punto(a, "#38b6ff", 2.5);
      if (mis != null) for (const o of MISIONES[mis].juntar ? quedan : [obj]) punto(o, "#ffe14d", 4);
      punto(yo, "#fff", 4);
      const m = mis == null ? null : MISIONES[mis];
      const texto = `<b style="color:#6dffb0;font-size:1.05rem">$${s.plata.toLocaleString("es-AR")}</b><br>` + (m ? `${obj.t}${m.seg ? ` · ⏱ ${Math.ceil(reloj)}s` : ""}` : "Abrí Misiones para ganar plata");
      if (hud.innerHTML != texto) hud.innerHTML = texto;
      cartel.hidden = tMsg <= 0; if (cartel.textContent != msg) cartel.textContent = msg;
      const bt = auto ? "Bajar" : "Subir al auto"; if (bAuto.textContent != bt) bAuto.textContent = bt;
      bAuto.style.opacity = auto || cerca() ? 1 : .5;
    }
    const cuadro = t => {
      if (!jugando) return;
      const dt = Math.min(.05, (t - (antes_ ?? t))/1000); antes_ = t;
      if (lista.style.display == "none") mover(dt);
      dibujar(t); raf = requestAnimationFrame(cuadro);
    };
    raf = requestAnimationFrame(cuadro);
    window.cnPrueba = {yo, parados, trafico, MISIONES, s, objetivo, empezar, subirBajar, teclas, get auto(){ return auto; }, get mis(){ return mis; }};
  }
  api.puntos(0, s.plata ? `Tu plata: $${s.plata.toLocaleString("es-AR")}` : "");
  creador();
}

// Las Gemas de Ra: cadena de gemas que avanza hacia la puerta; juntá 3 iguales
function gemas(campo){
  const W = 360, H = 580, D = 24, [c, g] = lienzo(campo, W, H), nv = api.nivel();
  c.style.touchAction = "none";
  const PUNTOS = [[400,50],[380,51],[300,54],[200,58],[100,65],[45,85],[36,115],[50,145],[85,175],[130,184],[175,168],[215,145],[250,138],[295,158],[322,200],[324,245],[305,285],[260,301],[210,301],[165,295],[120,280],[70,266],[45,285],[38,330],[48,375],[90,408],[130,410],[178,400],[200,394]];
  // camino suave (Catmull-Rom) medido por distancia recorrida
  const via = [];
  for (let i = 1; i < PUNTOS.length - 2; i++) for (let k = 0; k < 16; k++) {
    const t = k/16, [p0,p1,p2,p3] = [PUNTOS[i-1], PUNTOS[i], PUNTOS[i+1], PUNTOS[i+2]];
    const q = j => .5*(2*p1[j] + (p2[j]-p0[j])*t + (2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t + (3*p1[j]-p0[j]-3*p2[j]+p3[j])*t*t*t);
    const x = q(0), y = q(1), u = via.at(-1); via.push({x, y, s:u ? u.s + Math.hypot(x - u.x, y - u.y) : 0});
  }
  const L = via.at(-1).s;
  const en = s => { if (s <= 0) return {x:via[0].x - s, y:via[0].y}; let a = 0, b = via.length - 1; while (a < b) { const m = (a + b) >> 1; if (via[m].s < s) a = m + 1; else b = m; } return via[a]; };
  const GEMA = [["#e3394b","punto"], ["#2a8cf0","triangulo"], ["#27b357","rombo"], ["#f0b31c","penta"], ["#a457e0","cuadro"]];
  const colores = [3,4,5][nv], TIRO = {x:180, y:505}, clave_ = "pj_gemas_" + nv;
  let nivel = leer(clave_, 1), vidas = 3, puntos = 0, cadena = [], quedan, actual_, proxima, tiros = [], textos = [], mira = null, combo = 1, pausa = false, fin = false, llenando = true, hundiendo = false, antes_ = null, raf = 0;
  limpiar.push(() => cancelAnimationFrame(raf));
  const elegirColor = () => { const hay = [...new Set(cadena.map(b => b.color))]; return hay.length ? hay[azar(hay.length)] : azar(colores); };
  const nueva = () => { const u = cadena.at(-1), a = u && azar(100) < 45 ? u.color : azar(colores); return {color:a, bomba:azar(100) < 4, s:0}; };
  const armar = () => { cadena = []; tiros = []; textos = []; quedan = 30 + Math.min(10, nivel - 1)*5; llenando = true; hundiendo = false; combo = 1; actual_ = azar(colores); proxima = azar(colores); };
  const empujar = () => { for (let i = cadena.length - 2; i >= 0; i--) if (cadena[i].s < cadena[i+1].s + D) cadena[i].s = cadena[i+1].s + D; };
  const juntas = i => cadena[i].s - cadena[i+1].s <= D + .5;
  function revisar(i){
    let a = i, b = i; const col = cadena[i].color;
    while (a > 0 && cadena[a-1].color == col && juntas(a-1)) a--;
    while (b < cadena.length - 1 && cadena[b+1].color == col && juntas(b)) b++;
    if (b - a < 2) return false;
    if (cadena.slice(a, b + 1).some(x => x.bomba)) { a = Math.max(0, a - 2); b = Math.min(cadena.length - 1, b + 2); }
    const n = b - a + 1, centro = en(cadena[a + (n >> 1)].s), pts = n*10*combo;
    puntos += pts; textos.push({x:centro.x, y:centro.y, t:1, txt:"+" + pts + (combo > 1 ? ` ×${combo}` : ""), col:GEMA[col][0]});
    cadena.splice(a, n); api.puntos(puntos); return true;
  }
  function lanzar(x, y){
    if (fin || pausa || hundiendo || tiros.length) return;
    const a = Math.atan2(y - TIRO.y, x - TIRO.x);
    tiros.push({x:TIRO.x, y:TIRO.y, vx:Math.cos(a)*620, vy:Math.sin(a)*620, color:actual_});
    actual_ = proxima; proxima = elegirColor(); combo = 1; api.aviso("");
  }
  const cambiar = () => { [actual_, proxima] = [proxima, actual_]; };
  function insertar(t, k){
    const p = en(cadena[k].s), q = en(cadena[k].s + 4), adelante = (t.x - p.x)*(q.x - p.x) + (t.y - p.y)*(q.y - p.y) > 0;
    const i = adelante ? k : k + 1, bola_ = {color:t.color, bomba:false, s:adelante ? cadena[k].s + D : cadena[k].s};
    cadena.splice(i, 0, bola_); empujar(); revisar(i);
  }
  function mover(dt){
    for (const t of textos) t.t -= dt; textos = textos.filter(t => t.t > 0);
    if (fin || pausa) return;
    if (quedan > 0 && !hundiendo && (!cadena.length || cadena.at(-1).s >= D)) { const b = nueva(); b.s = cadena.length ? cadena.at(-1).s - D : 0; cadena.push(b); quedan--; }
    if (llenando && cadena.length && cadena[0].s > L*.32) llenando = false;
    const v = hundiendo ? 700 : llenando ? 150 : ([9,12,15][nv] + Math.min(10, nivel - 1)*.8);
    if (cadena.length) { cadena.at(-1).s += v*dt; empujar(); }
    // si a los dos lados del hueco hay el mismo color, la parte de adelante vuelve
    for (let i = cadena.length - 2; i >= 0 && !hundiendo; i--) {
      if (juntas(i) || cadena[i].color != cadena[i+1].color) continue;
      let a = i; while (a > 0 && juntas(a-1)) a--;
      const paso = Math.min(260*dt, cadena[i].s - cadena[i+1].s - D);
      for (let k = a; k <= i; k++) cadena[k].s -= paso;
      if (juntas(i)) { combo++; if (!revisar(i)) combo = 1; break; }
    }
    for (const t of tiros) {
      for (let paso = 0; paso < 4 && !t.usado; paso++) {
        t.x += t.vx*dt/4; t.y += t.vy*dt/4;
        const k = cadena.findIndex(b => { if (b.s < 0) return false; const p = en(b.s); return Math.hypot(p.x - t.x, p.y - t.y) < D - 2; });
        if (k >= 0) { t.usado = true; insertar(t, k); }
      }
    }
    tiros = tiros.filter(t => !t.usado && t.x > -20 && t.x < W + 20 && t.y > -20 && t.y < H + 20);
    if (hundiendo) { cadena = cadena.filter(b => b.s < L); if (!cadena.length) { if (--vidas <= 0) { fin = true; api.aviso(`La cadena llegó a la puerta. Hiciste ${puntos} puntos`); api.fin(); } else { armar(); api.aviso(`¡Cuidado! Te quedan ${vidas} vidas`); } } return; }
    if (cadena.length && cadena[0].s >= L) { hundiendo = true; tiros = []; return; }
    if (!quedan && !cadena.length) { puntos += 500; api.puntos(puntos); nivel++; guardar(clave_, nivel); armar(); api.aviso(`¡Nivel completado! +500. Vamos al ${nivel}`); api.fin(); }
  }
  const circulo = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const poligono = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); };
  function gema(x, y, col, bomba, r = D/2){
    const [color, marca] = GEMA[col], gr = g.createRadialGradient(x - r*.35, y - r*.4, 1, x, y, r);
    gr.addColorStop(0, "#fff"); gr.addColorStop(.25, color); gr.addColorStop(1, "#140a14"); circulo(x, y, r, gr);
    const m = r*.42;
    if (bomba) return poligono(Array.from({length:20}, (_, i) => { const a = i*Math.PI/10, d = i % 2 ? m*.6 : m*1.5; return [x + Math.cos(a)*d, y + Math.sin(a)*d]; }), "#fff");
    const lados = {triangulo:3, rombo:4, penta:5, cuadro:4}[marca];
    if (!lados) return circulo(x, y, m*.55, "#0009");
    const giro = marca == "cuadro" ? Math.PI/4 : -Math.PI/2;
    poligono(Array.from({length:lados}, (_, i) => { const a = giro + i*2*Math.PI/lados; return [x + Math.cos(a)*m, y + Math.sin(a)*m]; }), "#0009");
  }
  function dibujar(){
    const cielo = g.createLinearGradient(0, 0, 0, H); cielo.addColorStop(0, "#3d1c5c"); cielo.addColorStop(1, "#d07a40"); g.fillStyle = cielo; g.fillRect(0, 0, W, H);
    circulo(52, 24, 17, "#dcc090");
    for (const [x, y, a] of [[85,490,88],[180,505,75],[308,473,110]]) poligono([[x - a, H], [x, y], [x + a, H]], "#0000003d");
    g.lineCap = g.lineJoin = "round";
    for (const [ancho, col] of [[33,"#e3b866"],[29,"#4a2f1a"]]) { g.strokeStyle = col; g.lineWidth = ancho; g.beginPath(); via.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.stroke(); }
    const peligro = cadena.length && cadena[0].s > L*.78;
    const fx = via.at(-1).x, fy = via.at(-1).y;
    g.fillStyle = peligro && Date.now() % 500 < 250 ? "#e3202b" : "#e3b866"; g.beginPath(); g.roundRect(fx - 19, fy - 24, 38, 40, [19,19,0,0]); g.fill();
    g.fillStyle = "#0d0712"; g.beginPath(); g.roundRect(fx - 12, fy - 17, 24, 33, [12,12,0,0]); g.fill();
    for (const b of cadena) if (b.s >= 0 && b.s < L) { const p = en(b.s); gema(p.x, p.y, b.color, b.bomba); }
    if (mira && !pausa && !fin) { const a = Math.atan2(mira[1] - TIRO.y, mira[0] - TIRO.x); for (let i = 2; i < 14; i++) circulo(TIRO.x + Math.cos(a)*i*22, TIRO.y + Math.sin(a)*i*22, 2, "#ffffff99"); }
    // flor de loto lanzadora
    for (const [a, col] of [[-2.6,"#f49ac0"],[-.55,"#f49ac0"],[3.05,"#f49ac0"],[.1,"#f49ac0"],[2.3,"#1f7a6c"],[.85,"#1f7a6c"]]) { g.save(); g.translate(TIRO.x, TIRO.y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.ellipse(22, 0, 16, 8, 0, 0, 7); g.fill(); g.restore(); }
    circulo(TIRO.x, TIRO.y, 20, "#ffd36b"); gema(TIRO.x, TIRO.y - 8, actual_, false, 12); gema(TIRO.x, TIRO.y + 16, proxima, false, 8);
    for (const t of tiros) gema(t.x, t.y, t.color, false);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 19px serif";
    for (const t of textos) { g.lineWidth = 3; g.strokeStyle = "#000"; g.strokeText(t.txt, t.x, t.y - (1 - t.t)*26); g.fillStyle = "#fff"; g.fillText(t.txt, t.x, t.y - (1 - t.t)*26); }
    g.fillStyle = "#1b1030cc"; g.fillRect(0, H - 34, W, 34); g.fillStyle = "#ffe9b0"; g.font = "bold 15px serif";
    g.textAlign = "left"; g.fillText(`Nivel ${nivel}  ${"☥".repeat(Math.max(0, vidas))}`, 10, H - 17); g.textAlign = "center"; g.fillText(`quedan ${quedan + cadena.length}`, 215, H - 17);
    g.textAlign = "right"; g.fillText(pausa ? "▶" : "❚❚", W - 14, H - 17);
    if (pausa) { g.fillStyle = "#000a"; g.fillRect(0, 0, W, H - 34); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "bold 28px serif"; g.fillText("Pausa", W/2, H/2); }
  }
  const punto = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left)/r.width*W, (e.clientY - r.top)/r.height*H]; };
  api.on(c, "pointerdown", e => {
    e.preventDefault(); const [x, y] = punto(e);
    if (pausa || (y > H - 40 && x > W - 60)) { pausa = !pausa; return; }
    if (Math.hypot(x - TIRO.x, y - TIRO.y) < 36) return cambiar();
    mira = [x, y]; try { c.setPointerCapture(e.pointerId); } catch {}
  });
  api.on(c, "pointermove", e => { if (mira) mira = punto(e); });
  api.on(c, "pointerup", e => { if (!mira) return; const [x, y] = punto(e); mira = null; lanzar(x, y); });
  api.on(c, "pointercancel", () => mira = null);
  api.on(window, "blur", () => { if (!fin) pausa = true; });
  const cuadro = t => { const dt = Math.min(.05, (t - (antes_ ?? t))/1000); antes_ = t; mover(dt); dibujar(); raf = requestAnimationFrame(cuadro); };
  armar(); api.puntos(0); ayuda(campo, "Apuntá con el dedo y soltá para lanzar. Juntá 3 del mismo color. Tocá la flor para cambiar de gema. La estrella explota.");
  api.aviso("¡Que no lleguen a la puerta!"); raf = requestAnimationFrame(cuadro);
  window.gemasPrueba = {get cadena(){ return cadena; }, get actual(){ return actual_; }, get proxima(){ return proxima; }, get estado(){ return {nivel, vidas, puntos, quedan, fin, n:cadena.length, tiros:tiros.length}; }, en, L, lanzar, cambiar, mover};
}
