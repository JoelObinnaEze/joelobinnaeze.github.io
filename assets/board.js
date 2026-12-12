const light = document.createElement('div');
light.className = 'board-light';
light.setAttribute('aria-hidden', 'true');
document.body.append(light);

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function illuminate(event) {
  if (reducedMotion.matches) return;
  light.style.setProperty('--x', event.clientX + 'px');
  light.style.setProperty('--y', event.clientY + 'px');
  light.classList.add('engaged', 'lit');
}

function dim() {
  light.classList.remove('lit');
}

document.addEventListener('pointermove', illuminate, { passive: true });
document.addEventListener('pointerdown', illuminate, { passive: true });
document.addEventListener('pointerup', event => {
  if (event.pointerType !== 'mouse') dim();
});
document.addEventListener('pointercancel', dim);
document.documentElement.addEventListener('pointerleave', dim);
window.addEventListener('blur', dim);
reducedMotion.addEventListener('change', dim);
