# Pedlar Cell

Página web de Pedlar Cell: venta y servicio técnico de celulares, PC y notebooks en Venado Tuerto, Santa Fe.

## Contacto

- **Dirección:** Rivadavia y Edison, Venado Tuerto
- **WhatsApp:** [3462 575559](https://wa.me/5493462575559)
- **Instagram:** [@pedlar_cell](https://instagram.com/pedlar_cell)
- **Horarios:** lunes a sábado, de 9:00 a 13:00 y de 16:00 a 21:00

## Qué incluye

- Catálogo de celulares usados, PC y notebooks, con precio en pesos y en dólares
- Consulta por WhatsApp desde cada equipo
- Lista de servicios técnicos
- Métodos de pago: efectivo, transferencia, dólares, USDT, débito, crédito y QR

## Archivos

Toda la página está en `index.html`, incluidos el logo, el muñeco y las fotos.

## Cómo actualizar

1. Abrir la página y entrar en **Panel del local** (`#admin`).
2. Ingresar con el email y la contraseña del usuario creado en Supabase.
3. Editar productos y tocar **Guardar cambios**. Se ven al recargar.
4. En **Market Place**, aprobar o rechazar las publicaciones de los clientes.

Los productos, las publicaciones y las fotos se guardan en Supabase. No guardar contraseñas ni claves secretas en el repositorio.

## Cotización del dólar

Se usa el precio de venta del dólar blue en Venado Tuerto de [InfoDolar](https://www.infodolar.com/cotizacion-dolar-localidad-venado-tuerto-provincia-santa-fe.aspx). La página intenta actualizarlo al abrirse, a través de `r.jina.ai`. Si falla, muestra el último valor guardado, que se puede cambiar desde el panel.

## Publicar con GitHub Pages

1. Crear un repositorio y subir `index.html` y `README.md`.
2. Ir a **Settings → Pages**.
3. En **Source**, elegir **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. Guardar y esperar unos minutos a que aparezca la dirección de la página.
