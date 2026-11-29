import { CRLF, cup, sgr, CSI } from '../helpers/esc.mjs';

export default [
  { name: 'CJK wide chars', options: { cols: 20, rows: 4 }, chunks: ['中文字符 日本語 한국어' + CRLF + 'ａｂｃ全角'] },
  { name: 'wide char at line end wraps', options: { cols: 10, rows: 4 }, chunks: ['123456789中', CRLF, '12345678中文', CRLF, '1234567890中'] },
  { name: 'wide char without wraparound', options: { cols: 10, rows: 3 }, chunks: [`${CSI}?7l`, '123456789中文', `${CSI}?7h`] },
  { name: 'emoji and VS16', options: { cols: 20, rows: 4 }, chunks: ['😀 ❤️ ☺️ ✔️ 🏳️', CRLF, '#️⃣ 1️⃣ ©️'] },
  { name: 'ZWJ sequences and skin tones', options: { cols: 30, rows: 4 }, chunks: ['👨‍👩‍👧‍👦 👩🏽‍💻 🏳️‍🌈 👍🏿', CRLF, '🧑‍🤝‍🧑x'] },
  { name: 'combining marks', options: { cols: 20, rows: 4 }, chunks: ['é ǟ ñ', CRLF, 'Z͓͔͑͒ क्षि', CRLF, '́lead'] },
  { name: 'combining split across writes', options: { cols: 20, rows: 3 }, chunks: ['e', '́', 'x', '̈', '中', '́'], awaitEach: true },
  { name: 'surrogate pair split across writes', options: { cols: 20, rows: 3 }, chunks: ['a\ud83d', '\ude00b', '\ud83d', '\udc4d\ud83c', '\udffd'], awaitEach: true },
  { name: 'overwrite half of wide char', options: { cols: 10, rows: 3 }, chunks: ['中文字', `${cup(1, 2)}x`, `${cup(1, 3)}${CSI}P`, `${cup(1, 5)}${CSI}@`] },
  { name: 'wide chars with attributes', options: { cols: 12, rows: 3 }, chunks: [`${sgr(1, 31, 44)}中${sgr(4)}文${sgr(0)}字`] },
  { name: 'control and C1 like chars', options: { cols: 20, rows: 3 }, chunks: ['a\x00b\x7fc\u0085d\u009be f'] },
];
