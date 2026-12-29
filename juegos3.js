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
