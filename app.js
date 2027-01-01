import { tools } from './tools/index.js';

const $ = (id) => document.getElementById(id);

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const defaults = (tool) => Object.fromEntries(tool.fields.map((field) => [field.id, field.value ?? '']));

const STORE = 'creator-desk';

/** Private windows can block storage. The tools then work without it. */
function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) ?? {};
  } catch {
    return {};
  }
}

function writeStore() {
  try {
    localStorage.setItem(STORE, JSON.stringify(values));
  } catch {
    // Storage is full or blocked.
  }
}

const saved = readStore();
const values = Object.fromEntries(tools.map((tool) => [tool.id, { ...defaults(tool), ...saved[tool.id] }]));
let current = tools[0];

function change(field, value) {
  values[current.id][field.id] = value;
  writeStore();
  showResult();
}

function imageControl(field, id) {
  const input = el('input', { id, type: 'file', accept: 'image/png,image/jpeg,image/webp' });
  const preview = el('div', { className: 'preview' });
  input.onchange = async () => {
    const [file] = input.files;
    preview.replaceChildren();
    if (!file) return change(field, '');
    const url = URL.createObjectURL(file);
    try {
      const sizes = [360, 168].map((width) => el('img', { src: url, width, alt: `Thumbnail at ${width} pixels wide` }));
      await sizes[0].decode();
      preview.replaceChildren(...sizes);
      change(field, { name: file.name, size: file.size, width: sizes[0].naturalWidth, height: sizes[0].naturalHeight });
    } catch {
      URL.revokeObjectURL(url);
      preview.textContent = 'This file is not an image that the browser can open.';
      change(field, '');
    }
  };
  const box = el('div', {}, input, preview);
  values[current.id][field.id] = '';
  return box;
}

function control(field) {
  const id = `field-${field.id}`;
  if (field.type === 'image') return imageControl(field, id);
  if (field.type === 'select') {
    const options = field.options.map((option) => el('option', { value: option, textContent: option }));
    const node = el('select', { id, onchange: () => change(field, node.value) }, ...options);
    node.value = values[current.id][field.id];
    return node;
  }
  const node = field.type === 'textarea' ? el('textarea', { id, rows: field.rows ?? 8 }) : el('input', { id, type: field.type ?? 'text' });
  if (field.type === 'number') node.step = 'any';
  node.dir = 'auto';
  node.value = values[current.id][field.id];
  node.oninput = () => change(field, node.value);
  return node;
}

/** Lets people drop a file on a text box, or pick one. */
function fileLoader(field, box) {
  const load = async (file) => {
    if (!file) return;
    box.value = await file.text();
    change(field, box.value);
  };
  box.ondragover = (event) => event.preventDefault();
  box.ondrop = (event) => {
    if (!event.dataTransfer.files.length) return;
    event.preventDefault();
    load(event.dataTransfer.files[0]);
  };
  const input = el('input', { type: 'file', accept: '.txt,.srt,.vtt,.md,.csv,text/*', onchange: () => load(input.files[0]) });
  return el('label', { className: 'open' }, 'Open a file, or drop one on the box', input);
}

function showFields() {
  $('fields').replaceChildren(
    ...current.fields.map((field) => {
      const box = control(field);
      const label = el('label', { htmlFor: `field-${field.id}`, textContent: field.label });
      const extra = field.type === 'textarea' ? [fileLoader(field, box)] : [];
      return el('div', { className: 'field' }, label, box, ...extra);
    }),
  );
}

function copyButton(text) {
  const button = el('button', { type: 'button', textContent: 'Copy' });
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Copying is blocked. Select the text instead.';
    }
    setTimeout(() => (button.textContent = 'Copy'), 2000);
  };
  return button;
}

function saveButton(text, name) {
  return el('button', {
    type: 'button',
    textContent: `Save ${name}`,
    onclick: () => {
      const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
      el('a', { href: url, download: name }).click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
  });
}

function runTool() {
  try {
    return current.run(values[current.id]);
  } catch (problem) {
    return { checks: [{ level: 'error', text: problem.message }] };
  }
}

function showResult() {
  const { rows = [], checks = [], links = [], output, file } = runTool();
  const parts = [];
  if (rows.length) {
    parts.push(el('dl', {}, ...rows.map(([name, value]) => el('div', {}, el('dt', {}, name), el('dd', { dir: 'auto' }, value)))));
  }
  if (checks.length) {
    parts.push(el('ul', { className: 'checks' }, ...checks.map(({ level, text }) => el('li', { className: level }, text))));
  }
  if (links.length) {
    const items = links.map(({ text, href }) => el('li', {}, el('a', { href, target: '_blank', rel: 'noopener' }, text)));
    parts.push(el('ul', {}, ...items));
  }
  if (output) {
    const buttons = file ? [copyButton(output), saveButton(output, file)] : [copyButton(output)];
    parts.push(el('pre', { dir: 'auto' }, output), el('div', { className: 'actions' }, ...buttons));
  }
  $('result').replaceChildren(...parts);
}

function showMenu() {
  const query = $('search').value.trim().toLowerCase();
  const found = tools.filter((tool) => `${tool.name} ${tool.group} ${tool.intro}`.toLowerCase().includes(query));
  const groups = new Map();
  for (const tool of found) {
    const link = el('a', { href: `#${tool.id}`, textContent: tool.name });
    if (tool === current) link.setAttribute('aria-current', 'page');
    groups.set(tool.group, [...(groups.get(tool.group) ?? []), link]);
  }
  if (!found.length) return $('menu').replaceChildren(el('p', {}, 'No tool matches.'));
  $('menu').replaceChildren(...[...groups].flatMap(([name, links]) => [el('h3', {}, name), ...links]));
}

function open(tool) {
  current = tool;
  $('name').textContent = tool.name;
  $('intro').textContent = tool.intro;
  document.title = `${tool.name} – Creator Desk`;
  showMenu();
  showFields();
  showResult();
}

$('reset').onclick = () => {
  values[current.id] = defaults(current);
  writeStore();
  showFields();
  showResult();
};
$('search').oninput = showMenu;
$('fields').onsubmit = (event) => event.preventDefault();

const openFromAddress = () => open(tools.find((tool) => `#${tool.id}` === location.hash) ?? tools[0]);
window.onhashchange = () => {
  openFromAddress();
  $('name').focus();
};
openFromAddress();
