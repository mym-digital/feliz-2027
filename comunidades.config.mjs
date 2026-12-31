/* ════════════════════════════════════════════════════════════════════
   CONFIGURACIÓN DE LAS COMUNIDADES
   Este es el único archivo que necesitas editar.

   Cada comunidad lleva solo dos datos obligatorios:
     enlace : la parte final de su dirección web. Minúsculas, números
              y guiones, sin espacios ni tildes.  (…/mar-poniente/)
     nombre : el nombre del edificio, tal como se leerá en la tarjeta.

   Y puede llevar, si lo necesitas, datos opcionales que reemplazan
   a los textos generales SOLO en esa comunidad:
     comunidad : línea completa de la firma
                 (por defecto: "Comunidad Edificio" + nombre)
     logo      : nombre de un archivo guardado en la carpeta "logos" (créala si no existe)
     mensaje   : lista de párrafos propia
     cierre    : frase final propia
     firma     : { despedida, primero, segundo }
   ════════════════════════════════════════════════════════════════════ */

/* Dirección donde se publicará, SIN barra al final.
   En GitHub Pages se detecta sola: déjala vacía.
   Complétala solo si usas otro servicio de publicación.
   Ejemplo: 'https://saludos.ejemplo.cl'                           */
export const sitio = '';

/* Textos generales: valen para todas las comunidades. */
export const general = {
  titulo: '¡Feliz Año Nuevo 2027!',
  descripcion:
    'Un saludo especial del Comité de Administración y la Administración para todas las familias de nuestra comunidad.',
  invitacion: 'Tenemos un mensaje especial para ti y tu familia.',
  mensaje: [
    'Al despedir un año lleno de experiencias, aprendizajes y momentos compartidos, queremos expresar nuestros más sinceros deseos de felicidad y bienestar para cada una de las familias que forman parte de nuestra comunidad.',
    'Que este nuevo año llegue a sus hogares cargado de salud, amor, esperanza y nuevas oportunidades. Que cada propósito encuentre su camino y que nunca falten motivos para sonreír y compartir con quienes más queremos.',
    'Deseamos que durante este 2027 continuemos construyendo juntos una comunidad donde prevalezcan el respeto, la empatía, la solidaridad y la buena convivencia.',
  ],
  cierre: '¡Que este nuevo año esté lleno de hermosos momentos y nuevas alegrías para todos!',
  firma: {
    despedida: 'Con especial cariño y nuestros mejores deseos,',
    primero: 'Comité de Administración',
    segundo: 'Administración',
  },
  prefijoComunidad: 'Comunidad Edificio',
};

export const comunidades = [
  { enlace: 'adagio',             nombre: 'Adagio' },
  { enlace: 'allegro',            nombre: 'Allegro' },
  { enlace: 'bahia',              nombre: 'Bahía' },
  { enlace: 'costa-brava-360',    nombre: 'Costa Brava 360' },
  { enlace: 'el-cipres',          nombre: 'El Ciprés' },
  { enlace: 'galeria-lagomarsino', nombre: 'Galería Lagomarsino' },
  { enlace: 'mar-poniente',       nombre: 'Mar Poniente' },
  { enlace: 'marina-del-sol',     nombre: 'Marina del Sol' },
  { enlace: 'nativo-la-foresta',  nombre: 'Nativo La Foresta' },
  { enlace: 'rapanui',            nombre: 'Rapanui' },
  { enlace: 'reina-victoria',     nombre: 'Reina Victoria' },
  { enlace: 'tecno-pacifico',     nombre: 'Tecno Pacífico' },

  /* Para agregar otra comunidad, copia una línea y cambia los datos:
  { enlace: 'mi-edificio', nombre: 'Mi Edificio', logo: 'mi-edificio.png' },
  */
];
