---
name: agregar-fiesta
description: Agrega una fiesta nueva a la web "¿Y la entrada?" (index.html) a partir de un flyer que el usuario dejó en la carpeta Jodas, con su link de venta. Usar cuando el usuario diga que subió/publicó una foto o flyer en Jodas, pase un link de ticketera para una fiesta, o pida agregar, cambiar o sacar una fiesta.
---

# Agregar una fiesta a "¿Y la entrada?"

La web es `index.html` (en la raíz de este proyecto). Las fiestas viven en el array `JODAS`, dentro del bloque marcado `====== EDITÁ ACÁ ======`. Las fotos están en la carpeta `Jodas/`.

## Qué te pasa el usuario

Normalmente: el nombre del archivo que subió a `Jodas/` y, a veces, el link de venta y algún dato (lugar, fecha, edad). Puede escribir el nombre del archivo con otras mayúsculas o sin extensión: buscalo en `Jodas/` sin importar mayúsculas.

## Pasos

1. **Encontrá la foto** en `Jodas/` (listá la carpeta) y **miralá** con Read.
2. **Sacá del flyer** todo lo que se vea: nombre de la fiesta, fecha, horario, lugar, edad (en la web se muestra como +12 o +15: `edad:'12-15'` = +12, `edad:'15-17'` = +15; ej. "plus 15" → `15-17`), organizador.
3. **Lo que diga el usuario manda** sobre lo que dice el flyer (ej. si dice otro lugar, usá el suyo).
4. **Datos que falten:** el usuario pidió que se inventen (horario, edad, descripción). Avisale en la respuesta cuáles inventaste. **Nunca inventes el link**: si no lo pasó, dejá `link:''` (el botón dice "Muy pronto") y pedíselo.
5. **Año de la fecha:** el flyer suele traer solo día y mes. Usá la próxima vez que caiga esa fecha desde hoy. Si ya pasó y el usuario igual la quiere ver, marcala `ejemplo:true` (las de ejemplo se muestran aunque haya pasado la fecha).
6. **Link:** si viene de Instagram, sacale el `fbclid=...` (y cualquier `&` que quede colgando). Dejá los `utm_*`.
7. **Colores (`tema`)** sacados del flyer, en el estilo de la web (oscuros y sobrios, con texto blanco legible):
   - `principal`: el color más oscuro del flyer (franja de arriba, va con texto blanco).
   - `boton`: un color medio y saturado del flyer (botón «¡Quiero la mía!», texto blanco: que contraste).
   - `brillo`: una versión muy clara del mismo tono.
   - `fondo`: `[muy claro casi blanco con ese tono, casi negro con ese tono]`.
   - `colores`: dos colores del flyer (solo se usan si no hay foto).
8. **Descripción** corta en español (`info`) y en inglés (`info_en`).
9. **Insertá el bloque** en `JODAS`. Orden = orden en que aparecen en la página: si el usuario no dice nada, va después de las fiestas reales que ya están y antes de las de ejemplo. `id` en minúsculas con guiones, sin acentos (ej. `mega-wonder`).

   ```js
   {id:'nombre-fiesta', nombre:'Nombre Fiesta', fecha:'AAAA-MM-DD', desde:'20:00', hasta:'02:00', lugar:'Lugar', zona:'Ciudad', edad:'15-17', link:'https://...', estado:'', flyer:'Jodas/archivo.jpg', colores:['#...','#...'], tema:{principal:'#...', boton:'#...', brillo:'#...', fondo:['#...','#...']}, info:'...', info_en:'...'},
   ```
   `estado`: `''`, `'ultimas'` (últimas entradas) o `'agotado'`.
   Opcional: `direccion:'Calle 1234, Ciudad'` para que el recuadro de ubicación (Google Maps, Apple Maps, Waze) apunte exacto. Sin dirección busca "lugar, zona". No inventes direcciones.

10. **Revisá el script**: extraé el `<script>` y corré `node --check` sobre él.
11. **Actualizá la vista previa en claude.ai**: la web también vive como artifact con slug `a2deebdb-25e5-4e75-abe4-5e9b5593a4a4`. Leé la versión actual (get_artifact) y publicá con `publish_files`: `index.html` y la foto nueva con su misma ruta (`as: "Jodas/<archivo>"`).
12. **Abrí la web en Chrome**: `Start-Process chrome "<ruta>\index.html"`.
13. **Respondé corto** en español: qué datos sacaste del flyer, cuáles inventaste, qué falta (link, si no vino) y el link de la vista previa.

## Cambiar o sacar una fiesta

- Cambiar link, horario, estado, etc.: editá ese campo del bloque y seguí desde el paso 10.
- Sacar una fiesta: borrá su bloque (la foto en `Jodas/` puede quedar). Las fiestas reales cuya fecha ya pasó se ocultan solas; no hace falta borrarlas.
