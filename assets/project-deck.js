const projects = document.querySelector('#projects');
const deck = projects.querySelector('.project-deck');
const tablist = projects.querySelector('.project-tabs');
const arrows = projects.querySelector('.project-arrows');
const position = projects.querySelector('.project-position');
const announcement = projects.querySelector('.project-announcement');
const panels = [...deck.querySelectorAll('article.feature')];
let current = -1;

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

function showProject(index, direction = 0, updateHash = false) {
  if (current === index) return;
  const previous = panels[current];
  previous?.querySelectorAll('video').forEach(video => video.pause());
  const moveFocus = previous?.contains(document.activeElement);
  deck.dataset.direction = direction > 0 ? 'next' : direction < 0 ? 'previous' : '';
  panels.forEach((panel, i) => {
    const selected = i === index;
    panel.hidden = !selected;
    tabs[i].tabIndex = selected ? 0 : -1;
    tabs[i].setAttribute('aria-selected', selected);
  });
  current = index;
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
