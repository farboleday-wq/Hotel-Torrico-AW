'use strict';

const API_URL = 'https://jsonplaceholder.typicode.com/users';
const boton = document.querySelector('#btn-talleres');
const estado = document.querySelector('#estado-api');
const tarjetas = document.querySelector('#tarjetas-talleres');

function crearTarjeta(usuario) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'api-card';
  const nombre = document.createElement('h3');
  nombre.textContent = usuario.name;
  const empresa = document.createElement('p');
  empresa.textContent = `Organización ficticia: ${usuario.company.name}`;
  const ciudad = document.createElement('p');
  ciudad.textContent = `Ciudad: ${usuario.address.city}`;
  tarjeta.append(nombre, empresa, ciudad);
  return tarjeta;
}

async function cargarTalleres() {
  boton.disabled = true;
  estado.dataset.error = 'false';
  estado.textContent = 'Cargando datos de demostración…';
  tarjetas.replaceChildren();
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const usuarios = await respuesta.json();
    if (!Array.isArray(usuarios)) throw new Error('Formato de respuesta inesperado');
    tarjetas.append(...usuarios.map(crearTarjeta));
    estado.textContent = usuarios.length
      ? `Se cargaron ${usuarios.length} organizadores ficticios.`
      : 'No hay datos disponibles.';
    boton.textContent = 'Volver a cargar talleres';
  } catch {
    estado.dataset.error = 'true';
    estado.textContent = 'No se pudieron cargar los datos. Revisa tu conexión e inténtalo de nuevo.';
    boton.textContent = 'Reintentar';
  } finally {
    boton.disabled = false;
  }
}

boton.addEventListener('click', cargarTalleres);

const formulario = document.querySelector('#form-solicitud');
const entrada = document.querySelector('#entrada');
const salida = document.querySelector('#salida');
const tipo = document.querySelector('#tipo');
const estadoSolicitud = document.querySelector('#estado-solicitud');

function fechaLocal(date) {
  const anio = date.getFullYear();
  const mes = String(date.getMonth() + 1).padStart(2, '0');
  const dia = String(date.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
}

entrada.min = fechaLocal(new Date());
salida.min = entrada.min;

function validarFechas() {
  const fecha = entrada.value ? new Date(`${entrada.value}T12:00:00`) : new Date();
  fecha.setDate(fecha.getDate() + 1);
  salida.min = fechaLocal(fecha);
  salida.setCustomValidity(salida.value && entrada.value && salida.value <= entrada.value
    ? 'La salida debe ser posterior a la entrada.' : '');
}
entrada.addEventListener('change', validarFechas);
salida.addEventListener('change', validarFechas);

document.querySelectorAll('[data-habitacion]').forEach(enlace => {
  enlace.addEventListener('click', () => { tipo.value = enlace.dataset.habitacion; });
});

formulario.addEventListener('input', () => { estadoSolicitud.textContent = ''; });
formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  validarFechas();
  if (!formulario.reportValidity()) return;
  estadoSolicitud.textContent = 'Datos válidos. Simulación completada: no se ha enviado ni confirmado una reserva.';
});

formulario.querySelector('button[type=submit]').disabled = false;
