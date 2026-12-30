// Estilos de la web: el dueño elige desde el panel cuáles puede usar el público
const ESTILOS = [
  // id, nombre, idea, fondo, botones, panel, texto, borde, gris
  ["pedlar","Pedlar","El de siempre","#0b0b0f","#e3202b"],
  ["gamer","Gamer","Realidad virtual y juegos","#05060f","#3d55f5","#12152b","#f5f7ff","#343b6b","#c3c8ea"],
  ["minimalista","Minimalista","Blanco, negro y nada de más","#ffffff","#000000","#ffffff","#000000","#6b6b73","#2b2b31"],
  ["ecologico","Ecológico","Papel reciclado y tonos tierra","#eee0c4","#33561f","#fbf4e4","#24170a","#8a6a3e","#46351f"],
  ["simple","Simple","Letras grandes y fondo claro","#ffffff","#0b7a32","#f3f3f3","#111111","#b8b8b8","#444444"],
  ["vidriera","Vidriera","Equipos en grande, tonos cálidos","#f6f1ea","#b4380a","#ffffff","#2b2118","#e2d5c2","#6b5d4f"],
  ["tecnologico","Tecnológico","Ordenado, en azul","#eef3fb","#1d4ed8","#ffffff","#0f1f44","#cfdcf2","#4a5a80"],
  ["audaz","Audaz","Negro y alto contraste","#000000","#4d7c0f","#101010","#ffffff","#3a3a3a","#bdbdbd"],
  ["marketplace","Marketplace","Muchos equipos juntos","#ededed","#6d28d9","#ffffff","#222222","#d6d6d6","#5c5c5c"],
  ["tienda","Tienda online","Rosa, con productos en lista","#fff7fb","#be185d","#ffffff","#3b1d33","#f4cbe0","#7a5570"]
];
const MAX_ESTILOS = 3; // además de Pedlar: el público elige entre 4 como mucho
const estiloCfg = () => ({on:["gamer","minimalista","ecologico"], def:"pedlar", col:{}, ...(D.ed.estilos || {})});
const estiloClaro = c => { const n = parseInt(c.slice(1), 16); return (.299*(n >> 16) + .587*(n >> 8 & 255) + .114*(n & 255)) > 140; };
let estiloPrueba = null;
function estiloElegido(){
  const c = estiloCfg(); let v = null; try { v = localStorage.getItem("pedlarEstilo"); } catch {}
  if (v && (v == "pedlar" || c.on.includes(v))) return v;
  return c.on.includes(c.def) ? c.def : "pedlar";
}
function ponerEstilo(){
  const c = estiloCfg(), enPanel = location.hash == "#admin";
  const id = enPanel ? "pedlar" : estiloPrueba || estiloElegido(), e = ESTILOS.find(x => x[0] == id) || ESTILOS[0];
  const b = document.body, propio = c.col[id] || {};
  for (const [x] of ESTILOS) b.classList.toggle("est-" + x, x == id && x != "pedlar");
  for (const v of ["--fondo","--panel","--texto","--gris","--borde","--rojo"]) b.style.removeProperty(v);
  b.classList.toggle("est-claro", false);
  const fondo = propio.fondo || (id != "pedlar" ? e[3] : null), boton = propio.boton || (id != "pedlar" ? e[4] : null);
  if (!enPanel && boton) b.style.setProperty("--rojo", boton);
  if (!enPanel && fondo) {
    b.style.setProperty("--fondo", fondo);
    const claro = estiloClaro(fondo), mismo = id != "pedlar" && claro == estiloClaro(e[3]);
    b.style.setProperty("--panel", mismo ? e[5] : claro ? "#ffffff" : "#16161d");
    b.style.setProperty("--texto", mismo ? e[6] : claro ? "#161616" : "#f6f6f7");
    b.style.setProperty("--borde", mismo ? e[7] : claro ? "#d8d8dc" : "#2c2c37");
    b.style.setProperty("--gris", mismo ? e[8] : claro ? "#55555e" : "#aaaab5");
    b.classList.toggle("est-claro", claro);
  }
}
// botón del público: un cuadradito con flecha; solo aparece si hay algún estilo activado
function botonEstilo(){ $("barraEstilo").hidden = !estiloCfg().on.length; }
function menuEstilo(abrir){
  const c = estiloCfg(), m = $("menuEstilo"), ahora = estiloPrueba || estiloElegido();
  if (abrir) m.innerHTML = "<strong>Elegí tu estilo</strong>" + ESTILOS.filter(e => e[0] == "pedlar" || c.on.includes(e[0])).map(e =>
    `<button type="button" data-est="${e[0]}" aria-pressed="${e[0] == ahora}"><i style="background:${(c.col[e[0]] || {}).boton || e[4]}"></i>${e[1]}<span>${e[0] == ahora ? "✓" : ""}</span></button>`).join("");
  m.hidden = !abrir; $("tuEstilo").setAttribute("aria-expanded", abrir);
}
$("tuEstilo").onclick = () => menuEstilo($("menuEstilo").hidden);
$("menuEstilo").onclick = e => {
  const b = e.target.closest("[data-est]"); if (!b) return;
  estiloPrueba = null; try { localStorage.setItem("pedlarEstilo", b.dataset.est); } catch {}
  ponerEstilo(); menuEstilo(false);
};
addEventListener("click", e => { if (!e.target.closest("#barraEstilo")) menuEstilo(false); });
addEventListener("keydown", e => { if (e.key == "Escape") menuEstilo(false); });
// panel
function muestra(e, p){
  const fondo = p.fondo || e[3], boton = p.boton || e[4], texto = estiloClaro(fondo) ? "#161616" : "#f6f6f7";
  return `<div class="muestra" style="background:${fondo}"><b style="color:${texto}">Tecnología y accesorios</b><span style="background:${boton}">Ver productos</span></div>`;
}
function pintarEstilos(){
  botonEstilo(); ponerEstilo();
  const c = estiloCfg();
  $("listaEstilos").innerHTML = ESTILOS.map(e => { const id = e[0], p = c.col[id] || {}, fijo = id == "pedlar";
    return `<fieldset class="estilo" data-id="${id}"><legend>${e[1]}</legend><small>${e[2]}</small>
${muestra(e, p)}
<div class="fila"><button type="button" class="btn" data-ver>👁 Probar</button>
<label><input type="checkbox" data-on ${fijo || c.on.includes(id) ? "checked" : ""} ${fijo || (c.on.length >= MAX_ESTILOS && !c.on.includes(id)) ? "disabled" : ""}> Lo puede elegir el público</label>
<label><input type="radio" name="estDef" data-def ${c.def == id ? "checked" : ""} ${!fijo && c.on.length >= MAX_ESTILOS && !c.on.includes(id) ? "disabled" : ""}> Principal</label></div>
<div class="fila"><label>Fondo <input type="color" data-col="fondo" value="${p.fondo || e[3]}"></label><label>Botones <input type="color" data-col="boton" value="${p.boton || e[4]}"></label><button type="button" class="btn linea" data-orig ${p.fondo || p.boton ? "" : "disabled"}>↺ Colores originales</button></div></fieldset>`; }).join("");
}
function cambiarEstilos(c){ D.ed.estilos = c; botonEstilo(); anotar(); marcarSucio(); }
$("listaEstilos").onclick = e => {
  const f = e.target.closest("[data-id]"); if (!f) return; const id = f.dataset.id;
  if (e.target.closest("[data-ver]")) { estiloPrueba = id; location.hash = "#bienvenida"; }
  if (e.target.closest("[data-orig]")) { const c = structuredClone(estiloCfg()); delete c.col[id]; cambiarEstilos(c); pintarEstilos(); }
};
// la muestra cambia mientras se elige el color
$("listaEstilos").oninput = e => {
  const t = e.target; if (!t.dataset.col) return;
  const f = t.closest("[data-id]"), col = n => f.querySelector(`[data-col="${n}"]`).value;
  f.querySelector(".muestra").outerHTML = muestra(ESTILOS.find(x => x[0] == f.dataset.id), {fondo:col("fondo"), boton:col("boton")});
};
$("listaEstilos").onchange = e => {
  const f = e.target.closest("[data-id]"); if (!f) return; const id = f.dataset.id, c = structuredClone(estiloCfg()), t = e.target;
  if (t.matches("[data-on]")) { c.on = c.on.filter(x => x != id); if (t.checked) c.on.push(id); else if (c.def == id) c.def = "pedlar"; }
  // el principal tiene que estar visible para el público
  if (t.matches("[data-def]")) { c.def = id; if (id != "pedlar" && !c.on.includes(id)) c.on.push(id); }
  if (t.dataset.col) { c.col[id] = {...c.col[id], [t.dataset.col]:t.value}; }
  cambiarEstilos(c); pintarEstilos();
};
addEventListener("hashchange", () => { menuEstilo(false); if (location.hash == "#admin") estiloPrueba = null; ponerEstilo(); });
pintarEstilos();
