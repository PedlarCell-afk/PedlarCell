// bolos, pool, fútbol, tiro al blanco, carreras turbo y arena de robots: 10 niveles cada uno
const enLienzo = (c, e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * c.width, (e.clientY - r.top) / r.height * c.height]; };
const bola_ = (g, x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
// choque entre dos discos con masa
function chocan(a, b, e = .94){
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = a.r + b.r;
  if (!d || d >= min) return false;
  const nx = dx / d, ny = dy / d, sep = min - d, ma = a.m, mb = b.m;
  a.x -= nx * sep * mb / (ma + mb); a.y -= ny * sep * mb / (ma + mb); b.x += nx * sep * ma / (ma + mb); b.y += ny * sep * ma / (ma + mb);
  const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
  if (v <= 0) return false;
  const j = (1 + e) * v / (1/ma + 1/mb);
  a.vx -= j * nx / ma; a.vy -= j * ny / ma; b.vx += j * nx / mb; b.vy += j * ny / mb;
  return true;
}
function teclasFijas(mapa){
  const t = {};
  api.on(window, "keydown", e => { const k = mapa[e.key]; if (k) { e.preventDefault(); t[k] = true; } });
  api.on(window, "keyup", e => { const k = mapa[e.key]; if (k) t[k] = false; });
  return t;
}
function apretable(cont, texto, t, k, ancho = "30%"){
  const b = nodo("button", "b", texto); b.type = "button"; b.style.cssText = `width:${ancho};height:58px;touch-action:none;user-select:none;-webkit-user-select:none`;
  b.onpointerdown = e => { e.preventDefault(); t[k] = true; };
  for (const ev of ["pointerup","pointercancel","pointerleave"]) b.addEventListener(ev, () => t[k] = false);
  cont.append(b); return b;
}

function bolos(campo){
  const W = 300, H = 440, [c, g] = lienzo(campo, W, H), chicos = api.tema() == 1;
  c.style.touchAction = "none";
  const IZQ = 55, DER = 245, TURNOS = 3, META = api.t([9,11,13,15,17,19,21,22,24,25]);
  let turno = 1, tiro = 1, total = 0, previos = 0, palos, bola = null, desde = null, hasta = null, fin = false, quieto = 0;
  const armar = () => { palos = []; previos = 0; const r = chicos ? 7 : 10, sep = chicos ? 33 : 34;
    for (let f = 0; f < 4; f++) for (let i = 0; i <= f; i++) { const x = 150 + (i - f/2) * sep, y = 118 - f * sep * .85; palos.push({x, y, x0:x, y0:y, vx:0, vy:0, r, m:chicos ? .95 : 1, caido:false}); } };
  const marcador = () => api.puntos(0, `Turno ${Math.min(turno, TURNOS)} de ${TURNOS} · Tiro ${tiro} · Palos: ${total}`);
  const pintar = () => {
    g.fillStyle = "#15151c"; g.fillRect(0, 0, W, H); g.fillStyle = "#c8945a"; g.fillRect(IZQ, 0, DER - IZQ, H);
    g.strokeStyle = "#a9763f"; g.lineWidth = 1; for (let x = IZQ + 19; x < DER; x += 19) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    g.fillStyle = "#7a2a2a"; for (const x of [110,130,150,170,190]) { g.beginPath(); g.moveTo(x, 270 + Math.abs(x - 150) * .5); g.lineTo(x - 5, 286 + Math.abs(x - 150) * .5); g.lineTo(x + 5, 286 + Math.abs(x - 150) * .5); g.fill(); }
    for (const p of palos) if (!p.fuera) { bola_(g, p.x, p.y, p.r, p.caido ? "#ffffff55" : "#fff"); if (!p.caido) bola_(g, p.x, p.y, p.r * .45, "#e3202b"); }
    if (bola) bola_(g, bola.x, bola.y, bola.r, "#2563eb");
    else if (!fin) { const x = desde ? desde[0] : 150; bola_(g, x, 400, 15, "#2563eb");
      if (desde && hasta) { g.strokeStyle = "#fff9"; g.setLineDash([6,6]); g.beginPath(); g.moveTo(x, 400); g.lineTo(x + (hasta[0] - desde[0]) * 1.2, 400 + (hasta[1] - desde[1]) * 1.2); g.stroke(); g.setLineDash([]); } }
  };
  const terminar = () => {
    const caidos = palos.filter(p => p.caido).length, ahora = caidos - previos; total += ahora; previos = caidos; bola = null;
    const todos = caidos == 10;
    api.aviso(todos ? (tiro == 1 ? "¡CHUZA! 🎳🎉" : "¡Semipleno! 👏") : `${ahora} palos`);
    if (total >= META) { fin = true; marcador(); api.aviso(`¡Meta cumplida! ${total} palos 🎳`); return api.fin(true); }
    if (tiro == 2 || todos) { turno++; tiro = 1; if (turno > TURNOS) { fin = true; api.aviso(`Tiraste ${total} palos, faltaron ${META - total}`); marcador(); return api.fin(false); } armar(); }
    else { tiro = 2; palos.forEach(p => { if (p.caido) p.fuera = true; p.vx = p.vy = 0; }); }
    marcador();
  };
  api.on(c, "pointerdown", e => { if (bola || fin) return; const [x, y] = enLienzo(c, e); desde = [Math.max(IZQ + 15, Math.min(DER - 15, x)), y]; hasta = null; c.setPointerCapture?.(e.pointerId); api.aviso(""); });
  api.on(c, "pointermove", e => { if (desde) hasta = enLienzo(c, e); });
  api.on(c, "pointerup", e => {
    if (!desde || bola || fin) return; const [x, y] = enLienzo(c, e), dx = x - desde[0], dy = y - desde[1];
    if (dy > -30) { desde = hasta = null; return api.aviso("Deslizá el dedo hacia arriba para tirar"); }
    const ang = Math.atan2(dx, -dy), v = Math.max(5, Math.min(11, Math.hypot(dx, dy) / 20));
    bola = {x:desde[0], y:400, vx:Math.sin(ang) * v, vy:-Math.cos(ang) * v, r:13, m:2.2}; desde = hasta = null; quieto = 0;
  });
  api.every(16, () => {
    if (bola) {
      for (let s = 0; s < 4; s++) {
        bola.x += bola.vx / 4; bola.y += bola.vy / 4;
        if (bola.x < IZQ + bola.r || bola.x > DER - bola.r) { bola.canaleta = true; }
        if (bola.canaleta) { bola.vx = 0; bola.x = bola.x < 150 ? IZQ - 4 : DER + 4; }
        const vivos = palos.filter(p => !p.fuera);
        for (const p of vivos) { p.x += p.vx / 4; p.y += p.vy / 4; p.vx *= .975; p.vy *= .975; if (p.x < IZQ + p.r) p.vx = Math.abs(p.vx) * .6; if (p.x > DER - p.r) p.vx = -Math.abs(p.vx) * .6; }
        if (!bola.canaleta) for (const p of vivos) chocan(bola, p, .7);
        for (let i = 0; i < vivos.length; i++) for (let j = i + 1; j < vivos.length; j++) chocan(vivos[i], vivos[j], .85);
      }
      for (const p of palos) if (!p.caido && Math.hypot(p.x - p.x0, p.y - p.y0) > p.r * 1.1) p.caido = true;
      if (bola.y < -20 || ++quieto > 220) terminar();
    }
    pintar();
  });
  armar(); marcador(); pintar(); api.meta(`tirá ${META} palos en ${TURNOS} turnos`);
  ayuda(campo, "Apoyá el dedo donde querés largar la bola y deslizá hacia arriba. Más largo, más fuerte.");
}

function pool(campo){
  const W = 300, H = 500, [c, g] = lienzo(campo, W, H), R = 9, B = 20;
  c.style.touchAction = "none";
  const CANT = api.t([2,3,3,4,5,6,6,7,8,9]), BOCA = api.n([21,18,16]);
  let tiros = CANT + api.t([7,6,6,6,5,5,4,4,4,3]), fin = false, moviendo = false, mira = null;
  const HOYOS = [[B,B],[W-B,B],[B,H/2],[W-B,H/2],[B,H-B],[W-B,H-B]];
  const blanca = {x:150, y:390, vx:0, vy:0, r:R, m:1, color:"#fff"};
  const bolas = [blanca];
  const COL_ = ["#facc15","#2563eb","#e3202b","#7b3fe4","#ff7a00","#22a04f","#8a1f1f","#111","#0ea5e9"];
  for (let i = 0, f = 0; i < CANT; f++) for (let k = 0; k <= f && i < CANT; k++, i++) bolas.push({x:150 + (k - f/2) * R * 2.15, y:170 - f * R * 1.9, vx:0, vy:0, r:R, m:1, color:COL_[i % COL_.length]});
  const quedan = () => bolas.length - 1;
  const marcador = () => api.puntos(0, `Bolas: ${quedan()} · Tiros: ${tiros}`);
  const pintar = () => {
    caja(g, 0, 0, W, H, "#6b3f1d", 18); caja(g, B - 9, B - 9, W - 2*B + 18, H - 2*B + 18, "#0f7a45", 8);
    for (const [x, y] of HOYOS) bola_(g, x, y, BOCA * .78, "#050505");
    for (const b of bolas) { bola_(g, b.x, b.y, b.r, b.color); bola_(g, b.x - 3, b.y - 3, 2.5, "#fff9"); }
    if (mira && !moviendo && !fin) {
      const dx = mira.x0 - mira.x, dy = mira.y0 - mira.y, d = Math.hypot(dx, dy);
      if (d > 8) { const nx = dx / d, ny = dy / d, largo = api.n([190,130,80]);
        g.strokeStyle = "#fffc"; g.setLineDash([5,6]); g.lineWidth = 2; g.beginPath(); g.moveTo(blanca.x, blanca.y); g.lineTo(blanca.x + nx * largo, blanca.y + ny * largo); g.stroke(); g.setLineDash([]);
        g.strokeStyle = "#e8c48a"; g.lineWidth = 5; const s = R + 4 + Math.min(d, 110) * .4; g.beginPath(); g.moveTo(blanca.x - nx * s, blanca.y - ny * s); g.lineTo(blanca.x - nx * (s + 130), blanca.y - ny * (s + 130)); g.stroke(); }
    }
  };
  api.on(c, "pointerdown", e => { if (moviendo || fin) return; const [x, y] = enLienzo(c, e); mira = {x0:x, y0:y, x, y}; c.setPointerCapture?.(e.pointerId); api.aviso(""); });
  api.on(c, "pointermove", e => { if (mira) [mira.x, mira.y] = enLienzo(c, e); });
  api.on(c, "pointerup", e => {
    if (!mira || moviendo || fin) return; [mira.x, mira.y] = enLienzo(c, e);
    const dx = mira.x0 - mira.x, dy = mira.y0 - mira.y, d = Math.hypot(dx, dy); mira = null;
    if (d < 15) return api.aviso("Estirá el dedo hacia atrás y soltá");
    const v = Math.min(13, d / 11); blanca.vx = dx / d * v; blanca.vy = dy / d * v; tiros--; moviendo = true; marcador();
  });
  api.every(16, () => {
    if (moviendo) {
      for (let s = 0; s < 6; s++) {
        for (const b of bolas) { b.x += b.vx / 6; b.y += b.vy / 6; }
        for (let i = bolas.length - 1; i >= 0; i--) { const b = bolas[i];
          if (HOYOS.some(([x, y]) => Math.hypot(b.x - x, b.y - y) < BOCA)) {
            if (b == blanca) { Object.assign(blanca, {x:150, y:390, vx:0, vy:0}); api.aviso("Entró la blanca"); }
            else { bolas.splice(i, 1); api.aviso("¡Adentro! 🎱"); marcador(); }
            continue; }
          if (b.x < B + R) { b.x = B + R; b.vx = Math.abs(b.vx) * .85; } if (b.x > W - B - R) { b.x = W - B - R; b.vx = -Math.abs(b.vx) * .85; }
          if (b.y < B + R) { b.y = B + R; b.vy = Math.abs(b.vy) * .85; } if (b.y > H - B - R) { b.y = H - B - R; b.vy = -Math.abs(b.vy) * .85; } }
        for (let i = 0; i < bolas.length; i++) for (let j = i + 1; j < bolas.length; j++) chocan(bolas[i], bolas[j]);
      }
      for (const b of bolas) { b.vx *= .985; b.vy *= .985; if (Math.hypot(b.vx, b.vy) < .08) b.vx = b.vy = 0; }
      if (bolas.every(b => !b.vx && !b.vy)) {
        moviendo = false;
        if (!quedan()) { fin = true; api.aviso("¡Limpiaste la mesa! 🎱🎉"); api.fin(true); }
        else if (!tiros) { fin = true; api.aviso(`Te quedaron ${quedan()} bolas`); api.fin(false); }
      }
    }
    pintar();
  });
  marcador(); pintar(); api.meta(`embocá ${CANT} bolas con ${tiros} tiros`);
  ayuda(campo, "Arrastrá el dedo hacia atrás (como un taco) y soltá. La línea muestra para dónde va.");
}

function futbol(campo){
  const W = 300, H = 440, [c, g] = lienzo(campo, W, H), ARCO = 96;
  c.style.touchAction = "none";
  const VEL = 1.9, RIVAL = api.n([1.15,1.65,1.92]), ATAJA = api.n([1.2,2.4,3.3]);
  const j = (x, y, eq, rol) => ({x, y, x0:x, y0:y, eq, rol, espera:0});
  const todos = [j(150,300,0,"del"), j(75,340,0,"med"), j(225,340,0,"med"), j(150,418,0,"arq"), j(150,140,1,"del"), j(75,100,1,"med"), j(225,100,1,"med"), j(150,22,1,"arq")];
  const pelota = {x:150, y:220, vx:0, vy:0};
  let dueno = null, yo = todos[0], gl = 0, rv = 0, seg = 75, fin = false, andando = false, pausa = 0, dedo = null, tic = 0;
  const t = teclasFijas({ArrowLeft:"izq", ArrowRight:"der", ArrowUp:"arr", ArrowDown:"aba", " ":"patear", x:"pase"});
  const marcador = () => api.puntos(0, `Vos ${gl} - ${rv} Rival · ${seg}s`);
  const sacar = eq => { todos.forEach(p => { p.x = p.x0; p.y = p.y0; p.espera = 0; }); Object.assign(pelota, {x:150, y:220, vx:0, vy:0}); dueno = null; const p = todos[eq * 4]; p.x = 150; p.y = 220 + (eq ? -14 : 14); pausa = 45; };
  const lanzar = (p, tx, ty, v) => { const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1; pelota.x = p.x + dx/d * 15; pelota.y = p.y + dy/d * 15; pelota.vx = dx/d * v; pelota.vy = dy/d * v; dueno = null; p.espera = 22; };
  const ir = (p, x, y, v) => { const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (d > 1) { p.x += dx / d * Math.min(v, d); p.y += dy / d * Math.min(v, d); } };
  const cerca = lista => lista.reduce((a, b) => Math.hypot(b.x - pelota.x, b.y - pelota.y) < Math.hypot(a.x - pelota.x, a.y - pelota.y) ? b : a);
  const arrancar = () => { if (!andando && !fin) { andando = true; api.aviso(""); } };
  const patear = () => { arrancar(); if (dueno && dueno.eq == 0) { const lado = dedo ? Math.max(-34, Math.min(34, (dedo[0] - 150) * .5)) : (yo.x < 150 ? 24 : -24); lanzar(dueno, 150 + lado, -10, 6.4); } };
  const pasar = () => { arrancar(); if (dueno && dueno.eq == 0) { const libres = todos.filter(p => p.eq == 0 && p != dueno && p.rol != "arq"); const p = libres.reduce((a, b) => b.y < a.y ? b : a); lanzar(dueno, p.x, p.y - 12, 5.6); yo = p; } };
  api.on(c, "pointerdown", e => { arrancar(); dedo = enLienzo(c, e); c.setPointerCapture?.(e.pointerId); });
  api.on(c, "pointermove", e => { if (dedo) dedo = enLienzo(c, e); });
  for (const ev of ["pointerup","pointercancel"]) api.on(window, ev, e => { if (e.target == c) dedo = null; });
  const pad = nodo("div", "pad");
  for (const [txt, f] of [["🤝 Pase", pasar], ["⚽ Patear", patear]]) { const b = nodo("button", "b", txt); b.type = "button"; b.style.cssText = "width:45%;height:60px;touch-action:none"; b.onpointerdown = e => { e.preventDefault(); f(); }; pad.append(b); }
  campo.append(pad);
  const pintar = () => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#1d8a46" : "#21964d"; g.fillRect(0, i * 55, W, 55); }
    g.strokeStyle = "#fff9"; g.lineWidth = 2; g.strokeRect(8, 8, W - 16, H - 16); g.beginPath(); g.moveTo(8, 220); g.lineTo(W - 8, 220); g.stroke(); g.beginPath(); g.arc(150, 220, 40, 0, 7); g.stroke();
    g.strokeRect(75, 8, 150, 62); g.strokeRect(75, H - 70, 150, 62); g.fillStyle = "#fff"; g.fillRect(150 - ARCO/2, 0, ARCO, 8); g.fillRect(150 - ARCO/2, H - 8, ARCO, 8);
    for (const p of todos) { bola_(g, p.x, p.y + 3, 11, "#0004"); bola_(g, p.x, p.y, 11, p.rol == "arq" ? (p.eq ? "#111" : "#facc15") : p.eq ? "#2563eb" : "#e3202b"); bola_(g, p.x, p.y - 2, 5, "#f4c7a1");
      if (p == yo) { g.strokeStyle = "#facc15"; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, 16, 0, 7); g.stroke(); } }
    bola_(g, pelota.x, pelota.y, 6, "#fff"); bola_(g, pelota.x, pelota.y, 2, "#111");
  };
  api.every(16, () => {
    if (!andando || fin) return pintar();
    if (++tic % 62 == 0) { seg--; marcador(); if (seg <= 0) { fin = true; api.aviso(gl > rv ? `¡Ganaste ${gl} a ${rv}! 🏆` : gl == rv ? `Empate ${gl} a ${rv}` : `Perdiste ${gl} a ${rv}`); api.fin(gl > rv); return; } }
    if (pausa) { pausa--; return pintar(); }
    if (t.patear) { t.patear = false; patear(); } if (t.pase) { t.pase = false; pasar(); }
    // manejás al más cercano a la pelota
    if (dueno && dueno.eq == 0 && dueno.rol != "arq") yo = dueno; else if (tic % 15 == 0) yo = cerca(todos.filter(p => p.eq == 0 && p.rol != "arq"));
    const rival = cerca(todos.filter(p => p.eq == 1 && p.rol != "arq"));
    for (const p of todos) {
      if (p.espera) p.espera--;
      const atq = p.eq ? 1 : -1;
      if (p.rol == "arq") { ir(p, Math.max(150 - ARCO/2, Math.min(150 + ARCO/2, pelota.x)), p.y0, p.eq ? ATAJA : 1.7); if (dueno == p && !p.espera) lanzar(p, 60 + azar(180), 220, 6); continue; }
      if (p == yo) { let dx = (t.der ? 1 : 0) - (t.izq ? 1 : 0), dy = (t.aba ? 1 : 0) - (t.arr ? 1 : 0);
        if (dx || dy) ir(p, p.x + dx * 9, p.y + dy * 9, VEL); else if (dedo) ir(p, dedo[0], dedo[1], VEL); else if (!dueno) ir(p, pelota.x, pelota.y, VEL * .6); continue; }
      const v = p.eq ? RIVAL : 1.4;
      if (p.eq == 1 && dueno == p) { ir(p, 150 + Math.sin(tic / 40) * 50, H, v * .92); if (p.y > 300 && !p.espera && Math.random() < .06) lanzar(p, 150 + (azar(2) ? 1 : -1) * (10 + azar(34)), H + 10, api.n([4.6,5.6,6.6])); }
      else if (p == rival && p.eq == 1 || !dueno && p == cerca(todos.filter(q => q.eq == p.eq && q.rol != "arq" && q != yo))) ir(p, pelota.x, pelota.y, v);
      else ir(p, p.x0 + (pelota.x - 150) * .35, Math.max(45, Math.min(H - 45, pelota.y + (p.rol == "del" ? 60 : -30) * atq)), v * .8);
    }
    for (let i = 0; i < todos.length; i++) for (let k = i + 1; k < todos.length; k++) { const a = todos[i], b = todos[k], d = Math.hypot(b.x - a.x, b.y - a.y); if (d && d < 20) { const s = (20 - d) / 2 / d, dx = (b.x - a.x) * s, dy = (b.y - a.y) * s; a.x -= dx; a.y -= dy; b.x += dx; b.y += dy; } }
    for (const p of todos) { p.x = Math.max(12, Math.min(W - 12, p.x)); p.y = Math.max(12, Math.min(H - 12, p.y)); }
    if (dueno) {
      const atq = dueno.eq ? 1 : -1; pelota.x += (dueno.x - pelota.x) * .5; pelota.y += (dueno.y + atq * 12 - pelota.y) * .5; pelota.vx = pelota.vy = 0;
      // quite: el rival pegado puede robarla
      const ladron = todos.find(p => p.eq != dueno.eq && !p.espera && Math.hypot(p.x - dueno.x, p.y - dueno.y) < 22);
      if (ladron && dueno.rol != "arq" && Math.random() < (ladron.eq ? api.n([.015,.05,.11]) : .05)) { dueno.espera = 35; dueno = ladron; ladron.espera = 8; }
    } else {
      pelota.x += pelota.vx; pelota.y += pelota.vy; pelota.vx *= .983; pelota.vy *= .983;
      if (pelota.x < 12 || pelota.x > W - 12) { pelota.vx *= -.8; pelota.x = Math.max(12, Math.min(W - 12, pelota.x)); }
      const toma = todos.find(p => !p.espera && Math.hypot(p.x - pelota.x, p.y - pelota.y) < (p.rol == "arq" ? (p.eq ? api.n([16,20,23]) : 18) : 15));
      if (toma) { dueno = toma; if (toma.rol == "arq") toma.espera = 30; }
    }
    const enArco = Math.abs(pelota.x - 150) < ARCO/2;
    if (pelota.y < 10) { if (enArco) { gl++; marcador(); api.aviso("¡GOOOOL! ⚽🎉"); sacar(1); } else { pelota.y = 10; pelota.vy = Math.abs(pelota.vy) * .6; } }
    if (pelota.y > H - 10) { if (enArco) { rv++; marcador(); api.aviso("Gol del rival"); sacar(0); } else { pelota.y = H - 10; pelota.vy = -Math.abs(pelota.vy) * .6; } }
    pintar();
  });
  marcador(); pintar(); api.meta("ganá el partido (el empate no alcanza)"); api.aviso("Tocá la cancha para empezar");
  ayuda(campo, "Mantené el dedo en la cancha y tu jugador va hacia ahí (círculo amarillo). Con los botones pasás o pateás al arco.");
}

function blanco(campo){
  const W = 300, H = 420, [c, g] = lienzo(campo, W, H);
  c.style.touchAction = "none";
  const RADIO = api.n([36,27,19]), VEL = api.n([.5,1.5,2.8]), VIDA = api.n([200,150,105]), META = api.t([45,55,60,65,70,75,80,85,88,90]);
  let balas = 15, n = 0, dianas = [], marcas = [], fin = false, andando = false;
  const marcador = () => api.puntos(0, `Puntos: ${n} · Tiros: ${balas}`);
  const nueva = () => dianas.push({x:50 + azar(200), y:60 + azar(280), vx:(Math.random() < .5 ? -1 : 1) * VEL, vy:api.etapa() > 5 ? (Math.random() - .5) * VEL : 0, t:VIDA});
  const pintar = () => {
    const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, "#3a2a1a"); f.addColorStop(1, "#15100c"); g.fillStyle = f; g.fillRect(0, 0, W, H);
    for (const d of dianas) { [[1,"#fff"],[.72,"#2563eb"],[.45,"#e3202b"],[.18,"#facc15"]].forEach(([k, col]) => bola_(g, d.x, d.y, RADIO * k, col)); }
    for (const m of marcas) { g.fillStyle = "#fff"; g.font = "bold 18px sans-serif"; g.textAlign = "center"; g.fillText(m.txt, m.x, m.y - (40 - m.t) * .6); bola_(g, m.x, m.y, 3.5, "#000"); }
    for (let i = 0; i < balas; i++) caja(g, 10 + i * 13, H - 24, 7, 16, "#facc15", 3);
  };
  api.on(c, "pointerdown", e => {
    if (fin) return;
    if (!andando) { andando = true; api.aviso(""); return; }
    const [x, y] = enLienzo(c, e); balas--;
    let i = dianas.length - 1; while (i >= 0 && Math.hypot(dianas[i].x - x, dianas[i].y - y) > RADIO) i--;
    let pts = 0;
    if (i >= 0) { const k = Math.hypot(dianas[i].x - x, dianas[i].y - y) / RADIO; pts = k < .18 ? 10 : k < .45 ? 7 : k < .72 ? 4 : 2; dianas.splice(i, 1); nueva(); }
    n += pts; marcas.push({x, y, txt:pts ? (pts == 10 ? "¡CENTRO! +10" : "+" + pts) : "✕", t:40}); marcador();
    if (n >= META) { fin = true; api.aviso(`¡Qué puntería! ${n} puntos 🎯`); api.fin(true); }
    else if (!balas) { fin = true; api.aviso(`Hiciste ${n} puntos, faltaron ${META - n}`); api.fin(false); }
  });
  api.every(16, () => {
    if (andando && !fin) {
      for (const d of dianas) { d.x += d.vx; d.y += d.vy; if (d.x < RADIO || d.x > W - RADIO) d.vx *= -1; if (d.y < RADIO || d.y > H - 30 - RADIO) d.vy *= -1; d.t--; }
      dianas = dianas.filter(d => d.t > 0); while (dianas.length < 2) nueva();
    }
    marcas.forEach(m => m.t--); marcas = marcas.filter(m => m.t > 0); pintar();
  });
  nueva(); nueva(); marcador(); pintar(); api.meta(`sumá ${META} puntos con 15 tiros`); api.aviso("Tocá para empezar");
  ayuda(campo, "Tocá los blancos. Cuanto más al centro, más puntos. Se mueven y desaparecen.");
}

const PISTAS_TURBO = [
  {cielo:["#0b0b2a","#3b1d5e"], pasto:["#14141f","#191927"], calle:["#33333d","#38383f"], borde:["#ff3ea5","#35e0ff"], adorno:"🏙️"},
  {cielo:["#4aa8ff","#cfeaff"], pasto:["#2f9e44","#37b24d"], calle:["#555","#5c5c5c"], borde:["#e3202b","#fff"], adorno:"🌳"},
  {cielo:["#8fa9c4","#e8f1fb"], pasto:["#dfe9f3","#f4f8fc"], calle:["#6b7280","#737a87"], borde:["#2563eb","#fff"], adorno:"🌲"}];
function turbo(campo){
  const W = 320, H = 380, HOR = 140, [c, g] = lienzo(campo, W, H), p = PISTAS_TURBO[api.tema()] || PISTAS_TURBO[0];
  c.style.touchAction = "none";
  const LARGO = 9000, TOPE = 9, PUESTO = api.t([3,3,3,2,2,2,2,1,1,1]), NIVEL = api.n([.84,.95,1.02]);
  const autos = [.9,.94,.97,1,1.03].map((k, i) => ({d:90 + i * 70, x:[-.55,.55,0,-.55,.55][i], v:TOPE * NIVEL * k, color:["#2563eb","#facc15","#22a04f","#b36bff","#f4f4f4"][i]}));
  let d = 0, x = 0, v = 0, nitros = 3, turboT = 0, fin = false, andando = false, golpe = 0;
  const t = teclasFijas({ArrowLeft:"izq", ArrowRight:"der", ArrowDown:"freno", " ":"nitro", ArrowUp:"nitro"});
  const curva = m => m < 500 ? 0 : Math.sin(m / 700) * .8 + Math.sin(m / 310) * .35;
  const puesto = () => 1 + autos.filter(a => a.d > d).length;
  const marcador = () => api.puntos(0, `Puesto ${puesto()}° de 6 · ${Math.round(v * 28)} km/h · Turbo: ${nitros}`);
  const auto = (cx, cy, k, color, fuego) => {
    caja(g, cx - 34*k, cy - 14*k, 12*k, 16*k, "#111", 3*k); caja(g, cx + 22*k, cy - 14*k, 12*k, 16*k, "#111", 3*k);
    caja(g, cx - 30*k, cy - 26*k, 60*k, 24*k, color, 8*k); caja(g, cx - 19*k, cy - 40*k, 38*k, 17*k, color, 8*k); caja(g, cx - 15*k, cy - 37*k, 30*k, 11*k, "#1c2b44", 4*k);
    g.fillStyle = "#ff3b3b"; g.fillRect(cx - 26*k, cy - 18*k, 11*k, 5*k); g.fillRect(cx + 15*k, cy - 18*k, 11*k, 5*k);
    if (fuego) for (const s of [-14, 14]) bola_(g, cx + s*k, cy + 4, (5 + Math.random() * 5) * k, "#ff9b1a");
  };
  // proyección: a más distancia, más arriba y más chico
  const ver = z => { const s = 60 / (60 + z); let giro = 0; for (let m = 0; m < z; m += 40) giro += curva(d + m) * (m / 40) * .9; return {s, y:HOR + (H - HOR) * s, cx:W/2 + giro * s * 2.2 - x * 150 * s}; };
  const pintar = () => {
    const f = g.createLinearGradient(0, 0, 0, HOR); f.addColorStop(0, p.cielo[0]); f.addColorStop(1, p.cielo[1]); g.fillStyle = f; g.fillRect(0, 0, W, HOR + 30);
    const pasos = []; for (let z = 0; z < 1400; z += z < 300 ? 14 : 45) pasos.push(z);
    for (let i = pasos.length - 2; i >= 0; i--) {
      const a = ver(pasos[i]), b = ver(pasos[i+1]), banda = Math.floor((d + pasos[i]) / 60) % 2;
      g.fillStyle = p.pasto[banda]; g.fillRect(0, b.y, W, a.y - b.y + 1);
      const trap = (ka, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(a.cx - ka*a.s, a.y + 1); g.lineTo(a.cx + ka*a.s, a.y + 1); g.lineTo(b.cx + ka*b.s, b.y); g.lineTo(b.cx - ka*b.s, b.y); g.fill(); };
      trap(178, p.borde[banda]); trap(160, p.calle[banda]); if (banda) { trap(56, "#fff9"); trap(50, p.calle[banda]); }
      if (d + pasos[i] <= LARGO && d + pasos[i+1] > LARGO) trap(160, "#fff");
    }
    g.textAlign = "center"; g.textBaseline = "bottom";
    for (let k = Math.floor(d / 240) + 5; k > d / 240; k--) { const q = ver(k * 240 - d); g.font = Math.round(110 * q.s) + "px serif"; g.fillText(p.adorno, q.cx + (k % 2 ? -1 : 1) * 250 * q.s, q.y); }
    for (const a of [...autos].sort((m, n) => n.d - m.d)) { const z = a.d - d; if (z > -10 && z < 900) { const q = ver(Math.max(0, z)); auto(q.cx + a.x * 150 * q.s, q.y - 4, q.s * 1.25, a.color); } }
    if (!(golpe % 6 > 2)) auto(W/2, H - 14, 1.35, "#e3202b", turboT > 0);
    caja(g, 10, 8, W - 20, 7, "#0007", 3); caja(g, 10, 8, Math.max(7, (W - 20) * Math.min(1, d / LARGO)), 7, "#facc15", 3);
  };
  const arrancar = () => { if (!andando && !fin) { andando = true; api.aviso(""); } };
  api.on(window, "keydown", e => { if (e.key.startsWith("Arrow")) arrancar(); });
  api.on(c, "pointerdown", arrancar);
  const pad = nodo("div", "pad");
  for (const [txt, k] of [["◀","izq"], ["🔥 Turbo","nitro"], ["▶","der"]]) apretable(pad, txt, t, k).addEventListener("pointerdown", arrancar);
  campo.append(pad);
  api.every(30, () => {
    if (!andando || fin) return;
    if (t.nitro && nitros && !turboT) { nitros--; turboT = 70; } t.nitro = false;
    if (turboT) turboT--; if (golpe) golpe--;
    const afuera = Math.abs(x) > 1.05, max = (turboT ? TOPE * 1.35 : TOPE) * (afuera ? .5 : 1);
    v += ((t.freno ? 3 : max) - v) * .035;
    x += ((t.der ? 1 : 0) - (t.izq ? 1 : 0)) * .045 - curva(d) * v / TOPE * .022;
    x = Math.max(-1.5, Math.min(1.5, x)); d += v;
    for (const a of autos) { a.d += a.v * Math.min(1, .25 + d / 500); if (!golpe && Math.abs(a.d - d - 12) < 16 && Math.abs(a.x - x) < .36) { golpe = 35; v *= .45; a.d += 20; api.aviso("¡Choque! 💥"); api.after(700, () => { if (!fin) api.aviso(""); }); } }
    if (d >= LARGO) { fin = true; const q = puesto(); api.aviso(q <= PUESTO ? `🏁 ¡Llegaste ${q}°! 🏆` : `🏁 Llegaste ${q}°, necesitabas ${PUESTO}°`); api.fin(q <= PUESTO); }
    marcador(); pintar();
  });
  marcador(); pintar(); api.meta(PUESTO == 1 ? "salí primero" : `llegá entre los ${PUESTO} primeros`); api.aviso("Tocá para largar");
  ayuda(campo, "El auto acelera solo. Doblá con las flechas, evitá a los rivales y usá el turbo en las rectas.");
}

function arena(campo){
  const W = 320, H = 300, [c, g] = lienzo(campo, W, H), COLS = 160, FOV = 1.1;
  c.style.touchAction = "none";
  const MAPA = ["############","#..........#","#..##...#..#","#..#....#..#","#.......#..#","#....##....#","#....##....#","#..#.......#","#..#....#..#","#..#...##..#","#..........#","############"];
  const pared = (x, y) => MAPA[y | 0]?.[x | 0] != ".";
  const META = api.t([3,4,5,6,7,8,9,10,11,12]), VR = api.n([.012,.019,.028]), DANO = api.n([5,7,9]), A_LA_VEZ = api.t([1,1,2,2,2,2,3,3,3,3]);
  let px = 1.5, py = 1.5, ang = .7, vida = 100, balas = 12, carga = 0, bajas = 0, robots = [], fin = false, andando = false, fogonazo = 0, dolor = 0, arrastre = null, prof = [];
  const t = teclasFijas({ArrowLeft:"izq", ArrowRight:"der", ArrowUp:"av", ArrowDown:"atras", " ":"tiro"});
  const marcador = () => api.puntos(0, `Vida ${Math.max(0, Math.round(vida))} · Balas ${carga ? "…" : balas} · Robots ${bajas}/${META}`);
  const aparecer = () => { let x, y, i = 0; do { x = 1.5 + azar(10); y = 1.5 + azar(10); } while ((pared(x, y) || Math.hypot(x - px, y - py) < 5) && ++i < 200); robots.push({x, y, cd:60 + azar(40), vida:api.etapa() > 6 ? 2 : 1, flash:0}); };
  const linea = (x1, y1, x2, y2) => { const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 8); for (let i = 1; i < n; i++) if (pared(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n)) return false; return true; };
  const relativo = r => { let a = Math.atan2(r.y - py, r.x - px) - ang; return Math.atan2(Math.sin(a), Math.cos(a)); };
  const disparar = () => {
    if (fin || carga) return;
    if (!andando) { andando = true; api.aviso(""); }
    balas--; fogonazo = 5; if (!balas) { carga = 60; api.aviso("Recargando…"); }
    const r = robots.filter(r => { const d = Math.hypot(r.x - px, r.y - py); return Math.abs(relativo(r)) < Math.atan(.32 / d) + .025 && linea(px, py, r.x, r.y); }).sort((a, b) => Math.hypot(a.x - px, a.y - py) - Math.hypot(b.x - px, b.y - py))[0];
    if (r) { r.flash = 6; if (--r.vida <= 0) { robots.splice(robots.indexOf(r), 1); bajas++; api.aviso("¡Robot desactivado! 🤖"); if (bajas >= META) { fin = true; api.aviso("¡Arena limpia! 🏆"); api.fin(true); } } }
    marcador();
  };
  const pintar = () => {
    g.fillStyle = "#1a2140"; g.fillRect(0, 0, W, H / 2); g.fillStyle = "#3b3b45"; g.fillRect(0, H / 2, W, H / 2);
    for (let i = 0; i < COLS; i++) {
      const a = ang + (i / COLS - .5) * FOV, dx = Math.cos(a), dy = Math.sin(a); let d = .02; while (d < 18 && !pared(px + dx * d, py + dy * d)) d += .02;
      const hx = px + dx * d, hy = py + dy * d, lado = Math.abs(hx - Math.round(hx)) < Math.abs(hy - Math.round(hy)), dp = d * Math.cos(a - ang), alto = Math.min(H, H / dp), luz = Math.max(14, 52 - dp * 5);
      prof[i] = dp; g.fillStyle = `hsl(${lado ? 205 : 220} 45% ${lado ? luz : luz * .75}%)`; g.fillRect(i * W / COLS, (H - alto) / 2, W / COLS + 1, alto);
    }
    for (const r of [...robots].sort((a, b) => Math.hypot(b.x - px, b.y - py) - Math.hypot(a.x - px, a.y - py))) {
      const a = relativo(r), d = Math.hypot(r.x - px, r.y - py) * Math.cos(a); if (Math.abs(a) > FOV * .75 || d < .2) continue;
      const cx = W/2 + a / FOV * W, alto = H / d * .7, an = alto * .6, piso = H/2 + H / d / 2;
      if (d > prof[Math.max(0, Math.min(COLS - 1, cx * COLS / W | 0))] + .3) continue;
      const col = r.flash ? "#fff" : r.vida > 1 ? "#b36bff" : "#ff7a00", y = piso - alto;
      caja(g, cx - an*.4, y + alto*.35, an*.8, alto*.42, col, an*.1); caja(g, cx - an*.27, y + alto*.08, an*.54, alto*.24, col, an*.1);
      bola_(g, cx - an*.12, y + alto*.2, an*.07, "#0ff"); bola_(g, cx + an*.12, y + alto*.2, an*.07, "#0ff");
      caja(g, cx - an*.3, y + alto*.76, an*.18, alto*.24, "#555", 2); caja(g, cx + an*.12, y + alto*.76, an*.18, alto*.24, "#555", 2); caja(g, cx - an*.04, y, an*.08, alto*.1, "#999", 1);
    }
    g.strokeStyle = "#7dff9e"; g.lineWidth = 2; g.beginPath(); g.moveTo(W/2 - 10, H/2); g.lineTo(W/2 - 3, H/2); g.moveTo(W/2 + 3, H/2); g.lineTo(W/2 + 10, H/2); g.moveTo(W/2, H/2 - 10); g.lineTo(W/2, H/2 - 3); g.moveTo(W/2, H/2 + 3); g.lineTo(W/2, H/2 + 10); g.stroke();
    if (fogonazo) bola_(g, W/2, H - 62, 10 + fogonazo * 2, "#ffd84a");
    caja(g, W/2 - 14, H - 55, 28, 60, "#262a33", 6); caja(g, W/2 - 7, H - 66, 14, 24, "#4b5262", 3); caja(g, W/2 - 5, H - 30, 10, 8, "#35e0ff", 2);
    if (dolor) { g.fillStyle = `rgba(227,32,43,${dolor / 30})`; g.fillRect(0, 0, W, H); }
    // mini mapa
    for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { g.fillStyle = MAPA[y][x] == "#" ? "#ffffff66" : "#00000055"; g.fillRect(6 + x*4, 6 + y*4, 4, 4); }
    bola_(g, 6 + px*4, 6 + py*4, 2.5, "#7dff9e"); for (const r of robots) bola_(g, 6 + r.x*4, 6 + r.y*4, 2.5, "#ff7a00");
  };
  // en la pantalla: arrastrar para mirar, tocar para disparar
  api.on(c, "pointerdown", e => { arrastre = {x:e.clientX, x0:e.clientX, t:Date.now()}; c.setPointerCapture?.(e.pointerId); if (!andando) { andando = true; api.aviso(""); } });
  api.on(c, "pointermove", e => { if (arrastre) { ang += (e.clientX - arrastre.x) * .008; arrastre.x = e.clientX; } });
  api.on(c, "pointerup", e => { if (arrastre && Math.abs(e.clientX - arrastre.x0) < 8 && Date.now() - arrastre.t < 350) disparar(); arrastre = null; });
  const pad = nodo("div", "pad");
  for (const [txt, k] of [["↺","izq"], ["▲","av"], ["▼","atras"], ["↻","der"], ["🔫","tiro"]]) apretable(pad, txt, t, k, "18%").addEventListener("pointerdown", () => { if (!andando && !fin) { andando = true; api.aviso(""); } });
  campo.append(pad);
  const andar = (dx, dy) => { if (!pared(px + dx + Math.sign(dx) * .2, py)) px += dx; if (!pared(px, py + dy + Math.sign(dy) * .2)) py += dy; };
  let recarga = 0;
  api.every(30, () => {
    if (fogonazo) fogonazo--; if (dolor) dolor--;
    if (andando && !fin) {
      ang += ((t.der ? 1 : 0) - (t.izq ? 1 : 0)) * .065;
      const paso = ((t.av ? 1 : 0) - (t.atras ? 1 : 0)) * .07; if (paso) andar(Math.cos(ang) * paso, Math.sin(ang) * paso);
      if (recarga) recarga--; if (t.tiro && !recarga) { recarga = 8; disparar(); }
      if (carga && !--carga) { balas = 12; api.aviso(""); marcador(); }
      if (robots.length < Math.min(A_LA_VEZ, META - bajas)) aparecer();
      for (const r of robots) {
        if (r.flash) r.flash--;
        const d = Math.hypot(px - r.x, py - r.y), veo = linea(r.x, r.y, px, py);
        if (d > 2) { let a = Math.atan2(py - r.y, px - r.x); for (const giro of [0, .9, -.9, 1.8, -1.8]) { const nx = r.x + Math.cos(a + giro) * VR, ny = r.y + Math.sin(a + giro) * VR; if (!pared(nx + Math.cos(a + giro) * .25, ny + Math.sin(a + giro) * .25)) { r.x = nx; r.y = ny; break; } } }
        if (veo && d < 7 && --r.cd <= 0) { r.cd = api.r([125,100,80]) + azar(30); if (Math.random() < .75) { vida -= DANO; dolor = 12; marcador(); } }
      }
      if (vida <= 0) { fin = true; marcador(); api.aviso("Te desactivaron los robots"); api.fin(false); }
    }
    pintar();
  });
  marcador(); pintar(); api.meta(`desactivá ${META} robots`); api.aviso("Tocá para entrar a la arena");
  ayuda(campo, "Arrastrá la pantalla para mirar y tocala para disparar. Con las flechas caminás.");
}
