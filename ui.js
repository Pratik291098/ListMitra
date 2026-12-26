'use strict';
const get = id => document.getElementById(id);
const filters = {
  All: () => true,
  'Only A': r => r.group === 'A',
  'Only B': r => r.group === 'B',
  Both: r => r.group === 'both',
  Repeated: r => r.repeated
};
let selected = 'All', limit = 100, results = [];
const buttons = Object.keys(filters).map(name => {
  const button = document.createElement('button');
  button.onclick = () => { selected = name; update(); };
  get('filters').append(button);
  return { name, button };
});
function render() {
  const body = document.querySelector('tbody');
  body.replaceChildren();
  for (const r of results.slice(0, limit)) {
    const row = body.insertRow();
    for (const value of [r.id, r.A.join(', '), r.B.join(', ')])
      row.insertCell().textContent = value || '–';
  }
  get('status').textContent = results.length
    ? 'Showing ' + body.rows.length + ' of ' + results.length + ' unique references'
    : 'No matching references';
  get('save').disabled = !results.length;
  get('more').hidden = results.length <= limit;
}
function update() {
  const { rows, invalid } = compareLists(get('a').value, get('b').value);
  get('example').disabled = Boolean(get('a').value || get('b').value);
  get('warning').textContent = ['A','B'].filter(k => invalid[k].length)
    .map(k => 'Skipped list ' + k + ' lines ' + invalid[k].join(', ')).join(' • ');
  for (const { name, button } of buttons) {
    const matches = rows.filter(filters[name]);
    button.textContent = name + ' · ' + matches.length;
    button.setAttribute('aria-pressed', String(selected === name));
    if (selected === name) results = matches;
  }
  limit = 100;
  render();
}
function load(a, b) {
  get('a').value = a;
  get('b').value = b;
  selected = 'All';
  update();
}
get('example').onclick = () => load('0012\n0013\n0013\n0034', '००१२\n0014\n0034');
get('clear').onclick = () => load('', '');
get('a').oninput = get('b').oninput = update;
get('more').onclick = () => { limit += 100; render(); };
get('save').onclick = () => {
  const file = new Blob([results.map(r => r.id).join('\n') + '\n'], {type:'text/plain'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'ListMitra-' + selected.replace(' ', '-') + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 15000);
};
update();
