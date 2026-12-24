const WORD_MS = 180
const COMMA_MS = 180
const SENTENCE_MS = 420

// Each piece keeps its trailing space, so joining them gives back the text.
export function splitWords(text) {
  return text.match(/\S+\s*/g) ?? []
}

// How long to wait after showing a word.
export function pauseAfter(word) {
  const end = word.trimEnd().at(-1)
  if (end === '.') return WORD_MS + SENTENCE_MS
  if (end === ',') return WORD_MS + COMMA_MS
  return WORD_MS
}
