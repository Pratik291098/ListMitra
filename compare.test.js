const test = require('node:test');
const assert = require('node:assert/strict');
const compare = require('./compare.js');

test('empty lists', () => assert.deepEqual(compare(' ', '\n').rows, []));
test('preserve zeros and arbitrary precision', () => {
  const long = '900719925474099312345';
  assert.deepEqual(compare('01\n1', long).rows.map(r => r.id), ['01','1',long]);
});
test('match mixed scripts', () => {
  assert.equal(compare('०१२३४५६७८९', '01२3456789').rows[0].group, 'both');
});
test('track original lines across blank lines and CRLF', () => {
  const [row] = compare(' 1 \r\n\r\n१', '1').rows;
  assert.deepEqual(row.A, [1,3]);
  assert.ok(row.repeated);
});
test('reject formulas, signs, decimals and separators', () => {
  assert.deepEqual(compare('=1\n-2\n3.4\n1 2', '1,2').invalid, { A:[1,2,3,4], B:[1] });
});
test('stable order and membership', () => {
  const rows = compare('9\n8','8\n7\n7').rows;
  assert.deepEqual(rows.map(r => r.group), ['A','both','B']);
  assert.deepEqual(rows.map(r => r.repeated), [false,false,true]);
});
