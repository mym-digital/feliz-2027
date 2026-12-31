/* Portada 1200×630 que WhatsApp muestra al compartir el enlace. */
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { fileURLToPath } from 'node:url';
import { azar, crearSprites, crearEstallido, pintarEstallido, crearCiudad, pintarCiudad } from '../src/js/pintor.js';

const f = (n) => fileURLToPath(new URL(`../src/fuentes/${n}-normal.woff2`, import.meta.url));
for (const [n, a] of [['gilda-display-latin-400', 'Gilda'], ['bodoni-moda-latin-600', 'Bodoni'], ['pinyon-script-latin-400', 'Pinyon']])
  if (!GlobalFonts.registerFromPath(f(n), a)) throw new Error(`No se pudo leer la tipografía ${n}`);
const sp = crearSprites(createCanvas);

export async function portada({ nombre, enlace, destinatario, rutaLogo }) {
  const W = 1200, H = 630, cv = createCanvas(W, H), c = cv.getContext('2d'), r = azar(enlace);
  c.fillStyle = '#0b0908'; c.fillRect(0, 0, W, H);
  let g = c.createRadialGradient(600, 270, 0, 600, 270, 720);
  g.addColorStop(0, '#241910'); g.addColorStop(1, 'rgba(11,9,8,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createLinearGradient(0, 330, 0, H);
  g.addColorStop(0, 'rgba(190,120,48,0)'); g.addColorStop(1, 'rgba(214,142,60,.62)'); c.fillStyle = g; c.fillRect(0, 330, W, 300);
  const cohetes = [[130, 150, 190, 'estrellas', 1.15], [1075, 140, 205, 'tiza', 1.05], [330, 60, 110, 'rayos', .75], [905, 330, 105, 'rayos', .8], [250, 370, 120, 'tiza', 1], [860, 55, 90, 'estrellas', 1]];
  for (const [x, y, R, t, s] of cohetes) pintarEstallido(c, crearEstallido(x, y, R, t, r), s, sp);
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 60; i++) { const s = 6 + r() ** 3 * 26; c.globalAlpha = .25 + r() * .6; c.drawImage(sp.halo, r() * W, r() * H, s, s); }
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  c.strokeStyle = 'rgba(230,194,122,.8)'; c.lineWidth = 2; c.strokeRect(17, 17, W - 34, H - 34);
  const ciudad = crearCiudad(W, 130, enlace), capa = createCanvas(W, 130);
  pintarCiudad(capa.getContext('2d'), ciudad, .8); c.drawImage(capa, 0, H - 130);
  /* velo para que el texto se lea incluso en miniatura */
  g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(11,9,8,.86)'); g.addColorStop(.6, 'rgba(11,9,8,.6)'); g.addColorStop(1, 'rgba(11,9,8,0)');
  c.save(); c.translate(600, 280); c.scale(470, 300); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();

  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 16; c.shadowOffsetY = 4;
  c.fillStyle = '#fbf3e1'; c.font = '94px Pinyon'; c.fillText('¡Feliz Año Nuevo!', 600, 158);
  g = c.createLinearGradient(300, 170, 900, 420);
  [['#a87431', 0], ['#fff0c4', .24], ['#d29f4e', .42], ['#9a6a2c', .54], ['#fff6da', .72], ['#d5a350', .86], ['#a87431', 1]].forEach(([k, p]) => g.addColorStop(p, k));
  c.fillStyle = g; c.font = '262px Bodoni'; c.fillText('2027', 600, 378);
  c.fillStyle = '#fbf3e1'; c.font = '31px Gilda'; c.fillText(destinatario, 600, 425);
  c.fillStyle = '#fbe7b5'; let px = 54;
  do c.font = `${px--}px Gilda`; while (c.measureText(nombre).width > 780 && px > 26);
  let y = 481;
  if (rutaLogo) try {
    const im = await loadImage(rutaLogo), k = Math.min(150 / im.width, 74 / im.height), w = im.width * k;
    c.shadowColor = 'transparent'; c.drawImage(im, 1150 - w, 36, w, im.height * k);
  } catch { console.warn(`  Aviso: el logotipo de "${nombre}" no se pudo dibujar en la portada.`); }
  c.fillText(nombre, 600, y);
  c.shadowColor = 'transparent';
  return cv.encode('jpeg', 86);
}
