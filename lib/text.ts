// The first sentence of a passage, for cards with room for one. A sentence ends at . ! or ?
// followed by a capital, so abbreviations like "c. 500" stay inside it; a first sentence over
// 160 characters is cut at its first semicolon.
export function lede(text: string): string {
  const m = text.match(/^[\s\S]{50,}?[.!?](?=\s+[A-Z(‘'"])/);
  let l = m ? m[0] : text;
  if (l.length > 160) {
    const k = l.indexOf(';');
    if (k > 40) l = `${l.slice(0, k)}.`;
  }
  return l;
}

// "Huacatay (Peruvian black mint)" -> "Huacatay", for chips and buttons.
export function shortName(name: string): string {
  return name.replace(/ \(.*\)$/, '');
}

export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
