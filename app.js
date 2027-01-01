import { tools } from './tools/index.js';

const $ = (id) => document.getElementById(id);

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const defaults = (tool) => Object.fromEntries(tool.fields.map((field) => [field.id, field.value ?? '']));

const values = Object.fromEntries(tools.map((tool) => [tool.id, defaults(tool)]));
let current = tools[0];

function change(field, value) {
  values[current.id][field.id] = value;
  showResult();
}

function control(field) {
  const id = `field-${field.id}`;
  if (field.type === 'select') {
    const options = field.options.map((option) => el('option', { value: option, textContent: option }));
    const node = el('select', { id, onchange: () => change(field, node.value) }, ...options);
    node.value = values[current.id][field.id];
    return node;
  }
  const node = field.type === 'textarea' ? el('textarea', { id, rows: field.rows ?? 8 }) : el('input', { id, type: field.type ?? 'text' });
  if (field.type === 'number') node.step = 'any';
  node.value = values[current.id][field.id];
  node.oninput = () => change(field, node.value);
  return node;
}

function showFields() {
  $('fields').replaceChildren(
    ...current.fields.map((field) =>
      el('div', { className: 'field' }, el('label', { htmlFor: `field-${field.id}`, textContent: field.label }), control(field)),
    ),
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
  const { rows = [], checks = [], output, file } = runTool();
  const parts = [];
  if (rows.length) {
    parts.push(el('dl', {}, ...rows.map(([name, value]) => el('div', {}, el('dt', {}, name), el('dd', {}, value)))));
  }
  if (checks.length) {
    parts.push(el('ul', { className: 'checks' }, ...checks.map(({ level, text }) => el('li', { className: level }, text))));
  }
  if (output) {
    const buttons = file ? [copyButton(output), saveButton(output, file)] : [copyButton(output)];
    parts.push(el('pre', {}, output), el('div', { className: 'actions' }, ...buttons));
  }
  $('result').replaceChildren(...parts);
}

function showMenu() {
  $('menu').replaceChildren(
    ...tools.map((tool) => {
      const button = el('button', { type: 'button', textContent: tool.name, onclick: () => open(tool) });
      if (tool === current) button.setAttribute('aria-current', 'page');
      return button;
    }),
  );
}

function open(tool) {
  current = tool;
  $('name').textContent = tool.name;
  $('intro').textContent = tool.intro;
  showMenu();
  showFields();
  showResult();
}

$('fields').onsubmit = (event) => event.preventDefault();
open(current);
