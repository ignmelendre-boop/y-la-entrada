---
name: agregar-fiesta
description: Agrega una fiesta nueva a la web "¿Y la entrada?" (index.html) con el mismo formato que Mega Wonder, a partir de los datos y el flyer que pasa el usuario (carpeta Jodas) y su link de venta; después la sube a GitHub (Vercel se actualiza solo). Usar cuando el usuario pase datos de una fiesta, diga que subió un flyer a Jodas, pase un link de ticketera, o pida cambiar o sacar una fiesta.
---

# Agregar una fiesta a "¿Y la entrada?"

El usuario quiere pasarte **solo los datos** y que la fiesta quede **igual que Mega Wonder**, que es la fiesta modelo. No le hagas preguntas de diseño: armala con este formato y avisale qué faltó.

La web es `index.html` (raíz del proyecto). Las fiestas viven en el array `JODAS`, dentro del bloque `====== EDITÁ ACÁ ======`. Los flyers están en `Jodas/`.

## La fiesta modelo (Mega Wonder)

Cada fiesta nueva tiene que tener **todos** estos campos, como esta:

```js
{id:'mega-wonder', nombre:'Mega Wonder', fecha:'2026-12-11', desde:'20:00', hasta:'02:00', lugar:'Museo Oceanográfico', zona:'Rambla, Montevideo', direccion:'Rambla República de Chile 4215, Montevideo', edad:'15-17', link:'https://...', estado:'', flyer:'Jodas/mEGA WONDER.jpeg', colores:['#5a1a8c','#14061f'], tema:{principal:'#22093b', boton:'#8b35e6', brillo:'#ead9ff', fondo:['#f4eefb','#14061f']}, info:'La Mega Wonder llega a la Rambla, en el Museo Oceanográfico: DJs, show de luces y una noche mega.', info_en:'Mega Wonder comes to the Rambla, at the Oceanographic Museum: DJs, a light show and one mega night.'},
```

Con eso la página arma sola, sin tocar nada más:
- **Tarjeta**: flyer horizontal, cuadrito de fecha (día / número / mes), etiqueta +12 o +15, nombre, lugar y botones «¡Quiero la mía!» + Info.
- **Ficha** (al tocar el flyer): fecha larga, horario, **recuadro de ubicación estilo Google Maps** (mapa real, nombre, dirección, botón azul «Cómo llegar», y «Abrir con» Google Maps / Apple Maps / Waze), descripción, botón de compra y «Copiar link de esta fiesta».
- **Ambiente**: al elegirla, toda la página toma los colores de `tema`.
- **Cabecera**: NO usa flyers: pasa las fotos de `PORTADA` (carpeta `Portada/`), que elige el usuario.
- **Inglés**: todo se traduce solo; solo hay que escribir `info_en`.

## Qué te pasa el usuario

Datos sueltos (nombre, fecha, lugar, edad, link) y/o el nombre del flyer que subió a `Jodas/`. Puede escribir el archivo con otras mayúsculas o sin extensión: buscalo en `Jodas/` sin importar mayúsculas.

## Pasos

1. **Flyer**: si hay, encontralo en `Jodas/` y **miralo** con Read. Si no hay, dejá `flyer:''` (se dibuja uno automático con `colores`) y pedíselo.
2. **Datos**: juntá lo que dijo el usuario y lo que se ve en el flyer (nombre, fecha, horario, lugar, edad, organizador).
   - **Si el usuario y el flyer no coinciden** (ej. otro lugar), avisale la diferencia en la respuesta. Ya pasó que el lugar correcto era el del flyer.
   - **Edad**: se muestra como +12 o +15. `edad:'12-15'` = +12, `edad:'15-17'` = +15 ("plus 15" → `15-17`).
3. **Datos que falten**: el usuario pidió que se inventen horario, edad y descripción; decile cuáles inventaste. **Nunca inventes** el link ni una dirección que no conozcas con seguridad.
   - Sin link: `link:''`. El botón «¡Quiero la mía!» se ve igual y, al tocarlo, avisa que el link sale muy pronto. Si ya se sabe la ticketera, poné `ticketera:'RedTickets'`. Pedile el link.
   - Sin dirección segura: dejá `direccion` afuera (el mapa busca "lugar, zona") y pedísela.
4. **Fecha**: formato `AAAA-MM-DD`. Si el flyer trae solo día y mes, usá la próxima vez que caiga desde hoy. Toda fiesta cuya fecha ya pasó se oculta sola (también las de ejemplo); si no queda ninguna, la página muestra el aviso «Todavía no hay fiestas a la venta» con botón a Instagram. `ejemplo:true` solo agrega la nota "Fiesta de ejemplo".
5. **Link**: si viene de Instagram u otra red, sacale `fbclid=...`, `cnvx=...`, `fqnt=...` y similares (y el `?`/`&` que quede colgando). Dejá los `utm_*` si los hay.
   - **Ticketera**: la página la saca sola del link (RedTickets, Tickantel, Entraste, Passline) y la nombra abajo del botón. Si es otra, agregá `ticketera:'Nombre'`.
6. **Colores** sacados del flyer, oscuros y sobrios. El texto sobre cada color (blanco o negro) y el color del número de la fecha se calculan solos para que se lean:
   - `tema.principal`: el tono más oscuro del flyer (franja de arriba).
   - `tema.boton`: un tono medio y saturado del flyer (botón «¡Quiero la mía!»). Puede ser claro (ej. amarillo): el texto sale oscuro solo.
   - `tema.brillo`: el mismo tono, muy claro.
   - `tema.fondo`: `[casi blanco con ese tono, casi negro con ese tono]`.
   - `colores`: dos colores del flyer (solo se usan si no hay foto).
7. **Descripción** corta y con onda: `info` en español rioplatense y `info_en` en inglés. Usá "fiesta", no "joda".
8. **Insertá el bloque** en `JODAS` (la página las separa sola en los grupos +12 y +15 según `edad`), en el orden en que tiene que aparecer (si no dice, después de las reales que ya hay y antes de las de ejemplo). `id` en minúsculas con guiones, sin acentos. `estado`: `''`, `'ultimas'` (últimas entradas) o `'agotado'`.
9. **Revisá el script**: extraé el `<script>` de `index.html` y corré `node --check` sobre él.
   - **Página para compartir**: corré `node .claude/skills/agregar-fiesta/paginas-compartir.js`. Crea `f/<id>.html` con la vista previa de la fiesta (su flyer) para WhatsApp e Instagram; el botón Compartir usa ese link.
   - **Nunca pongas `ejemplo:true`** en una fiesta real (muestra "Fiesta de ejemplo"). Campos opcionales: `organiza` (aparece en la ficha) y `encuadre` (ej. `'center 30%'`) si el flyer no es horizontal y se recorta mal en la tarjeta.
10. **Subí a GitHub** (así Vercel actualiza la web sola): `git add -A`, commit en español con el nombre de la fiesta, `git push`. El remoto `origin` ya está configurado (repo `ignmelendre-boop/y-la-entrada`).
11. **Vista previa en claude.ai**: artifact slug `a2deebdb-25e5-4e75-abe4-5e9b5593a4a4`. Leé la versión actual (get_artifact) y publicá con `publish_files`: `index.html` y el flyer nuevo con su misma ruta (`as: "Jodas/<archivo>"`).
12. **Respondé corto** en español: qué datos tomaste del flyer y cuáles del usuario, cuáles inventaste, qué falta (link, dirección, flyer) y que ya está subido.

## Cambiar o sacar una fiesta

- Cambiar link, horario, estado, dirección, etc.: editá ese campo del bloque y seguí desde el paso 9.
- Sacar una fiesta: borrá su bloque (la foto en `Jodas/` puede quedar) y seguí desde el paso 9.
