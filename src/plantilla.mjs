/* HTML de la tarjeta. Una sola plantilla para todas las comunidades. */
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Sin JavaScript (o si algo fallara) la carta completa queda visible. */
export const guionInicial =
  "document.documentElement.classList.add('js');setTimeout(function(){if(!window.tarjetaLista)document.documentElement.classList.remove('js')},7000)";

const pol = (r, g) => { const a = (g - 90) * Math.PI / 180; return `${(200 + r * Math.cos(a)).toFixed(1)} ${(200 + r * Math.sin(a)).toFixed(1)}`; };

function lacre() {
  let d = '';
  const n = 14, pts = [...Array(n)].map((_, i) => 188 + [7, -6, 4, -9, 9, -3, 6, -8, 3, 8, -7, 5, -4, 2][i]);
  const xy = pts.map((r, i) => pol(r, i * 360 / n).split(' ').map(Number));
  xy.forEach((p, i) => {
    const q = xy[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2].map((v) => v.toFixed(1));
    d += i ? `Q${p.join(' ')} ${m.join(' ')}` : `M${m.join(' ')}`;
  });
  const q = xy[1], m = [(xy[0][0] + q[0]) / 2, (xy[0][1] + q[1]) / 2].map((v) => v.toFixed(1));
  return `${d}Q${xy[0].join(' ')} ${m.join(' ')}Z`;
}

function disco() {
  const romanos = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  let min = '';
  for (let i = 0; i < 60; i++) min += `M${pol(i % 5 ? 166 : 162, i * 6)}L${pol(173, i * 6)}`;
  const nums = romanos.map((n, i) => `<text x="200" y="68" transform="rotate(${i * 30} 200 200)">${n}</text>`).join('');
  return `<svg class="disco" id="disco" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset=".28" stop-color="#d6a652"/><stop offset=".5" stop-color="#8a5e22"/><stop offset=".72" stop-color="#e9c67c"/><stop offset="1" stop-color="#9c6d2b"/></linearGradient>
    <linearGradient id="oro2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dc9f"/><stop offset=".5" stop-color="#9a6b2a"/><stop offset="1" stop-color="#f0d08a"/></linearGradient>
    <radialGradient id="cera" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#8c2537"/><stop offset=".5" stop-color="#5f1424"/><stop offset="1" stop-color="#2f0710"/></radialGradient>
    <radialGradient id="esfera" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#54111f"/><stop offset=".62" stop-color="#350a14"/><stop offset="1" stop-color="#1b0509"/></radialGradient>
  </defs>
  <g id="cara-sello">
    <path d="${lacre()}" fill="url(#cera)" stroke="#2a060d" stroke-width="3"/>
    <circle cx="200" cy="200" r="142" fill="#4b0f1c" stroke="#270609" stroke-width="7"/>
    <circle cx="200" cy="200" r="142" fill="none" stroke="url(#oro)" stroke-width="4"/>
    <circle cx="200" cy="200" r="129" fill="none" stroke="url(#oro)" stroke-width="1.6"/>
    <text class="sello-num" x="200" y="237" fill="url(#oro)">2027</text>
    <path d="M200 104l5 18 18 5-18 5-5 18-5-18-18-5 18-5zM200 262l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="url(#oro)"/>
  </g>
  <g id="cara-reloj">
    <circle cx="200" cy="200" r="196" fill="url(#oro)"/>
    <circle cx="200" cy="200" r="189" fill="#120c08"/>
    <circle cx="200" cy="200" r="181" fill="url(#oro2)"/>
    <circle cx="200" cy="200" r="178" fill="url(#esfera)"/>
    <circle cx="200" cy="200" r="173.5" fill="none" stroke="#d9b066" stroke-width="1.4"/>
    <circle cx="200" cy="200" r="162" fill="none" stroke="#d9b066" stroke-width="1.4"/>
    <path d="${min}" stroke="#e6c27a" stroke-width="2" fill="none"/>
    <g class="romanos">${nums}</g>
    <circle cx="200" cy="200" r="100" fill="none" stroke="#d9b066" stroke-opacity=".5"/>
    <path d="M200 137l6 57 57 6-57 6-6 57-6-57-57-6 57-6z" fill="#d9b066" fill-opacity=".13"/>
    <g id="m-hora" fill="#fff6e0"><path d="M196.6 222L195 142a12.5 12.5 0 1 1 10 0L203.400 222zM200 121.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17z" fill-rule="evenodd"/><path d="M194.500 119.500Q199 112 200 96Q201 112 205.500 119.500z"/></g>
    <g id="m-minuto" fill="#fff6e0"><path d="M197.200 228L196.400 99.500a10 10 0 1 1 7.200 0L202.800 228zM200 83.500a6.600 6.600 0 1 0 0 13.200 6.600 6.600 0 0 0 0-13.200z" fill-rule="evenodd"/><path d="M196 81.500Q199.400 72 200 44Q200.600 72 204 81.500z"/></g>
    <g id="m-segundo"><path d="M200 246V40" stroke="#f1cc80" stroke-width="1.8"/><circle cx="200" cy="238" r="6" fill="#f1cc80"/></g>
    <circle cx="200" cy="200" r="8" fill="url(#oro)"/><circle cx="200" cy="200" r="3" fill="#2a0810"/>
  </g>
</svg>`;
}

const astro = '<svg class="astro" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0l3 17 17 3-17 3-3 17-3-17-17-3 17-3z"/></svg>';
const icono = {
  sonido: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.500V5l10-2v12.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/><path class="tacha" d="M3 3l18 18"/></svg>',
  omitir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM18 5v14"/></svg>',
  otra: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500"/></svg>',
  enlace: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1 1M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/></svg>',
  whats: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.200-4A8.300 8.300 0 1 1 8.300 19zM9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.800-2.200-1.200-1 1c-1-.5-1.900-1.400-2.300-2.300l1-1-1.200-2.200z"/></svg>',
};

/* c: datos ya resueltos de la comunidad (ver construir.mjs) */
export function pagina(c) {
  const a = c.recursos, T = esc(c.tituloPagina), D = esc(c.descripcion);
  return `<!DOCTYPE html>
<html lang="es" data-escena="sobre" data-semilla="${esc(c.enlace)}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${esc(c.csp)}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${T}</title>
<meta name="description" content="${D}">
<meta name="robots" content="noindex, nofollow, noarchive, noimageindex">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#0b0908">
<meta name="format-detection" content="telephone=no,date=no,address=no">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CL">
<meta property="og:site_name" content="${esc(c.firma.remitente)}">
<meta property="og:title" content="${T}">
<meta property="og:description" content="${D}">
<meta property="og:url" content="${esc(c.url)}">
<meta property="og:image" content="${esc(c.portada)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.titulo)} ${esc(c.destinatario)}, ${esc(c.lineaComunidad)}, en letras doradas sobre un cielo con fuegos artificiales">
<meta name="twitter:card" content="summary_large_image">
${c.url.startsWith('http') ? `<link rel="canonical" href="${esc(c.url)}">\n` : ''}<link rel="icon" href="${a}/icono.svg" type="image/svg+xml">
<link rel="preload" href="${a}/fuentes/gilda-display-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${a}/fuentes/bodoni-moda-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="modulepreload" href="${a}/js/pintor.js"><link rel="modulepreload" href="${a}/js/cielo.js">
<link rel="stylesheet" href="${a}/tarjeta.css">
<script>${guionInicial}</script>
<script type="module" src="${a}/js/tarjeta.js"></script>
</head>
<body>
<div class="fondo" aria-hidden="true">
  <div class="noche"></div><div class="aurora"></div>
  <canvas id="cielo"></canvas><canvas id="ciudad"></canvas>
</div>

<div class="mandos">
  <button type="button" id="b-sonido" class="mando" aria-pressed="false">${icono.sonido}<span>Activar música</span></button>
  <button type="button" id="b-omitir" class="mando"><span>Omitir animación</span>${icono.omitir}</button>
</div>

<main>
  <section class="escena" id="e-sobre" aria-label="${esc(c.invitacion)}">
    <div class="sobre" id="sobre" aria-hidden="true">
      <div class="luz"></div>
      <svg class="s-dorso" viewBox="0 0 440 300"><rect x=".8" y=".8" width="438.400" height="298.400" rx="5"/></svg>
      <svg class="s-solapa-abierta" viewBox="0 0 440 180"><path d="M1 180L208 7q12-9 24 0L439 180z"/><path class="forro" d="M34 180L211 31q9-7 18 0L406 180z"/><path class="rayos" d="${[...Array(17)].map((_, i) => { const t = (i + 1) * Math.PI / 18; return `M${(220 - 34 * Math.cos(t)).toFixed(1)} ${(180 - 34 * Math.sin(t)).toFixed(1)}L${(220 - (i % 2 ? 72 : 96) * Math.cos(t)).toFixed(1)} ${(180 - (i % 2 ? 72 : 96) * Math.sin(t)).toFixed(1)}`; }).join('')}"/></svg>
      <div class="s-carta"><div><p>${esc(c.destinatario)}</p><strong>${esc(c.lineaComunidad)}</strong></div></div>
      <svg class="s-frente" viewBox="0 0 440 300"><path class="lado" d="M1 6L212 163q8 6 16 0L439 6V294q0 5-5 5H6q-5 0-5-5z"/><path class="pliegue" d="M3 297L203 150M437 297L237 150"/></svg>
      <svg class="s-solapa" viewBox="0 0 440 190"><path d="M1 1H439L232 178q-12 10-24 0z"/><path class="hilo" d="M24 9H416L229 167q-9 7-18 0z"/></svg>
      <span class="s-lugar" id="lugar-sello"></span>
    </div>
    <div class="invita">
      <p>${esc(c.invitacion)}</p>
      <button type="button" class="abrir" id="b-abrir">Abrir tarjeta</button>
    </div>
  </section>

  <div class="centro" aria-hidden="true">
    <div class="onda" id="onda"></div>
    ${disco()}
    <div class="cuenta" id="cuenta"></div>
  </div>
  <div class="fogonazo" id="fogonazo" aria-hidden="true"></div>

  <article id="saludo">
    <header class="portada" id="portada">
      <p class="anio" aria-hidden="true"><span id="anio">2027</span></p>
      <p class="frase" id="frase" aria-hidden="true"><span>¡Feliz Año Nuevo!</span></p>
    </header>
    <section class="carta" id="carta">
      <h1 class="rev" tabindex="-1" id="titulo">${esc(c.titulo)}</h1>
      <div class="rev adorno">${astro}</div>
      <div class="rev destino"><p>${esc(c.lineaComunidad)}</p>${c.encabezado ? `<p class="encabezado">${esc(c.encabezado)}</p>` : ''}</div>
      ${c.mensaje.map((p) => `<p class="rev">${esc(p)}</p>`).join('\n      ')}
      <p class="rev cierre">${esc(c.cierre)}</p>
    </section>
    <footer class="firma" id="firma">
      <p class="rev despedida">${esc(c.firma.despedida)}</p>
      <div class="rev firmantes"><p>${esc(c.firma.remitente)}</p></div>
      <div class="rev casa">${c.logo ? `<img src="${esc(c.logo)}" alt="" id="logo">` : astro}</div>
      <nav class="rev acciones" aria-label="Opciones de la tarjeta">
        <a class="accion" id="b-whatsapp" href="https://wa.me/?text=${encodeURIComponent(`${c.tituloPagina}\n${c.url}`)}" target="_blank" rel="noopener noreferrer">${icono.whats}<span>Compartir por WhatsApp</span></a>
        <button type="button" class="accion" id="b-copiar">${icono.enlace}<span>Copiar enlace</span></button>
        <button type="button" class="accion" id="b-repetir">${icono.otra}<span>Ver de nuevo</span></button>
      </nav>
    </footer>
  </article>
</main>
<canvas id="frente" aria-hidden="true"></canvas>
<div class="aviso" id="aviso" role="status" aria-live="polite"></div>
</body>
</html>
`;
}

export const pagina404 = (recursos, csp) => `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${esc(csp)}"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive, noimageindex"><title>Feliz Año Nuevo 2027</title><link rel="stylesheet" href="${recursos}/tarjeta.css"></head>
<body class="perdida"><main>${astro}<h1>¡Feliz Año Nuevo!</h1><p>Esta dirección no corresponde a ninguna tarjeta. Abre el enlace completo que recibiste de MyM Administradores.</p></main></body></html>
`;
