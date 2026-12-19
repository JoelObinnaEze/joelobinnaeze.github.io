const projects = document.querySelector('#projects');
const deck = projects.querySelector('.project-deck');
const tablist = projects.querySelector('.project-tabs');
const arrows = projects.querySelector('.project-arrows');
const position = projects.querySelector('.project-position');
const announcement = projects.querySelector('.project-announcement');
const panels = [...deck.querySelectorAll('article.feature')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;
let finishTurn;

const tabs = panels.map((panel) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = `project-tab-${panel.id}`;
  tab.textContent = panel.querySelector('h3').textContent;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  return tab;
});

function animateTurn(previous, next, direction, startHeight) {
  previous.classList.add('project-leaving');
  previous.hidden = false;
  previous.inert = true;
  const endHeight = deck.getBoundingClientRect().height;
  const timing = { duration: 440, easing: 'cubic-bezier(.35, 0, .35, 1)' };
  const outgoing = previous.animate([
    { transform: 'none', zIndex: 2 },
    { transform: `translate(${-17 * direction}%, .4rem) scale(.97)`, zIndex: 2, offset: .44 },
    { transform: `translate(${-17 * direction}%, .4rem) scale(.97)`, zIndex: 0, opacity: 1, offset: .45 },
    { opacity: 1, offset: .74 },
    { transform: `translate(${-5 * direction}%, 1rem) scale(.92)`, zIndex: 0, opacity: 0 },
  ], timing);
  const incoming = next.animate([
    { transform: `translate(${15 * direction}%, 1rem) scale(.95)` },
    { transform: `translate(${8 * direction}%, .35rem) scale(.98)`, offset: .45 },
    { transform: 'none' },
  ], timing);
  const resize = deck.animate({ height: [`${startHeight}px`, `${endHeight}px`] }, timing);

  finishTurn = () => {
    outgoing.onfinish = null;
    previous.hidden = true;
    previous.inert = false;
    previous.classList.remove('project-leaving');
    [outgoing, incoming, resize].forEach(animation => animation.cancel());
    finishTurn = undefined;
  };
  outgoing.onfinish = finishTurn;
}

function showProject(index, direction = 0, updateHash = false) {
  if (current === index) return;
  finishTurn?.();
  const previous = panels[current];
  previous?.querySelectorAll('video').forEach(video => video.pause());
  const moveFocus = previous?.contains(document.activeElement);
  const animate = previous && direction !== 0 && !reducedMotion.matches;
  const startHeight = animate ? deck.getBoundingClientRect().height : 0;
  panels.forEach((panel, i) => {
    const selected = i === index;
    panel.hidden = !selected;
    tabs[i].tabIndex = selected ? 0 : -1;
    tabs[i].setAttribute('aria-selected', selected);
  });
  current = index;
  if (animate) animateTurn(previous, panels[index], direction, startHeight);
  position.textContent = `${index + 1} / ${panels.length}`;
  announcement.textContent = `${tabs[index].textContent}, project ${index + 1} of ${panels.length}`;
  if (moveFocus) tabs[index].focus({ preventScroll: true });
  if (updateHash) history.replaceState(history.state, '', `#${panels[index].id}`);
}

function step(offset) {
  return (current + offset + panels.length) % panels.length;
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', (event) => {
    showProject(i, event.detail ? Math.sign(i - current) : 0, true);
  });
});
tablist.addEventListener('keydown', (event) => {
  const index = { ArrowLeft: step(-1), ArrowRight: step(1), Home: 0, End: panels.length - 1 }[event.key];
  if (index === undefined) return;
  event.preventDefault();
  showProject(index, 0, true);
  tabs[index].focus();
});
arrows.querySelectorAll('button').forEach((button, index) => {
  const offset = index === 0 ? -1 : 1;
  button.addEventListener('click', (event) => {
    showProject(step(offset), event.detail ? offset : 0, true);
  });
});

let swipe;
deck.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.pointerType !== 'touch' || event.target.closest('a, button, video, [role="tablist"]')) return;
  swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
deck.addEventListener('pointercancel', () => { swipe = undefined; });
deck.addEventListener('pointerup', (event) => {
  if (swipe?.id !== event.pointerId) return;
  const dx = event.clientX - swipe.x;
  const dy = event.clientY - swipe.y;
  swipe = undefined;
  if (Math.abs(dx) < 55 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
  const offset = dx < 0 ? 1 : -1;
  showProject(step(offset), offset, true);
  if (deck.getBoundingClientRect().top < 0) projects.scrollIntoView();
});

function revealLinkedProject() {
  const index = panels.findIndex(panel => location.hash === `#${panel.id}`);
  if (index === -1) return false;
  showProject(index);
  projects.scrollIntoView();
  return true;
}

tablist.append(...tabs);
tablist.hidden = false;
arrows.hidden = false;
deck.classList.add('is-browsable');
if (!revealLinkedProject()) showProject(0);
window.addEventListener('hashchange', revealLinkedProject);
reducedMotion.addEventListener('change', () => finishTurn?.());
