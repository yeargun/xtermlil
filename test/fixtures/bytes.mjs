// UTF-8 streams given as Uint8Array, split at every byte boundary.
const enc = new TextEncoder();
const text = 'héllo 世界 😀👍🏽 \x1b[1;31mrød\x1b[0m é \x1b]0;tï\x07end\r\n';
const bytes = enc.encode(text);

const fixtures = [
  { name: 'utf8 bytes one per write', options: { cols: 30, rows: 4 }, chunks: Array.from(bytes, b => Uint8Array.of(b)) },
  { name: 'utf8 bytes one per write awaited', options: { cols: 30, rows: 4 }, chunks: Array.from(bytes, b => Uint8Array.of(b)), awaitEach: true },
  { name: 'utf8 bytes whole', options: { cols: 30, rows: 4 }, chunks: [bytes] },
  { name: 'utf8 invalid bytes', options: { cols: 30, rows: 3 }, chunks: [Uint8Array.of(0x61, 0xff, 0x62, 0xc3, 0x63, 0xe4, 0xb8, 0x64, 0xf0, 0x9f, 0x98, 0x65, 0xed, 0xa0, 0x80, 0x66)] },
  { name: 'utf8 mixed string and bytes', options: { cols: 30, rows: 3 }, chunks: ['str ', bytes.subarray(0, 8), ' mid ', bytes.subarray(8)] },
];
for (let k = 1; k < bytes.length; k++) {
  fixtures.push({ name: `utf8 split at byte ${k}`, options: { cols: 30, rows: 4 }, chunks: [bytes.subarray(0, k), bytes.subarray(k)], awaitEach: true });
}
// The same stream as a JS string split at every UTF-16 unit, so escape sequences break everywhere too.
for (let k = 1; k < text.length; k++) {
  fixtures.push({ name: `string split at unit ${k}`, options: { cols: 30, rows: 4 }, chunks: [text.slice(0, k), text.slice(k)], awaitEach: true });
}
export default fixtures;
