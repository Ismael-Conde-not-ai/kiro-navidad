---
inclusion: always
---

# Seguridad

## Contenido introducido por la persona usuaria

- El destinatario y el mensaje se renderizan siempre como texto mediante JSX. React escapa el contenido.
- Prohibido usar `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` y `new Function`.
- No construir SVG, CSS, atributos `style` ni URLs a partir de texto de la persona usuaria.
- Los saltos de línea se conservan con CSS (`white-space: pre-line`), no convirtiéndolos en HTML.

## Datos almacenados

- Tratar el contenido de `localStorage` como entrada no confiable, aunque lo haya escrito la propia app.
- Envolver `JSON.parse`, `getItem` y `setItem` en `try/catch`. Un fallo nunca debe romper la interfaz.
- Validar tipo, versión, `designId` contra el registro de temas y límites de 60 y 500 caracteres antes de usar los datos.
- Si la validación falla, descartar el objeto completo y usar el estado por defecto.

## Privacidad

- Los datos de la tarjeta no salen del dispositivo. No usar `fetch`, `XMLHttpRequest`, `WebSocket` ni `navigator.sendBeacon`.
- No añadir analítica, telemetría, píxeles de seguimiento ni scripts de terceros sin aprobación explícita.
- No cargar recursos desde CDNs. Fuentes, iconos y adornos se sirven desde el propio origen.
- No registrar el destinatario ni el mensaje en `console`.

## Cabeceras de producción

Configurar en el hosting (las cabeceras HTTP son preferibles a la etiqueta `<meta>`, que no admite `frame-ancestors`):

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

- La CSP se aplica a la compilación de producción. El servidor de desarrollo de Vite necesita estilos en línea para HMR.
- No usar estilos en línea en el código de la app para no tener que relajar `style-src`.

## Dependencias y secretos

- Mantener `package-lock.json` en el repositorio e instalar con `npm ci` en integración continua.
- Ejecutar `npm audit --omit=dev` antes de cada entrega y resolver vulnerabilidades altas o críticas.
- La app no necesita secretos. Las variables `VITE_*` se incrustan en el bundle y son públicas: nunca guardar en ellas claves ni tokens.
- No commitear archivos `.env` con valores reales.

## Ampliaciones futuras

Si se añade compartir la tarjeta por URL, codificar los datos con `encodeURIComponent`, aplicar la misma validación que al leer `localStorage` y no aceptar HTML ni URLs dentro de los campos.
