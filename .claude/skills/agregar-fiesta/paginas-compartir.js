// Genera f/<id>.html para cada fiesta de JODAS (en index.html).
// Son páginas mínimas con la vista previa (Open Graph) de esa fiesta, con su flyer,
// para que al compartir el link en WhatsApp o Instagram se vea el flyer.
// Al abrirlas, mandan a la web principal con la ficha de la fiesta (#id).
// Uso, desde la carpeta del proyecto: node .claude/skills/agregar-fiesta/paginas-compartir.js
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..', '..');
const BASE = 'https://y-la-entrada.vercel.app';
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const bloque = html.match(/const JODAS = (\[[\s\S]*?\n\]);/);
if (!bloque) { console.error('No encontré JODAS en index.html'); process.exit(1); }
const JODAS = Function(`return ${bloque[1]}`)();

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dias = ['dom','lun','mar','mié','jue','vie','sáb'];
const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const edad = e => e === '12-15' ? '+12' : '+15';

const dir = path.join(RAIZ, 'f');
fs.mkdirSync(dir, { recursive: true });
const hechas = new Set();
for (const j of JODAS) {
  const [y, m, d] = j.fecha.split('-').map(Number);
  const f = new Date(y, m - 1, d);
  const titulo = `${j.nombre} · ¿Y la entrada?`;
  const desc = `${dias[f.getDay()]} ${d} ${meses[m - 1]} · ${j.lugar} · ${edad(j.edad)}. Tocá para ver la fiesta y sacar tu entrada.`;
  const img = j.flyer ? `${BASE}/${j.flyer.split('/').map(encodeURIComponent).join('/')}` : `${BASE}/og-logo.jpg`;
  const destino = `../#${encodeURIComponent(j.id)}`;
  fs.writeFileSync(path.join(dir, `${j.id}.html`), `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="¿Y la entrada?">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}/f/${esc(j.id)}.html">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0d12">
<link rel="canonical" href="${BASE}/#${esc(j.id)}">
<meta http-equiv="refresh" content="0;url=${esc(destino)}">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0d12;color:#f2f3f5;font:16px system-ui,sans-serif}a{color:#fff}</style>
</head>
<body>
<script>location.replace(${JSON.stringify(destino)});</script>
<a href="${esc(destino)}">Ver ${esc(j.nombre)} en ¿Y la entrada?</a>
</body>
</html>
`);
  hechas.add(`${j.id}.html`);
}
// borra las páginas de fiestas que ya no están en la lista
for (const a of fs.readdirSync(dir)) if (a.endsWith('.html') && !hechas.has(a)) fs.unlinkSync(path.join(dir, a));
console.log(`Páginas para compartir: ${[...hechas].join(', ') || 'ninguna'}`);
