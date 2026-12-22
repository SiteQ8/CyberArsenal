// The search has to find a tool by the job, in the words people use for it. Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../docs/${f}`, import.meta.url), 'utf8');
const { SHELVES, entry, finds, pieces } = new Function(`${read('tools.js')}\n${read('search.js')}\nreturn { SHELVES, entry, finds, pieces };`)();
const ask = (q) => SHELVES.flatMap((s) => s.tools.filter((t) => finds(q, entry(t, s))).map((t) => t.name));

test('a plural finds its singular', () => {
  for (const q of ['packets', 'packet']) assert.ok(['Wireshark', 'tcpdump'].every((n) => ask(q).includes(n)), q);
  assert.deepEqual(ask('hashes'), ask('hash'));
});
test('a word is found at its beginning, not inside another', () => {
  assert.deepEqual(ask('aws'), ['Prowler']);
});
test('the hyphen of Wi-Fi does not matter', () => {
  assert.deepEqual(ask('wifi'), ask('Wi-Fi'));
  assert.ok(ask('wifi').includes('Kismet'));
});
test('several words narrow the search, and small words do not count', () => {
  assert.deepEqual(ask('memory'), ['Volatility 3']);
  assert.deepEqual(ask('image of the memory'), ['Volatility 3']);
  assert.deepEqual(ask('deleted files'), ['Autopsy', 'Foremost']);
});
test('a photo leads to the tool that reads what is in it', () => {
  assert.ok(ask('photo').includes('ExifTool'));
});
test('nothing asked finds everything, and every tool finds itself', () => {
  const all = SHELVES.flatMap((s) => s.tools.map((t) => t.name));
  assert.deepEqual(ask(''), all);
  for (const n of all) assert.ok(ask(n).includes(n), n);
});
test('the pieces of a text put it together again', () => {
  const text = 'Captures Wi-Fi traffic and lets you read it packet by packet.';
  const cut = pieces('wifi packets', text);
  assert.equal(cut.map((p) => p[0]).join(''), text);
  assert.deepEqual(cut.filter((p) => p[1]).map((p) => p[0]), ['Wi-Fi', 'packet', 'packet']);
  const whole = pieces('deleted files', 'Recovers deleted files from a disk');
  assert.deepEqual(whole.filter((p) => p[1]).map((p) => p[0]), ['deleted', 'files']);
});
