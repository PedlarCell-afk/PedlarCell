// Editor de la web de Mercado Pago (point.html): lo usa la página para aplicar los cambios y el panel para hacerlos
(() => {
  const URL_BASE = "https://dnflxnpnjixjynlsinyj.supabase.co", CLAVE_PUB = "sb_publishable_z-qR-yNzEVGt3TZx6SQqWQ_-2nQTbrV";
  const TEL = "5493462233190", URG = "5493462306001";
  const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  const seguro = u => /^https:\/\/[^\s]+$/i.test(u);
  const numero = v => { const n = String(v || "").replace(/\D/g, ""); return n.length < 8 ? "" : n.startsWith("54") ? n : "549" + n; };

  // todo lo que se puede cambiar, identificado por su valor original
  function recorrer(doc){
    const veces = {}, lista = [];
    const sumar = (tipo, valor, el, extra) => {
      const b = tipo + hash(valor); veces[b] = (veces[b] || 0) + 1;
      lista.push({tipo, k:b + "_" + veces[b], orig:valor, el, ...extra});
    };
    const w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (n.parentElement.closest("script, style, svg, #falta")) continue;
      const t = n.nodeValue.trim();
      if (/[\p{L}\p{N}]/u.test(t)) sumar("t", t, n.parentElement, {nodo:n, crudo:n.nodeValue});
    }
    for (const a of doc.querySelectorAll("a[data-wa]")) sumar("w", a.dataset.wa, a);
    for (const a of doc.querySelectorAll('a[href^="https://"]:not([href*="wa.me/"])')) sumar("h", a.getAttribute("href"), a);
    for (const i of doc.querySelectorAll("img[alt]")) sumar("i", i.alt, i, {src:i.getAttribute("src")});
    return lista;
  }

  // ---------- la página pública ----------
  if (document.body.hasAttribute("data-point")) {
    const lista = recorrer(document);
    const conTel = [...document.querySelectorAll('a[href*="wa.me/"]:not([data-wa])')].map(a => [a, a.getAttribute("href")]);
    const aplicar = c => {
      c ||= {};
      const tel = numero(c.tel) || TEL, wa = m => "https://wa.me/" + tel + "?text=" + encodeURIComponent(m);
      window.POINT_TEL = tel;
      for (const x of lista) {
        if (x.tipo == "t") { const v = c.t?.[x.k]; x.nodo.nodeValue = typeof v == "string" ? x.crudo.replace(x.orig, () => v) : x.crudo; }
        if (x.tipo == "w") x.el.href = wa(typeof c.w?.[x.k] == "string" ? c.w[x.k] : x.orig);
        if (x.tipo == "h") x.el.href = seguro(c.h?.[x.k] || "") ? c.h[x.k] : x.orig;
        if (x.tipo == "i") x.el.src = seguro(c.i?.[x.k] || "") ? c.i[x.k] : x.src;
      }
      for (const [a, h] of conTel) {
        const otro = a.dataset.num == "urg" ? numero(c.urg) : a.dataset.num == "ges" ? numero(c.ges) : "";
        a.href = otro ? h.replace(URG, otro) : h;
      }
      for (const s of document.querySelectorAll("header[id], section[id]")) {
        const no = !!c.oc?.includes(s.id);
        s.style.display = no ? "none" : "";
        if (s.id != "inicio") for (const a of document.querySelectorAll(`.barra a[href="#${s.id}"], .puertas a[href="#${s.id}"]`)) a.style.display = no ? "none" : "";
      }
      for (const [k, v] of [["--am", c.am], ["--azul", c.azul]]) document.documentElement.style.setProperty(k, /^#[0-9a-f]{6}$/i.test(v || "") ? v : "");
      window.armar?.();
    };
    const leer = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
    if (location.search.includes("previa")) { aplicar(leer("pointPrevia")); return; }
    const guardado = leer("pointCambios");
    if (guardado) aplicar(guardado);
    fetch(URL_BASE + "/rest/v1/tienda?id=eq.1&select=p:datos->ed->point", {headers:{apikey:CLAVE_PUB}, cache:"no-store"})
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(f => { const c = f[0]?.p || null; try { localStorage.setItem("pointCambios", JSON.stringify(c)); } catch {} aplicar(c); })
      .catch(() => {});
    return;
  }

  // ---------- el panel ----------
  const caja = document.getElementById("pointEd");
  if (!caja) return;
  const panel = caja.closest("[data-pane]");
  let lista = [], doc = null;
  const cfg = () => structuredClone(D.ed.point || {});
  const cambiar = c => { D.ed.point = c; anotar(); marcarSucio(); };
  const titulo = s => s.matches(".barra") ? "Barra de arriba" : s.matches("footer") ? "Pie de página" : s.id == "inicio" ? "Portada" :
    ({point:"Point Smart y precio", qr:"Cobro con QR", cuotas:"Cuotas", tasas:"Mejores tasas", consejos:"Consejos", ayuda:"Ayuda", consultor:"Tu consultor", pais:"Enlaces con descuento", contacto:"Formulario y contacto"})[s.id] || s.id;
  const corto = t => esc(t.length > 34 ? t.slice(0, 34) + "…" : t);

  function campo(x, c){
    const v = c[x.tipo]?.[x.k];
    if (x.tipo == "t") return `<label>Texto «${corto(x.orig)}»<textarea rows="${x.orig.length > 60 ? 3 : 1}" data-t="t" data-k="${x.k}">${esc(v ?? x.orig)}</textarea></label>`;
    const boton = corto(x.el.textContent.trim().replace(/\s+/g, " "));
    if (x.tipo == "w") return `<label>Mensaje de WhatsApp de «${boton}»<textarea rows="2" data-t="w" data-k="${x.k}">${esc(v ?? x.orig)}</textarea></label>`;
    if (x.tipo == "h") return `<label>Enlace de «${boton}»<input type="url" data-t="h" data-k="${x.k}" value="${esc(v ?? x.orig)}"></label>`;
    return `<div class="pFoto"><img src="${esc(v || x.src)}" alt=""><div><small>${esc(x.orig)}</small><label>Cambiar foto<input type="file" accept="image/*" data-t="i" data-k="${x.k}"></label>${v ? `<button type="button" class="btn linea" data-orig="${x.k}">↺ Foto original</button>` : ""}</div></div>`;
  }

  async function pintar(){
    if (!doc) {
      caja.textContent = "Cargando la web de Mercado Pago…";
      try {
        const r = await fetch("point.html", {cache:"no-store"}); if (!r.ok) throw 0;
        doc = new DOMParser().parseFromString(await r.text(), "text/html"); lista = recorrer(doc);
      } catch { caja.textContent = "❌ No se pudo cargar la web de Mercado Pago. Volvé a tocar la pestaña."; return; }
    }
    const c = cfg(), abiertos = new Set([...caja.querySelectorAll("details[open]")].map(d => d.dataset.s));
    const zonas = [...doc.querySelectorAll(".barra, header[id], section[id], footer")];
    const num = (k, t, d) => `<label>${t}<input type="tel" data-num="${k}" value="${esc(c[k] || d.slice(3))}"></label>`;
    const color = (k, t, d) => `<label>${t} <input type="color" data-color="${k}" value="${esc(c[k] || d)}"></label>`;
    caja.innerHTML = `<p><small>Cambiá lo que quieras y tocá <b>Guardar cambios</b>. Con «Ver cómo queda» lo mirás antes, solo vos. El dibujo del código QR no cambia con el número.</small></p>
<div class="fila"><button type="button" class="btn" data-previa>👁 Ver cómo queda</button><button type="button" class="btn linea" data-todo>↺ Volver todo a lo original</button></div>
<div class="pNum">${num("tel", "WhatsApp de consultas", TEL)}${num("urg", "WhatsApp de urgencias", URG)}${num("ges", "WhatsApp del Sistema de Gestión", URG)}${color("am", "Color amarillo", "#ffe600")}${color("azul", "Color azul", "#3483fa")}</div>`
      + zonas.map((s, n) => {
        const id = s.id || "z" + n, suyos = lista.filter(x => s.contains(x.el));
        return `<details class="caja" data-s="${id}" ${abiertos.has(id) ? "open" : ""}><summary>${titulo(s)}${c.oc?.includes(s.id) ? " (oculta)" : ""}</summary>
${s.id ? `<label class="pVer"><input type="checkbox" data-ver="${s.id}" ${c.oc?.includes(s.id) ? "" : "checked"}> Mostrar esta parte</label>` : ""}${suyos.map(x => campo(x, c)).join("")}</details>`;
      }).join("");
  }

  caja.addEventListener("change", async e => {
    const t = e.target, c = cfg(), d = t.dataset;
    if (d.num) { if (numero(t.value)) c[d.num] = t.value.trim(); else delete c[d.num]; }
    else if (d.color) c[d.color] = t.value;
    else if (d.ver) { c.oc = (c.oc || []).filter(x => x != d.ver); if (!t.checked) c.oc.push(d.ver); }
    else if (d.t == "i") {
      const file = t.files[0]; if (!file) return;
      $("iMsg").textContent = "Subiendo la foto…";
      try {
        const blob = await (await fetch(await achicar(file))).blob(), nombre = "fotos/" + crypto.randomUUID() + ".jpg";
        const r = await fetch(SB + "/storage/v1/object/medios/" + nombre, {method:"POST", headers:cab({"Content-Type":blob.type}), body:blob});
        if (!r.ok) throw 0;
        const c2 = cfg(); (c2.i ||= {})[d.k] = SB + "/storage/v1/object/public/medios/" + nombre;
        cambiar(c2); $("iMsg").textContent = "✅ Foto lista. Tocá Guardar cambios."; pintar();
      } catch { $("iMsg").textContent = "❌ No se pudo subir la foto. Salí, volvé a ingresar y probá otra vez."; }
      return;
    }
    else if (d.t) {
      const x = lista.find(y => y.k == d.k), v = t.value.trim();
      if (d.t == "h" && v && !seguro(v)) { $("iMsg").textContent = "⚠️ El enlace tiene que empezar con https://"; return; }
      c[d.t] ||= {};
      if (v == x.orig || (d.t == "h" && !v)) delete c[d.t][d.k]; else c[d.t][d.k] = v;
    }
    else return;
    cambiar(c);
    if (d.ver) pintar();
  });
  caja.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-previa")) { try { localStorage.setItem("pointPrevia", JSON.stringify(D.ed.point || {})); } catch {} window.open("point.html?previa", "_blank"); }
    if (b.hasAttribute("data-todo") && confirm("¿Volver toda la web de Mercado Pago a como estaba?")) { cambiar({}); pintar(); }
    if (b.dataset.orig) { const c = cfg(); delete c.i[b.dataset.orig]; cambiar(c); pintar(); }
  });
  new MutationObserver(() => { if (!panel.hidden) pintar(); }).observe(panel, {attributes:true, attributeFilter:["hidden"]});
  $("deshacer").addEventListener("click", () => { if (!panel.hidden) pintar(); });
})();
