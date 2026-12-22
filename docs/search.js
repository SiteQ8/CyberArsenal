// Finds tools by the job. Every word of the question has to begin a word of the entry, so "aws" no longer finds "flaws".
// A plural finds its singular, and wifi finds Wi-Fi. Small words such as "of" and "the" are left out.
const SMALL = /^(a|an|the|of|in|on|to|for|from|with|and|or|is|it|my|i|what|which|that)$/;

function wordsOf(question) {
  const all = question.toLowerCase().split(/[\s,]+/).map((w) => w.replace(/-/g, '')).filter(Boolean);
  const said = all.filter((w) => !SMALL.test(w));
  return (said.length ? said : all).map((w) => {
    if (w.length > 3 && /(s|x|z|ch|sh)es$/.test(w)) return w.slice(0, -2);
    return w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
  });
}
const pattern = (w) => [...w].map((c) => c.replace(/[.*+?^${}()|[\]\\]/, '\\$&')).join('-?');

/* what a tool can be found by */
const entry = (tool, shelf) => `${tool.name} ${tool.what} ${tool.tags} ${tool.lang || ''} ${shelf.name}`;

/* true when every word of the question is in the text */
function finds(question, text) {
  return wordsOf(question).every((w) => new RegExp(`(^|[^a-z0-9])${pattern(w)}`, 'i').test(text));
}

/* cuts a text into pieces, [words, whether they were asked for] */
function pieces(question, text) {
  const words = wordsOf(question);
  if (!words.length) return [[text, false]];
  const look = new RegExp(`(^|[^a-z0-9])((?:${words.map(pattern).join('|')})(?:e?s(?![a-z0-9]))?)`, 'gi');   // with its plural ending
  const out = [];
  let from = 0;
  for (let m = look.exec(text); m; m = look.exec(text)) {
    const at = m.index + m[1].length;
    if (at > from) out.push([text.slice(from, at), false]);
    out.push([m[2], true]);
    from = at + m[2].length;
    look.lastIndex = from;
  }
  if (from < text.length) out.push([text.slice(from), false]);
  return out;
}
