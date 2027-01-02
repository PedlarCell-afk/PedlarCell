// rompecabezas: usa las utilidades de juegos.html y juegos2.js
const svg = d => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300">${d}</svg>`);
const IMAGENES = [
  svg('<rect width="300" height="300" fill="#1e3a8a"/><circle cx="45" cy="50" r="24" fill="#facc15"/><rect x="80" y="20" width="140" height="262" rx="22" fill="#111" stroke="#fff" stroke-width="5"/><rect x="92" y="46" width="116" height="200" fill="#35e0ff"/><rect x="128" y="28" width="44" height="9" rx="4" fill="#555"/><circle cx="150" cy="264" r="10" fill="#777"/><rect x="104" y="60" width="40" height="40" rx="9" fill="#e3202b"/><rect x="156" y="60" width="40" height="40" rx="9" fill="#22c55e"/><rect x="104" y="112" width="40" height="40" rx="9" fill="#facc15"/><rect x="156" y="112" width="40" height="40" rx="9" fill="#8b5cf6"/><path d="M104 232L140 180L165 214L180 196L196 232Z" fill="#0b6b34"/><path d="M230 90q40 30 0 70" fill="none" stroke="#ff3ea5" stroke-width="10"/><path d="M70 200q-45 35 0 75" fill="none" stroke="#22c55e" stroke-width="10"/>'),
  svg('<rect width="300" height="300" fill="#38bdf8"/><circle cx="235" cy="60" r="36" fill="#facc15"/><ellipse cx="80" cy="55" rx="50" ry="20" fill="#fff"/><path d="M0 210L75 90L150 210Z" fill="#475569"/><path d="M75 90L54 124L75 116L96 124Z" fill="#fff"/><path d="M90 220L200 70L300 220Z" fill="#64748b"/><rect y="200" width="300" height="100" fill="#22a04f"/><path d="M130 200Q190 240 90 300H190Q250 240 160 200Z" fill="#35e0ff"/><rect x="28" y="190" width="58" height="50" fill="#f4b183"/><path d="M20 192L57 158L94 192Z" fill="#e3202b"/><rect x="49" y="212" width="16" height="28" fill="#7c4a03"/><rect x="246" y="220" width="12" height="40" fill="#7c4a03"/><circle cx="252" cy="208" r="28" fill="#0b6b34"/>'),
  svg('<rect width="300" height="300" fill="#0b0a2a"/><circle cx="60" cy="70" r="30" fill="#e5e7eb"/><circle cx="50" cy="62" r="8" fill="#9ca3af"/><circle cx="245" cy="235" r="26" fill="#f59e0b"/><ellipse cx="245" cy="235" rx="44" ry="10" fill="none" stroke="#fde68a" stroke-width="5"/><path d="M115 190L65 255L125 235Z" fill="#e3202b"/><path d="M185 190L235 255L175 235Z" fill="#e3202b"/><path d="M120 235Q90 110 150 28Q210 110 180 235Z" fill="#f8fafc"/><circle cx="150" cy="112" r="28" fill="#e3202b"/><circle cx="150" cy="112" r="18" fill="#35e0ff"/><rect x="122" y="180" width="56" height="16" fill="#2563eb"/><path d="M128 236Q150 310 172 236Z" fill="#ff7a00"/><path d="M140 236Q150 280 160 236Z" fill="#facc15"/><g fill="#fff"><circle cx="220" cy="50" r="4"/><circle cx="270" cy="120" r="3"/><circle cx="35" cy="200" r="4"/><circle cx="95" cy="280" r="3"/><circle cx="200" cy="285" r="3"/></g>')];

function rompecabezas(campo){
  const L = api.t([3,3,3,4,4,4,4,5,5,5]), TOPE = Math.round(L * L * (2.4 - api.etapa() * .12)); api.meta(`armala en ${TOPE} cambios o menos`);
  const img = IMAGENES[api.tema()], orden = mezclar([...Array(L*L).keys()]);
  if (orden.every((v, i) => v == i)) orden.reverse();
  const g = grilla(L); g.style.gap = "2px";
  let sel = null, mov = 0, fin = false;
  const celdas = orden.map((_, i) => { const e = nodo("button", "c"); e.type = "button"; e.style.cssText = `border:0;border-radius:4px;background-image:url("${img}");background-size:${L*100}% ${L*100}%`; e.onclick = () => tocar(i); g.append(e); return e; });
  const pintar = () => { celdas.forEach((e, i) => { const v = orden[i]; e.style.backgroundPosition = `${v % L / (L-1) * 100}% ${(v / L | 0) / (L-1) * 100}%`; e.classList.toggle("sel", i == sel); }); api.puntos(0, `Cambios: ${mov}`); };
  const tocar = i => {
    if (fin) return;
    if (sel == null || sel == i) { sel = sel == i ? null : i; return pintar(); }
    [orden[sel], orden[i]] = [orden[i], orden[sel]]; sel = null; mov++; pintar();
    if (orden.every((v, k) => v == k)) { fin = true; api.aviso(`¡Armado en ${mov} cambios! 🎉`); api.fin(true); }
    else if (mov >= TOPE) { fin = true; api.aviso("Se acabaron los cambios"); api.fin(); }
  };
  const muestra = nodo("img"); muestra.src = img; muestra.alt = "Imagen a armar"; muestra.style.cssText = "display:block;width:90px;margin:10px auto 0;border-radius:8px";
  campo.append(g, muestra); ayuda(campo, "Tocá dos piezas para cambiarlas de lugar. Abajo está la imagen completa."); pintar();
}

function quince(campo){
  const L = api.t([3,3,3,3,4,4,4,4,5,5]), MEZCLA = api.t([8,16,30,60,40,80,150,320,150,500]), N = L*L, m = [...Array(N).keys()].map(i => (i + 1) % N);
  api.meta("ordená los números");
  const vecinos = i => [i - L, i + L, i % L ? i - 1 : -1, i % L < L-1 ? i + 1 : -1].filter(j => j >= 0 && j < N);
  // se mezcla con movimientos válidos, así siempre tiene solución
  let hueco = N - 1, antes = -1;
  const lista = () => m.every((v, i) => v == (i + 1) % N);
  const correr_ = j => { [m[hueco], m[j]] = [m[j], m[hueco]]; hueco = j; };
  do for (let k = 0; k < MEZCLA; k++) { const op = vecinos(hueco).filter(j => j != antes), j = op[azar(op.length)]; antes = hueco; correr_(j); } while (lista());
  const g = grilla(L); let mov = 0, fin = false;
  const celdas = m.map((_, i) => { const e = nodo("button", "c"); e.type = "button"; e.style.cssText = "border:0;font-size:1.6rem"; e.onclick = () => tocar(i); g.append(e); return e; });
  const pintar = () => { celdas.forEach((e, i) => { e.textContent = m[i] || ""; e.style.background = !m[i] ? "#101016" : m[i] == (i + 1) % N ? "#1f7a43" : "#2b4a8a"; }); api.puntos(0, `Movimientos: ${mov}`); };
  const tocar = i => { if (fin || !vecinos(hueco).includes(i)) return; correr_(i); mov++; pintar(); if (lista()) { fin = true; api.aviso(`¡Ordenado en ${mov} movimientos! 🎉`); api.fin(true); } };
  campo.append(g); ayuda(campo, "Tocá un número al lado del hueco. Ordenalos del 1 en adelante."); pintar();
}

function cables(campo){
  const L = api.t([3,4,4,5,5,5,6,6,7,7]), N = L*L, D = [[0,-1],[1,0],[0,1],[-1,0]]; // arriba, derecha, abajo, izquierda
  const al = (i, d) => { const x = i % L + D[d][0], y = (i / L | 0) + D[d][1]; return x < 0 || y < 0 || x >= L || y >= L ? -1 : y*L + x; };
  // red sin vueltas que pasa por todas las casillas
  const m = Array(N).fill(0), visto = new Set([0]), borde = [0];
  while (borde.length) {
    const k = Math.random() < .7 ? borde.length - 1 : azar(borde.length), i = borde[k];
    const op = [0,1,2,3].filter(d => al(i, d) >= 0 && !visto.has(al(i, d)));
    if (!op.length) { borde.splice(k, 1); continue; }
    const d = op[azar(op.length)], j = al(i, d); m[i] |= 1 << d; m[j] |= 1 << (d + 2) % 4; visto.add(j); borde.push(j);
  }
  const girar = v => ((v << 1) | (v >> 3)) & 15;
  const conectadas = () => { const s = new Set([0]), pila = [0]; while (pila.length) { const i = pila.pop(); for (let d = 0; d < 4; d++) { const j = al(i, d); if (j >= 0 && m[i] & 1 << d && m[j] & 1 << (d + 2) % 4 && !s.has(j)) { s.add(j); pila.push(j); } } } return s; };
  do for (let i = 0; i < N; i++) for (let k = azar(4); k; k--) m[i] = girar(m[i]); while (conectadas().size > N / 2);
  // el celular queda en una punta de la red, lejos del cargador
  const puntas = m.map((v, i) => [1,2,4,8].includes(v) && i ? i : -1).filter(i => i > 0), tel = puntas.length ? puntas.at(-1) : N - 1;
  const g = grilla(L); g.style.gap = "2px"; let giros = 0, fin = false;
  const celdas = m.map((_, i) => { const e = nodo("button", "c"); e.type = "button"; e.style.cssText = "border:0;border-radius:4px;padding:0"; e.setAttribute("aria-label", "Girar cable"); e.onclick = () => { if (fin) return; m[i] = girar(m[i]); giros++; pintar(); }; g.append(e); return e; });
  const pintar = () => {
    const luz = conectadas();
    celdas.forEach((e, i) => {
      const color = luz.has(i) ? "#facc15" : "#6b7280";
      e.innerHTML = `<svg viewBox="0 0 40 40" width="100%" height="100%">${[0,1,2,3].filter(d => m[i] & 1 << d).map(d => `<path d="M20 20L${20 + D[d][0]*20} ${20 + D[d][1]*20}" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`).join("")}<circle cx="20" cy="20" r="5" fill="${color}"/>${i == 0 || i == tel ? `<text x="20" y="28" font-size="22" text-anchor="middle">${i ? "📱" : "🔌"}</text>` : ""}</svg>`;
    });
    api.puntos(0, `Giros: ${giros} · Con energía: ${luz.size} de ${N}`);
    if (luz.size == N && !fin) { fin = true; api.aviso(`¡Celular cargando! 🔋 ${giros} giros`); api.fin(true); }
  };
  api.meta("llevá energía a todos los cables"); campo.append(g); ayuda(campo, "Tocá las piezas para girarlas. Llevá la energía del cargador a todos los cables."); pintar();
}

function laberinto(campo){
  const L = api.t([7,9,11,13,13,15,17,19,21,23]), T = 360 / L, [c, g] = lienzo(campo, 360, 360), D = [[0,-1],[1,0],[0,1],[-1,0]];
  const paredes = Array(L*L).fill(15), visto = new Set([0]), pila = [0];
  const al = (i, d) => { const x = i % L + D[d][0], y = (i / L | 0) + D[d][1]; return x < 0 || y < 0 || x >= L || y >= L ? -1 : y*L + x; };
  while (pila.length) {
    const i = pila.at(-1), op = [0,1,2,3].filter(d => al(i, d) >= 0 && !visto.has(al(i, d)));
    if (!op.length) { pila.pop(); continue; }
    const d = op[azar(op.length)], j = al(i, d); paredes[i] &= ~(1 << d); paredes[j] &= ~(1 << (d + 2) % 4); visto.add(j); pila.push(j);
  }
  let yo = 0, pasos = 0, seg = 0, fin = false; const meta = L*L - 1, huella = new Set([0]);
  const marcador = () => api.puntos(0, `Pasos: ${pasos} · Tiempo: ${seg}s`);
  const pintar = () => {
    g.clearRect(0, 0, 360, 360);
    for (const i of huella) caja(g, i % L * T + T*.35, (i / L | 0) * T + T*.35, T*.3, T*.3, "#facc1566", 4);
    g.strokeStyle = "#35e0ff"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath();
    paredes.forEach((p, i) => { const x = i % L * T, y = (i / L | 0) * T;
      [[x,y,x+T,y], [x+T,y,x+T,y+T], [x,y+T,x+T,y+T], [x,y,x,y+T]].forEach(([a,b,cx,cy], d) => { if (p & 1 << d) { g.moveTo(a, b); g.lineTo(cx, cy); } }); });
    g.stroke(); g.textAlign = "center"; g.textBaseline = "middle"; g.font = Math.max(17, T*.75) + "px serif";
    g.fillText("📱", meta % L * T + T/2, (meta / L | 0) * T + T/2); g.fillText("🔌", yo % L * T + T/2, (yo / L | 0) * T + T/2);
  };
  // cada gesto avanza por el pasillo hasta el próximo cruce
  const mover = k => {
    const d = ["arr","der","aba","izq"].indexOf(k); if (d < 0 || fin) return;
    let dir = d, n = 0;
    while (!(paredes[yo] & 1 << dir)) {
      yo = al(yo, dir); huella.add(yo); pasos++; n++;
      if (yo == meta) break;
      const salidas = [0,1,2,3].filter(x => !(paredes[yo] & 1 << x) && x != (dir + 2) % 4);
      if (salidas.length != 1 || salidas[0] != dir) break;
    }
    if (!n) return;
    marcador(); pintar();
    if (yo == meta) { fin = true; api.aviso(`¡Llegaste al celular! 🔋 ${seg}s`); api.fin(true); }
  };
  api.every(1000, () => { if (!fin && pasos) { seg++; marcador(); } });
  direcciones(c, mover); botonera(campo, [["izq","◀"],["arr","▲"],["aba","▼"],["der","▶"]], mover);
  api.meta("llegá hasta el celular"); ayuda(campo, "Llevá el cargador hasta el celular. Deslizá el dedo o usá las flechas."); pintar(); marcador();
}

// buscando a Pedro, a Lara o al técnico: personajes propios entre mucha gente parecida
const ROPA = ["#e3202b","#2563eb","#22a04f","#facc15","#ff7a00","#ec4899","#7c3aed","#14b8a6"], PIEL = ["#f4c7a1","#d89b6c","#a86f47","#7a4a2b"];
// lo que lleva en la mano (la mano derecha queda en 11,9)
const COSAS = {cel:'<rect x="8.5" y="2" width="7" height="12" rx="1.6" fill="#15151c" stroke="#35e0ff" stroke-width="1.1"/><path d="M10 4L14 4L10 10Z" fill="#fff5"/>',
  pelota:'<circle cx="13" cy="12" r="5.6" fill="#fff" stroke="#222" stroke-width=".8"/><path d="M13 9.4L15.4 11.2L14.5 13.9H11.5L10.6 11.2Z" fill="#222"/><path d="M13 9.4V6.6M15.4 11.2L18 10.3M14.5 13.9L16 16.4M11.5 13.9L10 16.4M10.6 11.2L8 10.3" stroke="#222" stroke-width=".7"/>',
  globo:'<path d="M11 9Q16 2 12 -8" stroke="#eee" stroke-width=".7" fill="none"/><ellipse cx="12" cy="-15.5" rx="5.4" ry="7" fill="#e3202b"/><path d="M12 -8.8L10.6 -6.8H13.4Z" fill="#b3121c"/><ellipse cx="10" cy="-18" rx="1.5" ry="2.6" fill="#fff8" transform="rotate(25 10 -18)"/>', nada:""};
const PELO = "#3b2416", BRILLO = "#6b452c";
const corto = `<path d="M-7.8 -9Q-9.6 -19.5 0 -18.6Q9.6 -19.5 7.8 -9Q7 -13.6 3.4 -14.2Q-1 -12.4 -5.6 -14Q-7.2 -12.6 -7.8 -9Z" fill="${PELO}"/><path d="M-4 -16.6Q0 -18 3.6 -16.4" stroke="${BRILLO}" stroke-width="1" fill="none" stroke-linecap="round"/>`;
const cabeza = p => p.colitas
  ? `<path d="M-6 -13Q-15 -14 -13 -4Q-12 2 -8.6 0Q-11 -5 -7 -9ZM6 -13Q15 -14 13 -4Q12 2 8.6 0Q11 -5 7 -9Z" fill="${PELO}"/>${corto}<path d="M-9 -12.4l-2.8 -2v4zM-9 -12.4l2.8 -2v4zM9 -12.4l-2.8 -2v4zM9 -12.4l2.8 -2v4z" fill="#ff3ea5"/>`
  : p.g ? `<path d="M-7.6 -10Q-9 -13 -7 -14.6L-7 -8.6ZM7.6 -10Q9 -13 7 -14.6L7 -8.6Z" fill="${PELO}"/><path d="M-8 -12.4Q-8.2 -20.6 0 -20.6Q8.2 -20.6 8 -12.4Q0 -15 -8 -12.4Z" fill="${p.g}"/><path d="M1 -14.4Q9 -15.6 13 -12Q7 -11.4 1 -12.6Z" fill="${p.g}"/><path d="M1 -14.4Q9 -15.6 13 -12Q7 -11.4 1 -12.6Z" fill="#0004"/><path d="M-5 -18.4Q-1 -20 3 -19" stroke="#fff7" stroke-width="1" fill="none" stroke-linecap="round"/>` : corto;
// cuerpo entero: piernas, zapatillas, brazos, manos, cara y sombras
const persona = p => `<ellipse cx="1" cy="25.5" rx="11" ry="2.8" fill="#0005"/>
<path d="M-6.2 13H-.6L-1.2 23.5H-5.6ZM.6 13H6.2L5.6 23.5H1.2Z" fill="#2f3e5c"/><path d="M-6.4 23.2h5.2v2.8h-6.6q0-2.4 1.4-2.8zM1.2 23.2h5.2q1.4.4 1.4 2.8h-6.6z" fill="#e9e9ee"/>
<path d="M-7 1Q-11.5 4 -11 10M7 1Q11.5 4 11 10" stroke="${p.r}" stroke-width="4.2" fill="none" stroke-linecap="round"/><circle cx="-11" cy="10.6" r="2.3" fill="${p.p}"/>
<path d="M-8 2Q-8 -2.6 -3 -2.6H3Q8 -2.6 8 2L7 15.5H-7Z" fill="${p.r}"/><path d="M2 -2.6H3Q8 -2.6 8 2L7 15.5H2.5Z" fill="#0003"/><path d="M-3 -2.6Q0 1 3 -2.6" stroke="#0005" stroke-width="1" fill="none"/>
<rect x="-2.2" y="-4.5" width="4.4" height="3.4" fill="${p.p}"/><circle cx="-7.4" cy="-8.6" r="1.7" fill="${p.p}"/><circle cx="7.4" cy="-8.6" r="1.7" fill="${p.p}"/><circle cy="-9.4" r="7.6" fill="${p.p}"/><path d="M3.5 -15.8Q8.6 -11 6.6 -5.6Q4.6 -2.4 1.5 -2Q6 -7 3.5 -15.8Z" fill="#0002"/>
<ellipse cx="-2.7" cy="-9.2" rx="1.5" ry="1.7" fill="#fff"/><ellipse cx="2.7" cy="-9.2" rx="1.5" ry="1.7" fill="#fff"/><circle cx="-2.5" cy="-9" r="1" fill="#231710"/><circle cx="2.9" cy="-9" r="1" fill="#231710"/><path d="M-4.2 -11.6Q-2.7 -12.6 -1.2 -11.8M1.2 -11.8Q2.7 -12.6 4.2 -11.6" stroke="#3b2416" stroke-width=".6" fill="none"/><path d="M0 -8.4L-.7 -6.6H.6" stroke="#0005" stroke-width=".6" fill="none"/><path d="M-2.6 -5Q0 -3 2.6 -5" stroke="#8a2f2f" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="-4.8" cy="-6.4" r="1.3" fill="#e5484833"/><circle cx="4.8" cy="-6.4" r="1.3" fill="#e5484833"/>
${cabeza(p)}<circle cx="11" cy="10.6" r="2.3" fill="${p.p}"/>${COSAS[p.a]}`;
const BUSCADOS = [
  {nombre:"Pedro", r:"#facc15", g:"#2563eb", colitas:false, a:"pelota", pista:"gorra azul, remera amarilla y una pelota"},
  {nombre:"Lara", r:"#14b8a6", g:"", colitas:true, a:"globo", pista:"dos colitas con moños rosas, remera turquesa y un globo rojo"},
  {nombre:"el técnico", r:"#7c3aed", g:"#a3e635", colitas:false, a:"cel", pista:"gorra verde, remera violeta y un celular en la mano"}];
const igualA = (p, q) => p.r == q.r && p.g == q.g && p.colitas == q.colitas && p.a == q.a;
const alguno = l => l[azar(l.length)];
// fondos: plaza, playa y ciudad
const HORIZONTE = 84;
const nube = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fffd"><ellipse rx="20" ry="8"/><circle cx="-6" cy="-5" r="9"/><circle cx="7" cy="-4" r="7"/></g>`;
const arbol = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="1" rx="14" ry="3" fill="#0004"/><path d="M-3 0L-2 -18H2L3 0Z" fill="#6b4423"/><circle cx="-8" cy="-24" r="11" fill="#2f7d32"/><circle cx="8" cy="-24" r="11" fill="#276b2b"/><circle cy="-33" r="13" fill="#388e3c"/><circle cx="-4" cy="-36" r="5" fill="#5cb860"/></g>`;
const PAISAJES = [
  (w, h) => `<rect y="${HORIZONTE}" width="${w}" height="${h - HORIZONTE}" fill="#5a9e4b"/><path d="M${w*.35} ${HORIZONTE}L${w*.5} ${HORIZONTE}L${w*.8} ${h}L${w*.15} ${h}Z" fill="#cdb892"/>` + Array.from({length:w*h/900 | 0}, () => `<path d="M${azar(w)} ${HORIZONTE + 8 + azar(h - HORIZONTE)}l2 -4l1 4l2 -3l0 3" stroke="#3f7d36" stroke-width="1" fill="none"/>`).join("") + [.04,.17,.3,.68,.82,.96].map((k, i) => arbol(w*k, HORIZONTE + 3, 1 + i % 2 * .25)).join(""),
  (w, h) => `<rect y="${HORIZONTE - 14}" width="${w}" height="30" fill="#1f8fc4"/><path d="M0 ${HORIZONTE + 14}${Array.from({length:12}, () => `q${w/24} -7 ${w/12} 0`).join("")}V${h}H0Z" fill="#e8ce92"/><path d="M0 ${HORIZONTE + 13}${Array.from({length:12}, () => `q${w/24} -7 ${w/12} 0`).join("")}" stroke="#fff" stroke-width="2.5" fill="none"/>` + Array.from({length:w*h/500 | 0}, () => `<circle cx="${azar(w)}" cy="${HORIZONTE + 20 + azar(h - HORIZONTE)}" r="1" fill="#c9a86a"/>`).join("") + [.1,.45,.86].map((k, i) => `<g transform="translate(${w*k} ${HORIZONTE + 14})"><path d="M0 0V-32" stroke="#7a5a35" stroke-width="2"/><path d="M-22 -28Q0 -54 22 -28Z" fill="${["#e3202b","#2563eb","#ff7a00"][i]}"/><path d="M-7 -28Q0 -54 7 -28Z" fill="#fff"/></g>`).join(""),
  (w, h) => `<rect y="${HORIZONTE}" width="${w}" height="${h - HORIZONTE}" fill="#8d9099"/>` + Array.from({length:(h - HORIZONTE)/30 | 0}, (_, i) => `<path d="M0 ${HORIZONTE + 30*(i + 1)}H${w}" stroke="#7b7e87" stroke-width="1"/>`).join("") + Array.from({length:Math.ceil(w/44)}, (_, i) => { const alto = 34 + azar(34), x = i*44; return `<rect x="${x + 2}" y="${HORIZONTE - alto}" width="40" height="${alto}" fill="${["#b5654a","#5f7395","#c9a25c","#77886a","#8c6f8f"][azar(5)]}"/>` + Array.from({length:alto/16 | 0}, (_, f) => [8,24].map(dx => `<rect x="${x + 2 + dx}" y="${HORIZONTE - alto + 6 + f*16}" width="9" height="9" fill="#ffe9a6"/>`).join("")).join(""); }).join("") + `<rect y="${HORIZONTE - 2}" width="${w}" height="5" fill="#5b5e66"/>`];
function buscar(campo){
  const [cols, filas] = api.t([[5,5],[6,6],[6,7],[7,8],[8,9],[8,10],[9,11],[10,11],[10,13],[11,14]]), ancho = cols * 30, alto = HORIZONTE + filas * 46 + 6;
  const quien = BUSCADOS[api.tema()] || BUSCADOS[0], piel = alguno(PIEL), buscado = {...quien, p:piel};
  let seg = 0, fin = false, errores = 0;
  const donde = azar(cols * filas), gente = [];
  for (let i = 0; i < cols * filas; i++) {
    const fila = i / cols | 0, x = i % cols * 30 + 12 + azar(7), y = HORIZONTE + fila * 46 + 12 + azar(7), k = (.86 + .24 * fila / (filas - 1)).toFixed(2); // los de adelante se ven más grandes
    let p;
    if (i == donde) p = buscado;
    else {
      const colitas = Math.random() < .2;
      p = {r:alguno(ROPA), colitas, g:colitas || Math.random() < .5 ? "" : alguno(ROPA.concat("#a3e635")), a:alguno(Object.keys(COSAS)), p:alguno(PIEL)};
      // algunos son casi iguales: cambian una sola cosa
      if (Math.random() < api.n([.12,.25,.4])) {
        p = {...quien, p:alguno(PIEL)};
        const cambia = alguno(["r","a","cabeza"]);
        if (cambia == "r") p.r = alguno(ROPA.filter(v => v != quien.r));
        else if (cambia == "a") p.a = alguno(Object.keys(COSAS).filter(v => v != quien.a));
        else { p.colitas = false; p.g = quien.g ? "" : alguno(ROPA); }
      }
      // que no salga por azar otro igual al buscado
      if (igualA(p, quien)) p.a = quien.a == "nada" ? "cel" : "nada";
    }
    gente.push(`<g transform="translate(${x} ${y}) scale(${k})" data-i="${i}">${persona(p)}<rect x="-13" y="-22" width="26" height="46" fill="transparent"/></g>`);
  }
  const muestra = nodo("div", "aviso", `Buscá a ${quien.nombre}: <svg viewBox="-18 -24 38 53" width="58" height="81" style="vertical-align:middle">${persona(buscado)}</svg><br><small>${quien.pista}</small>`);
  const escena = nodo("div");
  escena.innerHTML = `<svg viewBox="0 0 ${ancho} ${alto}" style="width:100%;border-radius:14px;touch-action:manipulation"><defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9be8"/><stop offset="1" stop-color="#cfeaff"/></linearGradient></defs><rect width="${ancho}" height="${HORIZONTE}" fill="url(#cielo)"/><circle cx="${ancho - 24}" cy="20" r="11" fill="#ffe14d"/>${nube(ancho*.2, 22)}${nube(ancho*.62, 32, .75)}${alguno(PAISAJES)(ancho, alto)}${gente.join("")}</svg>`;
  const marcador = () => api.puntos(0, `Tiempo: ${seg}s · Errores: ${errores}`);
  escena.onclick = e => {
    const q = e.target.closest("[data-i]"); if (!q || fin) return;
    if (+q.dataset.i != donde) { errores++; marcador(); return api.aviso("Ahí no es, seguí buscando"); }
    fin = true; q.insertAdjacentHTML("afterbegin", '<circle r="24" fill="none" stroke="#fff" stroke-width="3"/>'); api.aviso(`¡Encontraste a ${quien.nombre} en ${seg}s! 🎉`); api.fin(true);
  };
  api.every(1000, () => { if (!fin) { seg++; marcador(); } });
  campo.append(muestra, escena); marcador(); api.meta(`encontrá a ${quien.nombre}`);
}

// escena a pantalla: dibuja en SVG y avisa dónde se tocó, en coordenadas del dibujo
function escenario(campo, w, h){
  const d = nodo("div"); d.innerHTML = `<svg viewBox="0 0 ${w} ${h}" style="display:block;width:100%;max-width:${Math.max(240, (innerHeight - 250) * w / h)}px;margin:0 auto;border-radius:14px;touch-action:manipulation"></svg>`;
  campo.append(d); return d.firstChild;
}
const punto = (s, e) => { const r = s.getBoundingClientRect(), v = s.viewBox.baseVal; return [(e.clientX - r.left) / r.width * v.width, (e.clientY - r.top) / r.height * v.height]; };

function bomberos(campo){
  const W = 300, H = 400, s = escenario(campo, W, H), nv = api.nivel();
  const VENT = [0,1,2,3].flatMap(f => [0,1,2].map(c => ({x:52 + c*76, y:58 + f*62, f:0})));
  let seg = api.t([30,35,40,45,50,50,55,55,60,60]), apagados_ = 0, dano = 0, agua = 100, chorro = null, andando = false, fin = false, prox = 0;
  const marcador = () => { api.puntos(apagados_ * 10); $("puntos").textContent = `Apagados: ${apagados_} · Tiempo: ${seg}s`; };
  const llama = v => { const k = .45 + v.f / 100 * .75; return `<g transform="translate(${v.x + 22} ${v.y + 40}) scale(${k.toFixed(2)})"><path d="M0 0C-22 0 -24 -20 -12 -32C-12 -22 -6 -20 -5 -24C-10 -38 0 -48 6 -56C4 -42 22 -34 21 -16C21 -6 14 0 0 0Z" fill="#ff6a00"/><path d="M0 -1C-12 -1 -12 -13 -4 -22C-3 -14 3 -16 2 -26C12 -18 14 -1 0 -1Z" fill="#ffd21e"/><circle cx="-6" cy="-62" r="7" fill="#6669"/><circle cx="6" cy="-74" r="10" fill="#6665"/></g>`; };
  const pintar = () => {
    s.innerHTML = `<rect width="${W}" height="${H}" fill="#1b2a4a"/><circle cx="262" cy="24" r="11" fill="#f5f3d0"/>
<rect x="34" y="40" width="232" height="272" fill="#b5654a"/><rect x="28" y="32" width="244" height="12" rx="3" fill="#7c4330"/>` +
      VENT.map(v => `<rect x="${v.x}" y="${v.y}" width="44" height="42" rx="3" fill="${v.f ? "#3a1c10" : "#ffe9a6"}" stroke="#5a2f22" stroke-width="3"/>${v.f ? llama(v) : `<path d="M${v.x + 22} ${v.y}v42M${v.x} ${v.y + 21}h44" stroke="#5a2f22" stroke-width="2"/>`}`).join("") +
      `<rect y="312" width="${W}" height="88" fill="#4b4f58"/><path d="M0 376H${W}" stroke="#fff6" stroke-width="3" stroke-dasharray="18 12"/>
<g transform="translate(98 318)"><rect width="104" height="40" rx="6" fill="#e3202b"/><rect x="72" y="7" width="24" height="16" rx="2" fill="#bfe6ff"/><path d="M6 8H62M6 16H62M14 8v8M28 8v8M42 8v8M56 8v8" stroke="#ddd" stroke-width="3"/><rect x="44" y="-7" width="14" height="7" rx="2" fill="${andando && !fin && seg % 2 ? "#35e0ff" : "#2563eb"}"/><circle cx="22" cy="42" r="11" fill="#111"/><circle cx="22" cy="42" r="4" fill="#999"/><circle cx="82" cy="42" r="11" fill="#111"/><circle cx="82" cy="42" r="4" fill="#999"/></g>
<g transform="translate(228 350)"><path d="M-5 0v14M5 0v14" stroke="#222" stroke-width="5"/><rect x="-10" y="-22" width="20" height="24" rx="5" fill="#c9771a"/><path d="M-10 -8h20" stroke="#ffe14d" stroke-width="3"/><circle cy="-30" r="8" fill="#f4c7a1"/><path d="M-11 -32Q-10 -45 0 -45Q10 -45 11 -32Z" fill="#e3202b"/></g>` +
      (chorro ? `<path d="M218 336Q${(218 + chorro[0]) / 2} ${Math.min(336, chorro[1]) - 60} ${chorro[0]} ${chorro[1]}" stroke="#35e0ff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="${chorro[0]}" cy="${chorro[1]}" r="12" fill="#bff3ff" opacity=".7"/>` : "") +
      `<rect x="8" y="388" width="130" height="8" rx="4" fill="#222"/><rect x="8" y="388" width="${agua * 1.3}" height="8" rx="4" fill="#35e0ff"/><rect x="162" y="388" width="130" height="8" rx="4" fill="#222"/><rect x="162" y="388" width="${Math.min(100, dano) * 1.3}" height="8" rx="4" fill="#ff6a00"/><text x="8" y="385" font-size="9" fill="#fff">Agua</text><text x="162" y="385" font-size="9" fill="#fff">Daño del edificio</text>`;
  };
  const prender = () => { const l = VENT.filter(v => !v.f); if (l.length) l[azar(l.length)].f = 25; };
  api.on(s, "pointerdown", e => {
    if (fin) return;
    if (!andando) { andando = true; api.aviso(""); }
    if (agua < 8) return api.aviso("¡Sin agua! Esperá que cargue");
    agua -= 8; const [x, y] = punto(s, e); chorro = [x, y];
    const v = VENT.find(v => v.f && x > v.x - 8 && x < v.x + 52 && y > v.y - 14 && y < v.y + 52);
    if (v) { v.f -= 45; if (v.f <= 0) { v.f = 0; apagados_++; } api.aviso(""); }
    marcador(); pintar(); api.after(180, () => { chorro = null; pintar(); });
  });
  let paso = 0;
  api.every(200, () => {
    if (!andando || fin) return;
    agua = Math.min(100, agua + api.n([6,4.5,3.5]));
    if (--prox <= 0) { prender(); prox = api.r([14,9,6]) + azar(4); }
    for (const v of VENT) if (v.f) { v.f = Math.min(100, v.f + api.n([1.3,2.2,3])); if (v.f == 100) dano += .5; }
    if (++paso % 5 == 0) { seg--; marcador(); }
    if (dano >= 100 || seg <= 0) { fin = true; api.aviso(dano >= 100 ? `El fuego ganó. Apagaste ${apagados_}` : `¡Salvaste el edificio! 🚒 Apagaste ${apagados_}`); api.fin(dano < 100); }
    pintar();
  });
  ayuda(campo, "Tocá las ventanas con fuego para tirarles agua. Aguantá hasta que el reloj llegue a cero."); api.meta(`salvá el edificio ${seg} segundos`);
  prender(); prender(); marcador(); pintar(); api.aviso("Tocá para salir a apagar incendios");
}

function caracoles(campo){
  const W = 300, H = 400, s = escenario(campo, W, H), nv = api.nivel();
  let cosas = [], n = 0, seg = api.r([55,50,40]), andando = false, fin = false, ola = 0, paso = 0;
  const marcador = () => { api.puntos(n); $("puntos").textContent = `Puntos: ${n} · Tiempo: ${seg}s`; };
  const COL_ = ["#f7b7a3","#fde0c0","#d9a7e0","#fff1d6"];
  const caracol = c => `<ellipse cy="9" rx="13" ry="3" fill="#0002"/><path d="M-13 6C-14 -8 -4 -15 6 -12C15 -9 16 4 8 8Z" fill="${c}" stroke="#8a5a3c" stroke-width="1.6"/><path d="M5 2C9 -4 0 -8 -3 -3C-5 2 1 5 3 1C4 -2 0 -3 0 0" fill="none" stroke="#8a5a3c" stroke-width="1.6"/>`;
  const cangrejo = `<ellipse cy="10" rx="15" ry="3" fill="#0002"/><path d="M-9 4L-16 10M-6 6L-10 12M9 4L16 10M6 6L10 12" stroke="#b3121c" stroke-width="2"/><ellipse rx="12" ry="9" fill="#e3202b"/><circle cx="-15" cy="-7" r="5" fill="#e3202b"/><circle cx="15" cy="-7" r="5" fill="#e3202b"/><circle cx="-4" cy="-10" r="2.5" fill="#fff"/><circle cx="4" cy="-10" r="2.5" fill="#fff"/><circle cx="-4" cy="-10" r="1.2"/><circle cx="4" cy="-10" r="1.2"/>`;
  const perla = `<path d="M-12 4Q-14 -12 0 -12Q14 -12 12 4Z" fill="#ffc7dd" stroke="#b0567f" stroke-width="1.5"/><path d="M0 4L-8 -9M0 4V-12M0 4L8 -9" stroke="#b0567f" stroke-width="1"/><circle cy="5" r="5" fill="#fff" stroke="#999"/>`;
  const crear = () => {
    const r = Math.random(), t = r < api.n([.08,.18,.26]) ? "cangrejo" : r > .94 ? "perla" : "caracol";
    cosas.push({t, x:20 + azar(260), y:170 + azar(205), c:COL_[azar(4)], g:azar(60) - 30, v:t == "cangrejo" ? (Math.random() < .5 ? -1 : 1) * api.n([2,3,4]) : 0});
  };
  const pintar = () => {
    // la ola sube y baja, y se lleva lo que moja
    const orilla = 120 + Math.max(0, Math.sin(ola)) * api.n([55,85,110]);
    s.innerHTML = `<rect width="${W}" height="80" fill="#8fd0ff"/><circle cx="256" cy="28" r="15" fill="#ffe14d"/><g fill="#fffd"><ellipse cx="70" cy="30" rx="24" ry="9"/><circle cx="64" cy="24" r="10"/></g><rect y="80" width="${W}" height="${H - 80}" fill="#e8ce92"/>` +
      cosas.map((o, i) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.t == "caracol" ? o.g : 0})" data-i="${i}">${o.t == "cangrejo" ? cangrejo : o.t == "perla" ? perla : caracol(o.c)}<circle r="22" fill="transparent"/></g>`).join("") +
      `<path d="M0 80V${orilla}q25 -12 50 0t50 0t50 0t50 0t50 0t50 0V80Z" fill="#1f8fc4" opacity=".93"/><path d="M0 ${orilla}q25 -12 50 0t50 0t50 0t50 0t50 0t50 0" stroke="#fff" stroke-width="5" fill="none"/>`;
    return orilla;
  };
  api.on(s, "pointerdown", e => {
    if (fin) return;
    if (!andando) { andando = true; return api.aviso(""); }
    const g = e.target.closest("[data-i]"); if (!g) return;
    const [o] = cosas.splice(+g.dataset.i, 1);
    if (o.t == "cangrejo") { n = Math.max(0, n - 15); api.aviso("¡Ay, un cangrejo! −15"); }
    else { n += o.t == "perla" ? 50 : 10; api.aviso(o.t == "perla" ? "¡Una perla! +50" : ""); }
    marcador(); pintar();
    if (n >= META) { fin = true; api.aviso(`¡Juntaste ${n} puntos! 🐚`); api.fin(true); }
  });
  const META = api.t([80,110,140,170,190,210,230,250,270,290]); api.meta(`juntá ${META} puntos antes de que termine el día`);
  api.every(100, () => {
    if (!andando || fin) return;
    ola += api.n([.04,.06,.075]);
    for (const o of cosas) if (o.v) { o.x += o.v; if (o.x < 16 || o.x > 284) o.v *= -1; }
    if (++paso % 6 == 0 && cosas.length < 11) crear();
    if (paso % 10 == 0) { seg--; marcador(); }
    const orilla = pintar(); cosas = cosas.filter(o => o.y > orilla - 4);
    if (seg <= 0) { fin = true; api.aviso(`¡Se terminó el día de playa! 🐚 ${n} puntos`); api.fin(n >= META); }
  });
  ayuda(campo, "Tocá los caracoles antes de que se los lleve la ola. Las perlas valen más. ¡Cuidado con los cangrejos!");
  for (let i = 0; i < 7; i++) crear(); marcador(); pintar(); api.aviso("Tocá la playa para empezar");
}

// cocina: aprender la receta o jugar a armarla de memoria
const RECETAS = [
  {plato:"🍕", nombre:"Pizza casera", rinde:"2 pizzas", ing:["🌾 500 g de harina","💧 300 ml de agua tibia","🧫 10 g de levadura seca","🧂 10 g de sal","🫒 2 cucharadas de aceite","🍅 Salsa de tomate","🧀 300 g de muzzarella"],
   pasos:["Mezclá la harina con la levadura y la sal.","Agregá el agua tibia y el aceite, y amasá 10 minutos.","Tapá la masa y dejala levar 1 hora.","Estirá la masa en la pizzera y ponele salsa.","Cociná en horno fuerte 10 minutos.","Agregá la muzzarella y volvé al horno 5 minutos."]},
  {plato:"🍳", nombre:"Tortilla de papas", rinde:"4 porciones", ing:["🥔 4 papas","🥚 5 huevos","🧅 1 cebolla","🧂 Sal","🫒 Aceite"],
   pasos:["Pelá y cortá las papas y la cebolla en láminas finas.","Freílas a fuego medio hasta que estén blandas.","Batí los huevos con sal en un bol.","Mezclá las papas escurridas con el huevo.","Volcá todo en la sartén y cociná a fuego bajo.","Dala vuelta con un plato y cociná el otro lado hasta que el huevo esté firme."]},
  {plato:"🥩", nombre:"Milanesas", rinde:"4 porciones", ing:["🥩 8 bifes finos","🥚 3 huevos","🧄 Ajo y perejil","🍞 Pan rallado","🧂 Sal","🫒 Aceite"],
   pasos:["Batí los huevos con ajo, perejil y sal.","Pasá cada bife por el huevo.","Cubrilo con pan rallado y apretá bien.","Calentá el aceite en la sartén.","Freí cada lado hasta que esté dorado y la carne bien cocida.","Apoyalas en papel para sacar el aceite que sobra."]},
  {plato:"🥞", nombre:"Panqueques", rinde:"10 panqueques", ing:["🌾 1 taza de harina","🥛 1 taza y media de leche","🥚 2 huevos","🧈 1 cucharada de manteca","🍮 Dulce de leche"],
   pasos:["Batí los huevos con la leche.","Agregá la harina de a poco, sin grumos.","Dejá reposar la mezcla 20 minutos.","Enmantecá la sartén y volcá un poco de mezcla.","Cuando se despegan los bordes, dalo vuelta.","Rellená con dulce de leche y enrollá."]},
  {plato:"🍝", nombre:"Fideos con tuco", rinde:"4 porciones", ing:["🍝 500 g de fideos","🍅 Puré de tomate","🧅 1 cebolla","🧄 1 diente de ajo","🧂 Sal","🫒 Aceite"],
   pasos:["Picá la cebolla y el ajo.","Rehogalos en aceite hasta que la cebolla quede transparente.","Agregá el tomate y la sal, y cociná 20 minutos a fuego bajo.","Hervé abundante agua con sal.","Cociná los fideos el tiempo que diga el paquete.","Colalos y servilos con el tuco."]}];
const DESPENSA = ["🍫 Chocolate","🍌 Banana","🐟 Atún","🍚 Arroz","🥒 Pepino","🍯 Miel","🥜 Maní","🍋 Limón","🌽 Choclo","🍓 Frutillas"];
function cocina(campo){
  const r = RECETAS[api.tema()] || RECETAS[0], jugar = api.nivel() == 1;
  const titulo = nodo("p", "aviso", `<span style="font-size:3rem">${r.plato}</span><br>${r.nombre} · ${r.rinde}`), zona = nodo("div");
  campo.append(titulo, zona); ayuda(campo, "Si sos chico, cociná siempre con un adulto: cuidado con el fuego, el horno y los cuchillos.");
  if (!jugar) {
    let i = -1;
    const ver = () => {
      zona.innerHTML = ""; api.aviso("");
      api.puntos(0, i < 0 ? "Ingredientes" : `Paso ${i + 1} de ${r.pasos.length}`);
      zona.append(nodo("div", "b", i < 0 ? r.ing.join("<br>") : `<span style="font-size:1.15rem">${r.pasos[i]}</span>`));
      zona.firstChild.style.cssText = "display:block;line-height:1.8;text-align:" + (i < 0 ? "left" : "center");
      const a = nodo("div", "acciones");
      if (i >= 0) a.append(boton("← Antes", () => { i--; ver(); }));
      a.append(i < r.pasos.length - 1 ? boton(i < 0 ? "Empezar a cocinar" : "Siguiente →", () => { i++; ver(); }, "r") : boton("✅ ¡Listo!", () => { api.aviso("¡Buen provecho! Ahora probá el modo Jugar 👨‍🍳"); api.fin(); }, "r"));
      zona.append(a);
    };
    return ver();
  }
  let errores = 0, halladas = 0, sig = 0; const TOPE = api.t([9,8,7,6,5,4,3,2,1,0]); api.meta(`cociná con ${TOPE} errores como máximo`);
  const marcador = () => api.puntos(0, `Errores: ${errores}`);
  const ordenar = () => {
    zona.innerHTML = ""; api.aviso("Ahora tocá los pasos en orden");
    const hechos = nodo("ol"); hechos.style.cssText = "padding-left:22px;line-height:1.5"; zona.append(hechos);
    for (const t of mezclar([...r.pasos])) zona.append(boton(t, e => {
      if (t != r.pasos[sig]) { errores++; marcador(); if (errores > TOPE) { zona.innerHTML = ""; api.aviso("Demasiados errores, probá de nuevo"); return api.fin(); } return api.aviso("Todavía no, va otro paso antes"); }
      hechos.append(nodo("li", "", t)); e.currentTarget.remove(); api.aviso("¡Bien!");
      if (++sig == r.pasos.length) { api.aviso(`¡Te salió! ${r.plato} con ${errores} errores`); api.fin(true); }
    }, "opcion"));
  };
  const g = grilla(2); g.style.gap = "6px";
  api.aviso("Elegí los ingredientes de esta receta");
  for (const t of mezclar([...r.ing, ...mezclar(DESPENSA.filter(x => !r.ing.some(y => y.includes(x.split(" ")[1])))).slice(0, 5)])) {
    const b = boton(t, () => {
      if (b.dataset.listo) return;
      b.dataset.listo = 1;
      if (!r.ing.includes(t)) { errores++; b.style.opacity = .3; marcador(); return api.aviso("Eso no va"); }
      b.style.background = "#22a04f"; api.aviso("¡Va!");
      if (++halladas == r.ing.length) api.after(700, ordenar);
    });
    b.style.fontSize = ".82rem"; g.append(b);
  }
  zona.append(g); marcador();
}

// carreras: la pista viene hacia vos; hay que esquivar y llegar a la meta
const PISTAS = [ // pasto, asfalto, borde, adorno, curva, largo, resbalón
  {pasto:"#2f7d32", asfalto:"#555a63", borde:"#fff", adorno:"🌳", curva:45, largo:5200, patina:0},
  {pasto:"#d9b56b", asfalto:"#6b625a", borde:"#e3202b", adorno:"🌵", curva:70, largo:6000, patina:0},
  {pasto:"#4b5563", asfalto:"#3b3f49", borde:"#facc15", adorno:"🏢", curva:60, largo:6000, patina:0},
  {pasto:"#e8f2fb", asfalto:"#8b98a8", borde:"#2563eb", adorno:"🌲", curva:62, largo:5600, patina:.86},
  {pasto:"#5b4636", asfalto:"#77614c", borde:"#f4c7a1", adorno:"⛰️", curva:90, largo:6400, patina:0}];
function carreras(campo){
  const W = 300, H = 400, [c, g] = lienzo(campo, W, H), p = PISTAS[api.tema()] || PISTAS[0], nv = api.nivel();
  const tope = api.n([5.2,7.5,9.5]), ANCHO = api.n([178,150,132]), MAXCH = api.t([8,7,6,5,4,3,3,2,2,1]); api.meta(`llegá con ${MAXCH} choques o menos`);
  const centro = d => W/2 + Math.sin(d / 520) * p.curva * .7 + Math.sin(d / 230) * p.curva * .3; // d = metros de pista
  let d = 0, x = centro(0), vx = 0, vel = 0, t = 0, choques = 0, andando = false, fin = false, dir = 0, rivales = [], prox = 500, golpe = 0;
  const autito = (cx, cy, color) => { g.fillStyle = "#111"; [[-17,-20],[11,-20],[-17,10],[11,10]].forEach(([a,b]) => g.fillRect(cx + a, cy + b, 6, 13)); caja(g, cx - 13, cy - 25, 26, 50, color, 8); caja(g, cx - 9, cy - 12, 18, 11, "#bfe6ff", 3); caja(g, cx - 9, cy + 9, 18, 7, "#0006", 2); };
  const Y = 330; // el auto propio queda fijo abajo
  const pintar = () => {
    g.fillStyle = p.pasto; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 6) { const m = d + (Y - y), cx = centro(m), franja = (m / 30 | 0) % 2;
      g.fillStyle = franja ? p.borde : "#999"; g.fillRect(cx - ANCHO/2 - 8, y, ANCHO + 16, 7);
      g.fillStyle = p.asfalto; g.fillRect(cx - ANCHO/2, y, ANCHO, 7);
      if (franja) { g.fillStyle = "#fff9"; g.fillRect(cx - 2, y, 4, 7); } }
    g.font = "26px serif"; g.textAlign = "center"; g.textBaseline = "middle";
    for (let k = Math.floor((d - 70) / 110); k * 110 < d + Y + 40; k++) { const y = Y - (k * 110 - d), lado = k % 2 ? -1 : 1; g.fillText(p.adorno, centro(k * 110) + lado * (ANCHO/2 + 36), y); }
    const meta = Y - (p.largo - d);
    if (meta > -20) for (let i = 0; i < ANCHO / 14 - 1; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#000" : "#fff"; g.fillRect(centro(p.largo) - ANCHO/2 + i*14, meta + j*12, 14, 12); }
    for (const r of rivales) autito(centro(r.d) + r.lado, Y - (r.d - d), r.color);
    if (!(golpe % 6 > 2)) autito(x, Y, "#e3202b");
    caja(g, 10, 10, W - 20, 8, "#0006", 4); caja(g, 10, 10, Math.max(8, (W - 20) * Math.min(1, d / p.largo)), 8, "#facc15", 4);
    g.fillText("🏁", W - 18, 32);
  };
  const marcador = () => api.puntos(0, `Tiempo: ${(t / 1000).toFixed(1)}s · Choques: ${choques}`);
  const arrancar = () => { if (!andando && !fin) { andando = true; api.aviso(""); } };
  // se maneja manteniendo apretadas las flechas o arrastrando el dedo sobre la pista
  let dedo = null;
  const mirar = e => { const r = c.getBoundingClientRect(); dedo = (e.clientX - r.left) / r.width * W; };
  api.on(c, "pointerdown", e => { arrancar(); c.setPointerCapture?.(e.pointerId); mirar(e); });
  api.on(c, "pointermove", e => { if (dedo != null) mirar(e); });
  for (const ev of ["pointerup","pointercancel"]) api.on(window, ev, () => { dedo = null; dir = 0; });
  api.on(window, "keydown", e => { const k = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (k) { e.preventDefault(); arrancar(); dir = k; } });
  api.on(window, "keyup", e => { if (e.key == "ArrowLeft" || e.key == "ArrowRight") dir = 0; });
  const flechas = nodo("div", "pad");
  for (const [k, txt] of [[-1,"◀"],[1,"▶"]]) { const b = nodo("button", "b", txt); b.type = "button"; b.style.cssText = "width:45%;height:60px"; b.setAttribute("aria-label", k < 0 ? "Izquierda" : "Derecha"); b.onpointerdown = e => { e.preventDefault(); arrancar(); dir = k; }; flechas.append(b); }
  campo.append(flechas);
  api.every(30, () => {
    if (!andando || fin) return;
    t += 30; if (golpe) golpe--;
    const afuera = Math.abs(x - centro(d)) > ANCHO/2 - 10;
    vel += ((afuera ? tope * .4 : tope) - vel) * .05;
    const quiere = dedo != null ? Math.max(-5, Math.min(5, (dedo - x) * .2)) : dir * 4.6;
    vx = p.patina ? vx * p.patina + quiere * (1 - p.patina) : quiere;
    x = Math.max(14, Math.min(W - 14, x + vx)); d += vel;
    if (d > prox && d < p.largo - 700) { rivales.push({d:d + 420, lado:(azar(3) - 1) * (ANCHO/2 - 24), v:1 + azar(2), color:["#2563eb","#facc15","#22a04f","#b36bff","#fff"][azar(5)]}); prox = d + api.n([460,320,240]) + azar(150); }
    for (const r of rivales) { r.d += r.v; if (!golpe && Math.abs(r.d - d) < 46 && Math.abs(centro(r.d) + r.lado - x) < 25) { choques++; golpe = 40; vel = 1; api.aviso("¡Choque! 💥"); api.after(700, () => { if (!fin) api.aviso(""); }); } }
    rivales = rivales.filter(r => r.d > d - 100);
    if (d >= p.largo) { fin = true; const s = (t / 1000).toFixed(1); api.aviso(`🏁 ¡Llegaste en ${s}s con ${choques} choques!`); if (choques > MAXCH) api.aviso(`Llegaste, pero con ${choques} choques (máximo ${MAXCH})`); api.fin(choques <= MAXCH); }
    marcador(); pintar();
  });
  ayuda(campo, "Mantené las flechas o arrastrá el dedo por la pista. Salirte del asfalto te frena."); marcador(); pintar(); api.aviso("Tocá para largar");
}

// pinball: bola, rebotadores y dos paletas
const MESAS = [
  {fondo:"#0b0a2a", pared:"#35e0ff", paleta:"#facc15", bochas:["#e3202b","#8b5cf6","#22c55e"], icono:["🪐","🌙","⭐"]},
  {fondo:"#0c4a6e", pared:"#fde68a", paleta:"#f97316", bochas:["#14b8a6","#ec4899","#facc15"], icono:["🐠","🦀","🐚"]},
  {fondo:"#18181b", pared:"#ff3ea5", paleta:"#35e0ff", bochas:["#ff3ea5","#22c55e","#2563eb"], icono:["📱","🔋","🎧"]}];
function pinball(campo){
  const W = 300, H = 400, [c, g] = lienzo(campo, W, H), m = MESAS[api.tema()] || MESAS[0], nv = api.nivel();
  const R = 8, LARGO = api.n([60,54,48]), GRAV = api.n([.105,.14,.17]), META = api.t([500,800,1200,1600,2000,2500,3000,3600,4300,5000]); api.meta(`llegá a ${META} puntos con 3 bolas`);
  const paredes = [[10,305,10,90], [10,90,30,45], [30,45,75,16], [75,16,225,16], [225,16,270,45], [270,45,290,90], [290,90,290,305],
    [10,305,82,352], [290,305,218,352]];
  const bochas = [{x:95,y:105,r:21}, {x:205,y:105,r:21}, {x:150,y:172,r:23}].map((b, i) => ({...b, c:m.bochas[i], i:m.icono[i], luz:0}));
  const blancos = [70,110,150,190,230].map(x => ({x, y:48, on:false}));
  const paletas = [{px:82, lado:1, ang:.5, sube:false}, {px:218, lado:-1, ang:.5, sube:false}];
  let bola = null, bolas = 3, n = 0, fin = false, quieta = 0;
  const punta = p => [p.px + p.lado * Math.cos(p.ang) * LARGO, 352 + Math.sin(p.ang) * LARGO];
  const marcador = () => { api.puntos(n); $("puntos").textContent = `Puntos: ${n} · Bolas: ${bolas}`; };
  const lanzar = () => { if (fin || bola || !bolas) return; bola = {x:150 + azar(60) - 30, y:74, vx:(Math.random() - .5) * 3, vy:1}; api.aviso(""); };
  // choca la bola contra un segmento; devuelve true si tocó
  const contra = (x1, y1, x2, y2, rebote, grosor = 0, empuje = 0) => {
    const dx = x2 - x1, dy = y2 - y1, k = Math.max(0, Math.min(1, ((bola.x - x1) * dx + (bola.y - y1) * dy) / (dx*dx + dy*dy)));
    const cx = x1 + dx*k, cy = y1 + dy*k, ex = bola.x - cx, ey = bola.y - cy, dist = Math.hypot(ex, ey), min = R + grosor;
    if (dist >= min || !dist) return false;
    const nx = ex / dist, ny = ey / dist, v = bola.vx * nx + bola.vy * ny;
    bola.x = cx + nx * min; bola.y = cy + ny * min;
    if (v < 0) { bola.vx -= (1 + rebote) * v * nx; bola.vy -= (1 + rebote) * v * ny; }
    if (empuje) { bola.vx += nx * empuje * k; bola.vy += ny * empuje * k - empuje * k * .5; }
    return true;
  };
  const paso = () => {
    for (const p of paletas) { const meta = p.sube ? -.5 : .5, antes = p.ang; p.ang += Math.max(-.07, Math.min(.07, meta - p.ang)); p.golpea = p.ang < antes; }
    if (!bola) return;
    bola.vy += GRAV / 4; bola.x += bola.vx / 4; bola.y += bola.vy / 4;
    for (const s of paredes) contra(...s, .55);
    for (const p of paletas) { const [x, y] = punta(p); contra(p.px, 352, x, y, .25, 5, p.golpea ? 3.2 : 0); }
    for (const b of bochas) { const ex = bola.x - b.x, ey = bola.y - b.y, d = Math.hypot(ex, ey);
      if (d < b.r + R && d) { const nx = ex/d, ny = ey/d, v = Math.max(4.2, Math.hypot(bola.vx, bola.vy) * .85);
        bola.x = b.x + nx * (b.r + R); bola.y = b.y + ny * (b.r + R); bola.vx = nx * v; bola.vy = ny * v; n += 100; b.luz = 8; marcador(); } }
    for (const t of blancos) if (!t.on && Math.hypot(bola.x - t.x, bola.y - t.y) < R + 7) { t.on = true; n += 50;
      if (blancos.every(z => z.on)) { n += 1000; blancos.forEach(z => z.on = false); api.aviso("¡Todas las luces! +1000"); }
      marcador(); }
    const v = Math.hypot(bola.vx, bola.vy); if (v > 9) { bola.vx *= 9 / v; bola.vy *= 9 / v; }
    if (bola.y > H + 20) { bola = null; bolas--; marcador(); if (!bolas) { fin = true; api.aviso(`Fin del juego: ${n} puntos`); api.fin(); } else api.aviso("Tocá para lanzar otra bola"); }
  };
  const pintar = () => {
    g.fillStyle = m.fondo; g.fillRect(0, 0, W, H);
    g.strokeStyle = m.pared; g.lineWidth = 4; g.lineCap = "round"; g.beginPath();
    for (const [a, b, cx, cy] of paredes) { g.moveTo(a, b); g.lineTo(cx, cy); } g.stroke();
    g.textAlign = "center"; g.textBaseline = "middle";
    for (const t of blancos) { g.beginPath(); g.arc(t.x, t.y, 7, 0, 7); g.fillStyle = t.on ? "#facc15" : "#ffffff30"; g.fill(); }
    for (const b of bochas) { g.beginPath(); g.arc(b.x, b.y, b.r + (b.luz ? 3 : 0), 0, 7); g.fillStyle = b.luz ? "#fff" : b.c; g.fill(); g.lineWidth = 3; g.strokeStyle = "#fff8"; g.stroke(); g.font = "20px serif"; g.fillStyle = "#fff"; g.fillText(b.i, b.x, b.y + 1); if (b.luz) b.luz--; }
    g.strokeStyle = m.paleta; g.lineWidth = 12;
    for (const p of paletas) { const [x, y] = punta(p); g.beginPath(); g.moveTo(p.px, 352); g.lineTo(x, y); g.stroke(); }
    if (bola) { const gr = g.createRadialGradient(bola.x - 3, bola.y - 3, 1, bola.x, bola.y, R); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#8b93a3"); g.fillStyle = gr; g.beginPath(); g.arc(bola.x, bola.y, R, 0, 7); g.fill(); }
  };
  // cada dedo maneja la paleta de su lado, así se pueden usar las dos a la vez
  const dedos = new Map();
  const actualizar = () => paletas.forEach((p, i) => p.sube = [...dedos.values()].includes(i));
  const apretar = (id, i) => { lanzar(); dedos.set(id, i); actualizar(); };
  api.on(c, "pointerdown", e => { e.preventDefault(); const r = c.getBoundingClientRect(); apretar(e.pointerId, e.clientX < r.left + r.width / 2 ? 0 : 1); });
  for (const ev of ["pointerup","pointercancel"]) api.on(window, ev, e => { dedos.delete(e.pointerId); actualizar(); });
  api.on(window, "keydown", e => { const i = {ArrowLeft:0, ArrowRight:1}[e.key]; if (i != null) { e.preventDefault(); apretar("t" + i, i); } });
  api.on(window, "keyup", e => { const i = {ArrowLeft:0, ArrowRight:1}[e.key]; if (i != null) { dedos.delete("t" + i); actualizar(); } });
  const botones = nodo("div", "pad");
  ["◀ Paleta","Paleta ▶"].forEach((t, i) => { const b = nodo("button", "b", t); b.type = "button"; b.style.cssText = "width:45%;height:60px;font-size:1rem;touch-action:none"; b.onpointerdown = e => { e.preventDefault(); b.releasePointerCapture?.(e.pointerId); apretar(e.pointerId, i); }; botones.append(b); });
  campo.append(botones);
  api.every(16, () => { if (fin) return; for (let k = 0; k < 4; k++) paso();
    if (!fin && n >= META) { fin = true; api.aviso(`¡Meta cumplida! ${n} puntos`); api.fin(true); }
    // si la bola queda trabada, un empujoncito
    if (bola && Math.hypot(bola.vx, bola.vy) < .25) { if (++quieta > 60) { bola.vy -= 4; bola.vx += bola.x < 150 ? 2 : -2; quieta = 0; } } else quieta = 0;
    pintar(); });
  ayuda(campo, "Tocá la izquierda o la derecha para mover cada paleta. Prendé las 5 luces para sumar 1000."); marcador(); pintar(); api.aviso("Tocá para lanzar la bola");
}

// ordenar colores en tubos: líquidos, líquidos tapados (misterio) o bolitas
const TINTAS = ["#e3202b","#ff7a00","#facc15","#22c55e","#35e0ff","#2563eb","#8b5cf6","#ff4fa8","#8b5a2b","#9ca3af"];
const tope_tubo = t => t[t.length - 1];
const tanda = t => { let n = 0; while (n < t.length && t[t.length - 1 - n] == tope_tubo(t)) n++; return n; };
const puedeVolcar = (a, b) => a.length && b.length < 4 && (!b.length || tope_tubo(b) == tope_tubo(a)) && !(b.length == 0 && tanda(a) == a.length);
const volcar = (a, b) => { const k = Math.min(tanda(a), 4 - b.length); for (let i = 0; i < k; i++) b.push(a.pop()); return k; };
const ordenado = tubos => tubos.every(t => !t.length || (t.length == 4 && tanda(t) == 4));
// devuelve la lista de jugadas que lo resuelve, o null: así nunca sale un nivel imposible
function resolver(inicio, limite = 40000){
  const vistos = new Set(), camino = []; let pasos = 0;
  const buscar_ = tubos => {
    if (ordenado(tubos)) return true;
    const clave = tubos.map(t => t.join(".")).sort().join("|");
    if (vistos.has(clave) || ++pasos > limite) return false;
    vistos.add(clave);
    const jugadas = [];
    for (let i = 0; i < tubos.length; i++) for (let j = 0; j < tubos.length; j++) if (i != j && puedeVolcar(tubos[i], tubos[j])) jugadas.push([i, j, tubos[j].length]);
    jugadas.sort((a, b) => b[2] - a[2]); // primero las que juntan colores
    for (const [i, j] of jugadas) { const s = tubos.map(t => t.slice()); volcar(s[i], s[j]); camino.push([i, j]); if (buscar_(s)) return true; camino.pop(); }
    return false;
  };
  return buscar_(inicio) ? camino : null;
}
function repartir_tubos(colores){
  for (let intento = 0; intento < 60; intento++) {
    const bolsa = mezclar([...Array(colores).keys()].flatMap(c => [c,c,c,c]));
    const tubos = [...Array(colores).keys()].map(i => bolsa.slice(i*4, i*4 + 4)).concat([[], []]);
    if (!ordenado(tubos) && resolver(tubos)) return tubos;
  }
  return repartir_tubos(colores - 1);
}
function tubos(campo){
  const tipo = api.tema();
  const nivel = api.etapa(), colores = api.t([3,3,4,5,5,6,7,8,9,10]); api.meta(`ordená ${colores} colores`);
  let t = repartir_tubos(colores), sel = null, fin = false, historia = [], deshacer = 5, extra = 1;
  // en misterio solo se ve lo que ya estuvo arriba
  const visto = tipo == 1 ? t.map(x => x.map((_, i) => i == x.length - 1)) : null;
  const caja_ = nodo("div"); caja_.style.cssText = "display:flex;flex-wrap:wrap;justify-content:center;gap:14px 9px;margin:16px 0 6px";
  const tubo = (x, i) => {
    const capas = x.map((c, k) => {
      const oculta = visto && !visto[i][k], y = 132 - (k + 1) * 30;
      if (tipo == 2) return `<circle cx="22" cy="${y + 16}" r="15" fill="${TINTAS[c]}"/><circle cx="17" cy="${y + 11}" r="4" fill="#fff8"/>`;
      return `<rect x="7" y="${y}" width="30" height="${k ? 30 : 36}" ${k ? "" : 'rx="14"'} fill="${oculta ? "#14141c" : TINTAS[c]}"/>` + (oculta ? `<text x="22" y="${y + 21}" text-anchor="middle" font-size="17" font-weight="800" fill="#8b8ba7">?</text>` : `<rect x="11" y="${y}" width="5" height="30" fill="#fff4"/>`);
    }).join("");
    return `<svg viewBox="0 0 44 142" width="44" height="142" style="display:block;transform:translateY(${i == sel ? -10 : 0}px);transition:transform .15s">${capas}<path d="M5 8V118Q5 136 22 136Q39 136 39 118V8" fill="none" stroke="${i == sel ? "#facc15" : "#cfd8ff"}" stroke-width="2.5"/><rect x="2" y="3" width="40" height="7" rx="3.5" fill="#c4b5fd"/></svg>`;
  };
  const marcador = () => api.puntos(0, `Nivel ${nivel} · ${colores} colores`);
  const acc = nodo("div", "acciones");
  const bDes = boton("", () => { if (fin || !deshacer || !historia.length) return; t = historia.pop(); deshacer--; sel = null; api.aviso(""); pintar(); });
  const bTubo = boton("", () => { if (fin || !extra) return; extra--; t.push([]); visto?.push([false,false,false,false]); pintar(); });
  acc.append(bDes, bTubo);
  const pintar = () => {
    visto?.forEach((v, i) => { if (t[i]?.length) v[t[i].length - 1] = true; });
    caja_.innerHTML = "";
    t.forEach((x, i) => { const b = nodo("button", "", tubo(x, i)); b.type = "button"; b.style.cssText = "background:none;border:0;padding:0"; b.setAttribute("aria-label", "Tubo " + (i + 1)); b.onclick = () => tocar(i); caja_.append(b); });
    bDes.textContent = `↩ Deshacer (${deshacer})`; bTubo.textContent = `➕ Tubo (${extra})`; marcador();
  };
  const tocar = i => {
    if (fin) return;
    if (sel == null) { if (t[i].length) sel = i; return pintar(); }
    if (sel == i) { sel = null; return pintar(); }
    const a = t[sel], b = t[i];
    if (!a.length || b.length >= 4 || (b.length && tope_tubo(b) != tope_tubo(a))) { sel = t[i].length ? i : null; return pintar(); }
    historia.push(t.map(x => x.slice())); volcar(a, b); sel = null; api.aviso("");
    pintar();
    if (ordenado(t)) { fin = true; api.aviso("¡Ordenado! 🎉"); api.fin(true); }
    else if (!extra && !resolver(t, 4000) && !t.some((x, p) => t.some((y, q) => p != q && puedeVolcar(x, y)))) api.aviso("Sin movimientos: probá Deshacer");
  };
  campo.append(caja_, acc); ayuda(campo, "Tocá un tubo y después otro para pasar el color. Juntá cada color en un solo tubo."); pintar();
}

// mi mascota: darle de comer, bañarla, pasearla y cuidarla
const CUIDADOS = [["comida","🍖","Hambre"], ["agua","💧","Sed"], ["limpio","🛁","Higiene"], ["alegria","🎾","Alegría"], ["energia","😴","Energía"]];
function mascota(campo){
  const gato = api.tema() == 1, clave_ = "pj_mascota" + (gato ? "Gato" : "Perro");
  const e = leer(clave_, {comida:60, agua:60, limpio:60, alegria:60, energia:80, nombre:"", cuando:Date.now()});
  // mientras no jugás también le da hambre, pero nunca llega a cero: acá nadie sufre
  const horas = Math.min(48, (Date.now() - e.cuando) / 36e5);
  for (const [k] of CUIDADOS) e[k] = Math.max(20, e[k] - horas * (k == "energia" ? -10 : 8)), e[k] = Math.min(100, e[k]);
  let gesto = "", dormido = false, burbujas = [], tGesto = 0;
  const escena = nodo("div"), barras = nodo("div"), acc = nodo("div", "acciones"), nombre = nodo("input");
  nombre.value = e.nombre; nombre.maxLength = 14; nombre.placeholder = `Ponele nombre a tu ${gato ? "gatito" : "perrito"}`; nombre.setAttribute("aria-label", "Nombre de la mascota");
  nombre.style.cssText = "display:block;width:100%;text-align:center;background:#000;color:#fff;border:1px solid #3a3a46;border-radius:999px;padding:8px;font:inherit;font-weight:800;margin-bottom:8px;user-select:text;-webkit-user-select:text";
  nombre.oninput = () => { e.nombre = nombre.value; salvar(); };
  const salvar = () => { e.cuando = Date.now(); guardar(clave_, e); };
  const animal = () => {
    const pelo = gato ? "#8d8f99" : "#c98a4b", claro = gato ? "#d9dbe2" : "#f1d3a7", oscuro = gato ? "#5c5e68" : "#8a5a2b";
    const feliz = gesto || CUIDADOS.every(([k]) => e[k] > 55), triste = !gesto && CUIDADOS.some(([k]) => e[k] < 35);
    const orejas = gato ? `<path d="M92 88L84 34L130 66ZM208 88L216 34L170 66Z" fill="${pelo}"/><path d="M96 76L92 48L118 66ZM204 76L208 48L182 66Z" fill="#f7a8b8"/>` : `<path d="M100 66Q52 60 58 128Q62 152 92 132ZM200 66Q248 60 242 128Q238 152 208 132Z" fill="${oscuro}"/>`;
    const cola = gato ? `<path d="M205 232Q262 232 250 172" stroke="${pelo}" stroke-width="17" fill="none" stroke-linecap="round"/>` : `<path d="M204 224Q250 222 252 180" stroke="${pelo}" stroke-width="19" fill="none" stroke-linecap="round"/>`;
    const ojos = dormido ? '<path d="M112 108q11 9 22 0M166 108q11 9 22 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : feliz ? '<path d="M112 112q11 -13 22 0M166 112q11 -13 22 0" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round"/>'
      : `<ellipse cx="123" cy="108" rx="9" ry="11" fill="${gato ? "#a3e635" : "#3a2416"}"/><ellipse cx="177" cy="108" rx="9" ry="11" fill="${gato ? "#a3e635" : "#3a2416"}"/><ellipse cx="123" cy="108" rx="${gato ? 3 : 6}" ry="9" fill="#111"/><ellipse cx="177" cy="108" rx="${gato ? 3 : 6}" ry="9" fill="#111"/><circle cx="126" cy="103" r="3" fill="#fff"/><circle cx="180" cy="103" r="3" fill="#fff"/>`;
    const boca = triste ? "M132 160q18 -14 36 0" : "M132 148q9 12 18 0q9 12 18 0";
    const extra = gesto == "comida" ? '<ellipse cx="150" cy="268" rx="48" ry="13" fill="#e3202b"/><ellipse cx="150" cy="262" rx="36" ry="8" fill="#8a5a2b"/>'
      : gesto == "agua" ? '<ellipse cx="150" cy="268" rx="48" ry="13" fill="#2563eb"/><ellipse cx="150" cy="264" rx="36" ry="8" fill="#9be7ff"/>'
      : gesto == "alegria" ? '<circle cx="244" cy="250" r="22" fill="#c6f135"/><path d="M226 238q20 12 40 0M226 262q20 -12 40 0" stroke="#fff" stroke-width="3" fill="none"/>'
      : gesto == "limpio" ? '<path d="M40 40h60v16H76v22H64V56H40Z" fill="#9aa3b2"/><g stroke="#35e0ff" stroke-width="4" stroke-linecap="round"><path d="M66 86v12M80 92v12M94 86v12M72 112v12M88 116v12"/></g>' : "";
    return `<svg viewBox="0 0 300 290" style="display:block;width:100%;max-width:300px;margin:0 auto;border-radius:18px;background:${dormido ? "#141a35" : "#bfe6ff"}">
<rect y="230" width="300" height="60" fill="${dormido ? "#2a2440" : "#d8a86b"}"/>${dormido ? '<circle cx="254" cy="40" r="18" fill="#f5f3d0"/><text x="214" y="86" font-size="24" fill="#fff">z z</text>' : '<circle cx="256" cy="40" r="20" fill="#ffe14d"/>'}
<ellipse cx="150" cy="262" rx="80" ry="12" fill="#0003"/>${cola}<ellipse cx="150" cy="214" rx="66" ry="54" fill="${pelo}"/><ellipse cx="150" cy="226" rx="38" ry="38" fill="${claro}"/>
<ellipse cx="118" cy="258" rx="23" ry="14" fill="${claro}"/><ellipse cx="182" cy="258" rx="23" ry="14" fill="${claro}"/>${orejas}<circle cx="150" cy="116" r="66" fill="${pelo}"/><ellipse cx="150" cy="142" rx="38" ry="29" fill="${claro}"/>${ojos}
<path d="M139 128Q150 123 161 128Q156 140 150 140Q144 140 139 128Z" fill="${gato ? "#f7839c" : "#222"}"/><path d="${boca}" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>${gesto && !triste ? '<path d="M143 156q7 16 14 0Z" fill="#f7839c"/>' : ""}
${gato ? '<path d="M110 138L68 130M110 148L70 154M190 138L232 130M190 148L230 154" stroke="#fff" stroke-width="2"/>' : ""}${e.limpio < 40 && gesto != "limpio" ? '<g fill="#6b4a2a99"><circle cx="106" cy="200" r="9"/><circle cx="196" cy="232" r="11"/><circle cx="174" cy="78" r="7"/></g>' : ""}${burbujas.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff9" stroke="#fff"/>`).join("")}${extra}</svg>`;
  };
  const pintar = () => {
    escena.innerHTML = animal();
    barras.innerHTML = CUIDADOS.map(([k, i, n]) => `<div style="display:flex;align-items:center;gap:8px;font-size:.8rem;margin-top:5px"><span style="width:82px">${i} ${n == "Hambre" ? "Comida" : n == "Sed" ? "Agua" : n}</span><span style="flex:1;height:10px;background:#2c2c37;border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(e[k])}%;background:${e[k] < 35 ? "#e3202b" : e[k] < 65 ? "#facc15" : "#22c55e"}"></i></span></div>`).join("");
    const bien = Math.round(CUIDADOS.reduce((s, [k]) => s + e[k], 0) / CUIDADOS.length);
    api.puntos(0, `Bienestar: ${bien}%`);
  };
  const feliz_ = () => { if (!CUIDADOS.every(([c]) => e[c] > META)) return; api.aviso(`¡${e.nombre || (gato ? "Tu gatito" : "Tu perrito")} está feliz y bien cuidado! 💖`); api.fin(true); for (const [c] of CUIDADOS) e[c] = 45; salvar(); };
  const hacer = (k, msg, consejo) => {
    if (dormido && k != "energia") { dormido = false; }
    if (k == "energia") { dormido = !dormido; gesto = ""; burbujas = []; api.aviso(dormido ? "Shhh… está durmiendo" : "¡Se despertó!"); return pintar(); }
    if (e[k] > 97) return api.aviso(k == "comida" ? "Está lleno, ¡no le des más!" : "Ya está perfecto");
    gesto = k; tGesto = 14; e[k] = Math.min(100, e[k] + 18);
    if (k == "limpio") burbujas = Array.from({length:14}, () => [85 + azar(130), 70 + azar(180), 5 + azar(11)]);
    if (k == "alegria") e.energia = Math.max(20, e.energia - 8);
    api.aviso(msg + " " + consejo); salvar(); pintar();
    feliz_();
  };
  const consejos = gato
    ? {comida:"Los gatos necesitan alimento para gatos.", agua:"Siempre con agua fresca.", limpio:"Se limpian solos: bañalos solo si hace falta.", alegria:"Jugar todos los días les hace bien."}
    : {comida:"Nada de chocolate: les hace mal.", agua:"Siempre con agua fresca.", limpio:"Usá champú para perros.", alegria:"Un paseo diario lo pone feliz."};
  for (const [k, txt, msg] of [["comida","🍖 Comer","¡Ñam ñam!"], ["agua","💧 Agua","¡Glu glu!"], ["limpio","🛁 Bañar","¡Qué limpio!"], ["alegria", gato ? "🧶 Jugar" : "🎾 Jugar","¡Qué divertido!"], ["energia","😴 Dormir",""]]) acc.append(boton(txt, () => hacer(k, msg, consejos[k] || "")));
  api.every(100, () => {
    if (tGesto && !--tGesto) { gesto = ""; burbujas = []; pintar(); }
  });
  api.every(2000, () => {
    for (const [k] of CUIDADOS) e[k] = Math.max(20, Math.min(100, e[k] + (k == "energia" ? (dormido ? 9 : -.5) : -api.n([.6,1.4,2.4]))));
    salvar(); pintar();
  });
  campo.append(nombre, escena, barras, acc); ayuda(campo, "Cuidala para que las barras estén en verde. Se guarda en este equipo."); const META = api.t([68,71,74,76,78,80,82,84,86,88]); api.meta(`subí todas las barras a más de ${META}%`); pintar();
}

// pinturería: preparar el color que pide el cliente, o pintarle la casa
const PIGMENTOS = [["Rojo",[220,30,38]], ["Amarillo",[250,205,20]], ["Azul",[30,80,190]], ["Blanco",[246,246,242]], ["Negro",[28,28,32]]];
// [nombre, color que queda, gotas de rojo, amarillo, azul, blanco, negro]
const RECETAS_COLOR = [
  [ ["Naranja","#f07d1a",1,1,0,0,0], ["Verde","#3f9b46",0,1,1,0,0], ["Violeta","#7a3fa0",1,0,1,0,0], ["Rosa","#f08a92",1,0,0,1,0], ["Celeste","#8fb6e8",0,0,1,2,0], ["Gris","#8a8a8d",0,0,0,1,1] ],
  [ ["Verde manzana","#8fc23a",0,2,1,0,0], ["Mandarina","#f59f18",1,2,0,0,0], ["Bordó","#7d1f2a",2,0,0,0,1], ["Marrón","#8a4f25",1,1,0,0,1], ["Lila","#b79ad0",1,0,1,2,0], ["Crema","#f8e7a6",0,1,0,3,0] ],
  [ ["Verde agua","#8fd0b4",0,1,1,3,0], ["Salmón","#f4a184",2,1,0,3,0], ["Verde oliva","#6f7a2c",0,2,1,0,1], ["Azul petróleo","#1d5566",0,1,3,0,1], ["Arena","#d6bd8a",1,2,0,4,1], ["Terracota","#b8532f",3,2,0,0,1] ]
];
const AMBIENTES = ["el living","la pieza de los chicos","la cocina","el frente de la casa","el local","las rejas","el baño","el quincho"];
const CLIENTES = ["👩","👨","👵","👴","👩‍🦱","🧔","👱‍♀️","👨‍🔧"];
function mezclaDe(gotas){
  const total = gotas.reduce((a, b) => a + b, 0); if (!total) return "#3a3a46";
  // si coincide la proporción con una receta, se ve exactamente ese color
  const igual = RECETAS_COLOR.flat().find(r => { const s = r.slice(2).reduce((a, b) => a + b); return r.slice(2).every((x, i) => x * total == gotas[i] * s); });
  if (igual) return igual[1];
  const uno = gotas.findIndex(g => g == total); if (uno >= 0) return `rgb(${PIGMENTOS[uno][1]})`;
  const m = [0,1,2].map(c => Math.round(Math.exp(gotas.reduce((s, g, i) => s + g * Math.log(PIGMENTOS[i][1][c]), 0) / total)));
  return `rgb(${m})`;
}
const parecido = (gotas, receta) => { const a = gotas.reduce((s, x) => s + x, 0), b = receta.reduce((s, x) => s + x, 0); return a ? Math.round(100 * (1 - gotas.reduce((s, x, i) => s + Math.abs(x / a - receta[i] / b), 0) / 2)) : 0; };
const balde = (color, txt) => `<svg viewBox="0 0 100 110" width="104" height="114" style="display:block;margin:0 auto"><path d="M14 30Q50 -18 86 30" stroke="#9aa3b2" stroke-width="3" fill="none"/><path d="M14 28L22 102Q50 112 78 102L86 28Z" fill="#cfd4de"/><rect x="21" y="52" width="58" height="34" fill="${color}"/><ellipse cx="50" cy="28" rx="36" ry="9" fill="${color}" stroke="#9aa3b2" stroke-width="4"/></svg><div style="text-align:center;font-size:.8rem;font-weight:800">${txt}</div>`;
function pintureria(campo){
  return api.tema() == 1 ? pintarCasa(campo) : mostrador(campo);
}
function mostrador(campo){
  const nv = api.nivel(), TOTAL = api.t([2,3,3,4,4,5,5,6,6,6]); api.meta(`atendé ${TOTAL} clientes`);
  let pedidos = mezclar(RECETAS_COLOR[nv].slice()), n = 0, caja$ = 0, gotas = [0,0,0,0,0], intento = 0, fin = false, ver = nv == 0, ambiente = "";
  const pedido = nodo("div"), vista = nodo("div"), pote = nodo("div"), acc = nodo("div", "acciones"), receta = nodo("p");
  pote.style.cssText = "display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:12px 0";
  vista.style.cssText = "display:flex;justify-content:space-around;margin-top:10px";
  receta.style.cssText = "text-align:center;font-size:.85rem;color:#b9b9c6;margin:6px 0;min-height:1.2em";
  const texto = r => r.slice(2).map((x, i) => x ? `${x} de ${PIGMENTOS[i][0].toLowerCase()}` : "").filter(Boolean).join(" + ");
  const pintar = () => {
    const r = pedidos[n];
    pedido.innerHTML = `<div style="display:flex;gap:10px;align-items:center;background:#1b1b24;border-radius:14px;padding:10px 12px"><span style="font-size:2rem">${CLIENTES[n % CLIENTES.length]}</span><span>«Hola, necesito pintura color <b>${r[0]}</b> para ${ambiente}.»</span></div>`;
    vista.innerHTML = `<div>${balde(r[1], "El cliente quiere")}</div><div>${balde(mezclaDe(gotas), "Tu mezcla")}</div>`;
    [...pote.children].forEach((b, i) => b.querySelector("b").textContent = gotas[i]);
    receta.textContent = ver ? "Receta: " + texto(r) : "";
    api.puntos(0, `Cliente ${n + 1}/${TOTAL} · Caja $${caja$.toLocaleString("es-AR")}`);
  };
  const nuevo = () => { gotas = [0,0,0,0,0]; intento = 0; ver = nv == 0; ambiente = AMBIENTES[azar(AMBIENTES.length)]; api.aviso(""); pintar(); };
  PIGMENTOS.forEach(([nom, rgb], i) => {
    const b = nodo("button", "", `<span style="display:block;width:30px;height:30px;margin:0 auto 4px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);background:rgb(${rgb});border:1px solid #fff5"></span><small>${nom}</small><br><b>0</b>`);
    b.type = "button"; b.style.cssText = "background:#1b1b24;color:#fff;border:1px solid #3a3a46;border-radius:12px;padding:8px 0;font:inherit;font-size:.8rem";
    b.onclick = () => { if (fin || gotas.reduce((a, c) => a + c) >= 12) return; gotas[i]++; api.aviso(""); pintar(); };
    pote.append(b);
  });
  acc.append(
    boton("🗑 Vaciar", () => { if (fin) return; gotas = [0,0,0,0,0]; api.aviso(""); pintar(); }),
    boton("📖 Receta", () => { if (fin) return; ver = true; pintar(); }),
    boton("✅ Entregar", () => {
      if (fin) return;
      const p = parecido(gotas, pedidos[n].slice(2));
      if (!p) return api.aviso("El balde está vacío: agregá pintura");
      if (p < 100) { intento++; if (intento >= 3) { ver = true; pintar(); } return api.aviso(p >= 75 ? `Casi (${p}%). Ajustá las gotas.` : `Ese no es el color (${p}%). Probá de nuevo.`); }
      caja$ += Math.max(1000, (ver && nv ? 2000 : 5000) - intento * 1000);
      if (++n >= TOTAL) { n = TOTAL - 1; fin = true; pintar(); api.aviso(`¡Cerraste la caja con $${caja$.toLocaleString("es-AR")}! 🎉`); return api.fin(true); }
      nuevo(); api.aviso("¡Perfecto! El cliente se fue contento 👏");
    }));
  campo.append(pedido, vista, pote, receta, acc); ayuda(campo, "Tocá los colores para echar gotas en el balde. Importa la proporción."); nuevo();
}
function pintarCasa(campo){
  const nv = api.nivel(), partes = ["Paredes","Techo","Puerta","Ventanas","Reja","Cielo del porche"].slice(0, api.t([2,3,3,4,4,5,5,6,6,6])); api.meta(`pintá ${partes.length} partes como pide la clienta`);
  const COLORES = [["Blanco","#f4f4ef"],["Crema","#f8e7a6"],["Naranja","#f07d1a"],["Rojo","#d9232e"],["Rosa","#f08a92"],["Violeta","#7a3fa0"],["Azul","#2456c0"],["Celeste","#8fb6e8"],["Verde","#3f9b46"],["Marrón","#8a4f25"],["Gris","#8a8a8d"],["Negro","#26262b"]];
  const quiere = mezclar(COLORES.slice()).slice(0, partes.length), puesto = partes.map(() => null);
  let color = 0, fin = false, visible = true;
  const plano = nodo("div"), lista = nodo("div"), paleta = nodo("div"), acc = nodo("div", "acciones");
  paleta.style.cssText = "display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:10px 0";
  const c = i => i < partes.length ? (puesto[i] == null ? "#cfcfd6" : COLORES[puesto[i]][1]) : null;
  const casa = () => {
    const f = (i, base, forma) => `<g data-p="${i < partes.length ? i : ""}" fill="${c(i) || base}" stroke="#3a3a46" stroke-width="2" style="cursor:pointer">${forma}</g>`;
    return `<svg viewBox="0 0 300 220" style="display:block;width:100%;border-radius:16px;background:#bfe6ff"><rect y="196" width="300" height="24" fill="#6fae4c"/>
${f(0, "#e8d9c0", '<rect x="55" y="92" width="190" height="104"/>')}${f(1, "#a85a3c", '<path d="M35 96L150 22L265 96Z"/>')}${f(5, "#e8d9c0", '<path d="M116 112H184L176 126H124Z"/>')}${f(2, "#8a5a2b", '<rect x="128" y="128" width="44" height="68" rx="3"/>')}<circle cx="163" cy="163" r="3" fill="#ffd34d"/>
${f(3, "#9bd4ff", '<rect x="70" y="116" width="40" height="36" rx="3"/><rect x="190" y="116" width="40" height="36" rx="3"/>')}<path d="M90 116v36M70 134h40M210 116v36M190 134h40" stroke="#3a3a46" stroke-width="2"/>
${f(4, "#9aa3b2", [8,24,40,246,262,278].map(x => `<rect x="${x}" y="168" width="8" height="34" rx="3"/>`).join("") + '<rect x="4" y="176" width="48" height="6"/><rect x="242" y="176" width="48" height="6"/>')}</svg>`;
  };
  const pintar = () => {
    plano.innerHTML = casa();
    plano.querySelectorAll("[data-p]").forEach(g => g.onclick = () => { const i = g.dataset.p; if (fin || i === "") return; puesto[i] = color; api.aviso(""); pintar(); });
    lista.innerHTML = `<div style="background:#1b1b24;border-radius:14px;padding:10px 12px;margin-top:10px">👩 «Quiero mi casa así:»<br>` + (visible ? partes.map((p, i) => `<span style="display:inline-flex;align-items:center;gap:5px;margin:4px 10px 0 0;font-size:.85rem"><i style="width:14px;height:14px;border-radius:4px;background:${quiere[i][1]};border:1px solid #fff6"></i>${p}: <b>${quiere[i][0].toLowerCase()}</b></span>`).join("") : "<small>Pintá de memoria…</small>") + "</div>";
    [...paleta.children].forEach((b, i) => b.style.outline = i == color ? "3px solid #facc15" : "none");
    api.puntos(0, `Pintado ${puesto.filter(x => x != null).length}/${partes.length}`);
  };
  COLORES.forEach(([nom, hex], i) => { const b = nodo("button"); b.type = "button"; b.setAttribute("aria-label", nom); b.style.cssText = `height:38px;border-radius:10px;border:1px solid #fff5;background:${hex}`; b.onclick = () => { color = i; api.aviso(nom); pintar(); }; paleta.append(b); });
  acc.append(boton("✅ Entregar la obra", () => {
    if (fin) return;
    const mal = partes.filter((p, i) => puesto[i] == null || COLORES[puesto[i]][0] != quiere[i][0]);
    visible = true;
    if (mal.length) { pintar(); return api.aviso("Revisá: " + mal.join(", ").toLowerCase()); }
    fin = true; pintar(); api.aviso("¡Quedó hermosa! La clienta está feliz 🏡🎉"); api.fin(true);
  }));
  campo.append(plano, lista, paleta, acc); ayuda(campo, api.etapa() >= 8 ? "Memorizá el pedido: en unos segundos se oculta." : "Elegí un color y tocá la parte de la casa.");
  if (api.etapa() >= 8) api.after(api.t([0,0,0,0,0,0,0,9000,7500,6000]), () => { visible = false; pintar(); });
  pintar();
}
