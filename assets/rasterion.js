const video = document.querySelector('.demo-video');
const switcher = video.closest('.feature-media').querySelector('.switch');
const tabs = [...switcher.querySelectorAll('[role="tab"]')];
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
const poster = video.nextElementSibling;

function selectTab(index) {
  tabs.forEach((tab, position) => {
    const active = position === index;
    tab.setAttribute('aria-selected', active);
    tab.tabIndex = active ? 0 : -1;
    panels[position].hidden = !active;
  });
  if (index !== 0) video.pause();
}

function showPoster() {
  const focused = switcher.contains(document.activeElement) || document.activeElement === video;
  selectTab(0);
  video.hidden = true;
  poster.hidden = false;
  switcher.hidden = true;
  panels[0].removeAttribute('role');
  panels[0].removeAttribute('aria-labelledby');
  panels[0].tabIndex = -1;
  if (focused) panels[0].focus();
}

if (video.error || !video.getAttribute('src')) {
  showPoster();
} else {
  video.addEventListener('error', showPoster, { once: true });
  video.addEventListener('play', () => video.classList.add('has-played'), { once: true });
  switcher.hidden = false;
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', event => {
      const next = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(next);
      tabs[next].focus();
    });
  });
}
