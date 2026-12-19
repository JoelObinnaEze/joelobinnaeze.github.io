const header = document.querySelector('.site-header');
function updateHeaderTint() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
}
updateHeaderTint();
window.addEventListener('scroll', updateHeaderTint, { passive: true });
window.addEventListener('pageshow', updateHeaderTint);

const light = document.createElement('div');
light.className = 'board-light';
light.setAttribute('aria-hidden', 'true');
document.body.append(light);

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pattern = new URL('traces.svg?v=3', document.currentScript.src);
const samples = [];
let lastPulse = -Infinity;

// Sample the same artwork the CSS tiles so the pulses follow its bends.
async function loadTraces() {
  const response = await fetch(pattern);
  if (!response.ok) return;
  const drawing = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
  for (const path of drawing.querySelectorAll('path')) {
    const length = path.getTotalLength();
    for (let distance = 0; distance <= length; distance += 8) {
      const { x, y } = path.getPointAtLength(distance);
      samples.push({ x, y, path, length, distance });
    }
  }
}
loadTraces().catch(() => console.warn('Circuit animation unavailable'));

function pulse(x, y) {
  let nearest;
  let best = Infinity;
  for (const point of samples) {
    const left = Math.round((x - point.x) / 384) * 384;
    const top = Math.round((y - point.y) / 288) * 288;
    const score = (x - left - point.x) ** 2 + (y - top - point.y) ** 2;
    if (score < best) {
      best = score;
      nearest = { ...point, left, top };
    }
  }
  if (!nearest) return;

  const { path, length, distance, left, top } = nearest;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'signal');
  svg.setAttribute('width', 384);
  svg.setAttribute('height', 288);
  svg.style.left = left + 'px';
  svg.style.top = top + 'px';
  const trace = path.cloneNode();
  svg.append(trace);
  document.body.append(svg);

  // Travel toward the farther endpoint so even a hit near a pad has room to run.
  const forward = distance < length / 2;
  const end = forward ? length : 0;
  const dash = Math.min(40, length / 4);
  trace.style.strokeDasharray = dash + ' ' + (length + dash);
  const animation = trace.animate({
    strokeDashoffset: [dash / 2 - distance, forward ? -length : dash],
    opacity: [0, 1, 1, 0]
  }, { duration: 300 + Math.abs(end - distance) * 1.8, fill: 'both' });
  animation.onfinish = () => svg.remove();
}

function illuminate(event) {
  if (reducedMotion.matches) return;
  light.style.setProperty('--x', event.clientX + 'px');
  light.style.setProperty('--y', event.clientY + 'px');
  light.classList.add('engaged', 'lit');
  if (event.timeStamp - lastPulse >= 155) {
    lastPulse = event.timeStamp;
    pulse(event.clientX, event.clientY);
  }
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
