// solo recibe los avisos del panel; no guarda páginas
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titulo || "Pedlar Cell", {body:d.cuerpo || "", icon:"logo.jpg", vibrate:[200,100,200]}));
});
// a qué parte del panel lleva cada aviso
function destino(titulo, t){
  if (/^Resumen|novedades$/.test(titulo)) return "resumen";
  if (titulo.startsWith("Mercado Pago") || t.startsWith("💳")) return "mp";
  if (t.startsWith("Para aprobar")) return "aprobar";
  if (t.startsWith("Avisan que se vendió")) return "vendido";
  if (t.startsWith("Local para validar")) return "local";
  if (t.startsWith("Reseña")) return "resena";
  if (t.startsWith("🎮")) return "juego";
  if (t.startsWith("↩️") || t.startsWith("Reporte")) return "reporte";
  return "resumen";
}
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const d = destino(e.notification.title, e.notification.body || "");
  e.waitUntil(clients.matchAll({type:"window", includeUncontrolled:true}).then(async l => {
    const c = l.find(x => new URL(x.url).hash == "#admin");
    if (!c) return clients.openWindow("./?aviso=" + d + "#admin");
    await c.focus().catch(() => {});
    c.postMessage({aviso:d});
  }));
});
