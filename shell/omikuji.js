export const LEVELS = ['大吉', '吉', '中吉', '小吉', '末吉'];
const WEIGHTS = [16, 24, 20, 20, 20];

function rnd() {
try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; } catch (e) { return Math.random(); }
}
export function draw(words, r = rnd) {
let x = r() * WEIGHTS.reduce((a, b) => a + b, 0), i = 0;
while (i < WEIGHTS.length - 1 && x >= WEIGHTS[i]) { x -= WEIGHTS[i]; i++; }
const list = (words && words[LEVELS[i]]) || [''];
return { level: i, word: Math.floor(r() * list.length) % list.length };
}
export function keyOf(raw) {
let h = 0x811c9dc5;
for (let i = 0; i < raw.length; i++) { h ^= raw.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
return 'k' + h.toString(36);
}
export const KATA = ['kuwaeru', 'e'];
