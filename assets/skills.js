import { branches, work } from './skill-data.js?v=4';

const section = document.querySelector('#skills');
const tree = section.querySelector('#skill-tree');
const index = section.querySelector('#skill-index');
const toggle = section.querySelector('.skill-views');
const categories = tree.querySelector('.branches');
const nodes = tree.querySelector('.skill-nodes');
const detail = tree.querySelector('.skill-detail');
const traces = tree.querySelector('.skill-traces');
const svgNS = 'http://www.w3.org/2000/svg';

function button(label, select) {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = label;
  element.addEventListener('click', select);
  return element;
}

function markSelected(group, selected) {
  for (const item of group.children) item.setAttribute('aria-pressed', item === selected);
}

// Route the traces between actual button positions, including wrapped labels.
function connect(start, end, active) {
  const turn = Math.sign(end.y - start.y);
  const mid = (start.x + end.x) / 2;
  const cut = Math.min(13, (end.x - start.x) / 4, Math.abs(end.y - start.y) / 2);
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', `M${start.x} ${start.y} H${mid - cut} l${cut} ${cut * turn} V${end.y - cut * turn} l${cut} ${cut * turn} H${end.x}`);
  if (active) path.classList.add('powered');
  traces.append(path);
  if (active) {
    const pulse = path.cloneNode();
    pulse.setAttribute('class', 'trace-pulse');
    pulse.setAttribute('pathLength', '100');
    traces.append(pulse);
  }
}

function drawTree() {
  if (tree.hidden) return;
  const frame = traces.getBoundingClientRect();
  function pin(item, side) {
    const rect = item.getBoundingClientRect();
    return { x: rect[side] - frame.left, y: rect.top + rect.height / 2 - frame.top };
  }
  const origin = pin(categories.querySelector('[aria-pressed=true]'), 'right');
  const skill = nodes.querySelector('[aria-pressed=true]');
  traces.replaceChildren();
  for (const other of nodes.children) {
    if (other !== skill) connect(origin, pin(other, 'left'), false);
  }
  connect(origin, pin(skill, 'left'), true);
  const output = pin(skill, 'right');
  const input = pin(detail, 'left');
  if (input.x > output.x) connect(output, input, true);
}

function showSkill(item, name, evidence) {
  markSelected(nodes, item);
  const title = document.createElement('h4');
  title.textContent = name;
  const examples = Object.entries(evidence).map(([key, description]) => {
    const [label, href] = work[key];
    const example = document.createElement(href ? 'a' : 'div');
    if (href) example.href = href;
    const heading = document.createElement('strong');
    heading.textContent = label;
    const text = document.createElement('p');
    text.textContent = description;
    example.append(heading, text);
    return example;
  });
  detail.replaceChildren(title, ...examples);
  drawTree();
}

function showBranch(item, branch, selected = Object.keys(branch.skills)[0]) {
  markSelected(categories, item);
  const skills = Object.entries(branch.skills);
  nodes.replaceChildren(...skills.map(([name, evidence]) => {
    const node = button(name, () => {
      showSkill(node, name, evidence);
      // On small screens, keep the chosen skill visible together with its example.
      if (detail.getBoundingClientRect().left < node.getBoundingClientRect().left) {
        detail.children[1].scrollIntoView({ block: 'nearest' });
      }
    });
    return node;
  }));
  const position = skills.findIndex(([name]) => name === selected);
  showSkill(nodes.children[position], selected, branch.skills[selected]);
}

function showIndex(open) {
  tree.hidden = open;
  index.hidden = !open;
  markSelected(toggle, toggle.children[Number(open)]);
  if (!open) drawTree();
}

for (const branch of branches) {
  const item = button(branch.name, () => showBranch(item, branch));
  const icon = document.createElementNS(svgNS, 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const shape = document.createElementNS(svgNS, 'path');
  shape.setAttribute('d', branch.icon);
  icon.append(shape);
  item.prepend(icon);
  categories.append(item);

  const group = document.createElement('div');
  const heading = document.createElement('h3');
  heading.textContent = branch.name;
  group.append(heading);
  for (const name of Object.keys(branch.skills)) {
    group.append(button(name, () => {
      showIndex(false);
      showBranch(item, branch, name);
      nodes.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
      section.scrollIntoView({ block: 'start' });
    }));
  }
  index.append(group);
}

toggle.children[0].addEventListener('click', () => showIndex(false));
toggle.children[1].addEventListener('click', () => showIndex(true));
showBranch(categories.firstElementChild, branches[0]);
section.querySelector('.skill-grid').hidden = true;
toggle.hidden = false;
showIndex(false);
const observer = new ResizeObserver(drawTree);
for (const area of [tree, categories, nodes, detail]) observer.observe(area);
