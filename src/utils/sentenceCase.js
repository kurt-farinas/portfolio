// Labels are stored in capitals for the Creative side; the Professional side reads them as normal words.
const KEEP = ['OJT', 'PMPC', 'DTR', 'DepEd', 'UI', 'UI/UX', 'Presidential List', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const kept = new Map(KEEP.map(word => [word.toLowerCase(), word]));

export function sentenceCase(text) {
  return text.toLowerCase().replace(/presidential list|[a-z]+(\/[a-z]+)?/g, (word, _, at) => kept.get(word) ?? (at === 0 ? word[0].toUpperCase() + word.slice(1) : word));
}
