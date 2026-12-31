/* Genera la carpeta "sitio" a partir de comunidades.config.mjs */
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rm, writeFile, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { sitio, general, comunidades } from '../comunidades.config.mjs';
import { pagina, pagina404, guionInicial } from '../src/plantilla.mjs';
import { portada } from './portada.mjs';

const R = fileURLToPath(new URL('..', import.meta.url)), SAL = path.join(R, 'sitio'), SRC = path.join(R, 'src');
const falla = (m) => { console.error(`\n✗ Revisa comunidades.config.mjs: ${m}\n`); process.exit(1); };

/* 1. Revisar la configuración */
if (!comunidades?.length) falla('la lista de comunidades está vacía.');
const vistos = new Set();
for (const c of comunidades) {
  if (!c.nombre?.trim()) falla(`falta el nombre de la comunidad con enlace "${c.enlace}".`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.enlace ?? '')) falla(`el enlace de "${c.nombre}" es "${c.enlace}". Usa solo minúsculas, números y guiones, sin espacios ni tildes.`);
  if (['recursos', 'portadas', 'logos'].includes(c.enlace)) falla(`el enlace "${c.enlace}" está reservado; elige otro.`);
  if (vistos.has(c.enlace)) falla(`el enlace "${c.enlace}" está repetido.`);
  vistos.add(c.enlace);
}
const base = (process.env.SITE_URL || sitio || '').trim().replace(/\/+$/, '');
if (base && !/^https:\/\/[^\s/]+/.test(base) && !/^http:\/\/localhost/.test(base)) falla(`la dirección del sitio debe empezar con https:// (dice "${base}").`);
if (!base) console.warn('Aviso: sin dirección del sitio, WhatsApp no podrá mostrar la portada. Completa "sitio" en la configuración si vas a subir la carpeta a mano.\n');

/* 2. Recursos comunes, en una carpeta con huella para que el caché nunca muestre una versión vieja */
const huella = createHash('sha256');
for (const f of (await readdir(SRC, { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name)).sort()) huella.update(await readFile(f));
const v = huella.digest('hex').slice(0, 10);
await rm(SAL, { recursive: true, force: true });
await mkdir(path.join(SAL, 'portadas'), { recursive: true });
await cp(SRC, path.join(SAL, 'recursos', v), { recursive: true, filter: (f) => !f.endsWith('plantilla.mjs') });

const sha = createHash('sha256').update(guionInicial).digest('base64');
const csp = `default-src 'none'; script-src 'self' 'sha256-${sha}'; style-src 'self'; img-src 'self' data:; font-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'`;

/* 3. Una página y una portada por comunidad */
const filas = [];
for (const c of comunidades) {
  let logo = '', rutaLogo = '';
  if (c.logo) {
    rutaLogo = path.join(R, 'logos', path.basename(c.logo));
    if (existsSync(rutaLogo)) {
      await cp(rutaLogo, path.join(SAL, 'logos', path.basename(c.logo)));
      logo = `../logos/${encodeURIComponent(path.basename(c.logo))}`;
    } else { console.warn(`  Aviso: no existe logos/${c.logo}; "${c.nombre}" se publica sin logotipo.`); rutaLogo = ''; }
  }
  const lineaComunidad = c.comunidad ?? `${general.prefijoComunidad} ${c.nombre}`;
  const jpg = await portada({ ...c, destinatario: c.destinatario ?? general.destinatario, rutaLogo });
  const nombreJpg = `${c.enlace}-${createHash('sha256').update(jpg).digest('hex').slice(0, 8)}.jpg`;
  await writeFile(path.join(SAL, 'portadas', nombreJpg), jpg);
  const datos = {
    ...general, ...c, firma: { ...general.firma, ...c.firma }, logo, csp,
    rotulo: c.rotulo ?? c.nombre, lineaComunidad, descripcion: (c.descripcion ?? general.descripcion).replaceAll('{comunidad}', lineaComunidad),
    tituloPagina: `${general.titulo} | ${c.nombre}`,
    url: `${base || '..'}/${c.enlace}/`, portada: `${base || '..'}/portadas/${nombreJpg}`, recursos: `../recursos/${v}`,
  };
  await mkdir(path.join(SAL, c.enlace), { recursive: true });
  await writeFile(path.join(SAL, c.enlace, 'index.html'), pagina(datos));
  filas.push(`| ${c.nombre} | ${base}/${c.enlace}/ |`);
  console.log(`  ✓ ${c.nombre.padEnd(22)} /${c.enlace}/  (portada ${Math.round(jpg.length / 1024)} KB)`);
}

/* 4. Página de cortesía en la raíz y ante enlaces mal copiados. No lista a las demás comunidades. */
const raizWeb = base ? new URL(base).pathname.replace(/\/$/, '') : '';
await writeFile(path.join(SAL, 'index.html'), pagina404(`recursos/${v}`, csp));
await writeFile(path.join(SAL, '404.html'), pagina404(`${raizWeb}/recursos/${v}`, csp));
await writeFile(path.join(SAL, '.nojekyll'), '');
await writeFile(path.join(SAL, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Robots-Tag: noindex, nofollow, noarchive, noimageindex
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=31536000
/recursos/*
  Cache-Control: public, max-age=31536000, immutable
`);

/* 5. Lista de enlaces lista para repartir */
const lista = `# Enlaces de cada comunidad\n\n| Comunidad | Enlace |\n|---|---|\n${filas.join('\n')}\n`;
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, lista);
else if (base) await writeFile(path.join(R, 'ENLACES.md'), lista);
console.log(`\n${comunidades.length} tarjetas listas en la carpeta "sitio".`);
