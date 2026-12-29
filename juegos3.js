// rompecabezas: usa las utilidades de juegos.html y juegos2.js
const svg = d => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300">${d}</svg>`);
const IMAGENES = [
  svg('<rect width="300" height="300" fill="#1e3a8a"/><circle cx="45" cy="50" r="24" fill="#facc15"/><rect x="80" y="20" width="140" height="262" rx="22" fill="#111" stroke="#fff" stroke-width="5"/><rect x="92" y="46" width="116" height="200" fill="#35e0ff"/><rect x="128" y="28" width="44" height="9" rx="4" fill="#555"/><circle cx="150" cy="264" r="10" fill="#777"/><rect x="104" y="60" width="40" height="40" rx="9" fill="#e3202b"/><rect x="156" y="60" width="40" height="40" rx="9" fill="#22c55e"/><rect x="104" y="112" width="40" height="40" rx="9" fill="#facc15"/><rect x="156" y="112" width="40" height="40" rx="9" fill="#8b5cf6"/><path d="M104 232L140 180L165 214L180 196L196 232Z" fill="#0b6b34"/><path d="M230 90q40 30 0 70" fill="none" stroke="#ff3ea5" stroke-width="10"/><path d="M70 200q-45 35 0 75" fill="none" stroke="#22c55e" stroke-width="10"/>'),
  svg('<rect width="300" height="300" fill="#38bdf8"/><circle cx="235" cy="60" r="36" fill="#facc15"/><ellipse cx="80" cy="55" rx="50" ry="20" fill="#fff"/><path d="M0 210L75 90L150 210Z" fill="#475569"/><path d="M75 90L54 124L75 116L96 124Z" fill="#fff"/><path d="M90 220L200 70L300 220Z" fill="#64748b"/><rect y="200" width="300" height="100" fill="#22a04f"/><path d="M130 200Q190 240 90 300H190Q250 240 160 200Z" fill="#35e0ff"/><rect x="28" y="190" width="58" height="50" fill="#f4b183"/><path d="M20 192L57 158L94 192Z" fill="#e3202b"/><rect x="49" y="212" width="16" height="28" fill="#7c4a03"/><rect x="246" y="220" width="12" height="40" fill="#7c4a03"/><circle cx="252" cy="208" r="28" fill="#0b6b34"/>'),
  svg('<rect width="300" height="300" fill="#0b0a2a"/><circle cx="60" cy="70" r="30" fill="#e5e7eb"/><circle cx="50" cy="62" r="8" fill="#9ca3af"/><circle cx="245" cy="235" r="26" fill="#f59e0b"/><ellipse cx="245" cy="235" rx="44" ry="10" fill="none" stroke="#fde68a" stroke-width="5"/><path d="M115 190L65 255L125 235Z" fill="#e3202b"/><path d="M185 190L235 255L175 235Z" fill="#e3202b"/><path d="M120 235Q90 110 150 28Q210 110 180 235Z" fill="#f8fafc"/><circle cx="150" cy="112" r="28" fill="#e3202b"/><circle cx="150" cy="112" r="18" fill="#35e0ff"/><rect x="122" y="180" width="56" height="16" fill="#2563eb"/><path d="M128 236Q150 310 172 236Z" fill="#ff7a00"/><path d="M140 236Q150 280 160 236Z" fill="#facc15"/><g fill="#fff"><circle cx="220" cy="50" r="4"/><circle cx="270" cy="120" r="3"/><circle cx="35" cy="200" r="4"/><circle cx="95" cy="280" r="3"/><circle cx="200" cy="285" r="3"/></g>')];

function rompecabezas(campo){
  const L = [3,4,5][api.nivel()], img = IMAGENES[api.tema()], orden = mezclar([...Array(L*L).keys()]);
  if (orden.every((v, i) => v == i)) orden.reverse();
  const g = grilla(L); g.style.gap = "2px";
  let sel = null, mov = 0, fin = false;
  const celdas = orden.map((_, i) => { const e = nodo("button", "c"); e.type = "button"; e.style.cssText = `border:0;border-radius:4px;background-image:url("${img}");background-size:${L*100}% ${L*100}%`; e.onclick = () => tocar(i); g.append(e); return e; });
  const pintar = () => { celdas.forEach((e, i) => { const v = orden[i]; e.style.backgroundPosition = `${v % L / (L-1) * 100}% ${(v / L | 0) / (L-1) * 100}%`; e.classList.toggle("sel", i == sel); }); api.puntos(0, `Cambios: ${mov}`); };
  const tocar = i => {
    if (fin) return;
    if (sel == null || sel == i) { sel = sel == i ? null : i; return pintar(); }
    [orden[sel], orden[i]] = [orden[i], orden[sel]]; sel = null; mov++; pintar();
    if (orden.every((v, k) => v == k)) { fin = true; api.aviso(`¡Armado en ${mov} cambios! 🎉`); api.fin(); }
  };
  const muestra = nodo("img"); muestra.src = img; muestra.alt = "Imagen a armar"; muestra.style.cssText = "display:block;width:90px;margin:10px auto 0;border-radius:8px";
  campo.append(g, muestra); ayuda(campo, "Tocá dos piezas para cambiarlas de lugar. Abajo está la imagen completa."); pintar();
}

function quince(campo){
  const L = [3,4,5][api.nivel()], N = L*L, m = [...Array(N).keys()].map(i => (i + 1) % N);
  const vecinos = i => [i - L, i + L, i % L ? i - 1 : -1, i % L < L-1 ? i + 1 : -1].filter(j => j >= 0 && j < N);
  // se mezcla con movimientos válidos, así siempre tiene solución
  let hueco = N - 1, antes = -1;
  const lista = () => m.every((v, i) => v == (i + 1) % N);
  const correr_ = j => { [m[hueco], m[j]] = [m[j], m[hueco]]; hueco = j; };
  do for (let k = 0; k < N * 20; k++) { const op = vecinos(hueco).filter(j => j != antes), j = op[azar(op.length)]; antes = hueco; correr_(j); } while (lista());
  const g = grilla(L); let mov = 0, fin = false;
  const celdas = m.map((_, i) => { const e = nodo("button", "c"); e.type = "button"; e.style.cssText = "border:0;font-size:1.6rem"; e.onclick = () => tocar(i); g.append(e); return e; });
  const pintar = () => { celdas.forEach((e, i) => { e.textContent = m[i] || ""; e.style.background = !m[i] ? "#101016" : m[i] == (i + 1) % N ? "#1f7a43" : "#2b4a8a"; }); api.puntos(0, `Movimientos: ${mov}`); };
  const tocar = i => { if (fin || !vecinos(hueco).includes(i)) return; correr_(i); mov++; pintar(); if (lista()) { fin = true; api.aviso(`¡Ordenado en ${mov} movimientos! 🎉`); api.fin(); } };
  campo.append(g); ayuda(campo, "Tocá un número al lado del hueco. Ordenalos del 1 en adelante."); pintar();
}

function cables(campo){
  const L = [4,5,6][api.nivel()], N = L*L, D = [[0,-1],[1,0],[0,1],[-1,0]]; // arriba, derecha, abajo, izquierda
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
    if (luz.size == N && !fin) { fin = true; api.aviso(`¡Celular cargando! 🔋 ${giros} giros`); api.fin(); }
  };
  campo.append(g); ayuda(campo, "Tocá las piezas para girarlas. Llevá la energía del cargador a todos los cables."); pintar();
}

function laberinto(campo){
  const L = [9,13,19][api.nivel()], T = 360 / L, [c, g] = lienzo(campo, 360, 360), D = [[0,-1],[1,0],[0,1],[-1,0]];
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
    if (yo == meta) { fin = true; api.aviso(`¡Llegaste al celular! 🔋 ${seg}s`); api.fin(); }
  };
  api.every(1000, () => { if (!fin && pasos) { seg++; marcador(); } });
  direcciones(c, mover); botonera(campo, [["izq","◀"],["arr","▲"],["aba","▼"],["der","▶"]], mover);
  ayuda(campo, "Llevá el cargador hasta el celular. Deslizá el dedo o usá las flechas."); pintar(); marcador();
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
  const [cols, filas] = [[6,7],[8,10],[10,13]][api.nivel()], ancho = cols * 30, alto = HORIZONTE + filas * 46 + 6;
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
      if (Math.random() < .25) {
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
    fin = true; q.insertAdjacentHTML("afterbegin", '<circle r="24" fill="none" stroke="#fff" stroke-width="3"/>'); api.aviso(`¡Encontraste a ${quien.nombre} en ${seg}s! 🎉`); api.fin();
  };
  api.every(1000, () => { if (!fin) { seg++; marcador(); } });
  campo.append(muestra, escena); marcador();
}
