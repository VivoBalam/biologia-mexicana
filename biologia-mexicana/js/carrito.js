// Carrito de adopciones de VivoBalam.
// Guarda en el navegador cuántas adopciones de cada animal eligió la persona.
const CLAVE_CARRITO = 'vivobalam-adopciones-v1';
const MAXIMO_POR_ANIMAL = 99;

// Lee el carrito guardado y descarta cualquier dato que no sea válido.
function leerCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO) || '{}');
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return {};
    const limpio = {};
    for (const animal of ANIMALES) {
      const n = Number(datos[animal.id]);
      if (Number.isInteger(n) && n > 0) limpio[animal.id] = Math.min(n, MAXIMO_POR_ANIMAL);
    }
    return limpio;
  } catch {
    return {};
  }
}

let carrito = leerCarrito();

function guardar() {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  } catch {
    const mensaje = document.getElementById('mensaje');
    if (mensaje) mensaje.textContent = 'El navegador no pudo guardar el carrito.';
  }
}

function agregar(id) {
  if (!ANIMALES.some(animal => animal.id === id)) return;
  carrito[id] = Math.min((carrito[id] || 0) + 1, MAXIMO_POR_ANIMAL);
  guardar();
  renderizar();
}

function cambiar(id, cantidad) {
  const n = Number(cantidad);
  if (!Number.isInteger(n) || n < 1 || n > MAXIMO_POR_ANIMAL) return;
  carrito[id] = n;
  guardar();
  renderizar();
}

function eliminar(id) {
  delete carrito[id];
  guardar();
  renderizar();
}

// Suma de todas las adopciones, sin el certificado.
function subtotal() {
  return ANIMALES.reduce((suma, animal) => suma + animal.precio * (carrito[animal.id] || 0), 0);
}

// Número total de adopciones en el carrito.
function unidades() {
  return Object.values(carrito).reduce((a, b) => a + b, 0);
}

// Dibuja las filas del carrito y actualiza el contador del menú.
function renderizar() {
  const lista = document.getElementById('lista-carrito');
  if (!lista) return;
  lista.replaceChildren();

  for (const animal of ANIMALES) {
    if (!carrito[animal.id]) continue;

    const fila = document.createElement('div');
    fila.className = 'fila';

    const img = document.createElement('img');
    img.src = animal.imagen;
    img.alt = animal.nombre;

    const descripcion = document.createElement('div');
    descripcion.className = 'descripcion';
    descripcion.textContent = 'Adopción de ' + animal.nombre + ' · ' + moneda(animal.precio) + ' c/u';

    const input = document.createElement('input');
    input.type = 'number';
    input.min = 1;
    input.max = MAXIMO_POR_ANIMAL;
    input.value = carrito[animal.id];
    input.setAttribute('aria-label', 'Cantidad de adopciones de ' + animal.nombre);
    input.addEventListener('change', () => {
      if (Number(input.value) === 0) {
        eliminar(animal.id);
      } else {
        cambiar(animal.id, input.value);
        input.value = carrito[animal.id] || 1;
      }
    });

    const total = document.createElement('strong');
    total.textContent = moneda(animal.precio * carrito[animal.id]);

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'eliminar';
    boton.textContent = 'Eliminar';
    boton.setAttribute('aria-label', 'Eliminar adopción de ' + animal.nombre);
    boton.addEventListener('click', () => eliminar(animal.id));

    fila.append(img, descripcion, input, total, boton);
    lista.append(fila);
  }

  if (!unidades()) {
    const vacio = document.createElement('p');
    vacio.className = 'carrito-vacio';
    vacio.textContent = 'Tu carrito está vacío. Elige un animal para adoptar.';
    lista.append(vacio);
  }

  const contador = document.getElementById('contador');
  if (contador) contador.textContent = unidades();

  if (typeof actualizarResumen === 'function') actualizarResumen();
}

// Conecta los botones "Adoptar" de las cuatro tarjetas.
function inicializarBotones() {
  document.querySelectorAll('.btn-adoptar').forEach(boton => {
    boton.addEventListener('click', () => {
      agregar(boton.dataset.id);
      const textoOriginal = boton.textContent;
      boton.textContent = '¡Agregado! ✓';
      setTimeout(() => { boton.textContent = textoOriginal; }, 900);
    });
  });
}

inicializarBotones();
renderizar();
