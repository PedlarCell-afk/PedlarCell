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
        if (s.id != "inicio") for (const a of document.querySelectorAll(`.barra a[href="#${s.id}"], .barra [data-de="${s.id}"], .puertas a[href="#${s.id}"]`)) a.style.display = no ? "none" : "";
      }
      for (const [k, v] of [["--am", c.am], ["--azul", c.azul]]) document.documentElement.style.setProperty(k, /^#[0-9a-f]{6}$/i.test(v || "") ? v : "");
      window.armar?.();
    };
    // contadores anónimos y consultas; no cuentan los equipos del dueño ni la vista previa
    let propio = false; try { propio = !!localStorage.getItem("equipoAdmin") || location.search.includes("previa"); } catch {}
    const rpc = (f, d) => { if (!propio) fetch(URL_BASE + "/rest/v1/rpc/" + f, {method:"POST", keepalive:true, headers:{apikey:CLAVE_PUB, "Content-Type":"application/json"}, body:JSON.stringify(d)}).catch(() => {}); };
    const contar = e => rpc("contar", {p_evento:"mp_" + e});
    for (const x of lista) if (x.tipo == "h") { if (x.orig.includes("2MqzxXW")) x.el.dataset.cuenta = "point"; if (x.orig.includes("1kKeLHR")) x.el.dataset.cuenta = "cuenta"; }
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]"); if (!a) return;
      const v = id => document.getElementById(id).value.trim();
      if (a.id == "enviar") {
        if (e.defaultPrevented) return;   // faltan datos
        contar("registro");
        rpc("mp_consultar", {p_mail:v("mail"), p_fiscal:v("fiscal"), p_cuenta:v("cuenta"), p_nombre:v("nombre"), p_tel:v("tel"), p_direccion:v("direccion"), p_ciudad:v("ciudad")});
      }
      else if (a.dataset.cuenta) contar(a.dataset.cuenta);
      else if (a.dataset.num == "ges") contar("gestion");
      else if (a.closest("#ayuda") && !a.getAttribute("href").startsWith("#")) contar("ayuda");
      else if (a.href.startsWith("https://wa.me/")) contar("whatsapp");
    });
    try { const hoy = new Date().toLocaleDateString("en-CA", {timeZone:"America/Argentina/Buenos_Aires"}); if (!propio && localStorage.getItem("visitaMp") != hoy) { localStorage.setItem("visitaMp", hoy); contar("visita"); } } catch {}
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
  // ---------- visitas, clics y consultas ----------
  const datos = document.createElement("div");
  panel.prepend(datos);
  datos.innerHTML = `<details class="caja" open><summary>📊 Visitas, clics y consultas</summary><div id="mpCifras"></div></details><details class="caja" open id="mpConsultas"><summary>📥 Consultas del formulario</summary><div id="mpLista"></div></details><h3>✏️ Cambiar la web</h3>`;
  let consultas = [];
  const EVENTOS = [["visita","👥 Visitas"],["registro","📝 Formularios"],["whatsapp","💬 WhatsApp"],["ayuda","🆘 Ayuda"],["point","🛒 Point"],["cuenta","🎁 Cuenta"],["gestion","🧰 Gestión"]];
  function listar(){
    const q = id => datos.querySelector(id);
    q("#mpLista").innerHTML = consultas.length ? consultas.map(x => `<article class="item${x.atendida ? "" : " alerta"}"><h3>${x.atendida ? "✅" : "🔔"} ${esc(x.nombre || "Comercio")} · ${esc(x.ciudad)}</h3><p>${new Date(x.created_at).toLocaleString("es-AR", {dateStyle:"short", timeStyle:"short"})}<br>📧 ${esc(x.mail)}<br>📱 ${esc(x.tel)}<br>📍 ${esc(x.direccion)}<br>${esc(x.fiscal)} · ${esc(x.cuenta)}</p><div class="fila"><a class="btn wsp" data-otro target="_blank" rel="noopener" href="https://wa.me/${numero(x.tel)}?text=${encodeURIComponent("Hola" + (x.nombre ? " " + x.nombre : "") + ", soy Gonzalo, Consultor Certificado de Mercado Pago. Recibí tu consulta desde mi web.")}">Escribirle</a><button type="button" class="btn linea" data-mp="${x.id}" data-hecha="${x.atendida ? "" : "1"}">${x.atendida ? "Marcar pendiente" : "Ya lo atendí"}</button><button type="button" class="btn linea" data-borrar="${x.id}">Borrar</button></div></article>`).join("") : "<p>Todavía no llegó ninguna consulta.</p>";
  }
  window.mpCargar = async () => {
    const r = await api("mp_consultas?select=*&order=atendida.asc,created_at.desc&limit=100");
    if (r.error) return;
    consultas = r.data || []; listar();
    const n = consultas.filter(x => !x.atendida).length, tab = document.querySelector('#tabs [data-tab="point"]');
    tab.textContent = "💳 Mercado Pago" + (n ? " (" + n + ")" : "");
  };
  window.mpNovedades = () => consultas.filter(x => !x.atendida).map(x => ({k:"mp" + x.id, ir:"mp", href:"#admin", t:"💳 Consulta Mercado Pago: " + (x.nombre || "comercio") + " de " + x.ciudad}));
  async function cifras(){
    const caja_ = datos.querySelector("#mpCifras");
    const r = await api("estadisticas?select=dia,evento,total&evento=like.mp_*&dia=gte." + diaAR(29));
    if (r.error) return caja_.innerHTML = "<p>No se pudieron cargar las visitas.</p>";
    const suma = (n, e) => [...Array(n).keys()].reduce((s, i) => s + (r.data.find(f => f.dia == diaAR(i) && f.evento == "mp_" + e)?.total || 0), 0);
    caja_.innerHTML = [["Hoy",1],["Últimos 7 días",7],["Últimos 30 días",30]].map(([t, n]) => `<h3>${t}</h3><div class="cifras">${EVENTOS.map(([e, nom]) => `<div><b>${suma(n, e)}</b><small>${nom}</small></div>`).join("")}</div>`).join("")
      + "<p><small>No cuentan tus propios equipos. Cada número es la cantidad de toques; no confirma que hayan enviado el mensaje ni comprado.</small></p>";
  }
  datos.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.mp) await api("mp_consultas?id=eq." + b.dataset.mp, {method:"PATCH", body:JSON.stringify({atendida:!!b.dataset.hecha})});
    else if (b.dataset.borrar && confirm("¿Borrar esta consulta? No se puede recuperar.")) await api("mp_consultas?id=eq." + b.dataset.borrar, {method:"DELETE"});
    else return;
    await mpCargar(); contar();
  });
  new MutationObserver(() => { if (!panel.hidden) { cifras(); mpCargar(); } }).observe(panel, {attributes:true, attributeFilter:["hidden"]});
  new MutationObserver(() => { if (!panel.hidden) pintar(); }).observe(panel, {attributes:true, attributeFilter:["hidden"]});
  $("deshacer").addEventListener("click", () => { if (!panel.hidden) pintar(); });
})();
