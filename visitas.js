// contadores anónimos por día: solo números, sin datos de las personas; no cuentan los equipos del dueño
(() => {
  const SB = "https://dnflxnpnjixjynlsinyj.supabase.co", KEY = "sb_publishable_z-qR-yNzEVGt3TZx6SQqWQ_-2nQTbrV";
  const propio = () => { try { return localStorage.getItem("equipoAdmin"); } catch { return null; } };
  window.contarVisita = evento => { if (!propio() && location.hash != "#admin") fetch(SB + "/rest/v1/rpc/contar", {method:"POST", keepalive:true, headers:{apikey:KEY, "Content-Type":"application/json"}, body:JSON.stringify({p_evento:evento})}).catch(() => {}); };
  const ruta = location.pathname;
  const pagina = /aprender/.test(ruta) ? "escuela" : /juegos/.test(ruta) ? "juegos" : /armar/.test(ruta) ? "armar" : /sorteo/.test(ruta) ? "sorteo" : /ayuda/.test(ruta) ? "ayuda" : /ingles/.test(ruta) ? "ingles" : /escuela/.test(ruta) ? "escuela" : /reparto/.test(ruta) ? "reparto" : /terminos|privacidad/.test(ruta) ? "legales" : "inicio";
  setTimeout(() => {
    contarVisita("pag_" + pagina);
    try { const hoy = new Date().toLocaleDateString("en-CA", {timeZone:"America/Argentina/Buenos_Aires"}); if (localStorage.getItem("visitaDia") != hoy && !propio() && location.hash != "#admin") { localStorage.setItem("visitaDia", hoy); contarVisita("visita"); } } catch {}
  }, 1500);
})();
