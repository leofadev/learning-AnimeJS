import { animate } from 'animejs';

let temporizador = null;
let numeroVenta = 1;

function mostrarToastVenta(mensaje = 'Venta registrada') {
  const toast = document.getElementById('toast-venta');
  toast.querySelector('[data-mensaje]').textContent = mensaje;
  toast.style.display = 'block';
  clearTimeout(temporizador);

  animate(toast, {
    translateY: ['-150%', '0%'],
    opacity: [0, 1],
    duration: 700,
    ease: 'outElastic(1, .7)',
  });

  temporizador = setTimeout(() => {
    animate(toast, {
      translateY: '-150%',
      opacity: 0,
      duration: 400,
      ease: 'inQuad',
      onComplete: () => (toast.style.display = 'none'),
    });
  }, 3000);
}

document.getElementById('btn-venta').addEventListener('click', () => {
  mostrarToastVenta(`Venta #${numeroVenta++} registrada`);
});