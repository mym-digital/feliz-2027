/* Dibujo puro sobre un contexto 2D. Lo usan la tarjeta (navegador) y las
   portadas de WhatsApp (Node), para que ambas compartan la misma mano. */

export function azar(semilla) {
  let h = 2166136261;
  for (const c of String(semilla)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const TAU = Math.PI * 2;
const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a, b, v) => { const t = limitar((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/* Sprites prerrenderizados: el resplandor sale de aquí y no de shadowBlur. */
export function crearSprites(crear) {
  const halo = crear(128, 128), h = halo.getContext('2d');
  let g = h.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,244,212,1)'); g.addColorStop(.12, 'rgba(250,214,140,.62)');
  g.addColorStop(.42, 'rgba(212,160,74,.16)'); g.addColorStop(1, 'rgba(160,100,30,0)');
  h.fillStyle = g; h.fillRect(0, 0, 128, 128);

  /* brasa: el calor que queda en el aire, sin centro blanco */
  const brasa = crear(128, 128), b = brasa.getContext('2d');
  g = b.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(226,138,48,.62)'); g.addColorStop(.5, 'rgba(180,96,34,.26)'); g.addColorStop(1, 'rgba(120,50,20,0)');
  b.fillStyle = g; b.fillRect(0, 0, 128, 128);

  const astro = crear(64, 64), a = astro.getContext('2d');
  g = a.createRadialGradient(32, 32, 0, 32, 32, 20);
  g.addColorStop(0, 'rgba(255,226,160,.6)'); g.addColorStop(1, 'rgba(220,160,70,0)');
  a.fillStyle = g; a.fillRect(0, 0, 64, 64);
  a.fillStyle = '#fff3cd'; a.translate(32, 32); a.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 ? 3.6 : (i % 4 === 0 ? 30 : 12), t = i * TAU / 16;
    a.lineTo(Math.cos(t) * r, Math.sin(t) * r);
  }
  a.fill();
  return { halo, astro, brasa };
}

const DURA = { estrellas: 3.4, rayos: 2.8, tiza: 3.6, sauce: 5.2 };

export function crearEstallido(x, y, R, tipo, r = Math.random) {
  const p = [], giro = r() * TAU;
  if (tipo === 'estrellas') {
    [[.44, 14], [.74, 20], [1, 26]].forEach(([l, n], k) => {
      for (let i = 0; i < n; i++) {
        const t = giro + (i + k * .5) * TAU / n, m = l * (1 + (r() - .5) * .07);
        p.push([Math.cos(t) * m, Math.sin(t) * m, .1 + k * .035]);
      }
    });
  } else if (tipo === 'rayos') {
    for (let i = 0; i < 28; i++) {
      const t = giro + i * TAU / 28, m = i % 2 ? .66 : 1;
      p.push([Math.cos(t) * m, Math.sin(t) * m, i % 2 ? 0 : .09]);
    }
  } else {
    const n = tipo === 'sauce' ? 74 : 118;
    for (let i = 0; i < n; i++) {
      const z = r() * 2 - 1, t = r() * TAU, s = Math.sqrt(1 - z * z * .72) * (.86 + r() * .16);
      p.push([Math.cos(t) * s, Math.sin(t) * s, r() < .22 ? .07 : 0]);
    }
  }
  const trama = [r() * 3 + 2, 2, r() * 6 + 3, 3];
  return { x, y, R, tipo, p, trama, vida: DURA[tipo] };
}

/* e: estallido, t: segundos desde la explosión. Devuelve false al apagarse. */
export function pintarEstallido(c, e, t, sp, fuerza = 1) {
  if (t > e.vida) return false;
  const { x, y, R, tipo } = e, u = t / e.vida;
  const sauce = tipo === 'sauce';
  const f = 1 - Math.exp(-(sauce ? 2.1 : 3.6) * t);
  const cae = R * (sauce ? .085 : .035) * t * t;
  const brillo = (1 - suave(sauce ? .5 : .46, 1, u)) * fuerza;
  /* la cola alcanza a la punta: así se apaga desde el centro */
  const nace = { estrellas: .5, rayos: .4, tiza: .2, sauce: .1 }[tipo];
  const cola = nace * suave(0, .22, u) + (1 - nace) * suave(.34, 1.05, u);

  const destello = Math.exp(-t * 4.2) * fuerza;
  c.save();
  c.globalCompositeOperation = 'lighter';
  if (destello > .02) {
    c.globalAlpha = destello * .75;
    const s = R * 2.7; c.drawImage(sp.halo, x - s / 2, y - s / 2, s, s);
  }
  c.globalAlpha = brillo * .3;
  c.drawImage(sp.brasa, x - R * 1.15, y - R * 1.15 + cae * .5, R * 2.3, R * 2.3);

  const blanco = Math.exp(-t * 2.6);
  const col = `rgb(${246 + 9 * blanco | 0},${(204 + 40 * blanco - 52 * u) | 0},${(116 + 106 * blanco - 58 * u) | 0})`;
  c.strokeStyle = col; c.lineCap = 'round';
  if (tipo === 'tiza') c.setLineDash(e.trama);
  const K = 5, grosor = Math.max(.9, R * (tipo === 'rayos' ? .017 : tipo === 'tiza' ? .0125 : .0095));
  for (let k = 0; k < K; k++) {
    const a = cola + (1 - cola) * k / K, b = cola + (1 - cola) * (k + 1) / K;
    c.globalAlpha = brillo * (.16 + .84 * ((k + 1) / K) ** 1.6);
    /* los rayos son husos: gruesos al medio, finos en los extremos */
    c.lineWidth = grosor * (tipo === 'rayos' ? .45 + Math.sin((k + .7) / K * Math.PI) * .8 : .5 + .5 * (k + 1) / K);
    c.beginPath();
    for (const [dx, dy] of e.p) {
      c.moveTo(x + dx * R * f * a, y + dy * R * f * a + cae * a * a);
      c.lineTo(x + dx * R * f * b, y + dy * R * f * b + cae * b * b);
    }
    c.stroke();
  }
  c.setLineDash([]);
  for (let i = 0; i < e.p.length; i++) {
    const [dx, dy, l] = e.p[i]; if (!l) continue;
    c.globalAlpha = brillo * (.72 + .28 * Math.sin(t * 13 + i * 2.4));
    const s = R * l * (.65 + .35 * f) * 1.7;
    c.drawImage(sp.astro, x + dx * R * f - s / 2, y + dy * R * f + cae - s / 2, s, s);
  }
  if (tipo === 'rayos') {
    c.globalAlpha = brillo; const s = R * .72 * (1 - u * .4);
    c.drawImage(sp.astro, x - s / 2, y - s / 2, s, s);
  }
  c.restore();
  return true;
}

/* La ciudad: cada comunidad recibe su propia silueta a partir de su nombre. */
export function crearCiudad(ancho, alto, semilla) {
  const r = azar(semilla), filas = [], ventanas = [];
  const esc = Math.max(.8, Math.min(1.5, alto / 190));
  for (const frente of [false, true]) {
    let x = -r() * 26;
    const fila = [];
    while (x < ancho) {
      const cols = 3 + (r() * 4 | 0), paso = (frente ? 11 : 8.5) * esc, w = cols * paso + 9 * esc;
      const alza = frente ? .24 + r() * .36 : .5 + r() * .44;
      const h = alto * alza, y = alto - h;
      fila.push({ x, y, w, h, remate: r() * 4 | 0, m: r() });
      const pv = (frente ? 14 : 11) * esc, vw = paso * .5, vh = pv * .5;
      for (let fy = y + 10 * esc; fy < alto - vh; fy += pv)
        for (let i = 0; i < cols; i++) {
          if (r() < .1) continue;
          ventanas.push({ x: x + 5.5 * esc + i * paso + (paso - vw) / 2, y: fy, w: vw, h: vh,
            u: r(), tono: r(), frente });
        }
      x += w + (r() < .3 ? r() * 14 * esc : -1);
    }
    filas.push(fila);
  }
  return { ancho, alto, esc, filas, ventanas };
}
export function pintarCiudad(c, ciudad, luz) {
  const { alto, esc, filas, ventanas } = ciudad;
  c.clearRect(0, 0, ciudad.ancho, alto);
  filas.forEach((fila, k) => {
    for (const b of fila) {
      const g = c.createLinearGradient(0, b.y, 0, alto);
      g.addColorStop(0, k ? '#15100c' : '#241a11'); g.addColorStop(1, '#080605');
      c.fillStyle = g;
      c.fillRect(b.x, b.y, b.w, b.h + 1);
      const cx = b.x + b.w * (.3 + b.m * .4);
      if (b.remate === 0) { c.fillRect(cx - 7 * esc, b.y - 6 * esc, 14 * esc, 7 * esc); }
      if (b.remate === 1) { c.fillRect(b.x + b.w * .16, b.y - 9 * esc, b.w * .68, 10 * esc); }
      if (b.remate === 2) { c.fillRect(cx, b.y - 17 * esc, 1.2 * esc, 18 * esc); }
      c.fillStyle = `rgba(233,196,120,${k ? .5 : .28})`;
      c.fillRect(b.x, b.y, b.w, .8);
    }
    for (const v of ventanas) if (v.frente === !!k) pintarVentana(c, v, v.u < luz);
  });
}
export function pintarVentana(c, v, on) {
  if (!on) { c.fillStyle = 'rgba(255,225,170,.045)'; c.fillRect(v.x, v.y, v.w, v.h); return; }
  const a = (v.frente ? .92 : .6) * (.6 + v.tono * .4);
  c.fillStyle = `rgba(240,180,86,${a * .16})`;
  c.fillRect(v.x - 1.6, v.y - 1.6, v.w + 3.2, v.h + 3.2);
  c.fillStyle = v.tono > .75 ? `rgba(255,236,196,${a})` : `rgba(243,192,104,${a})`;
  c.fillRect(v.x, v.y, v.w, v.h);
}
