// Catálogo de adopciones simbólicas. Los montos se expresan en MXN.
// Las rutas de imagen son relativas a la carpeta "Paginas".
const ANIMALES = [
  {
    id: 'vaquita',
    nombre: 'Vaquita marina',
    precio: 500,
    imagen: '../Imagenes/vaquita.png',
    apoyo: 'Retiro de redes fantasma y vigilancia en el Alto Golfo de California.'
  },
  {
    id: 'axolote',
    nombre: 'Axolote',
    precio: 250,
    imagen: '../Imagenes/axolotl.png',
    apoyo: 'Restauración de canales y refugios en las chinampas de Xochimilco.'
  },
  {
    id: 'lobo',
    nombre: 'Lobo mexicano',
    precio: 400,
    imagen: '../Imagenes/lobo.png',
    apoyo: 'Programas de reproducción y reintroducción en la Sierra Madre.'
  },
  {
    id: 'tapir',
    nombre: 'Tapir centroamericano',
    precio: 350,
    imagen: '../Imagenes/tapir.png',
    apoyo: 'Protección de selvas y corredores biológicos del sureste.'
  }
];

// Da formato de pesos mexicanos a una cantidad.
const moneda = valor =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(valor);
