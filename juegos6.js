// Fútbol 3D: cámara de TV, jugadores articulados, arqueros, público y sonido. 10 niveles.
const F3D_CSS = `
.f3d{position:relative;width:100%;aspect-ratio:3/4;max-height:74vh;background:#0a1020;border-radius:14px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.f3d.grande{position:fixed;inset:0;z-index:70;width:100vw;height:100dvh;max-height:none;aspect-ratio:auto;border-radius:0}
.f3d canvas.vista{display:block;width:100%;height:100%;touch-action:none}
.f3d .marca{position:absolute;top:8px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:#0b0b12d9;border-radius:10px;padding:5px 8px;font-weight:800;font-size:.8rem;color:#fff;white-space:nowrap;pointer-events:none}
.f3d .marca i{width:10px;height:16px;border-radius:3px;display:inline-block}
.f3d .marca b{font-size:1.15rem;color:#facc15}
.f3d .cartel{position:absolute;top:26%;left:0;right:0;text-align:center;font-size:2.6rem;font-weight:900;color:#fff;text-shadow:0 3px 0 #e3202b,0 6px 18px #000;pointer-events:none}
.f3d .palanca{position:absolute;left:14px;bottom:14px;width:118px;height:118px;border-radius:50%;background:#ffffff1f;border:2px solid #ffffff55;touch-action:none}
.f3d .palanca i{position:absolute;left:34px;top:34px;width:46px;height:46px;border-radius:50%;background:#ffffffd0;box-shadow:0 3px 10px #0007}
.f3d .bot{position:absolute;border-radius:50%;border:2px solid #fff9;color:#fff;font:800 .72rem system-ui;touch-action:none;padding:0;width:66px;height:66px;box-shadow:0 4px 12px #0008}
.f3d .tiro{right:12px;bottom:46px;background:#e3202bd9;width:78px;height:78px;font-size:.85rem}
.f3d .pase{right:96px;bottom:14px;background:#2563ebd9}
.f3d .pique{right:22px;bottom:134px;background:#16a34ad9;width:58px;height:58px}
.f3d .chico{position:absolute;top:8px;background:#0b0b12d9;color:#fff;border:0;border-radius:10px;width:38px;height:34px;font-size:1rem}
.f3d .radar{position:absolute;width:96px;height:62px;top:44px;left:50%;transform:translateX(-50%);opacity:.85;pointer-events:none}
.f3d .potencia{position:absolute;right:14px;bottom:200px;width:74px;height:9px;background:#0008;border-radius:5px;overflow:hidden;display:none}
.f3d .potencia i{display:block;height:100%;width:0;background:#facc15}
`;

function futbol3d(campo){
  if (!document.getElementById("f3dcss")) { const s = document.createElement("style"); s.id = "f3dcss"; s.textContent = F3D_CSS; document.head.append(s); }
  const caja_ = nodo("div", "f3d", `<div class="cartel">Cargando…</div>`);
  campo.append(caja_);
  $("pantalla").hidden = true;
  ayuda(campo, "Palanca para moverte. PASE, TIRO (mantené para más fuerza) y PIQUE. Sin la pelota: TIRO barre y PASE cambia de jugador. En PC: flechas, X pase, espacio tiro, Z pique.");
  api.meta("ganá el partido");
  let vivo = true; limpiar.push(() => { vivo = false; });
  import("./vendor/three.module.min.js").then(T => { if (vivo) partido3d(T, caja_); })
    .catch(() => { if (vivo) caja_.querySelector(".cartel").textContent = "No se pudo cargar. Revisá la conexión."; });
}

function partido3d(T, caja_){
  const LX = 30, LZ = 19, ARCO = 5.2, ALTO = 3.2, DT = 1/60;
  const VEL_R = api.n([5.6,7,8.1]), ARQ_R = api.n([4.2,6,7.6]), QUITE = api.n([.5,1.1,2]), DUDA = api.n([.9,.45,.18]), PRECISION = api.n([2.6,1.4,.6]);
  const alea = (a, b) => a + Math.random() * (b - a), lim = (v, a, b) => Math.max(a, Math.min(b, v));

  caja_.innerHTML = `<div class="marca"><i style="background:#e3202b"></i>PEDLAR <b>0 - 0</b> RIVAL<i style="background:#2563eb"></i><span>1:30</span></div>
    <canvas class="radar" width="96" height="62"></canvas><div class="cartel"></div><button class="chico son" style="left:8px">🔊</button><button class="chico gr" style="right:8px">⛶</button>
    <div class="palanca"><i></i></div><div class="potencia"><i></i></div><button class="bot pique">PIQUE</button><button class="bot pase">PASE</button><button class="bot tiro">TIRO</button>`;
  const q = s => caja_.querySelector(s);
  let renderer;
  try { renderer = new T.WebGLRenderer({antialias:true, powerPreference:"high-performance"}); }
  catch { caja_.innerHTML = '<div class="cartel" style="font-size:1.1rem">Este equipo no puede mostrar gráficos 3D.</div>'; return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.domElement.className = "vista"; caja_.prepend(renderer.domElement);
  const escena = new T.Scene(); escena.background = new T.Color("#16264d"); escena.fog = new T.Fog("#16264d", 70, 140);
  const camara = new T.PerspectiveCamera(42, 1, .5, 220);
  escena.add(new T.HemisphereLight("#dfeaff", "#274a2c", 1.5));
  const sol = new T.DirectionalLight("#fff4de", 1.7); sol.position.set(12, 30, 18); escena.add(sol);

  const lienzoTex = (w, h, dibujar) => { const c = document.createElement("canvas"); c.width = w; c.height = h; dibujar(c.getContext("2d")); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  const mat = (color, extra) => new T.MeshLambertMaterial({color, ...extra});
  const malla = (geo, m, x = 0, y = 0, z = 0, padre = escena) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); padre.add(o); return o; };

  // césped con franjas y líneas
  const E = 16;
  const pasto = lienzoTex(72 * E, 50 * E, g => {
    for (let i = 0; i < 18; i++) { g.fillStyle = i % 2 ? "#2f8f3e" : "#379c47"; g.fillRect(i * 4 * E, 0, 4 * E, 50 * E); }
    for (let i = 0; i < 5000; i++) { g.fillStyle = Math.random() < .5 ? "#ffffff0d" : "#0000000f"; g.fillRect(Math.random() * 72 * E, Math.random() * 50 * E, 3, 6); }
    const X = x => (x + 36) * E, Z = z => (z + 25) * E; g.strokeStyle = "#ffffffd8"; g.lineWidth = 3;
    const rect = (x, z, w, h) => g.strokeRect(X(x), Z(z), w * E, h * E);
    rect(-LX, -LZ, 2*LX, 2*LZ); g.beginPath(); g.moveTo(X(0), Z(-LZ)); g.lineTo(X(0), Z(LZ)); g.stroke();
    g.beginPath(); g.arc(X(0), Z(0), 6*E, 0, 7); g.stroke(); g.beginPath(); g.arc(X(0), Z(0), 4, 0, 7); g.stroke();
    for (const s of [-1,1]) { rect(s > 0 ? LX-11 : -LX, -11, 11, 22); rect(s > 0 ? LX-4 : -LX, -7, 4, 14); g.beginPath(); g.arc(X(s*(LX-8)), Z(0), 4, 0, 7); g.stroke(); }
  });
  const suelo = malla(new T.PlaneGeometry(72, 50), new T.MeshLambertMaterial({map:pasto})); suelo.rotation.x = -Math.PI/2;

  // carteles de publicidad
  const cartel = lienzoTex(1024, 64, g => { g.fillStyle = "#0b0b12"; g.fillRect(0, 0, 1024, 64); g.font = "900 38px system-ui"; g.textBaseline = "middle"; g.textAlign = "center";
    [["PEDLAR CELL","#ff3b47",170],["SERVICIO TÉCNICO","#35e0ff",512],["pedlarcell.com.ar","#facc15",853]].forEach(([t, c, x]) => { g.fillStyle = c; g.fillText(t, x, 34); }); });
  const matCartel = new T.MeshBasicMaterial({map:cartel});
  malla(new T.PlaneGeometry(62, 1.5), matCartel, 0, .75, -LZ - 2.4);
  for (const s of [-1,1]) { const c = malla(new T.PlaneGeometry(38, 1.5), matCartel, s * (LX + 4), .75, 0); c.rotation.y = -s * Math.PI/2; }

  // tribunas con público
  const gente = [], cuerpoGeo = new T.BoxGeometry(.55, .8, .4), cabezaGeo = new T.SphereGeometry(.24, 6, 5);
  const puestos = [];
  for (let f = 0; f < 7; f++) {
    for (let x = -34; x <= 34; x += .95) puestos.push([x + alea(-.2, .2), 1 + f * 1.15, -LZ - 4 - f * 1.35]);
    for (const s of [-1,1]) for (let z = -20; z <= 20; z += .95) puestos.push([s * (LX + 5.5 + f * 1.35), 1 + f * 1.15, z + alea(-.2, .2)]);
    malla(new T.BoxGeometry(70, 1.1, 1.35), mat("#3a4256"), 0, f * 1.15 - .1, -LZ - 4 - f * 1.35);
    for (const s of [-1,1]) malla(new T.BoxGeometry(1.35, 1.1, 41), mat("#343c50"), s * (LX + 5.5 + f * 1.35), f * 1.15 - .1, 0);
  }
  const cuerpos = new T.InstancedMesh(cuerpoGeo, new T.MeshLambertMaterial(), puestos.length), cabezas = new T.InstancedMesh(cabezaGeo, new T.MeshLambertMaterial(), puestos.length);
  const ayudaObj = new T.Object3D(), tinte = new T.Color();
  const colores = ["#e3202b","#e3202b","#e3202b","#ffffff","#2563eb","#facc15","#22a04f","#111111","#b36bff"], pieles = ["#f1c7a3","#d49a6a","#8d5a3b","#f7d7bd"];
  const ubicar = (salto, t) => {
    puestos.forEach(([x, y, z], i) => { const h = salto ? Math.abs(Math.sin(t * 9 + i * 1.7)) * .55 * salto : 0;
      ayudaObj.position.set(x, y + h, z); ayudaObj.updateMatrix(); cuerpos.setMatrixAt(i, ayudaObj.matrix); ayudaObj.position.y += .62; ayudaObj.updateMatrix(); cabezas.setMatrixAt(i, ayudaObj.matrix); });
    cuerpos.instanceMatrix.needsUpdate = cabezas.instanceMatrix.needsUpdate = true;
  };
  puestos.forEach((_, i) => { cuerpos.setColorAt(i, tinte.set(colores[azar(colores.length)])); cabezas.setColorAt(i, tinte.set(pieles[azar(pieles.length)])); });
  ubicar(0, 0); escena.add(cuerpos, cabezas);

  // torres de luz
  for (const [x, z] of [[-40,-32],[40,-32]]) { malla(new T.CylinderGeometry(.3, .4, 20, 6), mat("#8b93a3"), x, 10, z); malla(new T.BoxGeometry(5, 2.4, .6), new T.MeshBasicMaterial({color:"#fffbe6"}), x, 20.5, z); }

  // arcos con red
  const blancoM = mat("#ffffff"), redM = new T.LineBasicMaterial({color:"#e8eefc", transparent:true, opacity:.45});
  for (const s of [-1,1]) {
    for (const z of [-ARCO, ARCO]) malla(new T.CylinderGeometry(.13, .13, ALTO, 8), blancoM, s * LX, ALTO/2, z);
    const tr = malla(new T.CylinderGeometry(.13, .13, ARCO*2, 8), blancoM, s * LX, ALTO, 0); tr.rotation.x = Math.PI/2;
    const p = [], F = 2.4, seg = (a, b) => p.push(...a, ...b);
    for (let z = -ARCO; z <= ARCO + .01; z += .65) { seg([s*LX, ALTO, z], [s*(LX+F), ALTO*.8, z]); seg([s*(LX+F), ALTO*.8, z], [s*(LX+F), 0, z]); }
    for (let y = 0; y <= ALTO*.8; y += .5) { seg([s*(LX+F), y, -ARCO], [s*(LX+F), y, ARCO]); for (const z of [-ARCO, ARCO]) seg([s*LX, y, z], [s*(LX+F), y, z]); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); escena.add(new T.LineSegments(g, redM));
  }

  // pelota
  const texPelota = lienzoTex(256, 128, g => { g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#151515";
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = i * 43 + (j % 2) * 21, y = 20 + j * 44; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.57; g.lineTo(x + Math.cos(a) * 11, y + Math.sin(a) * 11); } g.fill(); } });
  const pel = {m:malla(new T.SphereGeometry(.34, 16, 12), new T.MeshLambertMaterial({map:texPelota})), x:0, y:.34, z:0, vx:0, vy:0, vz:0};
  const sombraM = new T.MeshBasicMaterial({color:"#000", transparent:true, opacity:.28, depthWrite:false});
  const sombra = r => { const o = malla(new T.CircleGeometry(r, 16), sombraM, 0, .02, 0); o.rotation.x = -Math.PI/2; return o; };
  const sPel = sombra(.4);

  // jugadores articulados
  const geo = (w, h, d, dy = 0) => { const g = new T.BoxGeometry(w, h, d); g.translate(0, dy, 0); return g; };
  const capsula = (r, l, dy = 0) => { const g = new T.CapsuleGeometry(r, l, 3, 8); g.translate(0, dy, 0); return g; };
  function muneco({camiseta, short, medias, piel, pelo, num}){
    const raiz = new T.Group(), cuerpo = new T.Group(); raiz.add(cuerpo); escena.add(raiz);
    const mC = mat(camiseta), mP = mat(piel), mS = mat(short), mM = mat(medias), mB = mat("#111418"), mH = mat(pelo);
    const torso = malla(capsula(.34, .45), mC, 0, 1.52, 0, cuerpo); torso.scale.set(1.05, 1, .72);
    malla(geo(.6, .3, .4), mS, 0, 1.06, 0, cuerpo);
    const dorsal = lienzoTex(64, 64, g => { g.font = "900 46px system-ui"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.strokeStyle = "#000"; g.lineWidth = 5; g.strokeText(num, 32, 34); g.fillText(num, 32, 34); });
    const n = malla(new T.PlaneGeometry(.42, .42), new T.MeshBasicMaterial({map:dorsal, transparent:true}), 0, 1.6, -.27, cuerpo); n.rotation.y = Math.PI;
    malla(new T.SphereGeometry(.27, 12, 10), mP, 0, 2.18, 0, cuerpo);
    const cab = malla(new T.SphereGeometry(.29, 12, 8, 0, 6.29, 0, 1.5), mH, 0, 2.22, -.02, cuerpo); cab.rotation.x = -.25;
    for (const s of [-1,1]) malla(new T.SphereGeometry(.035, 6, 5), mB, s * .1, 2.2, .25, cuerpo);
    const pierna = s => { const cad = new T.Group(); cad.position.set(s * .18, 1.02, 0); cuerpo.add(cad);
      malla(capsula(.14, .26, -.24), mS, 0, 0, 0, cad); const rod = new T.Group(); rod.position.y = -.48; cad.add(rod);
      malla(capsula(.11, .3, -.23), mM, 0, 0, 0, rod); malla(geo(.22, .15, .4), mB, 0, -.48, .09, rod); return [cad, rod]; };
    const brazo = s => { const h = new T.Group(); h.position.set(s * .45, 1.82, 0); cuerpo.add(h);
      malla(capsula(.105, .22, -.17), mC, 0, 0, 0, h); malla(capsula(.085, .28, -.54), mP, 0, 0, 0, h); h.rotation.z = s * .18; return h; };
    return {raiz, cuerpo, pi:pierna(-1), pd:pierna(1), bi:brazo(-1), bd:brazo(1)};
  }

  const FORMA = [["arq",-28.5,0],["def",-17,-7],["def",-17,7],["med",-7,0],["del",-2,-9],["del",-2,9]];
  const todos = [];
  for (const eq of [0,1]) FORMA.forEach(([rol, x, z], i) => {
    const s = eq ? -1 : 1, arq = rol == "arq";
    const m = muneco({camiseta:arq ? (eq ? "#10b981" : "#facc15") : eq ? "#2563eb" : "#e3202b", short:eq ? "#f4f4f4" : "#111418", medias:eq ? "#2563eb" : "#e3202b", piel:pieles[azar(pieles.length)], pelo:["#16100b","#4a2c14","#c9a227","#2b2b2b"][azar(4)], num:arq ? 1 : [0,4,2,10,9,7][i]});
    todos.push({eq, rol, m, s:sombra(.55), x0:x * s, z0:z * s, x:x * s, z:z * s, vx:0, vz:0, dir:eq ? -Math.PI/2 : Math.PI/2, fase:alea(0, 6), pat:0, barre:0, caido:0, vuela:0, lado:1, espera:0, piensa:0});
  });
  const aro = malla(new T.RingGeometry(.75, 1, 24), new T.MeshBasicMaterial({color:"#facc15", side:T.DoubleSide, depthWrite:false}), 0, .03, 0); aro.rotation.x = -Math.PI/2;
  const flecha = malla(new T.ConeGeometry(.22, .45, 4), new T.MeshBasicMaterial({color:"#facc15"})); flecha.rotation.x = Math.PI;

  // ---------- sonido ----------
  let audio = null, ruido = null, ganHinchada = null, mudo = leer("pj_mudo", 0) == 1;
  function sonido(){
    if (mudo) return;
    if (audio) return audio.resume?.();
    try {
      audio = new AudioContext();
      ruido = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate); const d = ruido.getChannelData(0); let u = 0;
      for (let i = 0; i < d.length; i++) { u = u * .96 + (Math.random() * 2 - 1) * .2; d[i] = u; }
      const f = audio.createBufferSource(); f.buffer = ruido; f.loop = true; const filtro = audio.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 900;
      ganHinchada = audio.createGain(); ganHinchada.gain.value = .12; f.connect(filtro).connect(ganHinchada).connect(audio.destination); f.start();
    } catch { audio = null; }
  }
  const tono = (frec, dur, vol, tipo = "square", cae) => { if (!audio || mudo) return; const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime; o.type = tipo; o.frequency.setValueAtTime(frec, t); if (cae) o.frequency.exponentialRampToValueAtTime(cae, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(audio.destination); o.start(); o.stop(t + dur); };
  const silbato = (veces = 1) => { for (let i = 0; i < veces; i++) api.after(i * 320, () => { tono(2300, .25, .1); tono(2450, .25, .08); }); };
  const golpe = f => tono(150 + f * 4, .12, .25 + f * .008, "sine", 50);
  const ruge = (v, ms) => { if (!ganHinchada || mudo) return; const t = audio.currentTime; ganHinchada.gain.cancelScheduledValues(t); ganHinchada.gain.setValueAtTime(ganHinchada.gain.value, t); ganHinchada.gain.linearRampToValueAtTime(v, t + .15); ganHinchada.gain.linearRampToValueAtTime(.12, t + ms / 1000); };
  limpiar.push(() => { audio?.close?.(); });

  // ---------- partido ----------
  let gl = 0, rv = 0, tiempo = 90, fin = false, jugando = false, pausa = 0, saque = 0, dueno = null, yo = todos[3], ultimo = 0, fiesta = null, reloj = 0, carga = -1;
  const marcador = () => { const m = q(".marca"); m.querySelector("b").textContent = `${gl} - ${rv}`; const s = Math.max(0, Math.ceil(tiempo)); m.querySelector("span").textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`; api.puntos(0, `Nivel ${api.etapa()} · Pedlar ${gl} - ${rv} Rival`); };
  const anunciar = (t, ms = 1600) => { const c = q(".cartel"); c.textContent = t; if (ms) api.after(ms, () => { if (c.textContent == t) c.textContent = ""; }); };
  function sacar(eq){
    todos.forEach(p => Object.assign(p, {x:p.x0, z:p.z0, vx:0, vz:0, pat:0, barre:0, caido:0, vuela:0, espera:0, dir:p.eq ? -Math.PI/2 : Math.PI/2}));
    const s = todos[eq * 6 + 3]; s.x = eq ? 1 : -1; s.z = 0;
    Object.assign(pel, {x:0, y:.34, z:0, vx:0, vy:0, vz:0}); dueno = s; ultimo = eq; if (!eq) yo = s; fiesta = null; saque = 1; s.piensa = 1;
  }
  const entrada = {x:0, z:0, pique:false};
  const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const mios = () => todos.filter(p => p.eq == 0 && p.rol != "arq");
  const masCerca = (l, o) => l.reduce((a, b) => dist(b, o) < dist(a, o) ? b : a);
  function soltar(p, vx, vy, vz){
    dueno = null; p.espera = .4; p.pat = .3; ultimo = p.eq;
    pel.x = p.x + Math.sin(p.dir) * .8; pel.z = p.z + Math.cos(p.dir) * .8; pel.y = .36; pel.vx = vx; pel.vy = vy; pel.vz = vz;
    golpe(Math.hypot(vx, vz)); saque = 0;
  }
  function rematar(p, fuerza, error){
    const gx = p.eq ? -LX : LX;
    // el palo al que apunta lo decide la palanca (o el lado libre)
    const rival = todos[p.eq ? 0 : 6];
    let obj = p.eq == 0 && Math.abs(entrada.z) > .25 ? entrada.z * (ARCO - .6) : (rival.z > 0 ? -1 : 1) * alea(2, ARCO - .8);
    obj += alea(-error, error);
    const dx = gx - p.x, dz = obj - p.z, d = Math.hypot(dx, dz) || 1, v = 17 + fuerza * 13;
    p.dir = Math.atan2(dx, dz); soltar(p, dx/d * v, 2 + fuerza * fuerza * 7 * lim(d / 20, .4, 1.1), dz/d * v);
    ruge(.35, 900);
  }
  function pasar(p){
    const dirx = entrada.x, dirz = entrada.z, con = p.eq == 0 && Math.hypot(dirx, dirz) > .3;
    let mejor = null, punt = -1e9;
    for (const c of todos) { if (c.eq != p.eq || c == p || c.rol == "arq") continue;
      const dx = c.x - p.x, dz = c.z - p.z, d = Math.hypot(dx, dz) || 1;
      const alineado = con ? (dx * dirx + dz * dirz) / d / Math.hypot(dirx, dirz) : (p.eq ? -dx : dx) / d;
      const libre = Math.min(...todos.filter(r => r.eq != p.eq).map(r => dist(r, c)));
      const v = alineado * 12 + Math.min(libre, 8) - Math.abs(d - 14) * .25; if (v > punt) { punt = v; mejor = c; } }
    if (!mejor) return;
    const tx = mejor.x + mejor.vx * .45, tz = mejor.z + mejor.vz * .45, dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz) || 1, v = lim(9 + d * .95, 12, 26);
    p.dir = Math.atan2(dx, dz); soltar(p, dx/d * v, d > 18 ? 5 : .6, dz/d * v);
    if (p.eq == 0) yo = mejor;
  }
  function barrer(p){ if (p.barre > 0 || p.caido > 0) return; p.barre = .5; p.vx = Math.sin(p.dir) * 11; p.vz = Math.cos(p.dir) * 11; }

  function mover(p, dx, dz, vel){
    const d = Math.hypot(dx, dz), k = Math.min(1, d);
    const ox = d > .05 ? dx / d * vel * k : 0, oz = d > .05 ? dz / d * vel * k : 0;
    p.vx += (ox - p.vx) * .16; p.vz += (oz - p.vz) * .16;
  }

  function pensar(p){
    const s = p.eq ? -1 : 1, gx = s * LX;
    if (p.rol == "arq") {
      if (p.vuela > 0) return;
      const propio = -s * LX;
      if (dueno == p) { p.piensa -= DT; p.vx *= .8; p.vz *= .8; p.dir = s * Math.PI/2; if (p.piensa <= 0) { const libres = todos.filter(c => c.eq == p.eq && c.rol != "arq"); const c = libres[azar(libres.length)]; const dx = c.x - p.x, dz = c.z - p.z, d = Math.hypot(dx, dz); p.dir = Math.atan2(dx, dz); soltar(p, dx/d * 19, 6, dz/d * 19); if (!p.eq) yo = c; } return; }
      const viene = !dueno && pel.vx * -s > 8 && Math.abs(pel.x - propio) < 20;
      let tz = lim(pel.z * .55, -ARCO + .8, ARCO - .8);
      if (viene) { const t = Math.abs((propio + s * 1 - pel.x) / pel.vx), zf = pel.z + pel.vz * t; if (Math.abs(zf) < ARCO + 1) { tz = zf;
        // se tira si no llega caminando
        if (t < .42 && Math.abs(zf - p.z) > 1 && Math.random() < (p.eq ? ARQ_R / 8.5 : .8)) { p.vuela = .75; p.lado = Math.sign(zf - p.z) || 1; p.vz = p.lado * (p.eq ? ARQ_R : 6.8) * 1.15; p.vx = 0; return; } } }
      const sale = !dueno && Math.abs(pel.x - propio) < 7 && Math.abs(pel.z) < 9 && Math.hypot(pel.vx, pel.vz) < 7;
      mover(p, (sale ? pel.x : propio + s * 1.2) - p.x, (sale ? pel.z : tz) - p.z, p.eq ? ARQ_R : 6.6);
      p.dir = Math.atan2(pel.x - p.x, pel.z - p.z); return;
    }
    const vel = p.eq ? VEL_R : 6.6;
    if (dueno == p) {
      // la compu con la pelota: encara, gambetea, pasa o remata
      p.piensa -= DT; const d = Math.hypot(gx - p.x, p.z);
      const marca = masCerca(todos.filter(r => r.eq != p.eq && r.rol != "arq"), p), apretado = dist(marca, p) < 3.2;
      if (p.piensa <= 0) { p.piensa = DUDA + alea(0, .35);
        if (d < 17 && Math.abs(p.z) < 12 && (d < 12 || apretado || Math.random() < .35)) return rematar(p, alea(.25, .75), p.eq ? PRECISION : 1.4);
        if (apretado && Math.random() < .55) return pasar(p); }
      mover(p, gx - p.x, -p.z * .5 + (apretado ? (p.z > marca.z ? 6 : -6) : 0), vel * .9); return;
    }
    const equipo = todos.filter(c => c.eq == p.eq && c.rol != "arq" && !(c.eq == 0 && c == yo));
    const atacan = dueno && dueno.eq == p.eq;
    const persigue = equipo.length && p == masCerca(equipo, pel) && !atacan && (p.eq == 1 || !dueno || dist(p, pel) < 14);
    if (persigue) {
      mover(p, pel.x + pel.vx * .25 - p.x, pel.z + pel.vz * .25 - p.z, vel);
      if (p.eq && dueno && dist(p, dueno) < 2.4 && dist(p, dueno) > 1.2 && Math.random() < QUITE * DT * .5) { p.dir = Math.atan2(dueno.x - p.x, dueno.z - p.z); barrer(p); }
    } else {
      // cada uno cubre su zona y se adelanta cuando su equipo tiene la pelota
      const avance = atacan ? (p.rol == "def" ? 10 : p.rol == "med" ? 15 : 20) : p.rol == "del" ? 6 : 0;
      mover(p, lim(p.x0 + s * avance + pel.x * .35, -LX + 4, LX - 5) - p.x, lim(p.z0 * (atacan ? 1.35 : .85) + pel.z * .25, -LZ + 2, LZ - 2) - p.z, vel * .8);
    }
  }

  function paso(){
    reloj += DT;
    if (fiesta) {
      fiesta.t -= DT;
      for (const p of todos) { const feliz = p.eq == fiesta.eq && p.rol != "arq"; if (feliz) mover(p, fiesta.x - p.x, fiesta.z - p.z, 6); else { p.vx *= .9; p.vz *= .9; } p.x += p.vx * DT; p.z += p.vz * DT; if (Math.hypot(p.vx, p.vz) > .5) p.dir = Math.atan2(p.vx, p.vz); p.vuela = Math.max(0, p.vuela - DT); }
      fisicaPelota(true);
      if (fiesta.t <= 0) { const e = fiesta.eq; if (tiempo <= 0) return terminar(); sacar(1 - e); silbato(); }
      return;
    }
    if (!jugando || fin) return;
    if (pausa > 0) { pausa -= DT; return; }
    // el saque dura un instante: si te movés del centro o pasa un segundo, arranca todo
    if (saque) { saque += DT; if (saque > 2.2 || Math.hypot(pel.x, pel.z) > 3) saque = 0; }
    if (!saque) { tiempo -= DT; if (tiempo <= 0 && (dueno || Math.abs(pel.x) < 18 || tiempo < -4)) { tiempo = 0; return terminar(); } }
    // jugador que manejás
    if (dueno && dueno.eq == 0 && dueno.rol != "arq") yo = dueno;
    else if (dueno && dueno.eq == 1 && dist(yo, pel) > 16) yo = masCerca(mios(), pel);
    else if (!dueno && (reloj * 60 | 0) % 24 == 0) { const c = masCerca(mios(), pel); if (dist(yo, pel) - dist(c, pel) > 6) yo = c; }
    if (carga >= 0) carga = Math.min(1, carga + DT * 1.5);
    for (const p of todos) {
      p.espera = Math.max(0, p.espera - DT); p.pat = Math.max(0, p.pat - DT);
      if (p.caido > 0) { p.caido -= DT; p.vx *= .85; p.vz *= .85; }
      else if (p.barre > 0) { p.barre -= DT; p.vx *= .96; p.vz *= .96; if (p.barre <= 0) p.caido = .35; }
      else if (p.vuela > 0) { p.vuela -= DT; p.vz *= .965; if (p.vuela <= 0) p.caido = .3; }
      else if (p == yo) {
        const m = Math.hypot(entrada.x, entrada.z);
        const v = (entrada.pique ? 9 : 6.8) * (dueno == p ? .9 : 1);
        if (m > .15) mover(p, entrada.x / m * 5, entrada.z / m * 5, v * Math.min(1, m));
        // sin tocar nada, va solo a buscar la pelota suelta
        else if (!dueno && !saque) mover(p, pel.x - p.x, pel.z - p.z, 4.5);
        else mover(p, 0, 0, 0);
      } else pensar(p);
      if (saque && dueno != p) { p.vx = p.vz = 0; }
      p.x = lim(p.x + p.vx * DT, -LX - 1.5, LX + 1.5); p.z = lim(p.z + p.vz * DT, -LZ - 1, LZ + 1);
      if (Math.hypot(p.vx, p.vz) > .7 && p.vuela <= 0 && !(p.rol == "arq")) p.dir = Math.atan2(p.vx, p.vz);
    }
    for (let i = 0; i < todos.length; i++) for (let k = i + 1; k < todos.length; k++) { const a = todos[i], b = todos[k], d = dist(a, b); if (d && d < 1) { const s = (1 - d) / 2 / d, dx = (b.x - a.x) * s, dz = (b.z - a.z) * s; a.x -= dx; a.z -= dz; b.x += dx; b.z += dz; } }

    if (dueno) {
      const p = dueno, ad = p.rol == "arq" ? .55 : .85 + Math.sin(reloj * 14) * .12 * Math.min(1, Math.hypot(p.vx, p.vz) / 5);
      pel.x += (p.x + Math.sin(p.dir) * ad - pel.x) * .45; pel.z += (p.z + Math.cos(p.dir) * ad - pel.z) * .45; pel.y = p.rol == "arq" ? 1.3 : .34; pel.vx = p.vx; pel.vz = p.vz; pel.vy = 0;
      for (const r of todos) {
        if (r.eq == p.eq || r.caido > 0 || p.rol == "arq" || saque) continue;
        const d = dist(r, pel);
        const roba = r.barre > 0 ? d < 1.3 : d < .85 && Math.random() < (r.eq ? QUITE : 1.4) * DT * 2.2;
        if (!roba || p.espera > 0) continue;
        if (r.barre > 0) { p.caido = .7; dueno = null; pel.vx = r.vx * .9; pel.vz = r.vz * .9; pel.vy = 2; r.espera = .25; ultimo = r.eq; golpe(8); ruge(.3, 700); }
        else { dueno = r; r.piensa = DUDA; ultimo = r.eq; p.espera = .6; r.espera = .35; }
        break;
      }
    } else fisicaPelota(false);
    // pelota suelta: la agarra el que llega
    if (!dueno && !fiesta) for (const p of todos) {
      if (p.espera > 0 || p.caido > 0) continue;
      const arq = p.rol == "arq", d = Math.hypot(pel.x - p.x, pel.z - p.z), rapida = Math.hypot(pel.vx, pel.vz);
      if (arq) {
        const alcance = p.vuela > 0 ? 1.9 : 1.05;
        if (d < alcance && pel.y < ALTO + .2) {
          if (rapida > (p.eq ? 17 + api.etapa() : 22)) { pel.vx *= -.35; pel.vz = alea(-9, 9); pel.vy = alea(2, 6); p.espera = .4; golpe(12); ruge(.5, 1200); anunciar("¡ATAJADÓN!", 900); }
          else { dueno = p; p.piensa = 1; ruge(.3, 800); }
          ultimo = p.eq; break;
        }
      } else if (d < .9 && pel.y < 1.4) {
        dueno = p; p.piensa = DUDA * .6; ultimo = p.eq; if (p.eq == 0) yo = p; break;
      }
    }
    marcador();
  }

  function fisicaPelota(enFiesta){
    pel.x += pel.vx * DT; pel.y += pel.vy * DT; pel.z += pel.vz * DT;
    pel.vy -= 18 * DT;
    if (pel.y < .34) { pel.y = .34; pel.vy = pel.vy < -2 ? -pel.vy * .55 : 0; pel.vx *= .988; pel.vz *= .988; } else { pel.vx *= .997; pel.vz *= .997; }
    if (enFiesta) { if (Math.abs(pel.x) > LX + 2.2) { pel.x = Math.sign(pel.x) * (LX + 2.2); pel.vx *= -.15; pel.vz *= .5; } if (Math.abs(pel.z) > ARCO - .3 && Math.abs(pel.x) > LX) { pel.z = Math.sign(pel.z) * (ARCO - .3); pel.vz *= -.2; } return; }
    if (Math.abs(pel.z) > LZ + .3) { pel.z = Math.sign(pel.z) * (LZ + .3); pel.vz *= -.6; }
    if (Math.abs(pel.x) > LX) {
      const s = Math.sign(pel.x), az = Math.abs(pel.z);
      if (az < ARCO - .2 && pel.y < ALTO - .15) return gol(s > 0 ? 0 : 1);
      if (az < ARCO + .35 && pel.y < ALTO + .35) { pel.vx *= -.6; pel.x = s * LX; pel.vz += alea(-3, 3); golpe(20); anunciar("¡PALO!", 800); ruge(.55, 1200); return; }
      if (Math.abs(pel.x) > LX + .6) {
        // salió por el fondo: saca el arquero
        const arq = todos[s > 0 ? 6 : 0]; arq.x = s * (LX - 3); arq.z = 0; dueno = arq; arq.piensa = 1.2; ultimo = arq.eq; pel.vx = pel.vy = pel.vz = 0; silbato(); anunciar("Saque de arco", 900);
      }
    }
  }
  function gol(eq){
    eq ? rv++ : gl++; marcador(); anunciar("¡GOOOOL!", 2600); ruge(1, 3200); silbato();
    const autor = todos.filter(p => p.eq == eq && p.rol != "arq").sort((a, b) => dist(a, pel) - dist(b, pel))[0];
    fiesta = {eq, t:3, x:autor.x - (eq ? -1 : 1) * 2, z:LZ - 3}; dueno = null;
    pel.vx *= .3; pel.vz *= .3;
  }
  function terminar(){
    if (fin) return; fin = true; fiesta = null; marcador(); silbato(3);
    anunciar(gl > rv ? "¡GANASTE! 🏆" : gl == rv ? "EMPATE" : "PERDISTE", 0);
    api.aviso(gl > rv ? `¡Ganaste ${gl} a ${rv}!` : gl == rv ? `Empate ${gl} a ${rv}: hay que ganar` : `Perdiste ${gl} a ${rv}`);
    api.after(1500, () => api.fin(gl > rv));
  }

  // ---------- dibujo ----------
  function posar(p){
    const m = p.m, v = Math.hypot(p.vx, p.vz);
    m.raiz.position.set(p.x, 0, p.z); m.raiz.rotation.y = p.dir; p.s.position.set(p.x, .02, p.z);
    p.fase += v * .036;
    const k = Math.min(1, v / 6), sw = Math.sin(p.fase * 2) * k;
    m.cuerpo.rotation.set(k * .16, 0, 0); m.cuerpo.position.set(0, Math.abs(Math.cos(p.fase * 2)) * .1 * k, 0);
    m.pi[0].rotation.x = sw * .95; m.pd[0].rotation.x = -sw * .95;
    m.pi[1].rotation.x = k * .25 + Math.max(0, -sw) * 1.2; m.pd[1].rotation.x = k * .25 + Math.max(0, sw) * 1.2;
    m.bi.rotation.set(-sw * .9, 0, -.18); m.bd.rotation.set(sw * .9, 0, .18);
    if (p.pat > 0) { const a = p.pat / .3; m.pd[0].rotation.x = -1.4 * Math.sin(a * 3.14); m.pd[1].rotation.x = a > .6 ? 1.2 : 0; m.bi.rotation.z = -1; }
    if (p.barre > 0) { m.cuerpo.rotation.x = -1.15; m.cuerpo.position.set(0, -.25, .4); m.pd[0].rotation.x = -.5; m.pi[0].rotation.x = .3; }
    else if (p.vuela > 0) {
      // estirada del arquero: se acuesta en el aire hacia el lado de la pelota
      const a = 1 - p.vuela / .75, local = p.lado * (p.eq ? -1 : 1);
      m.raiz.rotation.y = p.eq ? -Math.PI/2 : Math.PI/2;
      m.cuerpo.rotation.z = -local * (p.eq ? -1 : 1) * Math.min(1, a * 2.5) * 1.35 * (p.eq ? -1 : 1);
      m.cuerpo.position.y = Math.sin(Math.min(1, a * 1.2) * 3.14) * .9;
      m.bi.rotation.set(0, 0, -2.9); m.bd.rotation.set(0, 0, 2.9);
    } else if (p.caido > 0) { m.cuerpo.rotation.x = -1.35; m.cuerpo.position.set(0, -.5, 0); }
    else if (p.rol == "arq" && !fiesta) { if (dueno == p) { m.bi.rotation.set(-1.4, 0, .25); m.bd.rotation.set(-1.4, 0, -.25); } else { m.bi.rotation.z = -.9; m.bd.rotation.z = .9; } }
    if (fiesta && p.eq == fiesta.eq) { m.bi.rotation.set(0, 0, -2.7); m.bd.rotation.set(0, 0, 2.7); m.cuerpo.position.y = Math.abs(Math.sin(reloj * 8 + p.fase)) * .45; }
  }
  const radar = q(".radar").getContext("2d");
  let modo = 0, camX = 0, camZ = 0, w = 0, h = 0;
  function dibujar(){
    if (caja_.clientWidth != w || caja_.clientHeight != h) { w = caja_.clientWidth; h = caja_.clientHeight; renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix(); }
    for (const p of todos) posar(p);
    const dx = pel.x - pel.m.position.x, dz = pel.z - pel.m.position.z; pel.m.position.set(pel.x, pel.y, pel.z); pel.m.rotation.x += dz * 2.4; pel.m.rotation.z -= dx * 2.4;
    sPel.position.set(pel.x, .025, pel.z);
    aro.position.set(yo.x, .03, yo.z); flecha.position.set(yo.x, 3 + Math.sin(reloj * 6) * .12, yo.z);
    ubicar(fiesta ? Math.min(1, fiesta.t) : 0, reloj);
    camX += (lim(pel.x, -22, 22) - camX) * .07; camZ += (pel.z - camZ) * .05;
    const vertical = camara.aspect < 1;
    if (modo == 0) { // de costado, como en la tele
      const d = vertical ? .92 : .8; camara.position.set(camX * .92, 15 * d, camZ * .35 + 25 * d); camara.lookAt(camX, 0, camZ * .55);
    } else { camara.position.set(camX - 17, 11, camZ * .55); camara.lookAt(camX + 6, 0, camZ * .75); }
    renderer.render(escena, camara);
    radar.clearRect(0, 0, 96, 62); radar.fillStyle = "#0009"; radar.fillRect(0, 0, 96, 62); radar.strokeStyle = "#fff6"; radar.strokeRect(3, 3, 90, 56); radar.beginPath(); radar.moveTo(48, 3); radar.lineTo(48, 59); radar.stroke();
    const punto_ = (x, z, c, r) => { radar.fillStyle = c; radar.beginPath(); radar.arc(48 + x / LX * 45, 31 + z / LZ * 28, r, 0, 7); radar.fill(); };
    for (const p of todos) punto_(p.x, p.z, p.eq ? "#60a5fa" : p == yo ? "#facc15" : "#ff5a63", 2.4);
    punto_(pel.x, pel.z, "#fff", 1.8);
    const barra = q(".potencia"); barra.style.display = carga >= 0 ? "block" : "none"; barra.firstChild.style.width = Math.max(0, carga) * 100 + "%";
  }
  let antes = null, acumulado = 0, raf = 0;
  const cuadro = t => {
    acumulado += Math.min(.1, (t - (antes ?? t)) / 1000); antes = t;
    while (acumulado >= DT) { paso(); teclado_(); acumulado -= DT; }
    dibujar(); raf = requestAnimationFrame(cuadro);
  };
  limpiar.push(() => { cancelAnimationFrame(raf); renderer.dispose(); renderer.forceContextLoss(); document.body.style.overflow = ""; });

  // ---------- controles ----------
  function arrancar(){ sonido(); if (!jugando && !fin) { jugando = true; silbato(); anunciar("¡A jugar!", 900); } }
  const apretarTiro = () => { arrancar(); if (fin || fiesta) return; if (dueno == yo) carga = 0; else if (!dueno || dueno.eq == 1) barrer(yo); };
  const soltarTiro = () => { if (carga < 0) return; const f = carga; carga = -1; if (dueno == yo && !fiesta && !fin) rematar(yo, f, .5 + f * f * 1.4); };
  const apretarPase = () => { arrancar(); if (fin || fiesta) return; if (dueno && dueno.eq == 0) { if (dueno == yo || dueno.rol == "arq") pasar(dueno); } else { const l = mios().filter(p => p != yo); yo = masCerca(l, pel); } };
  const boton_ = (sel, abajo, arriba) => { const b = q(sel); b.type = "button"; b.addEventListener("pointerdown", e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); abajo(); }); for (const ev of ["pointerup","pointercancel"]) b.addEventListener(ev, () => arriba?.()); b.addEventListener("contextmenu", e => e.preventDefault()); };
  boton_(".tiro", apretarTiro, soltarTiro); boton_(".pase", apretarPase); boton_(".pique", () => { arrancar(); entrada.pique = true; }, () => entrada.pique = false);
  const pal = q(".palanca"), perilla = pal.firstChild; let dedo = null;
  const inclinar = e => { const r = pal.getBoundingClientRect(); let x = (e.clientX - r.left - r.width/2) / (r.width * .38), y = (e.clientY - r.top - r.height/2) / (r.height * .38); const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } perilla.style.transform = `translate(${x * 36}px,${y * 36}px)`; orientar(x, y); };
  const orientar = (x, y) => { if (modo == 0) { entrada.x = x; entrada.z = y; } else { entrada.x = -y; entrada.z = x; } };
  pal.addEventListener("pointerdown", e => { e.preventDefault(); arrancar(); dedo = e.pointerId; pal.setPointerCapture?.(e.pointerId); inclinar(e); });
  pal.addEventListener("pointermove", e => { if (e.pointerId == dedo) inclinar(e); });
  for (const ev of ["pointerup","pointercancel"]) pal.addEventListener(ev, e => { if (e.pointerId == dedo) { dedo = null; perilla.style.transform = ""; orientar(0, 0); } });
  const teclas = {}; let conTeclas = false;
  const teclado_ = () => { if (!conTeclas || dedo != null) return; orientar((teclas.ArrowRight ? 1 : 0) - (teclas.ArrowLeft ? 1 : 0), (teclas.ArrowDown ? 1 : 0) - (teclas.ArrowUp ? 1 : 0)); };
  api.on(window, "keydown", e => { const k = e.key; if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","x","z"].includes(k)) return; e.preventDefault(); if (e.repeat) return; conTeclas = true; teclas[k] = true; arrancar(); if (k == " ") apretarTiro(); if (k == "x") apretarPase(); if (k == "z") entrada.pique = true; });
  api.on(window, "keyup", e => { teclas[e.key] = false; if (e.key == " ") soltarTiro(); if (e.key == "z") entrada.pique = false; });
  const verSonido = () => { const b = q(".son"); b.textContent = mudo ? "🔇" : "🔊"; b.style.background = mudo ? "#e3202b" : ""; b.setAttribute("aria-label", mudo ? "Activar el sonido" : "Silenciar"); };
  q(".son").onclick = () => { mudo = !mudo; guardar("pj_mudo", mudo ? 1 : 0); verSonido(); if (mudo) audio?.suspend?.(); else sonido(); anunciar(mudo ? "🔇 Sin sonido" : "🔊 Con sonido", 900); };
  verSonido();
  const cam = nodo("button", "chico", "📷"); cam.type = "button"; cam.style.left = "8px"; cam.style.top = "46px"; cam.onclick = () => { modo = 1 - modo; orientar(0, 0); }; caja_.append(cam);
  q(".gr").onclick = () => {
    const si = !caja_.classList.contains("grande"); caja_.classList.toggle("grande", si); q(".gr").textContent = si ? "✕" : "⛶"; document.body.style.overflow = si ? "hidden" : "";
    try { if (si) document.documentElement.requestFullscreen?.()?.then(() => screen.orientation?.lock?.("landscape")?.catch(() => {}))?.catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch {}
  };
  limpiar.push(() => { try { if (caja_.classList.contains("grande") && document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch {} });

  sacar(0); marcador(); anunciar("Tocá la palanca para empezar", 0); api.aviso("");
  raf = requestAnimationFrame(cuadro);
}
