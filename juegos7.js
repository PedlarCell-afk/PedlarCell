// Ruleta Sabia: trivia con ruleta y medallas contra la compu. La primera respuesta de cada pregunta es la correcta.
const RS_CAT = [["Historia","📜","#c2410c"], ["Geografía","🗺️","#15803d"], ["Ciencia","🔬","#0e7490"], ["Deportes","⚽","#b91c1c"], ["Espectáculos","🎬","#be185d"], ["Tecnología","📱","#1d4ed8"]];
const RS_P = [
// Historia
`¿En qué año llegó Colón a América?|1492|1510|1453
¿En qué año fue la Revolución de Mayo?|1810|1816|1806
¿Quién cruzó los Andes para liberar Chile?|José de San Martín|Manuel Belgrano|Juan Manuel de Rosas
¿Quién fue el primer presidente argentino según la Constitución de 1853?|Justo José de Urquiza|Bartolomé Mitre|Domingo F. Sarmiento
¿En qué año cayó el Muro de Berlín?|1989|1991|1985
¿Qué civilización construyó Machu Picchu?|Inca|Maya|Azteca
¿En qué año terminó la Segunda Guerra Mundial?|1945|1939|1950
¿Quién fue la primera presidenta mujer de la Argentina?|María Estela Martínez de Perón|Eva Perón|Cristina Fernández
¿Qué pueblo construyó las pirámides de Guiza?|Los egipcios|Los romanos|Los persas
¿En qué año volvió la democracia a la Argentina?|1983|1976|1989
¿En qué ciudad se declaró la independencia argentina?|San Miguel de Tucumán|Córdoba|Buenos Aires
¿Quién fue el primer hombre en pisar la Luna?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin
¿En qué año empezó la Revolución Francesa?|1789|1750|1815
¿Quién fue el primer emperador romano?|Augusto|Julio César|Nerón
¿En qué combate de 1813 debutaron los Granaderos?|San Lorenzo|Maipú|Chacabuco
¿Quién escribió la letra del Himno Nacional Argentino?|Vicente López y Planes|Blas Parera|Esteban Echeverría`,
// Geografía
`¿Cuál es la capital de Uruguay?|Montevideo|Punta del Este|Asunción
¿Cuál es la capital de Canadá?|Ottawa|Toronto|Montreal
¿En qué continente está Egipto?|África|Asia|Europa
¿Cuál es el país más grande del mundo?|Rusia|Canadá|China
¿Cuál es la capital de Entre Ríos?|Paraná|Concordia|Gualeguaychú
¿Qué provincia argentina tiene las Cataratas del Iguazú?|Misiones|Corrientes|Formosa
¿Cuál es la capital de Japón?|Tokio|Kioto|Osaka
¿En qué país está la Torre de Pisa?|Italia|Francia|España
¿Cuál es el desierto cálido más grande?|Sahara|Gobi|Atacama
¿Qué cordillera separa Argentina de Chile?|Los Andes|Los Alpes|El Himalaya
¿Cuál es la capital de Brasil?|Brasilia|Río de Janeiro|San Pablo
¿Cuál es la ciudad más austral de la Argentina?|Ushuaia|Río Gallegos|Río Grande
¿En qué país está el monte Fuji?|Japón|China|Corea del Sur
¿Cuál es el país más chico del mundo?|Ciudad del Vaticano|Mónaco|San Marino
¿A qué provincia pertenece Bariloche?|Río Negro|Neuquén|Chubut
¿Qué río pasa por París?|El Sena|El Támesis|El Danubio`,
// Ciencia
`¿Cuál es la fórmula del agua?|H2O|CO2|O2
¿Qué planeta es conocido como el planeta rojo?|Marte|Venus|Júpiter
¿Cuántos huesos tiene un adulto, aproximadamente?|206|150|300
¿Qué órgano bombea la sangre?|El corazón|El hígado|El pulmón
¿A qué temperatura hierve el agua al nivel del mar?|100 °C|90 °C|120 °C
¿Cuál es el símbolo químico del oro?|Au|Or|Ag
¿Qué gas necesitamos para respirar?|Oxígeno|Helio|Nitrógeno
¿Cuál es el animal más grande del planeta?|La ballena azul|El elefante africano|El tiburón ballena
¿Qué estrella está más cerca de la Tierra?|El Sol|Sirio|Alfa Centauri
¿Cuántas patas tiene una araña?|8|6|10
¿Quién formuló la teoría de la relatividad?|Albert Einstein|Isaac Newton|Nikola Tesla
¿Qué parte de la planta absorbe el agua del suelo?|La raíz|La hoja|La flor
¿Cuál es el metal líquido a temperatura ambiente?|Mercurio|Plomo|Aluminio
¿Qué animal es un mamífero?|El delfín|El tiburón|El pingüino
¿Cuántos planetas tiene el sistema solar?|8|9|7
¿Qué científico argentino ganó el Nobel de Medicina en 1947?|Bernardo Houssay|Luis Leloir|César Milstein`,
// Deportes
`¿Cuántos jugadores tiene un equipo de fútbol en la cancha?|11|10|12
¿En qué año ganó Argentina su primer Mundial?|1978|1986|1930
¿Dónde se jugó el Mundial 2022?|Qatar|Rusia|Brasil
¿Cuántos puntos vale un triple en básquet?|3|2|4
¿Qué deporte practicó Manu Ginóbili?|Básquet|Tenis|Vóley
¿Cómo se llama la selección argentina de hockey femenino?|Las Leonas|Las Panteras|Los Pumas
¿Cómo se llama la selección argentina de rugby?|Los Pumas|Los Murciélagos|Los Gladiadores
¿Qué deporte se juega en Wimbledon?|Tenis|Golf|Críquet
¿Cada cuántos años se juegan los Juegos Olímpicos de verano?|4|2|5
¿Quién fue pentacampeón de Fórmula 1 en los años 50?|Juan Manuel Fangio|Carlos Reutemann|Oscar Gálvez
¿En qué club debutó Maradona en Primera?|Argentinos Juniors|Boca Juniors|Newell's
¿En qué ciudad nació Lionel Messi?|Rosario|Santa Fe|Córdoba
¿Cuánto dura un partido de fútbol sin alargue?|90 minutos|80 minutos|100 minutos
¿Qué deporte practica Franco Colapinto?|Automovilismo|Ciclismo|Motocross
¿Cuál es el deporte nacional argentino por ley?|El pato|El fútbol|El polo
¿Cuántos jugadores por lado hay en la cancha de vóley?|6|5|7`,
// Espectáculos
`¿Quién interpretó a Jack en «Titanic»?|Leonardo DiCaprio|Brad Pitt|Tom Cruise
¿Cómo se llama el vaquero de «Toy Story»?|Woody|Buzz|Rex
¿Quién es el creador de Mafalda?|Quino|Fontanarrosa|Liniers
¿Qué película argentina ganó el Óscar en 2010?|El secreto de sus ojos|Nueve reinas|Relatos salvajes
¿A quién llaman «el rey del pop»?|Michael Jackson|Elvis Presley|Prince
¿De qué país era la banda The Beatles?|Inglaterra|Estados Unidos|Irlanda
¿Quién fue el cantante de Soda Stereo?|Gustavo Cerati|Charly García|Andrés Calamaro
¿Cómo se llama el mejor amigo de Shrek?|Burro|Gato|Dragón
¿En qué ciudad vive Batman?|Ciudad Gótica|Metrópolis|Springfield
¿Cómo se llama el hijo de Homero Simpson?|Bart|Milhouse|Nelson
¿Quién conduce «La noche de Mirtha»?|Mirtha Legrand|Susana Giménez|Moria Casán
¿Qué instrumento tocaba Astor Piazzolla?|Bandoneón|Violín|Piano
¿Qué actor argentino protagonizó «El hijo de la novia»?|Ricardo Darín|Guillermo Francella|Adrián Suar
¿Qué saga tiene a Hogwarts como escuela?|Harry Potter|Narnia|Percy Jackson
¿A quién llamaban «la Mona» en el cuarteto cordobés?|Carlos Jiménez|Rodrigo Bueno|Ulises Bueno
¿De qué color es Pikachu?|Amarillo|Azul|Verde`,
// Tecnología
`¿Qué significa la sigla USB?|Bus Serie Universal|Unidad de Sistema Básico|Unión de Señales Binarias
¿Cuántos bits tiene un byte?|8|4|16
¿Qué empresa fabrica el iPhone?|Apple|Samsung|Google
¿Qué sistema operativo desarrolla Google para celulares?|Android|iOS|Windows
¿Qué tecnología permite pagar acercando el celular?|NFC|GPS|FM
¿Qué número identifica a cada celular?|IMEI|CUIT|ISBN
¿Qué código se marca para ver el IMEI?|*#06#|*123#|#31#
¿Qué es la memoria RAM?|La memoria de trabajo|El disco de fotos|La batería de reserva
¿Qué mide la sigla mAh en una batería?|Su capacidad|Su voltaje|Su peso
¿Qué ficha de carga entra de los dos lados?|USB-C|Micro USB|USB-A
¿Qué protege el vidrio templado?|La pantalla|La batería|El puerto de carga
¿Quién cofundó Microsoft junto a Paul Allen?|Bill Gates|Steve Jobs|Elon Musk
¿Qué significa la sigla GPS?|Sistema de Posicionamiento Global|Guía Personal por Satélite|Gestor de Puntos y Señales
¿Qué empresa es dueña de WhatsApp?|Meta|Google|Microsoft
¿Qué sensor gira la pantalla al acostar el celular?|Acelerómetro|Micrófono|Flash
¿Qué conviene usar para limpiar la pantalla?|Paño de microfibra|Lavandina|Esponja de acero`
].map(b => b.split("\n").map(l => l.split("|")));

// las preguntas salen sin repetirse hasta agotar cada categoría
function rsPregunta(c){
  const usadas = leer("pj_ruleta_usadas", {});
  let libres = RS_P[c].map((_, i) => i).filter(i => !(usadas[c] || []).includes(i));
  if (!libres.length) { usadas[c] = []; libres = RS_P[c].map((_, i) => i); }
  const i = libres[azar(libres.length)];
  usadas[c] = [...(usadas[c] || []), i]; guardar("pj_ruleta_usadas", usadas);
  return RS_P[c][i];
}

function ruleta(campo){
  const META = api.t([2,2,3,3,4,4,5,5,6,6]), ACIERTA = api.n([.35,.52,.7]), SEG = api.t([0,0,0,25,22,20,18,15,13,12]);
  const yo = [], rival = []; let barra = 0, barraR = 0, giro = 0, fin = false, ocupado = false;
  const marcador = nodo("div"), zona = nodo("div");
  campo.append(marcador, zona);
  const medallas = (l, b) => RS_CAT.map(([n, i, col], c) => `<span title="${n}" style="display:inline-block;width:25px;height:25px;line-height:25px;border-radius:50%;margin:0 1px;font-size:.8rem;text-align:center;background:${l.includes(c) ? col : "#22222c"};${l.includes(c) ? "box-shadow:0 0 8px " + col : "filter:grayscale(1);opacity:.45"}">${i}</span>`).join("") + `<span style="margin-left:8px;color:#facc15;letter-spacing:2px">${"●".repeat(b)}${"○".repeat(3 - b)}</span>`;
  const pintar = () => {
    marcador.innerHTML = `<div style="background:#16161f;border-radius:14px;padding:8px 10px;margin-bottom:10px;font-size:.85rem;font-weight:800">
      <div style="margin-bottom:5px">🙂 Vos<br>${medallas(yo, barra)}</div><div>🤖 Rival<br>${medallas(rival, barraR)}</div></div>`;
    api.puntos(0, `Medallas: ${yo.length} de ${META} · Rival: ${rival.length}`);
  };
  const SECTORES = [...RS_CAT.map(([n, i, col]) => [i, col]), ["⭐", "#ca8a04"]];
  const rueda = () => {
    const a = 360 / SECTORES.length, pt = g => [100 + 96 * Math.sin(g * Math.PI / 180), 100 - 96 * Math.cos(g * Math.PI / 180)];
    return `<svg viewBox="0 0 200 200" style="display:block;width:100%;transition:transform 2.4s cubic-bezier(.15,.7,.1,1)">` + SECTORES.map(([i, col], k) => {
      const [x1, y1] = pt(k * a), [x2, y2] = pt((k + 1) * a), m = (k + .5) * a;
      return `<path d="M100 100L${x1} ${y1}A96 96 0 0 1 ${x2} ${y2}Z" fill="${col}" stroke="#fff" stroke-width="2"/><text transform="rotate(${m} 100 100)" x="100" y="38" font-size="26" text-anchor="middle">${i}</text>`;
    }).join("") + `<circle cx="100" cy="100" r="19" fill="#0b0b12" stroke="#fff" stroke-width="3"/><text x="100" y="107" font-size="19" text-anchor="middle">🧠</text></svg>`;
  };
  function turno(){
    if (fin) return; ocupado = false; api.aviso(""); giro = 0; pintar();
    zona.innerHTML = `<div style="position:relative;max-width:270px;margin:0 auto"><div style="position:absolute;left:50%;top:-4px;transform:translateX(-50%);z-index:2;width:0;height:0;border-left:13px solid transparent;border-right:13px solid transparent;border-top:24px solid #fff;filter:drop-shadow(0 2px 3px #000)"></div>${rueda()}</div>`;
    const b = boton("🎡 Girar la ruleta", () => {
      if (ocupado || fin) return; ocupado = true; b.disabled = true;
      const k = azar(SECTORES.length), a = 360 / SECTORES.length; giro += 1800 + (360 - (k + .5) * a);
      zona.querySelector("svg").style.transform = `rotate(${giro}deg)`;
      api.after(2600, () => k == 6 ? elegirMedalla() : preguntar(k, false));
    }, "r");
    const acc = nodo("div", "acciones"); acc.append(b); zona.append(acc);
  }
  function elegirMedalla(){
    zona.innerHTML = '<p class="aviso">⭐ ¡Pregunta de medalla! Elegí la categoría</p>';
    RS_CAT.forEach(([n, i, col], c) => { if (yo.includes(c)) return; const b = boton(`${i} ${n}`, () => preguntar(c, true), "opcion"); b.style.borderColor = col; zona.append(b); });
  }
  function preguntar(c, medalla){
    const [texto, ...ops] = rsPregunta(c), [n, ic, col] = RS_CAT[c];
    let resta = SEG, listo = false;
    zona.innerHTML = `<div style="background:${col};border-radius:14px;padding:12px;text-align:center;margin-bottom:10px"><div style="font-size:.85rem;font-weight:800">${ic} ${n}${medalla ? " · ⭐ por la medalla" : ""}</div><div style="font-size:1.15rem;font-weight:800;margin-top:6px">${texto}</div><div class="rs-t" style="margin-top:6px;font-weight:800">${resta ? "⏱ " + resta : ""}</div></div>`;
    const botones = mezclar(ops.slice()).map(t => boton(t, () => responder(t), "opcion"));
    zona.append(...botones);
    const responder = t => {
      if (listo || fin) return; listo = true;
      const bien = t == ops[0];
      botones.forEach(b => { if (b.textContent == ops[0]) b.style.background = "#22a04f"; else if (b.textContent == t) b.style.background = "#e3202b"; });
      api.aviso(bien ? "¡Correcto! 🎉" : t == null ? "¡Se acabó el tiempo!" : "Incorrecto");
      api.after(1500, () => {
        if (!bien) return turnoRival();
        if (medalla) { yo.push(c); barra = 0; pintar(); if (yo.length >= META) return terminar(true); return turno(); }
        // tres aciertos seguidos llenan la barra y dan pregunta de medalla
        if (++barra >= 3) { pintar(); return elegirMedalla(); }
        turno();
      });
    };
    if (resta) { const reloj = () => api.after(1000, () => { if (listo || fin || !zona.contains(botones[0])) return; zona.querySelector(".rs-t").textContent = "⏱ " + --resta; resta ? reloj() : responder(null); }); reloj(); }
  }
  function turnoRival(){
    if (fin) return; pintar(); api.aviso("");
    zona.innerHTML = '<p class="aviso" style="font-size:1.1rem">🤖 Turno del rival…</p><div></div>';
    const log = zona.lastChild; log.style.cssText = "text-align:center;line-height:2";
    const jugada = () => api.after(1200, () => {
      const quedan = RS_CAT.map((_, c) => c).filter(c => !rival.includes(c)), estrella = barraR >= 3 || azar(7) == 6;
      const c = estrella ? quedan[azar(quedan.length)] : azar(6), bien = Math.random() < ACIERTA;
      log.append(nodo("div", "", `${RS_CAT[c][1]} ${RS_CAT[c][0]}${estrella ? " ⭐" : ""}: ${bien ? "✅ acertó" : "❌ falló"}`));
      if (!bien) return api.after(1300, turno);
      if (estrella) { rival.push(c); barraR = 0; } else barraR++;
      pintar(); if (rival.length >= META) return api.after(900, () => terminar(false));
      jugada();
    });
    jugada();
  }
  function terminar(gane){
    if (fin) return; fin = true; pintar();
    zona.innerHTML = `<p class="aviso" style="font-size:1.4rem">${gane ? "🏆 ¡Le ganaste al rival!" : "🤖 Ganó el rival"}</p>`;
    api.fin(gane);
  }
  api.meta(`juntá ${META} medallas antes que el rival`);
  turno(); ayuda(campo, "Girá y respondé. Tres aciertos llenan los puntitos y te dan una pregunta por medalla (o te toca ⭐). Si fallás, juega el rival.");
}
