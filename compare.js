// Accept only complete numeric references. Never convert identifiers to Numbers.
function compareLists(left, right) {
  function parse(input) {
    const seen = new Map(), invalid = [];
    input.split(/\r\n?|\n/).forEach((line, i) => {
      const id = line.trim().replace(/[०-९]/g, d => String(d.charCodeAt(0) - 0x966));
      if (!id) return;
      if (!/^\d+$/.test(id)) {
        invalid.push(i + 1);
        return;
      }
      if (!seen.has(id)) seen.set(id, []);
      seen.get(id).push(i + 1);
    });
    return { seen, invalid };
  }
  const a = parse(left), b = parse(right);
  const ids = new Set([...a.seen.keys(), ...b.seen.keys()]);
  const rows = Array.from(ids, id => {
    const A = a.seen.get(id) || [], B = b.seen.get(id) || [];
    return { id, A, B, group: !A.length ? 'B' : !B.length ? 'A' : 'both',
      repeated: A.length > 1 || B.length > 1 };
  });
  return { rows, invalid: { A: a.invalid, B: b.invalid } };
}
if (typeof module !== 'undefined') module.exports = compareLists;
