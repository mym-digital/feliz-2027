/* El cielo vivo: motas, cohetes, confeti y la ciudad. */
import { azar, crearSprites, crearEstallido, pintarEstallido, crearCiudad, pintarCiudad, pintarVentana } from './pintor.js';

const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const al = (a, b) => a + Math.random() * (b - a);
const $ = (id) => document.getElementById(id);

export class Cielo {
  constructor(semilla, quieto) {
    this.semilla = semilla; this.quieto = quieto;
    this.cv = $('cielo'); this.c = this.cv.getContext('2d');
    this.fr = $('frente'); this.f = this.fr.getContext('2d');
    this.cd = $('ciudad'); this.d = this.cd.getContext('2d');
    this.sp = crearSprites(lienzo);
    this.shells = []; this.confeti = []; this.motas = [];
    this.luz = .1; this.luzMeta = .1; this.fuerza = 1; this.meta = 1;
    this.t = 0; this.px = this.py = this.mx = this.my = 0; this.tope = 2; this.lento = 0;
    this.medir();
    let w = innerWidth, h = innerHeight;
    addEventListener('resize', () => {
      /* las barras del navegador móvil cambian el alto al desplazarse: se ignora */
      if (innerWidth === w && Math.abs(innerHeight - h) < 140) return;
      w = innerWidth; h = innerHeight; this.medir(); if (this.quieto) this.fija();
    });
    if (!quieto && matchMedia('(hover:hover)').matches)
      addEventListener('pointermove', (e) => { this.mx = e.clientX / this.w - .5; this.my = e.clientY / this.h - .5; }, { passive: true });
  }
  medir() {
    this.w = this.cv.clientWidth; this.h = this.cv.clientHeight;
    this.k = Math.min(devicePixelRatio || 1, this.tope);
    this.cv.width = this.w * this.k; this.cv.height = this.h * this.k;
    if (this.confeti.length) this.medirFrente();
    const cw = this.cd.clientWidth, ch = this.cd.clientHeight, dk = Math.min(devicePixelRatio || 1, 2);
    this.cd.width = cw * dk; this.cd.height = ch * dk; this.d.setTransform(dk, 0, 0, dk, 0, 0);
    this.ciudad = crearCiudad(cw, ch, this.semilla);
    pintarCiudad(this.d, this.ciudad, this.luz);
    this.pendientes = this.ciudad.ventanas.filter((v) => v.u >= this.luz).sort((a, b) => a.u - b.u);
    const n = Math.min(78, Math.round(this.w * this.h / 7600));
    const r = azar('motas');
    this.motas = Array.from({ length: n }, () => {
      const z = r() ** 1.8;
      return { x: r(), y: r(), z, s: 5 + z * 20, v: .006 + z * .017, f: r() * 6.28, b: .8 + r() * 1.6 };
    });
  }
  medirFrente() { const k = Math.min(this.k, 1.5); this.kf = k; this.fr.width = this.w * k; this.fr.height = this.h * k; }

  /* Enciende la ciudad hasta la proporción dada */
  encender(meta, prisa = .3) { this.luzMeta = meta; this.prisa = prisa; }
  apagar(luz = .1) { this.luz = this.luzMeta = luz; this.shells = []; this.confeti = []; this.fr.style.display = 'none'; this.medir(); }

  lanzar(x, y, r, tipo, vuelo = 1.1) {
    const m = Math.min(this.w, this.h * .8);
    this.shells.push({ e: crearEstallido(x * this.w, y * this.h, r * m, tipo), t: -vuelo, vuelo, dx: al(-.05, .05) * this.w });
  }
  lluvia() {
    this.fr.style.display = 'block'; this.medirFrente();
    const col = ['#f3d692', '#d2a04e', '#fff4d6', '#c58f3f', '#fbe7b5', '#7d2032'];
    const n = this.w < 700 ? 80 : 140;
    for (let i = 0; i < n; i++) this.confeti.push({
      x: Math.random() * this.w, y: al(-.9, -.03) * this.h, z: al(.6, 1.3), c: col[Math.random() * col.length | 0],
      v: al(70, 125), a: al(0, 6.3), g: al(-2.4, 2.4), p: al(0, 6.3), w: al(4, 8), h: al(9, 15), tira: Math.random() < .16,
    });
  }
  /* Un cuadro sereno para quien prefiere menos movimiento */
  fija() {
    this.shells = []; this.pintar(0);
    const m = Math.min(this.w, this.h * .8), r = azar('fija');
    this.c.setTransform(this.k, 0, 0, this.k, 0, 0);
    for (const [x, y, R, tp, t] of [[.2, .14, .3, 'estrellas', 1.1], [.82, .2, .34, 'tiza', 1], [.55, .08, .18, 'rayos', .8]])
      pintarEstallido(this.c, crearEstallido(x * this.w, y * this.h, R * m, tp, r), t, this.sp, this.meta);
  }
  paso(dt) {
    this.t += dt;
    this.fuerza += (this.meta - this.fuerza) * Math.min(1, dt * 1.4);
    this.px += (this.mx - this.px) * Math.min(1, dt * 2.5); this.py += (this.my - this.py) * Math.min(1, dt * 2.5);
    if (this.luz < this.luzMeta) {
      this.luz = Math.min(this.luzMeta, this.luz + dt * this.prisa);
      while (this.pendientes.length && this.pendientes[0].u < this.luz) pintarVentana(this.d, this.pendientes.shift(), true);
    }
    /* si el teléfono no sostiene el ritmo, se baja la resolución una vez por nivel */
    this.lento = this.lento * .97 + dt * .03;
    if (this.lento > .03 && this.t > 2 && this.tope > 1) { this.tope = this.tope > 1.5 ? 1.5 : 1; this.lento = 0; this.k = Math.min(devicePixelRatio || 1, this.tope); this.cv.width = this.w * this.k; this.cv.height = this.h * this.k; }
    this.pintar(dt);
    if (this.confeti.length) this.pintarConfeti(dt);
  }
  pintar(dt) {
    const { c, w, h, k, sp } = this;
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, w, h);
    c.globalCompositeOperation = 'lighter';
    const rueda = scrollY / h;
    for (const m of this.motas) {
      m.y -= m.v * dt; if (m.y < -.05) { m.y = 1.05; m.x = Math.random(); }
      const x = (m.x + Math.sin(this.t * .35 + m.f) * .018 - this.px * .05 * (m.z + .2)) * w;
      const y = ((((m.y - rueda * .16 * (m.z + .25) - this.py * .05 * (m.z + .2)) % 1.1) + 1.1) % 1.1 - .05) * h;
      const fulgor = .5 + .5 * Math.sin(this.t * m.b + m.f);
      c.globalAlpha = (.24 + .6 * fulgor * fulgor) * (1 - m.z * .5) * (.5 + .5 * this.fuerza);
      c.drawImage(sp.halo, x - m.s / 2, y - m.s / 2, m.s, m.s);
    }
    this.shells = this.shells.filter((s) => {
      s.t += dt;
      if (s.t >= 0) return pintarEstallido(c, s.e, s.t, sp, this.fuerza);
      const u = 1 + s.t / s.vuelo, pos = (q) => { const z = 1 - (1 - q) ** 2; return [s.e.x + s.dx * (1 - q), h * .9 + (s.e.y - h * .9) * z]; };
      const [x, y] = pos(u);
      c.lineCap = 'round'; c.strokeStyle = '#f0c980'; c.lineWidth = 1.6;
      for (let i = 0; i < 5; i++) {
        const a = pos(Math.max(0, u - i * .035)), b = pos(Math.max(0, u - (i + 1) * .035));
        c.globalAlpha = this.fuerza * (.75 - i * .14) * (1 - u * .35);
        c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke();
      }
      c.globalAlpha = this.fuerza * .9; c.drawImage(sp.halo, x - 8, y - 8, 16, 16);
      return true;
    });
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  pintarConfeti(dt) {
    const c = this.f, { w, h, kf: k } = this;
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, w, h);
    this.confeti = this.confeti.filter((q) => {
      q.y += q.v * q.z * dt; q.a += q.g * dt; q.p += dt * 3.4;
      if (q.y > h + 30) return false;
      const x = q.x + Math.sin(q.p * .55) * 20 * q.z, giro = Math.cos(q.p);
      const ca = Math.cos(q.a) * q.z, sa = Math.sin(q.a) * q.z;
      c.setTransform(k * ca, k * sa, -k * sa * giro, k * ca * giro, k * x, k * q.y);
      c.globalAlpha = .55 + .45 * Math.abs(giro); c.fillStyle = q.c;
      if (q.tira) { c.beginPath(); c.arc(0, 0, 9, .3, 2.6); c.strokeStyle = q.c; c.lineWidth = 2; c.stroke(); }
      else c.fillRect(-q.w / 2, -q.h / 2, q.w, q.h);
      return true;
    });
    if (!this.confeti.length) this.fr.style.display = 'none';
  }
}
