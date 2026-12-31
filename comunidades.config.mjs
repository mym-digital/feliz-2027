/* ════════════════════════════════════════════════════════════════════
   CONFIGURACIÓN DE LAS COMUNIDADES
   Este es el único archivo que necesitas editar.

   Cada comunidad lleva solo dos datos obligatorios:
     enlace : la parte final de su dirección web. Minúsculas, números
              y guiones, sin espacios ni tildes.  (…/mar-poniente/)
     nombre : el nombre del edificio, tal como se leerá en la tarjeta.

   Y puede llevar, si lo necesitas, datos opcionales que reemplazan
   a los textos generales SOLO en esa comunidad:
     rotulo    : texto del sobre y del encabezado (por defecto, el nombre)
     comunidad : nombre completo para la descripción de WhatsApp
                 (por defecto: "Comunidad Edificio" + nombre)
     logo      : nombre de un archivo guardado en la carpeta "logos" (créala si no existe)
     mensaje   : lista de párrafos propia
     cierre    : frase final propia
     firma     : { despedida, remitente }
   ════════════════════════════════════════════════════════════════════ */

/* Dirección donde se publicará, SIN barra al final.
   En GitHub Pages se detecta sola: déjala vacía.
   Complétala solo si usas otro servicio de publicación.
   Ejemplo: 'https://saludos.ejemplo.cl'                           */
export const sitio = '';

/* Textos generales: valen para todas las tarjetas.
   {comunidad} se reemplaza por el nombre completo de cada una. */
export const general = {
  titulo: '¡Feliz Año Nuevo 2027!',
  destinatario: 'Comité de Administración',
  descripcion:
    'Un saludo especial de MyM Administradores para el Comité de Administración de la {comunidad}.',
  invitacion: 'Tenemos un mensaje especial para el Comité de Administración.',
  encabezado: 'Estimado Comité de Administración:',
  mensaje: [
    'Al finalizar este año, queremos expresar nuestro más sincero agradecimiento por la confianza depositada en nuestro equipo y por el compromiso, la dedicación y el trabajo conjunto que hemos compartido durante este período.',
    'Sabemos que velar por el bienestar de una comunidad implica tiempo, responsabilidad y vocación de servicio. Por ello, valoramos profundamente el esfuerzo de cada uno de ustedes y la oportunidad de acompañarlos en esta importante labor.',
    'Que este 2027 llegue cargado de salud, felicidad, prosperidad y nuevas oportunidades, tanto en lo personal como en lo familiar.',
    'Esperamos continuar fortaleciendo nuestro trabajo en conjunto, afrontando nuevos desafíos y construyendo una gestión basada en la confianza, el compromiso y la colaboración.',
  ],
  cierre: '¡Les deseamos un maravilloso y próspero Año Nuevo!',
  firma: {
    despedida: 'Con especial cariño y nuestros mejores deseos,',
    remitente: 'MyM Administradores',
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
  {
    enlace: 'maderos-de-abedules',
    nombre: 'Condominio Maderos de Abedules',
    comunidad: 'Condominio Maderos de Abedules',
    descripcion: 'Un saludo especial de MyM Administradores para el Comité de Administración del {comunidad}.',
  },
  { enlace: 'mar-poniente',       nombre: 'Mar Poniente' },
  /* Esta tarjeta se compartió en el canal de la comunidad: saluda a las familias. */
  {
    enlace: 'marina-del-sol',
    nombre: 'Marina del Sol',
    destinatario: 'Para todas las familias',
    rotulo: 'Comunidad Edificio Marina del Sol',
    descripcion: 'Un saludo especial de MyM Administradores para todas las familias de la {comunidad}.',
    invitacion: 'Tenemos un mensaje especial para ti y tu familia.',
    encabezado: '',
    mensaje: [
      'Al despedir un año lleno de experiencias, aprendizajes y momentos compartidos, queremos expresar nuestros más sinceros deseos de felicidad y bienestar para cada una de las familias que forman parte de nuestra comunidad.',
      'Que este nuevo año llegue a sus hogares cargado de salud, amor, esperanza y nuevas oportunidades. Que cada propósito encuentre su camino y que nunca falten motivos para sonreír y compartir con quienes más queremos.',
      'Deseamos que durante este 2027 continuemos construyendo juntos una comunidad donde prevalezcan el respeto, la empatía, la solidaridad y la buena convivencia.',
    ],
    cierre: '¡Que este nuevo año esté lleno de hermosos momentos y nuevas alegrías para todos!',
  },
  /* Y esta es la del Comité del mismo edificio. */
  { enlace: 'comite-marina-del-sol', nombre: 'Marina del Sol' },
  { enlace: 'nativo-la-foresta',  nombre: 'Nativo La Foresta' },
  { enlace: 'rapanui',            nombre: 'Rapanui' },
  { enlace: 'reina-victoria',     nombre: 'Reina Victoria' },
  { enlace: 'tecno-pacifico',     nombre: 'Tecno Pacífico' },

  /* Para agregar otra comunidad, copia una línea y cambia los datos:
  { enlace: 'mi-edificio', nombre: 'Mi Edificio', logo: 'mi-edificio.png' },
  */
];
