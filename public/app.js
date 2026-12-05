// Ajustes solo del front-end: la API y las rutas del servidor no cambian.
const form = document.querySelector('#formConsulta');
const salida = document.querySelector('#resultado');
const boton = form.querySelector('button[type="submit"]');
const campo = document.querySelector('#codigo');
const errorCodigo = document.querySelector('#error-codigo');
const avisoPreferencias = document.querySelector('#avisoPreferencias');
let escala = 100;

function mostrarError(mensaje) {
  errorCodigo.textContent = mensaje;
  campo.setAttribute('aria-invalid', 'true');
  salida.textContent = 'Corrige el código para realizar la consulta.';
  campo.focus();
}
function limpiarError() {
  errorCodigo.textContent = '';
  campo.removeAttribute('aria-invalid');
}
campo.addEventListener('input', limpiarError);

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const codigo = campo.value.trim().toUpperCase();
  if (!/^[A-Z0-9-]{4,20}$/.test(codigo)) {
    mostrarError('Ingresa un código válido de 4 a 20 caracteres, por ejemplo TR-100.');
    return;
  }
  limpiarError();
  boton.disabled = true;
  salida.textContent = 'Consultando el trámite. Espera un momento.';
  try {
    const respuesta = await fetch(`/api/tramites/${encodeURIComponent(codigo)}`);
    if (respuesta.status === 404) {
      salida.textContent = `No encontramos el trámite ${codigo}. Revisa el código e inténtalo de nuevo.`;
      return;
    }
    if (!respuesta.ok) throw new Error('Error de servicio');
    const tramite = await respuesta.json();
    salida.textContent = `Consulta realizada. Código ${codigo}. Trámite: ${tramite.nombre}.`;
  } catch {
    salida.textContent = 'No se pudo realizar la consulta. Intenta nuevamente más tarde.';
  } finally {
    boton.disabled = false;
  }
});

document.querySelectorAll('[data-code]').forEach((elemento) => {
  elemento.addEventListener('click', () => {
    campo.value = elemento.dataset.code;
    limpiarError();
    campo.focus();
    salida.textContent = `Código ${campo.value} seleccionado. Presiona Consultar trámite para continuar.`;
  });
});

document.querySelector('#limpiarConsulta').addEventListener('click', () => {
  form.reset();
  limpiarError();
  salida.textContent = 'Consulta limpia. Puedes ingresar otro código.';
  campo.focus();
});

document.querySelector('#aumentarTexto').addEventListener('click', () => {
  escala = Math.min(escala + 12.5, 150);
  document.documentElement.style.setProperty('--base-size', `${escala}%`);
  avisoPreferencias.textContent = `Tamaño del texto: ${escala} por ciento.`;
});
document.querySelector('#restablecerTexto').addEventListener('click', () => {
  escala = 100;
  document.documentElement.style.setProperty('--base-size', '100%');
  avisoPreferencias.textContent = 'Tamaño del texto restablecido.';
});
document.querySelector('#alternarContraste').addEventListener('click', (evento) => {
  const activo = document.body.classList.toggle('high-contrast');
  evento.currentTarget.setAttribute('aria-pressed', String(activo));
  avisoPreferencias.textContent = activo ? 'Alto contraste activado.' : 'Alto contraste desactivado.';
});
