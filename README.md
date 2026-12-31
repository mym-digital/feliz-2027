# Tarjeta virtual · Feliz Año Nuevo 2027

Saludo de MyM Administradores al Comité de Administración de cada edificio. Una sola plantilla, un enlace propio por comunidad. Sitio estático: sin base de datos, sin registro, sin cookies ni rastreadores.

## Personalizar

Todo se edita en **`comunidades.config.mjs`**.

- **Agregar una comunidad:** copia una línea de la lista y cambia `enlace` y `nombre`.
- **Cambiar el mensaje para todas:** edita `general.mensaje` y `general.cierre`.
- **Cambiarlo solo en una:** agrega los datos a su línea:

```js
{
  enlace: 'adagio',
  nombre: 'Adagio',
  comunidad: 'Comunidad Adagio',           // nombre en la descripción de WhatsApp
  logo: 'adagio.png',                      // archivo guardado en /logos
  mensaje: ['Primer párrafo…', 'Segundo párrafo…'],
  cierre: 'Frase final…',
  firma: { despedida: 'Con afecto,' },
},
```

Sin `logo`, la tarjeta muestra una estrella dorada en su lugar. Si algo queda mal escrito (un enlace con tildes o repetido, por ejemplo), la publicación se detiene, explica qué corregir y la versión anterior sigue en línea.

## Publicar gratis con GitHub Pages (recomendado)

1. Sube el contenido de esta carpeta (incluida la carpeta oculta `.github`) a la rama `main` de un repositorio **público**. En los planes gratuitos, Pages exige que el repositorio sea público.
2. En el repositorio: **Settings → Pages → Source → GitHub Actions**.
3. En **Actions → Publicar tarjetas**, pulsa **Run workflow**. En uno o dos minutos estará en línea.
4. Al terminar, la misma ejecución muestra la lista de enlaces: `https://ORGANIZACION.github.io/REPOSITORIO/adagio/`, etc.

Desde entonces, cada cambio que guardes en `comunidades.config.mjs`, incluso desde la web de GitHub, se publica solo.

## Antes de enviar a los comités

1. Envíate el enlace por WhatsApp y espera a que aparezca la portada antes de pulsar enviar.
2. Ábrelo desde el chat en un iPhone y en un Android.
3. No cambies un `enlace` después de repartirlo: el anterior dejaría de funcionar.

WhatsApp recuerda por un tiempo la primera portada que vio de cada enlace. Si cambias el nombre después de compartirlo, agrega `?v=2` al final para que la lea de nuevo.

## Privacidad

Las tarjetas piden a los buscadores que no las indexen (`noindex`), pero **no son privadas**: cualquiera con el enlace puede abrirlas, y este repositorio es público. No agregues teléfonos, correos, nombres de personas ni documentos internos.

## Qué hay en cada carpeta

| Ruta | Contenido |
|---|---|
| `comunidades.config.mjs` | Comunidades y textos |
| `logos/` | Logotipos opcionales: PNG transparente o SVG, mejor en blanco o dorado. Crea la carpeta al agregar el primero |
| `src/` | Plantilla, estilos, animaciones, tipografías y música |
| `scripts/` | Generador del sitio y de las portadas |
| `sitio/` | Resultado (se genera; no se edita) |

## Créditos

- Melodía original compuesta para esta tarjeta, interpretada con muestras de FluidR3 GM (CC BY 3.0, midi-js-soundfonts).
- Tipografías Gilda Display, Bodoni Moda y Pinyon Script, licencia SIL Open Font License 1.1.
