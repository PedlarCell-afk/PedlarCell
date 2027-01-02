// Escuela Digital: módulos con lecciones [título, texto] y preguntas "pregunta|correcta|incorrecta|incorrecta"
const CURSOS={
celular:{t:"📱 Tu celular",modulos:[
{t:"Lo básico",l:[
["Encender, apagar y bloquear","El botón lateral bloquea la pantalla. Si lo mantenés apretado (en algunos equipos, junto con el volumen) aparece la opción de apagar o reiniciar. Reiniciar resuelve muchas fallas."],
["Wi-Fi y datos móviles","El Wi-Fi usa la conexión de una casa o local. Los datos móviles gastan de tu plan. Si no te anda internet, probá activar y desactivar el modo avión."],
["Apps","Las apps se bajan de Google Play (Android) o App Store (iPhone). Antes de instalar, mirá quién la hizo y las opiniones."],
["Actualizaciones","Actualizar corrige fallas y mejora la seguridad. Conviene hacerlo con Wi-Fi y batería cargada."]],
p:`¿Qué hace el modo avión?|Corta las conexiones del celular|Borra las fotos|Sube el volumen
¿De dónde conviene bajar apps?|De Google Play o App Store|De un enlace que llega por mensaje|De cualquier página
¿Qué gasta tu plan de celular?|Los datos móviles|El Wi-Fi de tu casa|La linterna
Si el celular anda raro, ¿qué probás primero?|Reiniciarlo|Golpearlo|Borrar los contactos
¿Para qué sirven las actualizaciones?|Para corregir fallas y mejorar la seguridad|Para gastar batería|Para borrar apps
¿Cuándo conviene actualizar?|Con Wi-Fi y batería cargada|Con 2% de batería|En la calle sin señal
¿Qué es una app?|Un programa que se instala en el celular|El cargador|Un tipo de funda
Antes de instalar una app conviene…|Ver quién la hizo y las opiniones|Darle todos los permisos|Apagar la pantalla
¿Qué hace el botón lateral al tocarlo una vez?|Bloquea la pantalla|Saca una foto siempre|Llama a un contacto
Una linterna pide acceso a tus contactos. ¿Qué hacés?|No se lo doy|Acepto sin mirar|Le doy también el micrófono`},
{t:"WhatsApp y fotos",l:[
["Mensajes y audios","Para grabar un audio, mantené apretado el micrófono. Podés borrar un mensaje para todos durante un tiempo limitado, manteniéndolo apretado."],
["Estados y privacidad","En Ajustes → Privacidad elegís quién ve tu foto, tu última conexión y tus estados."],
["Grupos","Podés silenciar un grupo o salir sin borrar tus otros chats. También elegir quién puede agregarte."],
["Copia de seguridad","En Ajustes → Chats → Copia de seguridad guardás tus conversaciones. Sin copia, si se rompe el celular se pierden."]],
p:`¿Cómo grabás un audio en WhatsApp?|Manteniendo apretado el micrófono|Sacudiendo el celular|Tocando la cámara
¿Dónde elegís quién ve tu foto de perfil?|Ajustes → Privacidad|En la calculadora|En la linterna
¿Qué conviene si un grupo molesta mucho?|Silenciarlo|Tirar el celular|Borrar WhatsApp
¿Para qué sirve la copia de seguridad de chats?|Para no perder las conversaciones|Para escribir más rápido|Para tener más señal
¿Dónde pueden guardarse tus fotos en la nube?|En Google Fotos o iCloud|En el cargador|En la funda
Antes de reenviar una noticia alarmante…|Verifico si es cierta|La mando a todos|Le agrego más cosas
¿Se puede borrar un mensaje enviado para todos?|Sí, por un tiempo limitado|Nunca|Solo apagando el celular
Si mandás una foto de otra persona, conviene…|Pedirle permiso|Publicarla sin avisar|Etiquetarla en todos lados
¿Qué gasta más datos?|Ver videos|Leer un mensaje de texto|Mirar la hora
Un archivo raro de un desconocido…|No lo abro|Lo abro enseguida|Lo reenvío`},
{t:"Cuidado y batería",l:[
["Que la batería dure","Bajá el brillo, cerrá lo que no usás y usá un cargador de buena calidad."],
["Calor y golpes","No lo dejes al sol ni dentro del auto. No lo cargues bajo la almohada. Una funda y un vidrio templado evitan muchas roturas."],
["Si se moja","Apagalo, no lo cargues y no uses secador. El arroz no lo arregla. Llevalo a revisar cuanto antes."],
["Memoria llena","Borrá videos repetidos y apps que no usás. En WhatsApp: Ajustes → Almacenamiento y datos → Administrar almacenamiento."]],
p:`¿Qué ayuda a que la batería dure?|Bajar el brillo|Subir el volumen|Dejarlo al sol
Si el celular se moja…|Lo apago y lo llevo a revisar|Lo pongo a cargar|Le paso el secador
¿El arroz arregla un celular mojado?|No, hay que llevarlo a revisar|Sí, siempre|Sí, si es integral
Si la batería está hinchada…|Dejo de usarlo y lo llevo al local|La aprieto para que entre|Lo cargo toda la noche
¿Dónde NO conviene cargarlo?|Bajo la almohada|Sobre una mesa|En un lugar ventilado
¿Qué protege la pantalla?|El vidrio templado|El cargador|Los auriculares
¿Qué cargador conviene?|Uno de buena calidad|El más roto|Cualquiera con cables pelados
Si se llena la memoria, ¿qué borrás primero?|Videos repetidos y apps que no usás|La app del teléfono|Todo sin mirar
Dejarlo dentro del auto al sol…|Puede dañar la batería|Lo carga solo|Mejora la señal
Un cable de carga pelado…|Se reemplaza|Se usa igual|Se moja para que enfríe`},
{t:"Si se pierde",l:[
["Antes de que pase","Poné PIN o huella, dejá activada la localización y anotá el IMEI marcando *#06#. <a href=\"ayuda.html#prevenir\">Paso a paso</a>."],
["Localizarlo","Android: google.com/android/find. iPhone: la app Encontrar o icloud.com/find. Siempre con tu misma cuenta."],
["Si te lo robaron","No vayas a buscarlo por tu cuenta. Llamá al *910, avisá a tu empresa de celular y hacé la denuncia."],
["Cuidado después","Cambiá tus claves y desconfiá de mensajes que digan que «encontraron» tu celular y pidan datos."]],
p:`¿Cuándo se activa la localización?|Antes de perderlo|Después de perderlo|No hace falta
¿Cómo ves el IMEI?|Marcando *#06#|Marcando *910|Apagando el celular
¿Qué es el IMEI?|El número que identifica tu equipo|La clave del Wi-Fi|El saldo
¿A qué número llamás para bloquear un celular robado?|*910|*#06#|113
Si en el mapa aparece en un lugar desconocido y fue robo…|No voy solo: aviso a la policía|Voy enseguida|Toco el timbre y lo pido
Para localizar un Android entrás con…|Tu misma cuenta de Google|Cualquier cuenta|La cuenta de un desconocido
¿Dónde localizás un iPhone desde una compu?|icloud.com/find|En la calculadora|En WhatsApp
Te escriben que hallaron tu iPhone y piden tu clave…|Es una estafa: no la doy|La mando|Les paso el código
¿Qué bloquea el acceso a quien lo encuentre?|PIN o huella|El fondo de pantalla|El volumen
Borrar el equipo a distancia es…|El último recurso|Lo primero que se hace|Algo que se deshace fácil`}]},
seguridad:{t:"🛡️ Seguridad y familia",modulos:[
{t:"Estafas",l:[
["Cómo engañan","Te apuran, te asustan o te ofrecen premios. Buscan que actúes sin pensar."],
["El falso familiar","Escriben desde un número nuevo pidiendo plata. Llamá al número de siempre antes de hacer nada."],
["Falsos soportes","Bancos, Mercado Pago o tu empresa de celular no te piden claves ni códigos por teléfono o mensaje."],
["Comprobantes truchos","Una captura no es un pago. Mirá que la plata haya entrado en tu cuenta antes de entregar algo."]],
p:`Una señal típica de estafa es…|Que te apuren|Que te saluden|Que escriban de día
Un «familiar» pide plata desde un número nuevo…|Lo llamo al número de siempre|Le transfiero|Le paso mi clave
Te llaman «del banco» y piden tu clave…|Corto y llamo yo al banco|Se la digo|Les dicto la tarjeta
Ganaste un premio que no esperabas y piden datos…|Desconfío y no respondo|Completo todo|Lo reenvío
Te muestran una captura de pago…|Reviso que la plata haya entrado|Entrego el producto ya|Les creo si es linda
Un enlace dice que tu cuenta se cierra hoy…|No lo toco y entro desde la app oficial|Lo abro y pongo mi clave|Lo mando a un amigo
Te piden instalar una app para «ayudarte» a distancia…|No la instalo|La instalo enseguida|Les doy mis claves también
Una oferta demasiado barata…|Puede ser una estafa|Siempre es real|Hay que pagar rápido
Si caíste en una estafa, ¿qué hacés?|Aviso al banco, cambio claves y denuncio|No le digo a nadie|Les mando más plata
Un QR pegado encima de otro en un local…|Puede ser falso: pregunto antes|Lo escaneo sin mirar|Es más seguro`},
{t:"Claves y cuentas",l:[
["Claves fuertes","Largas y distintas para cada cosa importante. Una frase que recuerdes es mejor que «1234»."],
["Verificación en dos pasos","Además de la clave pide un código. En WhatsApp: Ajustes → Cuenta → Verificación en dos pasos."],
["Los códigos son llaves","El código que llega por SMS o WhatsApp no se comparte con nadie."],
["Equipos ajenos","Si entrás desde el celular o la compu de otro, cerrá sesión al terminar."]],
p:`¿Cuál es la mejor clave?|Una frase larga que recuerde|1234|Mi fecha de nacimiento
¿Conviene usar la misma clave en todo?|No, distintas para lo importante|Sí, siempre|Sí, si es corta
¿Qué agrega la verificación en dos pasos?|Un segundo control además de la clave|Más memoria|Más batería
Te piden el código que llegó por SMS…|No lo doy|Lo mando rápido|Lo mando si dicen ser del banco
Usaste la compu de otro para ver tu correo…|Cierro sesión|La dejo abierta|Anoto la clave en la pantalla
¿Dónde NO anotar tu clave?|En un papel pegado al celular|En tu memoria|En un gestor de claves
¿Qué clave es peor?|123456|Mi-perro-come-3-lunas|Rio*Verde*Nube*72
Si creés que te robaron una clave…|La cambio enseguida|Espero un año|La comparto
El PIN de WhatsApp conviene que…|No sea tu fecha de nacimiento|Sea 000000|Lo sepa todo el grupo
¿Quién necesita saber tu clave del banco?|Solo vos|El que llama por teléfono|Tus contactos`},
{t:"Chicos y pantallas",l:[
["Acompañar","Hablar con los chicos vale tanto como cualquier filtro. Que sepan que pueden contarte si algo los incomoda."],
["Family Link","Permite poner horarios, aprobar apps y filtrar contenido en Android. <a href=\"ayuda.html#familylink\">Cómo configurarlo</a>."],
["Descanso","Sin celular a la hora de dormir y de comer ayuda a descansar y a conversar."],
["Desconocidos","No dar datos, fotos ni dirección a gente que conocieron por internet, y avisar a un adulto."]],
p:`¿Para qué sirve Family Link?|Para acompañar y limitar el uso de los chicos|Para leer sus chats|Para tener internet gratis
¿Family Link muestra los mensajes privados?|No|Sí, todos|Sí, y los audios
¿Se puede supervisar un iPhone con Family Link?|No|Sí, igual que un Android|Solo de noche
Si un desconocido le pide fotos a un chico…|No las manda y avisa a un adulto|Las manda|Guarda el secreto
¿Qué es mejor además de los filtros?|Hablar con ellos|Nada|Gritarles
A la hora de dormir conviene…|Dejar el celular fuera de la cama|Ver videos hasta tarde|Dormir con él cargando
Un chico no debería publicar…|Su dirección y su escuela|Un dibujo sin datos|Que le gusta el fútbol
Si alguien molesta a tu hijo en un juego…|Bloquear, guardar pruebas y hablar|Insultar|Ignorar a tu hijo
¿Quién puede poner límites con Family Link?|El padre o la madre|Cualquier desconocido|El vendedor
Un filtro de contenido…|Ayuda, pero no es perfecto|Lo bloquea absolutamente todo|Reemplaza al adulto`},
{t:"Privacidad",l:[
["Permisos","Revisá en Ajustes qué apps usan cámara, micrófono y ubicación."],
["Lo que publicás","Lo que subís puede copiarse. Pensá antes de publicar DNI, dirección o que te vas de viaje."],
["Wi-Fi públicas","Evitá entrar al banco desde una red abierta que no conocés."],
["Antes de vender el celular","Hacé copia, cerrá tus cuentas y restablecelo de fábrica."]],
p:`¿Qué conviene revisar en las apps?|Sus permisos|El color del ícono|El tamaño de la letra
¿Publicarías una foto de tu DNI?|No|Sí, siempre|Sí, si salgo bien
Anunciar que tu casa queda sola…|Es riesgoso|Es recomendable|Da más seguridad
En una Wi-Fi pública conviene…|No entrar al banco|Escribir todas las claves|Compartir archivos con todos
Antes de vender tu celular…|Cierro cuentas y lo restablezco|Lo entrego como está|Le dejo tus fotos
Lo que subís a internet…|Puede copiarse y quedar|Desaparece siempre|Nadie lo ve
Una app pide ubicación y no la necesita…|Le niego el permiso|Le doy todo|La instalo dos veces
Si alguien publica tu foto sin permiso…|Le pido que la baje y la denuncio|Publico la suya|No se puede hacer nada
¿Qué dato es mejor no compartir?|Tu dirección|Tu comida favorita|Tu equipo de fútbol
Antes de aceptar a un desconocido en redes…|Lo pienso y reviso su perfil|Acepto a todos|Le mando mi número`}]},
ingles:{t:"🔤 Inglés",modulos:[
{t:"Palabras básicas",l:[["Practicá antes","En la sección Inglés tenés colores, números, cuerpo, ropa, casa y comida, con audio. <a href=\"ingles.html\">Ir a practicar</a>."]],
p:`¿Cómo se dice «rojo»?|red|green|blue
¿Qué significa «yellow»?|amarillo|violeta|negro
¿Cómo se dice «siete»?|seven|six|eleven
¿Qué significa «twenty»?|veinte|doce|dos
¿Cómo se dice «cabeza»?|head|hand|foot
¿Qué significa «eye»?|ojo|oreja|boca
¿Cómo se dice «zapatillas»?|sneakers|socks|shirt
¿Qué significa «jacket»?|campera|gorra|vestido
¿Cómo se dice «puerta»?|door|window|table
¿Qué significa «bread»?|pan|leche|carne
¿Cómo se dice «agua»?|water|milk|egg
¿Qué significa «dog»?|perro|gato|pez`},
{t:"Saludos y frases",l:[["Saludar y pedir","Hello, good morning, please, thank you. Con eso ya empezás una conversación. <a href=\"ingles.html\">Practicá con audio</a>."]],
p:`¿Cómo se dice «hola»?|hello|goodbye|please
¿Qué significa «good night»?|buenas noches|buenos días|buenas tardes
¿Cómo se dice «gracias»?|thank you|sorry|please
¿Qué significa «please»?|por favor|perdón|de nada
¿Cómo se dice «¿cuánto sale?»?|how much is it|what time is it|where is it
¿Qué significa «I need help»?|necesito ayuda|estoy bien|no entiendo
¿Cómo se dice «no entiendo»?|I do not understand|I do not work|I am not here
¿Qué significa «my name is Ana»?|me llamo Ana|Ana es mi hija|busco a Ana
¿Cómo se dice «quiero agua»?|I want water|I like water|I have water
¿Qué significa «where is the bathroom»?|¿dónde está el baño?|¿cuánto sale el baño?|¿hay ducha?
¿Cómo se dice «chau»?|goodbye|hello|good morning
¿Qué significa «nice to meet you»?|mucho gusto|qué linda carne|hasta mañana`},
{t:"Gramática",l:[["Lo esencial","Repasá ser y estar, tener, plurales, preguntas y negaciones en las <a href=\"ingles.html\">Lecciones de inglés</a>."]],
p:`Completá: I ___ happy|am|is|are
Completá: She ___ a teacher|is|am|are
Completá: We ___ at home|are|is|am
Completá: He ___ a dog|has|have|haves
Completá: I ___ a phone|have|has|am
Completá: ___ apple|an|a|two
Completá: ___ car|a|an|many
¿Cuál es el plural de «man»?|men|mans|manes
¿Cuál es el plural de «child»?|children|childs|childes
¿Cómo se dice «un auto rojo»?|a red car|a car red|red a car
Completá: ___ do you live?|Where|Who|What is
Completá: She does not ___ today|work|works|working`},
{t:"Celular y local",l:[["Para atender","Screen es pantalla, battery es batería y charger es cargador. En el tema <a href=\"ingles.html\">En el local</a> hay frases para atender."]],
p:`¿Cómo se dice «pantalla»?|screen|keyboard|case
¿Qué significa «charger»?|cargador|parlante|funda
¿Cómo se dice «batería»?|battery|bakery|better
¿Qué significa «password»?|contraseña|pasaporte|mensaje
¿Cómo se dice «teclado»?|keyboard|mouse|screen
¿Qué significa «headphones»?|auriculares|celulares|pantallas
¿Qué significa «how can I help you»?|¿en qué te puedo ayudar?|¿podés ayudarme?|¿cuánto cuesta?
¿Cómo se dice «se rompió la pantalla»?|the screen is broken|the screen is open|the screen is ready
¿Qué significa «in cash»?|en efectivo|con tarjeta|en cuotas
¿Cómo se dice «ya está listo»?|it is ready|it is red|it is late
¿Qué significa «download»?|descargar|borrar|guardar
¿Cómo se dice «archivo»?|file|fire|five`}]}};
