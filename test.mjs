import assert from 'node:assert/strict';

const computeId = (n) => (((2 * (n % 7)) % 7 + 1) * 1e7 + Math.floor(n / 1e5) - 9625).toString(16);
const buildUrl = (no) => `https://toi.kuronekoyamato.co.jp/cgi-bin/tneko?type=1&no01=${no}&id=${computeId(Number(no))}`;

// 式の性質のみで検証する（特定の番号に依存しない）
for (const n of [100000000000, 999999999999, 123456789012, 500000000050]) {
  const q = (2 * (n % 7)) % 7 + 1;
  assert.ok(q >= 1 && q <= 7);
  const expected = (q * 1e7 + Math.floor(n / 1e5) - 9625).toString(16);
  assert.equal(computeId(n), expected);
  assert.match(computeId(n), /^[0-9a-f]+$/);
}

const no = '123456789012';
const url = buildUrl(no);
assert.match(url, /^https:\/\/toi\.kuronekoyamato\.co\.jp\/cgi-bin\/tneko\?type=1&no01=123456789012&id=[0-9a-f]+$/);
assert.equal(url.slice(url.indexOf('id=') + 3), computeId(Number(no)));

console.log('ok');
