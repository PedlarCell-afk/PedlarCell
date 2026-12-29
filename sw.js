// solo recibe los avisos del panel; no guarda páginas
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titulo || "Pedlar Cell", {body:d.cuerpo || "", icon:"logo.jpg", vibrate:[200,100,200]}));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window", includeUncontrolled:true}).then(l => {
    const c = l.find(x => new URL(x.url).hash == "#admin");
    return c ? c.focus() : clients.openWindow("./#admin");
  }));
});
