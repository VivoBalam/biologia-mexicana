// Finalizar adopción: resumen, validación del formulario y vista previa.
// Costos DEMOSTRATIVOS del certificado de adopción.
const CERTIFICADOS = { digital: 0, impreso: 80 };

const selectCertificado = document.getElementById('certificado');
const camposEnvio = document.getElementById('campos-envio');

function costoCertificado() {
  return CERTIFICADOS[selectCertificado.value] ?? 0;
}

// La dirección solo se pide cuando el certificado es impreso.
function actualizarCamposEnvio() {
  const impreso = selectCertificado.value === 'impreso';
  camposEnvio.hidden = !impreso;
  camposEnvio.querySelectorAll('input').forEach(input => { input.required = impreso; });
}

function ponerTexto(id, texto) {
  document.getElementById(id).textContent = texto;
}

// Actualiza los totales del carrito y el resumen lateral.
function actualizarResumen() {
  const sub = subtotal();
  const certificado = unidades() ? costoCertificado() : 0;
  const total = sub + certificado;

  ponerTexto('subtotal', moneda(sub));
  ponerTexto('certificado-carrito', moneda(certificado));
  ponerTexto('total-carrito', moneda(total));
  ponerTexto('resumen-subtotal', moneda(sub));
  ponerTexto('resumen-certificado', moneda(certificado));
  ponerTexto('resumen-total', moneda(total));

  const lista = document.getElementById('resumen-items');
  lista.replaceChildren();
  for (const animal of ANIMALES) {
    if (!carrito[animal.id]) continue;
    const linea = document.createElement('p');
    linea.textContent = animal.nombre + ' × ' + carrito[animal.id] + ': ' + moneda(animal.precio * carrito[animal.id]);
    lista.append(linea);
  }
  if (!unidades()) lista.textContent = 'Sin adopciones seleccionadas.';

  document.getElementById('confirmacion').hidden = true;
}

selectCertificado.addEventListener('change', () => {
  actualizarCamposEnvio();
  actualizarResumen();
});

document.getElementById('form-adopcion').addEventListener('submit', evento => {
  evento.preventDefault();
  const form = evento.currentTarget;
  const mensaje = document.getElementById('mensaje');

  if (!unidades()) {
    mensaje.textContent = 'Agrega al menos una adopción al carrito.';
    document.getElementById('carrito').scrollIntoView();
    return;
  }
  if (!form.reportValidity()) {
    mensaje.textContent = 'Revisa los campos obligatorios.';
    return;
  }

  const datos = new FormData(form);
  const detalle = document.getElementById('detalle-confirmacion');
  detalle.replaceChildren();

  const campos = [
    ['Nombre', 'nombre'],
    ['Correo', 'correo'],
    ['Teléfono', 'telefono'],
    ['Nombre en el certificado', 'titular']
  ];
  if (selectCertificado.value === 'impreso') {
    campos.push(['Calle y número', 'calle'], ['Ciudad', 'ciudad'], ['Estado', 'estado'], ['Código postal', 'cp']);
  }

  for (const [etiqueta, campo] of campos) {
    const valor = String(datos.get(campo) || '').trim();
    if (!valor) continue;
    const p = document.createElement('p');
    const fuerte = document.createElement('strong');
    fuerte.textContent = etiqueta + ': ';
    p.append(fuerte, document.createTextNode(valor));
    detalle.append(p);
  }

  for (const animal of ANIMALES) {
    if (!carrito[animal.id]) continue;
    const p = document.createElement('p');
    p.textContent = '🐾 ' + animal.nombre + ' × ' + carrito[animal.id] + ' — ' + animal.apoyo;
    detalle.append(p);
  }

  const resumen = document.createElement('p');
  resumen.className = 'gran-total';
  resumen.textContent = unidades() + ' adopción(es) · Donativo ' + moneda(subtotal()) +
    ' + certificado ' + moneda(costoCertificado()) + ' = ' + moneda(subtotal() + costoCertificado());
  detalle.append(resumen);

  const confirmacion = document.getElementById('confirmacion');
  confirmacion.hidden = false;
  confirmacion.focus();
  mensaje.textContent = 'Vista previa generada. No se ha realizado ningún cobro.';
});

document.getElementById('editar').addEventListener('click', () => {
  document.getElementById('confirmacion').hidden = true;
  document.getElementById('nombre').focus();
});

actualizarCamposEnvio();
actualizarResumen();
