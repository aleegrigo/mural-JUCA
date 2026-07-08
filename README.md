# Mural JUCA interactivo

Este prototipo muestra el mural completo, agrega puntos tocables sobre personas seleccionadas y genera un QR único para compartir la experiencia.

## Cómo usarlo

1. Abrí `index.html` en un navegador.
2. Tocá los puntos del mural para ver la descripción de cada persona.
3. Usá `Editar puntos` para agregar, mover o corregir fichas.
4. Usá `Ver QR` para generar el código QR.

## Importante sobre el QR

Si abrís el archivo directo desde la computadora, el QR apuntará a una ruta local y otros celulares no podrán verla. Para que funcione en público, subí esta carpeta a un hosting o sitio web, copiá la URL pública en el campo `URL pública` y presioná `Actualizar QR`.

## Archivos

- `index.html`: estructura de la página.
- `styles.css`: estilos visuales.
- `app.js`: puntos interactivos, editor y QR.
- `assets/mural.png`: imagen base del mural.

## Ajuste fino

Los puntos iniciales son una primera marcación aproximada. Para una versión final conviene confirmar la lista de personas y ajustar cada punto sobre el retrato exacto.
