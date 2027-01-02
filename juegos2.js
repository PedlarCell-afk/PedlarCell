// segunda tanda de juegos: usa las utilidades de juegos.html (api, nodo, azar, lienzo, caja, direcciones, COL, $)
const mezclar = a => { for (let i = a.length - 1; i > 0; i--) { const j = azar(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const boton = (texto, f, clase = "") => { const b = nodo("button", "b " + clase, texto); b.type = "button"; b.onclick = f; return b; };
const grilla = (cols, clase = "grid") => { const g = nodo("div", clase); g.style.gridTemplateColumns = `repeat(${cols},1fr)`; return g; };
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const ayuda = (campo, t) => campo.append(nodo("p", "ayuda", t));

function dosmil(campo){
  const L = 4, meta = api.t([32,64,128,128,256,256,512,512,1024,2048]), ind = [...Array(L).keys()];
  const g = grilla(L), celdas = Array.from({length:L*L}, () => { const e = nodo("div", "c"); g.append(e); return e; });
  let m = Array(L*L).fill(0), n = 0, gano = false;
  const fondo = v => v ? `hsl(${50 - Math.log2(v) * 24} 80% ${v < 8 ? 38 : 48}%)` : "";
  const pintar = () => celdas.forEach((e, i) => { e.textContent = m[i] || ""; e.style.background = fondo(m[i]); e.style.fontSize = m[i] > 999 ? "1.1rem" : "1.5rem"; });
  const nueva = () => { const l = m.flatMap((v, i) => v ? [] : [i]); if (l.length) m[l[azar(l.length)]] = Math.random() < .9 ? 2 : 4; };
  const lineas = d => ind.map(a => ind.map(b => d == "izq" ? a*L+b : d == "der" ? a*L+L-1-b : d == "arr" ? b*L+a : (L-1-b)*L+a));
  const juntar = l => { const v = l.map(i => m[i]).filter(Boolean), r = []; let p = 0; for (let k = 0; k < v.length; k++) { if (v[k] == v[k+1]) { r.push(v[k]*2); p += v[k]*2; k++; } else r.push(v[k]); } return [ind.map(k => r[k] || 0), p]; };
  const sePuede = () => ["izq","arr"].some(d => lineas(d).some(l => l.some((i, k) => !m[i] || (k < L-1 && m[i] == m[l[k+1]]))));
  direcciones(g, d => {
    if (d == "toque") return; let cambio = false;
    for (const l of lineas(d)) { const [r, p] = juntar(l); n += p; l.forEach((i, k) => { if (m[i] != r[k]) cambio = true; m[i] = r[k]; }); }
    if (!cambio) return;
    nueva(); pintar(); api.puntos(n);
    if (!gano && m.some(v => v >= meta)) { gano = true; api.aviso(`¡Llegaste a ${meta}! 🎉`); api.fin(true); }
    else if (!sePuede()) { api.aviso("No quedan movimientos"); api.fin(); }
  });
  campo.append(g); ayuda(campo, `Deslizá para juntar los números iguales. Meta: ${meta}.`);
  nueva(); nueva(); pintar(); api.puntos(0); api.meta(`armá un ${meta}`);
}

function sudoku(campo){
  const base = (f, c) => (3*(f%3) + (f/3|0) + c) % 9;
  const orden = () => mezclar([0,1,2]).flatMap(b => mezclar([0,1,2]).map(x => b*3 + x));
  const F = orden(), C = orden(), N = mezclar([1,2,3,4,5,6,7,8,9]);
  const sol = F.flatMap(f => C.map(c => N[base(f, c)]));
  const posibles = (m, i) => { const u = new Set(); const f = i/9|0, c = i%9;
    for (let k = 0; k < 9; k++) { u.add(m[f*9+k]); u.add(m[k*9+c]); u.add(m[(f - f%3 + (k/3|0))*9 + c - c%3 + k%3]); }
    return [1,2,3,4,5,6,7,8,9].filter(v => !u.has(v)); };
  const contarSol = m => { let mejor = -1, op = null; for (let i = 0; i < 81; i++) if (!m[i]) { const p = posibles(m, i); if (!op || p.length < op.length) { mejor = i; op = p; if (p.length < 2) break; } }
    if (mejor < 0) return 1; let t = 0; for (const v of op) { m[mejor] = v; t += contarSol(m); m[mejor] = 0; if (t > 1) break; } return t; };
  const m = [...sol]; let quitadas = 0;
  for (const i of mezclar([...Array(81).keys()])) { if (quitadas >= api.r([24,44,54])) break; const v = m[i]; m[i] = 0; if (contarSol([...m]) != 1) m[i] = v; else quitadas++; }
  const fijo = m.map(Boolean); let sel = null, errores = 0;
  const g = grilla(9); g.style.gap = "1px";
  const celdas = m.map((v, i) => { const e = nodo("button", "c"); e.style.cssText = "border:0;border-radius:3px;padding:0;font-size:1.15rem";
    if (i % 3 == 0 && i % 9) e.style.marginLeft = "3px"; if ((i/9|0) % 3 == 0 && i > 8) e.style.marginTop = "3px";
    e.onclick = () => { sel = i; pintar(); }; g.append(e); return e; });
  const pintar = () => celdas.forEach((e, i) => { e.textContent = m[i] || ""; e.style.color = fijo[i] ? "#fff" : m[i] == sol[i] ? "#35e0ff" : "#ff5a66";
    e.style.background = i == sel ? "#5a4a10" : sel != null && m[i] && m[i] == m[sel] ? "#2d3a55" : fijo[i] ? "#262631" : "#1a1a22"; });
  const nums = nodo("div", "acciones");
  for (let v = 1; v <= 9; v++) nums.append(boton(v, () => poner(v)));
  nums.append(boton("Borrar", () => poner(0)));
  const poner = v => { if (sel == null || fijo[sel] || m[sel] == sol[sel]) return; m[sel] = v; if (v && v != sol[sel]) errores++; pintar();
    api.puntos(0, `Errores: ${errores}`); if (m.every((x, i) => x == sol[i])) { api.aviso("¡Sudoku resuelto! 🎉"); api.fin(true); } };
  campo.append(g, nums); ayuda(campo, "Tocá una casilla y después un número."); pintar(); api.puntos(0, "Errores: 0"); api.meta(`completá el sudoku`);
}

function unir(campo){
  const F = ["","🍒","🍓","🍇","🍊","🍎","🍐","🍑","🍍","🥥","🍉"], W = 5, m = Array(api.t([35,35,35,30,30,30,30,25,25,25])).fill(0), g = grilla(W); let sel = null, n = 0, ganada = false;
  const META = api.t([4,5,5,6,6,7,7,8,9,10]);
  const celdas = m.map((_, i) => { const e = nodo("button", "c"); e.style.cssText = "border:0;font-size:2rem"; e.onclick = () => tocar(i); g.append(e); return e; });
  const pintar = () => celdas.forEach((e, i) => { e.textContent = F[m[i]]; e.classList.toggle("sel", i == sel); });
  const hayPar = () => m.some((v, i) => v && v < 10 && m.indexOf(v) != i);
  const revisar = () => { if (!m.includes(0) && !hayPar()) { api.aviso("¡Se llenó el tablero!"); api.fin(); } };
  const agregar = () => { const l = m.flatMap((v, i) => v ? [] : [i]); if (!l.length) return api.aviso("No hay lugar: uní dos iguales"); m[l[azar(l.length)]] = Math.random() < .85 ? 1 : 2; pintar(); revisar(); };
  const tocar = i => {
    if (sel == null || sel == i) { sel = sel == i || !m[i] ? null : i; return pintar(); }
    if (m[i] == m[sel] && m[i] < 10) { m[i]++; m[sel] = 0; sel = null; api.puntos(n += 2 ** m[i]); api.aviso(m[i] == 10 ? "¡Conseguiste la sandía! 🎉" : ""); if (m[i] >= META && !ganada) { ganada = true; api.aviso(`¡Conseguiste ${F[META]}!`); api.fin(true); } }
    else if (!m[i]) { m[i] = m[sel]; m[sel] = 0; sel = null; }
    else sel = i;
    pintar(); revisar();
  };
  const acc = nodo("div", "acciones"); acc.append(boton("➕ Agregar fruta", agregar, "r"));
  campo.append(g, acc); ayuda(campo, "Tocá una fruta y después otra igual para unirlas. Llegá a la sandía.");
  for (let k = 0; k < 6; k++) agregar(); api.puntos(0); api.meta(`uní frutas hasta conseguir ${F[META]}`);
}

const PAL5 = "PERRO GATOS CASAS PLAYA CAMPO LIBRO MUNDO TIGRE LECHE PIANO RADIO NOCHE TARDE FUEGO NUBES PLANO BARCO AVION TRENES SILLA MESAS PLATO VASOS CINTA PAPEL LAPIZ GOMAS RELOJ CABLE DISCO TECLA RATON VIDEO FOTOS JUEGO BAILE CANTO MUSEO PLAZA CALLE PUEBLO LAGOS MONTE SELVA ARENA COSTA ISLAS NIEVE HIELO LLAVE PUNTO LINEA VERDE NEGRO ROSAS LIMON MANGO MELON PERAS DULCE MIELES QUESO CARNE ARROZ PASTA PIZZA HUEVO SALSA FRUTA JUGOS MATES TAZAS HORNO COCHE MOTOS RUEDA FRENO CIELO LUNAS SOLES ASTRO COMBO PILAS LUCES FAROL VELAS MANOS DEDOS BOCAS OREJA NARIZ PECHO BRAZO ROPAS CAMPERA GORRA BOTAS MEDIA BOLSO FELIZ AMIGO PADRE MADRE PRIMO NIETO JOVEN REYES DAMAS BRUJA HADAS DRAGON CEBRA PANDA ZORRO LOBOS OVEJA CABRA VACAS CERDO PATOS GANSO BUHOS LORO PECES".split(" ").filter(w => w.length == 5);
const TECLAS = ["QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM"];
function teclado(f, extra = []){
  const t = nodo("div"), teclas = {};
  TECLAS.forEach((fila, k) => { const d = nodo("div", "fteclas"); for (const l of [...fila, ...(k == 2 ? extra : [])]) { const b = nodo("button", "tecla", l); b.type = "button"; b.onclick = () => f(l); teclas[l] = b; d.append(b); } t.append(d); });
  api.on(window, "keydown", e => { const l = e.key == "Enter" ? extra[0] : e.key == "Backspace" ? extra[1] : e.key.toUpperCase(); if (teclas[l]) { e.preventDefault(); f(l); } });
  return [t, teclas];
}
function palabra(campo){
  const intentos = api.t([8,8,7,7,6,6,6,5,5,4]), dia = Math.floor((Date.now() - 3*36e5) / 864e5), hoy = api.nivel() == 1 && leer("pj_palabraDia", 0) != dia;
  const sec = PAL5[hoy ? (dia * 37) % PAL5.length : azar(PAL5.length)];
  const g = grilla(5); g.style.maxWidth = "290px"; g.style.margin = "0 auto 12px";
  const celdas = Array.from({length:intentos*5}, () => { const e = nodo("div", "c"); g.append(e); return e; });
  let fila = 0, letra = "", fin = false;
  const escribir = () => { for (let i = 0; i < 5; i++) celdas[fila*5+i].textContent = letra[i] || ""; };
  const [t, teclas] = teclado(l => {
    if (fin) return;
    if (l == "⌫") { letra = letra.slice(0, -1); return escribir(); }
    if (l != "OK") { if (letra.length < 5) letra += l; return escribir(); }
    if (letra.length < 5) return api.aviso("Faltan letras");
    const quedan = [...sec].filter((c, i) => letra[i] != c);
    [...letra].forEach((c, i) => { let col = "#3a3a46"; if (sec[i] == c) col = "#22a04f"; else if (quedan.includes(c)) { col = "#c99a0c"; quedan.splice(quedan.indexOf(c), 1); }
      celdas[fila*5+i].style.background = col; const k = teclas[c]; if (k.dataset.v != "#22a04f") { k.style.background = col; k.dataset.v = col; } });
    fin = letra == sec || fila == intentos - 1;
    api.aviso(letra == sec ? "¡La adivinaste! 🎉" : fin ? "Era " + sec : "");
    if (fin) api.fin(letra == sec);
    if (fin && hoy) guardar("pj_palabraDia", dia);
    fila++; letra = "";
  }, ["OK","⌫"]);
  campo.append(g, t); ayuda(campo, `Palabra de 5 letras en ${intentos} intentos. Verde: está en su lugar. Amarillo: está en otro lugar.`);
  api.puntos(0, hoy ? "Palabra del día" : "Palabra extra"); api.meta(`adiviná en ${intentos} intentos`);
}

function ahorcado(campo){
  const T = {Animales:["ELEFANTE","JIRAFA","COCODRILO","MARIPOSA","CANGURO","PINGUINO","TORTUGA","CARPINCHO"], Comidas:["EMPANADA","MILANESA","CHOCOLATE","ALFAJOR","CHIMICHURRI","HELADO","MANDARINA"], Tecnología:["PANTALLA","TECLADO","AURICULARES","BATERIA","CARGADOR","INTERNET","IMPRESORA"], Objetos:["BICICLETA","PARAGUAS","VENTANA","ESCALERA","MOCHILA","LINTERNA","GUITARRA"]};
  const temas = Object.keys(T), tema = temas[azar(temas.length)], sec = T[tema][azar(T[tema].length)], usadas = new Set(); let vidas = api.t([9,8,8,7,6,6,5,5,4,4]);
  const globos = nodo("p", "aviso"), pal = nodo("p", "palabra"); globos.style.fontSize = "2rem";
  const pintar = () => { globos.textContent = "🎈".repeat(vidas) || "💨"; pal.textContent = [...sec].map(c => usadas.has(c) || !vidas ? c : "_").join(" "); };
  const [t, teclas] = teclado(l => {
    if (usadas.has(l) || !vidas || [...sec].every(c => usadas.has(c))) return;
    usadas.add(l); const si = sec.includes(l); if (!si) vidas--;
    teclas[l].style.background = si ? "#22a04f" : "#3a3a46"; teclas[l].style.opacity = .5; pintar();
    if ([...sec].every(c => usadas.has(c))) api.aviso("¡Ganaste! 🎉"); else if (!vidas) api.aviso("Se acabaron los globos");
    if (!vidas || [...sec].every(c => usadas.has(c))) api.fin(!!vidas);
  });
  campo.append(globos, pal, t); pintar(); api.puntos(0, "Tema: " + tema); api.meta(`adiviná con ${vidas} globos`); ayuda(campo, "Adiviná la palabra antes de quedarte sin globos.");
}

const PREGUNTAS = [ // la primera opción es la correcta
 ["¿En qué provincia está Venado Tuerto?","Santa Fe","Córdoba","Buenos Aires"],
 ["¿Quién fundó Venado Tuerto en 1884?","Eduardo Casey","Juan de Garay","Carlos Pellegrini"],
 ["¿A qué departamento pertenece Venado Tuerto?","General López","Caseros","Constitución"],
 ["¿Cuál es la capital de la provincia de Santa Fe?","Santa Fe","Rosario","Rafaela"],
 ["¿Qué significa la sigla USB?","Bus Serie Universal","Unidad de Sistema Básico","Unión de Señales Binarias"],
 ["¿Cuántos bits tiene un byte?","8","4","16"],
 ["¿Qué mide la sigla mAh en una batería?","Su capacidad","Su voltaje","Su peso"],
 ["¿Qué tecnología permite pagar acercando el celular?","NFC","GPS","FM"],
 ["¿Qué número identifica a cada celular?","IMEI","CUIT","ISBN"],
 ["¿Qué es la memoria RAM?","La memoria de trabajo","El disco de fotos","La batería de reserva"],
 ["¿En qué año se declaró la independencia argentina?","1816","1810","1853"],
 ["¿Quién creó la bandera argentina?","Manuel Belgrano","José de San Martín","Mariano Moreno"],
 ["¿Cuál es el río más caudaloso que pasa por Santa Fe?","Paraná","Salado","Carcarañá"],
 ["¿Cuál es el pico más alto de América?","Aconcagua","Ojos del Salado","Fitz Roy"],
 ["¿Cuántos mundiales de fútbol masculino ganó Argentina hasta 2022?","3","2","4"],
 ["¿Cuál es el planeta más grande del sistema solar?","Júpiter","Saturno","Neptuno"],
 ["¿Cuál es el océano más grande?","Pacífico","Atlántico","Índico"],
 ["¿Cuántos lados tiene un hexágono?","6","5","8"],
 ["¿Qué gas toman las plantas del aire para la fotosíntesis?","Dióxido de carbono","Oxígeno","Nitrógeno"],
 ["¿Quién escribió el Martín Fierro?","José Hernández","Jorge Luis Borges","Domingo F. Sarmiento"],
 ["¿Cuál es la capital de Australia?","Canberra","Sídney","Melbourne"],
 ["¿Cuántas cartas tiene el mazo español del truco?","40","48","52"]];
const DE_CELULARES = [
 ["¿Qué significa la sigla IMEI?","Identidad de equipo móvil","Internet móvil externo","Imagen y memoria interna"],
 ["¿Qué código se marca para ver el IMEI?","*#06#","*123#","#31#"],
 ["¿Qué pieza guarda la energía del celular?","La batería","El procesador","La antena"],
 ["¿Qué es la tarjeta SIM?","La que identifica tu línea","La memoria de fotos","El cargador interno"],
 ["¿Para qué sirve el modo avión?","Corta las señales inalámbricas","Apaga la pantalla","Borra las apps"],
 ["¿Qué protege el vidrio templado?","La pantalla","La batería","El puerto de carga"],
 ["¿Qué es el procesador?","El cerebro del equipo","El parlante","La cámara trasera"],
 ["¿Qué ficha de carga entra de los dos lados?","USB-C","Micro USB","USB-A"],
 ["¿Qué mide la unidad Hz en una pantalla?","Refrescos por segundo","El brillo","El tamaño"],
 ["¿Qué conviene usar para limpiar la pantalla?","Paño de microfibra","Lavandina","Esponja de acero"],
 ["¿Qué sensor gira la pantalla al acostar el equipo?","Acelerómetro","Micrófono","Flash"],
 ["¿Qué hace un power bank?","Carga el celular sin enchufe","Amplía la memoria","Mejora la señal"]];
function trivia(campo){
  const lista = mezclar([...(api.tema() ? DE_CELULARES : PREGUNTAS)]).slice(0, 10), reloj = api.etapa() > 3, META = api.t([4,5,5,6,6,7,7,8,8,9]); api.meta(`acertá ${META} de 10`); let i = 0, ok = 0, resta = 0;
  const q = nodo("p", "aviso"), ops = nodo("div"); q.style.cssText = "font-size:1.15rem;min-height:3.2em";
  const seguir = () => { delete ops.dataset.listo; if (++i < 10) return mostrarP(); resta = 0; ops.innerHTML = ""; api.aviso(""); q.textContent = `Acertaste ${ok} de 10`; api.puntos(ok*10); api.fin(ok >= META); };
  const mostrarP = () => {
    api.puntos(0, `Pregunta ${i+1} de 10 · Aciertos: ${ok}`); q.textContent = lista[i][0]; ops.innerHTML = ""; api.aviso("");
    const correcta = lista[i][1]; resta = reloj ? api.t([0,0,0,15,14,13,12,11,10,9]) : 0; if (reloj) api.aviso("⏱ " + resta);
    for (const t of mezclar(lista[i].slice(1))) ops.append(boton(t, e => {
      if (ops.dataset.listo) return; ops.dataset.listo = 1;
      if (t == correcta) ok++;
      [...ops.children].forEach(b => { if (b.textContent == correcta) b.style.background = "#22a04f"; }); if (t != correcta) e.currentTarget.style.background = "#e3202b";
      api.after(1100, seguir);
    }, "opcion"));
  };
  if (reloj) api.every(1000, () => {
    if (ops.dataset.listo || !resta) return;
    api.aviso("⏱ " + --resta);
    if (resta) return;
    api.aviso("¡Se acabó el tiempo!"); ops.dataset.listo = 1; [...ops.children].forEach(b => { if (b.textContent == lista[i][1]) b.style.background = "#22a04f"; });
    api.after(1100, seguir);
  });
  campo.append(q, ops); mostrarP();
}

function taller(campo){
  const M = [["🪛","Destornillador",15,1,0], ["🔥","Estación de calor",100,0,1], ["🔬","Microscopio",250,5,0], ["🧑‍🔧","Ayudante",600,0,6], ["🏪","Otro puesto de trabajo",3000,0,30]];
  const sube = api.n([1.12,1.16,1.22]), META = api.t([100,200,350,550,800,1200,1800,2600,3600,5000]);
  const e = {p:0, c:[0,0,0,0,0]}; let ganada = false; api.meta(`juntá $ ${META.toLocaleString("es-AR")} en la caja`);
  const toque = () => 1 + M.reduce((s, m, i) => s + m[3] * e.c[i], 0), solo = () => M.reduce((s, m, i) => s + m[4] * e.c[i], 0), precio = i => Math.round(M[i][2] * sube ** e.c[i]);
  const cuenta = nodo("p", "aviso"), tel = boton("📱", () => { e.p += toque(); pintar(); }), tienda = nodo("div");
  cuenta.style.fontSize = "1.4rem"; tel.style.cssText = "display:block;margin:0 auto 10px;font-size:5rem;width:150px;height:150px;border-radius:50%;touch-action:manipulation";
  const botones = M.map((m, i) => { const b = boton("", () => { const c = precio(i); if (e.p < c) return; e.p -= c; e.c[i]++; pintar(); }, "opcion"); tienda.append(b); return b; });
  const pintar = () => { cuenta.textContent = `$ ${Math.floor(e.p).toLocaleString("es-AR")}`; api.puntos(0, `Por toque: ${toque()} · Solo: ${solo()}/s`);
    botones.forEach((b, i) => { b.textContent = `${M[i][0]} ${M[i][1]} (${e.c[i]}) — $ ${precio(i).toLocaleString("es-AR")}`; b.style.opacity = e.p >= precio(i) ? 1 : .45; }); if (!ganada && e.p >= META) { ganada = true; api.aviso("¡Meta cumplida!"); api.fin(true); } };
  api.every(1000, () => { e.p += solo(); pintar(); });
  campo.append(cuenta, tel, tienda); pintar(); ayuda(campo, "Arreglá celulares tocando el teléfono. Las herramientas te ayudan a juntar más rápido, pero gastan caja.");
  const r = nodo("div", "acciones"); r.append(boton("Empezar de cero", () => { if (confirm("¿Borrar tu taller?")) { e.p = 0; e.c = [0,0,0,0,0]; pintar(); } })); campo.append(r);
}

function correr(campo){
  const [c, g] = lienzo(campo, 360, 220), SUELO = 190;
  let y = 0, vy = 0, obs = [], vel = api.n([3,4,5.4]), d = 0, andando = false, fin = false, prox = 60;
  const saltar = () => { if (fin) return; if (!andando) { andando = true; api.aviso(""); } if (y == 0) vy = 11; };
  const pintar = () => { g.clearRect(0, 0, 360, 220); caja(g, 0, SUELO, 360, 4, "#666", 2);
    g.font = "34px serif"; g.textBaseline = "bottom"; g.textAlign = "center";
    g.save(); g.translate(55, SUELO - y); g.scale(-1, 1); g.fillText("🏃", 0, 2); g.restore();
    obs.forEach(o => { g.font = o.t + "px serif"; g.fillText("🌵", o.x, SUELO + 3); }); };
  api.every(16, () => { if (!andando || fin) return;
    y = Math.max(0, y + vy); vy = y ? vy - .55 : 0; vel += .0016; d += vel / 40;
    if (--prox <= 0) { obs.push({x:380, t:24 + azar(16)}); prox = 55 + azar(50); }
    obs.forEach(o => o.x -= vel); obs = obs.filter(o => o.x > -30);
    if (obs.some(o => Math.abs(o.x - 55) < o.t * .55 && y < o.t * .75)) { fin = true; api.aviso("¡Chocaste!"); api.fin(); }
    api.puntos(Math.floor(d)); pintar(); if (!fin && d >= META) { fin = true; api.aviso("¡Llegaste! 🏁"); api.fin(true); } });
  const META = 40 + api.etapa() * 25; api.meta(`corré ${META} metros`);
  api.on(c, "pointerdown", saltar); api.on(window, "keydown", e => { if (e.key == " " || e.key == "ArrowUp") { e.preventDefault(); saltar(); } });
  const acc = nodo("div", "acciones"), b = boton("⬆ Saltar", null, "r"); b.onpointerdown = e => { e.preventDefault(); saltar(); }; b.style.cssText = "width:100%;height:60px;touch-action:manipulation"; acc.append(b);
  campo.append(acc); pintar(); api.puntos(0); api.aviso("Tocá para empezar a correr");
}

function ritmo(campo){
  const [c, g] = lienzo(campo, 320, 380), NOTA = [262, 330, 392, 523], Y = 330;
  const META = api.t([16,19,22,24,26,28,30,33,36,39]); api.meta(`acertá ${META} de 48 notas`);
  let aciertos = 0, notas = [], t = 0, n = 0, racha = 0, total = 0, andando = false, audio = null;
  const sonar = f => { try { audio ??= new AudioContext(); const o = audio.createOscillator(), v = audio.createGain(); o.type = "triangle"; o.frequency.value = f; v.gain.setValueAtTime(.18, audio.currentTime); v.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .3); o.connect(v).connect(audio.destination); o.start(); o.stop(audio.currentTime + .3); } catch {} };
  api.puntos(0);
  const pintar = () => { g.clearRect(0, 0, 320, 380); for (let i = 0; i < 4; i++) { caja(g, i*80 + 4, 0, 72, 380, "#1f1f28"); caja(g, i*80 + 8, Y - 14, 64, 28, "#fff2"); }
    notas.forEach(o => caja(g, o.l*80 + 12, o.y - 12, 56, 24, COL[o.l], 10)); };
  const tocar = l => { if (!andando) { andando = true; total = 0; return api.aviso(""); }
    const i = notas.findIndex(o => o.l == l && Math.abs(o.y - Y) < 40); if (i < 0) { racha = 0; return; }
    sonar(NOTA[l]); notas.splice(i, 1); racha++; aciertos++; api.puntos(n += 10 + Math.min(racha, 20)); api.aviso(racha > 4 ? `Racha x${racha}` : ""); };
  api.every(16, () => { if (!andando) return; if (total < 48 && ++t % api.r([46,34,24]) == 0) { notas.push({l:azar(4), y:-20}); total++; }
    notas.forEach(o => o.y += api.n([2.4,3.2,4.4])); if (notas.some(o => o.y > 390)) racha = 0; notas = notas.filter(o => o.y <= 390); pintar();
    if (total == 48 && !notas.length) { andando = false; total = 99; api.aviso(`¡Fin de la canción! Acertaste ${aciertos} de 48`); api.fin(aciertos >= META); } });
  api.on(c, "pointerdown", e => { if (total == 99) return; const r = c.getBoundingClientRect(); tocar(Math.min(3, Math.floor((e.clientX - r.left) / r.width * 4))); });
  api.on(window, "keydown", e => { const i = "asdf".indexOf(e.key.toLowerCase()); if (i >= 0 && total != 99) tocar(i); });
  pintar(); api.aviso("Tocá para empezar"); ayuda(campo, "Tocá cada columna cuando la nota llegue a la marca.");
}

function memotest(campo){
  const TEMAS = [["🐶","🐱","🦊","🐼","🐸","🦁","🐵","🦋","🐢","🐙","🦄","🐝"], ["📱","🔋","🔌","🎧","📷","💾","📶","🔊","💻","⌚","🔦","🪛"], ["🍎","🍌","🍇","🍓","🍉","🍍","🥝","🍒","🍋","🍑","🥥","🍊"]];
  const pares = api.t([4,6,6,8,8,10,10,12,12,12]), TOPE = Math.round(pares * (4.4 - api.etapa() * .2)); api.meta(`encontrá ${pares} parejas en ${TOPE} intentos o menos`); E = mezclar([...TEMAS[api.tema()]]).slice(0, pares), M = mezclar([...E, ...E]), g = grilla(4);
  let abiertas = [], halladas = 0, turnos = 0;
  M.forEach(v => { const e = nodo("button", "c", "❔"); e.style.cssText = "border:0;font-size:2.2rem"; e.onclick = () => {
    if (abiertas.length > 1 || e.textContent != "❔") return; e.textContent = v; abiertas.push(e);
    if (abiertas.length < 2) return;
    api.puntos(0, `Intentos: ${++turnos}`);
    const [a, b] = abiertas;
    if (a.textContent == b.textContent) { a.style.background = b.style.background = "#22a04f"; abiertas = []; if (++halladas == pares) { api.aviso(`¡Completado en ${turnos} intentos! 🎉`); api.fin(true); } }
    else if (turnos >= TOPE) { abiertas = [a, b]; api.aviso("Se acabaron los intentos"); api.fin(); }
    else api.after(700, () => { a.textContent = b.textContent = "❔"; abiertas = []; });
  }; g.append(e); });
  campo.append(g); ayuda(campo, "Encontrá las parejas."); api.puntos(0, "Intentos: 0");
}

const tablero = () => { const g = grilla(8, "tablero"); return g; };
function damas(campo){
  const g = tablero(); let m = Array(64).fill(null), sel = null, turno = 0, sigue = null, fin = false;
  for (let i = 0; i < 64; i++) { const f = i/8|0, c = i%8; if ((f+c) % 2) m[i] = f < 3 ? {j:1} : f > 4 ? {j:0} : null; }
  const DIR = [[-1,-1],[-1,1],[1,-1],[1,1]], dentro = (f, c) => f >= 0 && f < 8 && c >= 0 && c < 8;
  const jugadasDe = (t, i) => { const p = t[i], f = i/8|0, c = i%8, mov = [], com = [];
    for (const [df, dc] of DIR) {
      const adelante = p.d || df == (p.j ? 1 : -1); let x = f+df, y = c+dc, rival = null;
      while (dentro(x, y)) { const q = t[x*8+y];
        if (!q) { if (rival != null) com.push({de:i, a:x*8+y, come:rival}); else if (adelante) mov.push({de:i, a:x*8+y}); if (!p.d) break; }
        else { if (q.j == p.j || rival != null || !adelante) break; rival = x*8+y; }
        x += df; y += dc; }
    }
    return {mov, com}; };
  const jugadas = (t, j) => { const l = t.flatMap((p, i) => p && p.j == j ? [jugadasDe(t, i)] : []); const com = l.flatMap(x => x.com); return com.length ? com : l.flatMap(x => x.mov); };
  const aplicar = (t, mv) => { const p = {...t[mv.de]}; t[mv.a] = p; t[mv.de] = null; if (mv.come != null) t[mv.come] = null;
    const corona = !p.d && (mv.a/8|0) == (p.j ? 7 : 0); if (corona) p.d = true;
    return mv.come != null && !corona && jugadasDe(t, mv.a).com.length > 0; };
  const legales = () => sigue != null ? jugadasDe(m, sigue).com : jugadas(m, turno);
  const celdas = m.map((_, i) => { const e = nodo("button", "cas " + (((i/8|0) + i%8) % 2 ? "osc" : "cla")); e.onclick = () => tocar(i); g.append(e); return e; });
  const pintar = () => { const l = turno == 0 && !fin ? legales() : []; celdas.forEach((e, i) => { const p = m[i];
      e.innerHTML = p ? `<i class="ficha" style="background:${p.j ? "#222" : "#e3202b"}">${p.d ? "♛" : ""}</i>` : sel != null && l.some(x => x.de == sel && x.a == i) ? "•" : "";
      e.classList.toggle("sel", i == sel); });
    api.puntos(0, `Vos ${m.filter(p => p?.j == 0).length} · Compu ${m.filter(p => p?.j == 1).length}`); };
  const revisar = () => { if (!jugadas(m, turno).length) { fin = true; api.aviso(turno ? "¡Ganaste! 🎉" : "Ganó la compu"); api.fin(!!turno); } };
  const mover = mv => { const otra = aplicar(m, mv);
    if (otra) { sigue = mv.a; sel = turno ? null : mv.a; } else { sigue = null; sel = null; turno = 1 - turno; revisar(); }
    pintar(); if (!fin && turno == 1) api.after(550, compu); };
  // difícil: mira varias jugadas adelante
  const contar = t => t.reduce((v, p, i) => p ? v + (p.j ? 1 : -1) * (p.d ? 25 : 10 + (p.j ? i/8|0 : 7 - (i/8|0)) * .3) : v, 0);
  const mirar = (t, j, prof, a, b) => {
    const l = jugadas(t, j); if (!l.length) return j ? -999 - prof : 999 + prof;
    if (prof <= 0 && l[0].come == null) return contar(t);
    for (const mv of l) { const s = t.map(p => p && {...p}), otra = aplicar(s, mv), v = mirar(s, otra ? j : 1 - j, prof - 1, a, b);
      if (j) a = Math.max(a, v); else b = Math.min(b, v); if (a >= b) break; }
    return j ? a : b; };
  const compu = () => { const l = legales(); let mejor = [], max = -1e9;
    if (Math.random() < api.t([1,1,.5,.3,.15,0,0,0,0,0])) return mover(l[azar(l.length)]);
    if (api.etapa() >= 7) { for (const mv of l) { const s = m.map(p => p && {...p}), otra = aplicar(s, mv), v = mirar(s, otra ? 1 : 0, api.etapa() - 5, -1e9, 1e9); if (v > max) { max = v; mejor = [mv]; } else if (v == max) mejor.push(mv); } return mover(mejor[azar(mejor.length)]); }
    for (const mv of l) { const t = m.map(p => p && {...p}); aplicar(t, mv); const resp = jugadas(t, 0);
      let v = (mv.come != null ? 10 : 0) + (t[mv.a].d && !m[mv.de].d ? 6 : 0) - (resp.some(r => r.come == mv.a) ? 8 : 0) - (resp.some(r => r.come != null) ? 3 : 0) + (mv.a/8|0) * .2;
      if (v > max) { max = v; mejor = [mv]; } else if (v == max) mejor.push(mv); }
    mover(mejor[azar(mejor.length)]); };
  const tocar = i => { if (fin || turno) return; const l = legales(), mv = l.find(x => x.de == sel && x.a == i);
    if (mv) return mover(mv);
    if (l.some(x => x.de == i)) sel = i; else if (m[i]?.j == 0 && l[0]?.come != null) api.aviso("Tenés que comer"); pintar(); };
  campo.append(g); ayuda(campo, "Vos jugás con las rojas. Comer es obligatorio."); pintar(); api.meta("ganale a la compu");
}

// ajedrez: motor simple con enroque, captura al paso y coronación (a dama)
const AJ = (() => {
  const VAL = {p:100, n:320, b:330, r:500, q:900, k:0};
  const inicial = () => { const m = Array(64).fill(null); "rnbqkbnr".split("").forEach((t, c) => { m[c] = {t, j:1}; m[8+c] = {t:"p", j:1}; m[48+c] = {t:"p", j:0}; m[56+c] = {t, j:0}; }); return {m, turno:0, enroque:{k0:1,q0:1,k1:1,q1:1}, paso:null, medio:0}; };
  const SALTOS = {n:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]], k:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]};
  const RAYOS = {b:[[1,1],[1,-1],[-1,1],[-1,-1]], r:[[1,0],[-1,0],[0,1],[0,-1]]}; RAYOS.q = [...RAYOS.b, ...RAYOS.r];
  const en = (f, c) => f >= 0 && f < 8 && c >= 0 && c < 8;
  function atacada(m, i, por){
    const f = i >> 3, c = i & 7, es = (x, y, t) => en(x, y) && m[x*8+y]?.j == por && m[x*8+y].t == t;
    const pf = por ? f - 1 : f + 1; if (es(pf, c-1, "p") || es(pf, c+1, "p")) return true;
    if (SALTOS.n.some(([a,b]) => es(f+a, c+b, "n")) || SALTOS.k.some(([a,b]) => es(f+a, c+b, "k"))) return true;
    for (const tipo of ["b","r"]) for (const [a,b] of RAYOS[tipo]) { let x = f+a, y = c+b; while (en(x, y)) { const p = m[x*8+y]; if (p) { if (p.j == por && (p.t == tipo || p.t == "q")) return true; break; } x += a; y += b; } }
    return false;
  }
  function seudo(e){
    const {m, turno:j} = e, l = [];
    for (let i = 0; i < 64; i++) { const p = m[i]; if (!p || p.j != j) continue; const f = i >> 3, c = i & 7;
      if (p.t == "p") { const d = j ? 1 : -1, x = f + d;
        if (!m[x*8+c]) { l.push({de:i, a:x*8+c}); if (f == (j ? 1 : 6) && !m[(f+2*d)*8+c]) l.push({de:i, a:(f+2*d)*8+c, doble:true}); }
        for (const y of [c-1, c+1]) if (en(x, y)) { const t = x*8+y; if (m[t] && m[t].j != j) l.push({de:i, a:t}); else if (t == e.paso) l.push({de:i, a:t, alpaso:true}); }
      } else if (SALTOS[p.t]) { for (const [a,b] of SALTOS[p.t]) if (en(f+a, c+b) && m[(f+a)*8+c+b]?.j !== j) l.push({de:i, a:(f+a)*8+c+b}); }
      else for (const [a,b] of RAYOS[p.t]) { let x = f+a, y = c+b; while (en(x, y)) { const q = m[x*8+y]; if (q?.j === j) break; l.push({de:i, a:x*8+y}); if (q) break; x += a; y += b; } }
      if (p.t == "k") { const base = j ? 0 : 56, riv = 1 - j;
        if (i == base+4 && !atacada(m, i, riv)) {
          if (e.enroque["k"+j] && !m[base+5] && !m[base+6] && m[base+7]?.t == "r" && m[base+7].j == j && !atacada(m, base+5, riv)) l.push({de:i, a:base+6, torre:[base+7, base+5]});
          if (e.enroque["q"+j] && !m[base+1] && !m[base+2] && !m[base+3] && m[base]?.t == "r" && m[base].j == j && !atacada(m, base+3, riv)) l.push({de:i, a:base+2, torre:[base, base+3]});
        } }
    }
    return l;
  }
  function aplicar(e, mv){
    const m = e.m.slice(), p = m[mv.de], come = m[mv.a], enroque = {...e.enroque};
    m[mv.a] = p; m[mv.de] = null;
    if (mv.alpaso) m[mv.a + (p.j ? -8 : 8)] = null;
    if (mv.torre) { m[mv.torre[1]] = m[mv.torre[0]]; m[mv.torre[0]] = null; }
    if (p.t == "p" && (mv.a >> 3) == (p.j ? 7 : 0)) m[mv.a] = {t:"q", j:p.j};
    if (p.t == "k") enroque["k"+p.j] = enroque["q"+p.j] = 0;
    for (const [sq, k] of [[63,"k0"],[56,"q0"],[7,"k1"],[0,"q1"]]) if (mv.de == sq || mv.a == sq) enroque[k] = 0;
    return {m, turno:1 - e.turno, enroque, paso:mv.doble ? (mv.de + mv.a) / 2 : null, medio:p.t == "p" || come ? 0 : e.medio + 1};
  }
  const jaque = (e, j) => atacada(e.m, e.m.findIndex(p => p?.t == "k" && p.j == j), 1 - j);
  const legales = e => seudo(e).filter(mv => !jaque(aplicar(e, mv), e.turno));
  const valor = e => { let v = 0; e.m.forEach((p, i) => { if (!p) return; const centro = 3.5 - Math.max(Math.abs((i >> 3) - 3.5), Math.abs((i & 7) - 3.5)); const s = VAL[p.t] + (p.t == "k" ? -centro * 8 : centro * 8); v += p.j == e.turno ? s : -s; }); return v; };
  function buscar(e, prof, alfa, beta){
    if (!prof) return valor(e);
    const l = legales(e); if (!l.length) return jaque(e, e.turno) ? -100000 - prof : 0;
    l.sort((a, b) => (e.m[b.a] ? VAL[e.m[b.a].t] : 0) - (e.m[a.a] ? VAL[e.m[a.a].t] : 0));
    for (const mv of l) { const v = -buscar(aplicar(e, mv), prof - 1, -beta, -alfa); if (v >= beta) return beta; if (v > alfa) alfa = v; }
    return alfa;
  }
  const elegir = (e, prof = 3) => { let mejor = [], max = -1e9; for (const mv of legales(e)) { const v = -buscar(aplicar(e, mv), prof - 1, -1e9, -max + 1); if (v > max) { max = v; mejor = [mv]; } else if (v == max) mejor.push(mv); } return mejor[azar(mejor.length)]; };
  return {inicial, legales, aplicar, jaque, elegir};
})();
function ajedrez(campo){
  const g = tablero(), F = {p:"♟", n:"♞", b:"♝", r:"♜", q:"♛", k:"♚"}; let e = AJ.inicial(), sel = null, fin = false, ult = null;
  const celdas = e.m.map((_, i) => { const b = nodo("button", "cas " + (((i >> 3) + (i & 7)) % 2 ? "osc" : "cla")); b.onclick = () => tocar(i); g.append(b); return b; });
  const pintar = () => { const l = !fin && e.turno == 0 ? AJ.legales(e) : []; celdas.forEach((b, i) => { const p = e.m[i], posible = sel != null && l.some(x => x.de == sel && x.a == i);
    b.innerHTML = p ? `<b class="pieza-aj ${p.j ? "negra" : "blanca"}">${F[p.t]}\uFE0E</b>` : posible ? "•" : "";
    b.classList.toggle("sel", i == sel || (posible && !!p)); b.classList.toggle("ult", !!ult && (ult.de == i || ult.a == i)); }); };
  const estado = () => { const l = AJ.legales(e), j = AJ.jaque(e, e.turno);
    if (!l.length) { fin = true; api.aviso(j ? (e.turno ? "¡Jaque mate, ganaste! 🎉" : "Jaque mate: ganó la compu") : "Tablas por ahogado"); }
    else if (e.medio >= 100 || e.m.filter(Boolean).length == 2) { fin = true; api.aviso("Tablas"); }
    else api.aviso(j ? "¡Jaque!" : e.turno ? "Pensando…" : "");
    if (fin) api.fin(j && e.turno == 1); };
  const mover = mv => { e = AJ.aplicar(e, mv); ult = mv; sel = null; estado(); pintar(); if (!fin && e.turno == 1) api.after(350, () => mover(Math.random() < api.t([.7,.55,.4,.25,.1,.2,.1,0,.1,0]) ? AJ.legales(e)[azar(AJ.legales(e).length)] : AJ.elegir(e, api.t([1,1,1,1,1,2,2,2,3,3])))); };
  const tocar = i => { if (fin || e.turno) return; const mv = AJ.legales(e).find(x => x.de == sel && x.a == i); if (mv) return mover(mv); sel = e.m[i]?.j == 0 ? i : null; pintar(); };
  campo.append(g); ayuda(campo, "Vos jugás con las blancas. La compu juega mejor en cada nivel."); pintar(); api.puntos(0, "Contra la compu"); api.meta("dale jaque mate a la compu");
}

function solitario(campo){
  const P = ["♠","♥","♣","♦"], N = ["","A","2","3","4","5","6","7","8","9","10","J","Q","K"], rojo = c => c.p % 2;
  const mazo = mezclar(P.flatMap((_, p) => N.slice(1).map((_, n) => ({p, n:n+1, v:false}))));
  const col = Array.from({length:7}, (_, i) => mazo.splice(0, i+1)); col.forEach(c => c.at(-1).v = true);
  let pila = mazo, vistas = [], casas = [[],[],[],[]], sel = null, mov = 0;
  const arriba = nodo("div", "sol"), abajo = nodo("div", "sol");
  const carta = (c, f, extra = "") => { const b = nodo("button", "naipe " + extra, c ? (c.v ? `${N[c.n]}<br>${P[c.p]}` : "") : ""); if (c && !c.v) b.classList.add("tapada"); if (c?.v && rojo(c)) b.classList.add("roja"); b.onclick = f; return b; };
  const origen = () => sel.z == "col" ? col[sel.i].slice(sel.k) : [sel.z == "vistas" ? vistas.at(-1) : casas[sel.i].at(-1)];
  const sacar = () => { if (sel.z == "col") { col[sel.i].splice(sel.k); const u = col[sel.i].at(-1); if (u) u.v = true; } else (sel.z == "vistas" ? vistas : casas[sel.i]).pop(); };
  const aCasa = i => { const l = origen(), c = l[0], u = casas[i].at(-1); if (l.length != 1 || sel.z == "casa" || c.p != i || c.n != (u ? u.n + 1 : 1)) return false; sacar(); casas[i].push(c); return true; };
  const aCol = i => { const l = origen(), c = l[0], u = col[i].at(-1); if (sel.z == "col" && sel.i == i) return false; if (u ? !(u.v && rojo(u) != rojo(c) && u.n == c.n + 1) : c.n != 13) return false; sacar(); col[i].push(...l); return true; };
  const hecho = ok => { if (ok) mov++; sel = null; pintar(); if (casas.reduce((a, c) => a + c.length, 0) >= META) { api.aviso("¡Meta cumplida! 🎉"); api.fin(true); } };
  const META = api.t([4,8,12,16,20,26,32,38,44,52]); api.meta(`subí ${META} cartas a los palos`);
  const elegir = s => { if (sel && sel.z == s.z && sel.i == s.i && sel.k == s.k) { const c = origen(); if (c.length == 1 && aCasa(c[0].p)) return hecho(true); sel = null; } else sel = s; pintar(); };
  const pintar = () => {
    arriba.innerHTML = ""; abajo.innerHTML = "";
    arriba.append(carta(pila.length ? {v:false} : null, () => { sel = null; if (pila.length) { for (let k = 1; k && pila.length; k--) { const c = pila.pop(); c.v = true; vistas.push(c); } } else { pila = vistas.reverse(); pila.forEach(c => c.v = false); vistas = []; } pintar(); }, pila.length ? "" : "vuelta"));
    arriba.append(carta(vistas.at(-1), () => vistas.length && elegir({z:"vistas"}), sel?.z == "vistas" ? "sel" : ""), nodo("span"));
    casas.forEach((c, i) => { const b = carta(c.at(-1), () => { if (sel) { if (aCasa(i)) return hecho(true); sel = null; pintar(); } else if (c.length) elegir({z:"casa", i}); }, sel?.z == "casa" && sel.i == i ? "sel" : ""); if (!c.length) { b.textContent = P[i]; b.style.cssText = "background:#ffffff12;border:1px dashed #fff5;color:#fff8;text-align:center;font-size:1.3rem"; } arriba.append(b); });
    col.forEach((c, i) => { const d = nodo("div", "columna"); if (!c.length) d.append(carta(null, () => sel && hecho(aCol(i))));
      c.forEach((x, k) => d.append(carta(x, () => { if (!x.v) return; if (sel && !(sel.z == "col" && sel.i == i)) { if (aCol(i)) return hecho(true); } elegir({z:"col", i, k}); }, sel?.z == "col" && sel.i == i && k >= sel.k ? "sel" : ""))); abajo.append(d); });
    api.puntos(0, `Movimientos: ${mov}`);
  };
  campo.append(arriba, abajo); ayuda(campo, "Tocá una carta y después dónde va. Dos toques en la misma la sube a su palo."); pintar();
}

// dibujos propios para colorear: cada figura con fill blanco se puede pintar
const r = (x, y, w, h, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const ci = (x, y, rad) => `<circle cx="${x}" cy="${y}" r="${rad}"/>`;
const el = (x, y, a, b, g = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${g} ${x} ${y})"/>`;
const pa = d => `<path d="${d}"/>`;
const rueda = (n, f) => Array.from({length:n}, (_, i) => `<g transform="rotate(${i * 360 / n} 150 150)">${f}</g>`).join("");
const DIBUJOS = [
  ["🏠 Casa", r(0,0,300,220) + r(0,220,300,80) + ci(245,55,30) + el(70,60,45,20) + r(195,95,22,45) + r(60,140,170,110) + pa("M45 145L145 65L245 145Z") + r(125,185,42,65,4) + r(75,165,35,35) + r(180,165,35,35) + ci(157,220,4) + pa("M125 250L105 300H190L167 250Z")],
  ["🐟 Pez", r(0,0,300,300) + pa("M215 150L280 95Q265 150 280 205Z") + pa("M110 95Q150 35 190 100Z") + pa("M125 205Q150 260 175 200Z") + el(140,150,95,60) + pa("M95 100Q120 150 95 200") + el(135,150,15,30) + el(172,150,13,24) + ci(78,135,16) + ci(75,135,6) + ci(45,60,14) + ci(70,35,9) + pa("M0 270Q75 240 150 270T300 270V300H0Z")],
  ["🌸 Flor", r(0,0,300,300) + r(144,150,12,130) + el(115,230,32,14,30) + el(188,205,32,14,-30) + rueda(8, el(150,85,24,45)) + ci(150,150,38) + ci(150,150,18) + pa("M95 270H205L190 298H110Z")],
  ["🚀 Cohete", r(0,0,300,300) + ci(60,70,28) + ci(52,62,7) + ci(245,240,22) + el(245,240,38,9,-20) + pa("M115 190L70 250L120 235Z") + pa("M185 190L230 250L180 235Z") + pa("M120 235Q95 110 150 35Q205 110 180 235Z") + ci(150,115,26) + ci(150,115,16) + r(122,175,56,16) + pa("M130 237Q150 300 170 237Z") + pa("M140 237Q150 272 160 237Z") + pa("M235 55l8 18 20 3-15 14 4 20-17-10-18 10 4-20-14-14 20-3Z")],
  ["🦋 Mariposa", r(0,0,300,300) + el(90,105,70,55,30) + el(210,105,70,55,-30) + el(100,205,52,42,-35) + el(200,205,52,42,35) + ci(80,100,24) + ci(220,100,24) + ci(105,210,16) + ci(195,210,16) + el(150,160,14,80) + ci(150,75,20) + pa("M143 58Q125 20 105 30Q125 35 138 62Z") + pa("M157 58Q175 20 195 30Q175 35 162 62Z")],
  ["🔆 Mandala", r(0,0,300,300) + ci(150,150,145) + rueda(12, pa("M150 8Q190 50 150 90Q110 50 150 8Z")) + ci(150,150,92) + rueda(8, el(150,88,20,30)) + ci(150,150,52) + rueda(6, ci(150,118,16)) + ci(150,150,20)]];
function colorear(campo){
  const C = ["#e3202b","#ff7a00","#facc15","#22c55e","#128c3e","#35e0ff","#2563eb","#8b5cf6","#ff3ea5","#f4b183","#8b5a2b","#9ca3af","#111111","#ffffff"];
  let color = C[0], actualD = leer("pj_dibujo", 0) % DIBUJOS.length;
  const tabs = nodo("div", "acciones"), hoja = nodo("div"), paleta = nodo("div", "paleta");
  const abrir = i => { actualD = i; guardar("pj_dibujo", i); hoja.innerHTML = `<svg viewBox="0 0 300 300" style="width:100%;border-radius:14px;touch-action:manipulation" fill="#fff" stroke="#222" stroke-width="2.5" stroke-linejoin="round">${DIBUJOS[i][1]}</svg>`; [...tabs.children].forEach((b, k) => b.classList.toggle("r", k == i)); api.aviso(""); };
  hoja.onclick = e => { const f = e.target.closest("rect,circle,ellipse,path"); if (f) f.setAttribute("fill", color); };
  DIBUJOS.forEach(([n], i) => tabs.append(boton(n, () => abrir(i))));
  C.forEach((c, i) => { const b = nodo("button", i ? "" : "sel"); b.type = "button"; b.style.background = c; b.setAttribute("aria-label", "Color " + c); b.onclick = () => { color = c; [...paleta.children].forEach(x => x.classList.toggle("sel", x == b)); }; paleta.append(b); });
  campo.append(tabs, hoja, paleta); ayuda(campo, "Elegí un color y tocá la parte que querés pintar."); api.puntos(0, "Para colorear"); abrir(actualD);
}
