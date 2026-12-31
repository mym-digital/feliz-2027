/* La coreografía: sobre → reloj → celebración → mensaje → firma. */
import { Cielo } from './cielo.js';

const $ = (id) => document.getElementById(id);
const raiz = document.documentElement;
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cielo = new Cielo(raiz.dataset.semilla, quieto);
const disco = $('disco'), revs = [...document.querySelectorAll('.rev')];

/* ── Reloj propio: se detiene si la pestaña se oculta y se cancela de una vez ── */
let tareas = [], animaciones = [], ultimo = 0;
const espera = (ms) => anima(ms, () => {});
const anima = (ms, fn, curva = (x) => x) => new Promise((ok) => tareas.push({ t: 0, ms, fn, curva, ok }));
const sale = (x) => 1 - (1 - x) ** 4;
const entraSale = (x) => (x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
function cuadro(ts) {
  requestAnimationFrame(cuadro);
  const dt = Math.min(60, ts - (ultimo || ts)); ultimo = ts;
  for (const k of tareas.slice()) {
    if (!tareas.includes(k)) continue;
    k.t += dt; const u = Math.min(1, k.t / k.ms); k.fn(k.curva(u));
    if (u === 1) { tareas = tareas.filter((x) => x !== k); k.ok(); }
  }
  if (!quieto) cielo.paso(dt / 1000);
}
const mueve = (el, cuadros, ms, op = {}) => {
  const a = el.animate(cuadros, { duration: ms, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both', ...op });
  animaciones.push(a); return a;
};
function detener() { tareas = []; animaciones.forEach((a) => a.cancel()); animaciones = []; }
const escena = (n) => { raiz.dataset.escena = n; raiz.classList.toggle('quieta', !['mensaje', 'final'].includes(n)); };

/* ── El disco: nace como sello de lacre y crece hasta ser reloj ── */
let pose = { x: 0, y: 0, s: 1 };
const ponDisco = (p) => { pose = p; disco.style.transform = `translate(${p.x}px,${p.y}px) scale(${p.s})`; };
const mezcla = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, s: a.s + (b.s - a.s) * u });
function poseSello() {
  const l = $('lugar-sello').getBoundingClientRect(), c = document.querySelector('.centro').getBoundingClientRect();
  return { x: l.left + l.width / 2 - c.left, y: l.top + l.height / 2 - c.top, s: l.width / $('onda').offsetWidth };
}
/* la onda es un div del mismo tamaño que el disco: se mide ella, no el SVG */
function colocarSello() { if (raiz.dataset.escena === 'sobre' && !abierta) { ponDisco(poseSello()); disco.style.visibility = 'visible'; } }
const hora = (seg) => {
  $('m-hora').style.transform = `rotate(${seg / 120}deg)`;
  $('m-minuto').style.transform = `rotate(${(seg / 10) % 360}deg)`;
};
const segundero = (s) => { $('m-segundo').style.transform = `rotate(${s * 6}deg)`; };

/* ── Desplazamiento guiado: cede en cuanto la persona toma el control ── */
let guiado = true;
const soltar = () => { guiado = false; };
['wheel', 'touchmove', 'keydown'].forEach((e) => addEventListener(e, soltar, { passive: true }));
function llevar(y, ms) {
  const y0 = scrollY; y = Math.max(0, Math.min(y, raiz.scrollHeight - innerHeight));
  return anima(ms, (u) => { if (guiado) scrollTo(0, y0 + (y - y0) * u); }, entraSale);
}

/* ── Escenas ── */
let abierta = false;
async function abrir() {
  if (abierta) return; abierta = true;
  if (quieto) return sinMovimiento();
  guiado = true;
  const sobre = $('sobre'), q = (s) => sobre.querySelector(s);
  mueve(document.querySelector('.invita'), { opacity: [1, 0], transform: ['none', 'translateY(14px)'] }, 420, { easing: 'ease-in' });
  $('b-abrir').disabled = true;
  /* se rompe el lacre */
  const p0 = pose;
  await anima(170, (u) => ponDisco({ ...p0, s: p0.s * (1 - .07 * u) }), sale);
  const arriba = { x: p0.x, y: p0.y - sobre.clientHeight * .754, s: p0.s * 1.14 };
  const vuelo = anima(1500, (u) => ponDisco(mezcla(p0, arriba, u)), entraSale);
  mueve(q('.luz'), { opacity: [0, 1], transform: ['scale(.4)', 'scale(1)'] }, 1900, { delay: 420 });
  await espera(260);
  /* la solapa gira en dos mitades: frente y forro */
  const s1 = q('.s-solapa'), s2 = q('.s-solapa-abierta');
  await mueve(s1, { transform: ['perspective(1000px) rotateX(0)', 'perspective(1000px) rotateX(90deg)'] }, 420, { easing: 'cubic-bezier(.6,0,.9,.6)' }).finished;
  s1.style.visibility = 'hidden'; s2.style.visibility = q('.s-carta').style.visibility = 'visible';
  mueve(s2, { transform: ['perspective(1000px) rotateX(-90deg)', 'perspective(1000px) rotateX(0)'] }, 620, { easing: 'cubic-bezier(.15,.6,.3,1)' });
  await espera(300);
  mueve(q('.s-carta'), { transform: ['none', 'translateY(-57%)'] }, 1500);
  mueve(sobre, { transform: ['none', 'translateY(30%)'] }, 1500);
  await vuelo;
  await espera(2300);
  /* el sobre se hunde y el sello crece hasta ser reloj */
  mueve(sobre, { transform: ['translateY(30%)', 'translateY(72%) scale(.86)'], opacity: [1, 0] }, 1100, { easing: 'cubic-bezier(.5,0,.8,.4)' });
  hora(36540); segundero(55); $('m-segundo').style.opacity = 0;
  await espera(350);
  const crece = anima(1500, (u) => ponDisco(mezcla(arriba, { x: 0, y: 0, s: 1 }, u)), entraSale);
  mueve($('cara-sello'), { opacity: [1, 0] }, 700, { delay: 520, easing: 'ease-in-out' });
  mueve($('cara-reloj'), { opacity: [0, 1] }, 600, { delay: 380, easing: 'ease-in-out' });
  await espera(800); const manecillas = anima(4000, (u) => hora(36540 + (43195 - 36540) * u), entraSale);
  await crece; escena('reloj');
  await manecillas; await contar();
}
async function contar() {
  mueve($('m-segundo'), { opacity: [0, 1] }, 400);
  $('m-segundo').style.opacity = 1;
  const c = $('cuenta');
  for (let n = 5; n > 0; n--) {
    c.textContent = n;
    mueve(c, [{ opacity: 0, transform: 'scale(1.55)', filter: 'blur(9px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)', offset: .34 }, { opacity: 1, transform: 'none', filter: 'blur(0)', offset: .78, easing: 'ease-in' }, { opacity: 0, transform: 'scale(.86)', filter: 'blur(4px)' }], 1000);
    mueve($('onda'), { opacity: [.75, 0], transform: ['scale(.98)', 'scale(1.16)'] }, 900);
    await espera(850);
    const s = 60 - n;
    await anima(150, (u) => { segundero(s + u); hora(43140 + s + u); }, sale);
  }
  await celebrar();
}
function mostrarAnio() {
  mueve($('anio'), [{ clipPath: 'inset(-10% 100% -10% -5%)', transform: 'scale(1.12)' }, { clipPath: 'inset(-10% -5% -10% -5%)', transform: 'none' }], 2300, { easing: 'cubic-bezier(.3,.1,.1,1)' });
  mueve($('frase'), [{ clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -5% -20% 0)' }], 2300, { delay: 1350, easing: 'cubic-bezier(.45,.1,.3,1)' });
}
async function celebrar() {
  scrollTo(0, 0); escena('celebracion'); mostrarAnio();
  mueve($('fogonazo'), [{ opacity: 0 }, { opacity: .8, offset: .13 }, { opacity: 0 }], 1700, { easing: 'ease-out' });
  mueve($('onda'), { opacity: [1, 0], transform: ['scale(1)', 'scale(3.4)'] }, 1900);
  mueve(disco, { opacity: [1, 0], transform: ['scale(1)', 'scale(1.9)'] }, 1000);
  cielo.encender(1, .28); cielo.lluvia();
  const c = innerWidth < 700;
  /* x, y, radio, tipo, espera hasta el siguiente */
  for (const [x, y, r, tipo, ms] of [
    [.5, .4, c ? .62 : .5, 'tiza', 420, 0], [.17, .2, .34, 'estrellas', 380], [.84, .15, .32, 'rayos', 620], [.5, .1, .3, 'estrellas', 700],
    [.86, .33, .3, 'tiza', 520], [.12, .4, .24, 'rayos', 640], [.68, .16, .42, 'sauce', 800], [.26, .13, .38, 'tiza', 700],
    [.85, .24, .32, 'estrellas', 700], [.45, .09, .24, 'rayos', 900]]) {
    cielo.lanzar(x, y, r, tipo, cielo.shells.length ? .95 : .01);
    await espera(ms);
  }
  await espera(700);
  await mensaje();
}
async function mensaje() {
  cielo.meta = .3; escena('mensaje');
  await espera(60);
  const cima = (el) => el.getBoundingClientRect().top + scrollY;
  const viaje = llevar(cima($('carta')) - 6, 2600);
  await espera(1300); revs[0].classList.add('on');
  await viaje;
  vigilar();
  for (const el of revs.slice(1)) {
    if (el.classList.contains('despedida')) {
      const f = llevar(cima($('firma')), 2600); await espera(900); amanecerFinal(); await espera(700); el.classList.add('on'); await f; await espera(500); continue;
    }
    const caja = el.getBoundingClientRect(), enFirma = !!el.closest('.firma');
    let ritmo = enFirma ? 1000 : 1500;
    if (!enFirma && caja.bottom > innerHeight - 40) {
      /* pantalla chica: avanzar al paso de la lectura */
      const previo = revs[revs.indexOf(el) - 1];
      if (guiado) await espera(Math.min(9500, previo.textContent.split(/\s+/).length * 250));
      llevar(cima(el) - Math.max(80, (innerHeight - caja.height) * .42), 1700); ritmo = 900;
      await espera(700);
    }
    if (el.classList.contains('acciones')) llevar(raiz.scrollHeight, 1500);
    el.classList.add('on');
    await espera(el.classList.contains('cierre') && guiado ? 4200 : ritmo);
  }
  raiz.dataset.completa = '';
}
/* Si alguien se adelanta con el dedo, el texto que alcanza ya está ahí. */
let ojo;
function vigilar() {
  ojo?.disconnect();
  if (!('IntersectionObserver' in window)) return revs.forEach((e) => e.classList.add('on'));
  ojo = new IntersectionObserver((v) => v.forEach((e) => {
    if (e.isIntersecting && !guiado) { e.target.classList.add('on'); if (e.target.closest('.firma')) amanecerFinal(); }
  }), { threshold: .12 });
  revs.forEach((e) => ojo.observe(e));
  const alDesplazar = () => { if (!guiado) { vigilar(); removeEventListener('scroll', alDesplazar); } };
  if (guiado) addEventListener('scroll', alDesplazar, { passive: true });
}
let amanecio = false;
async function amanecerFinal() {
  if (amanecio) return; amanecio = true;
  escena('final'); cielo.meta = .8; cielo.encender(1, .5);
  if (quieto) return cielo.fija();
  const firma = $('firma');
  /* la gran salva, luego un pulso lento, y al final solo la noche */
  const salva = [[.2, .2, .34, 'sauce', 500], [.82, .16, .34, 'estrellas', 700], [.5, .12, .42, 'tiza', 900], [.08, .34, .26, 'rayos', 500], [.93, .36, .28, 'tiza', 900], [.72, .2, .44, 'sauce', 1100], [.3, .13, .32, 'estrellas', 1000], [.55, .1, .3, 'rayos', 1300]];
  for (let i = 0; i < 34; i++) {
    const [x, y, r, tipo, ms] = salva[i % salva.length];
    const visible = firma.getBoundingClientRect().top < innerHeight * .7;
    /* mientras se relee el mensaje, el cielo guarda silencio */
    if (raiz.dataset.escena !== (visible ? 'final' : 'mensaje')) { escena(visible ? 'final' : 'mensaje'); cielo.meta = visible ? .8 : .25; }
    if (visible) cielo.lanzar(x + Math.random() * .08 - .04, y, r * (i < 8 ? 1 : .8), tipo);
    await espera(i < 8 ? ms : 2900);
  }
}

/* ── Mostrar todo de inmediato ── */
function completar() {
  detener(); limpiarSobre(); abierta = true; ojo?.disconnect();
  $('cuenta').textContent = ''; cielo.fr.style.display = 'none'; cielo.confeti = []; cielo.shells = [];
  revs.forEach((e) => e.classList.add('on', 'ya'));
  raiz.dataset.completa = ''; escena('mensaje'); cielo.meta = .25; cielo.encender(1, 1);
}
function omitir() {
  const yaLeyendo = ['mensaje', 'final'].includes(raiz.dataset.escena);
  completar(); amanecio = false; guiado = false;
  if (!yaLeyendo) scrollTo(0, $('carta').getBoundingClientRect().top + scrollY - 6);
  $('titulo').focus({ preventScroll: true });
  cielo.fuerza = cielo.meta;
  const o = new IntersectionObserver((v) => { if (v.some((e) => e.isIntersecting)) { o.disconnect(); amanecerFinal(); } }, { threshold: .3 });
  o.observe($('firma')); ojo = o;
  if (quieto) cielo.fija();
}
function sinMovimiento() {
  completar(); scrollTo(0, 0); cielo.fija();
  mueve($('saludo'), { opacity: [0, 1] }, 900, { easing: 'ease' });
  $('titulo').focus({ preventScroll: true });
}
function limpiarSobre() { $('sobre').querySelectorAll('[style]').forEach((e) => e.removeAttribute('style')); $('b-abrir').disabled = false; }
async function repetir() {
  detener(); ojo?.disconnect(); limpiarSobre(); amanecio = false; abierta = false; guiado = true;
  delete raiz.dataset.completa; revs.forEach((e) => e.classList.remove('on', 'ya'));
  $('cuenta').textContent = ''; $('m-segundo').style.opacity = 0;
  scrollTo(0, 0); escena('sobre'); cielo.meta = 1; cielo.apagar(); if (quieto) cielo.pintar(0);
  colocarSello(); mueve(document.querySelector('.escena'), { opacity: [0, 1] }, 900); mueve(disco, { opacity: [0, 1] }, 900);
  if (quieto) return $('b-abrir').focus();
  await espera(1100); abrir();
}

/* ── Música: solo si la persona la pide; el archivo se descarga en ese momento ── */
let musica, sonando = false;
const pintaSonido = () => { $('b-sonido').setAttribute('aria-pressed', sonando); $('b-sonido').querySelector('span').textContent = sonando ? 'Silenciar' : 'Activar música'; };
async function sonido() {
  if (!musica) { musica = new Audio(new URL('../audio/melodia.mp3', import.meta.url)); musica.loop = true; musica.addEventListener('error', () => { sonando = false; pintaSonido(); avisar('No se pudo cargar la música. La tarjeta sigue igual sin ella.'); musica = null; }); }
  sonando = !sonando; pintaSonido();
  if (!sonando) return musica.pause();
  try { await musica.play(); } catch { sonando = false; pintaSonido(); }
}
document.addEventListener('visibilitychange', () => { if (!musica || !sonando) return; document.hidden ? musica.pause() : musica.play().catch(() => { sonando = false; pintaSonido(); }); });

/* ── Compartir ── */
const enlace = document.querySelector('link[rel=canonical]')?.href || location.href.split(/[?#]/)[0];
$('b-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`${document.title}\n${enlace}`)}`;
let borra;
function avisar(t, ms = 3200) { $('aviso').textContent = t; $('aviso').classList.add('on'); clearTimeout(borra); borra = setTimeout(() => $('aviso').classList.remove('on'), ms); }
async function copiar() {
  let ok = false;
  try { await navigator.clipboard.writeText(enlace); ok = true; } catch {
    const t = document.createElement('textarea'); t.value = enlace; t.readOnly = true; t.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
    document.body.append(t); t.select(); t.setSelectionRange(0, 9999);
    try { ok = document.execCommand('copy'); } catch { /* se muestra el enlace */ } t.remove();
  }
  ok ? avisar('Enlace copiado') : avisar(`Copia este enlace: ${enlace}`, 12000);
}

$('b-abrir').addEventListener('click', abrir);
$('sobre').addEventListener('click', abrir);
$('b-omitir').addEventListener('click', omitir);
$('b-repetir').addEventListener('click', repetir);
$('b-sonido').addEventListener('click', sonido);
$('b-copiar').addEventListener('click', copiar);
$('logo')?.addEventListener('error', (e) => e.target.remove());
if ($('logo')?.complete && !$('logo').naturalWidth) $('logo').remove();

history.scrollRestoration = 'manual';
escena('sobre'); colocarSello(); document.fonts?.ready.then(colocarSello);
addEventListener('resize', colocarSello);
if (quieto) cielo.pintar(0);
requestAnimationFrame(cuadro);
window.tarjetaLista = true;
