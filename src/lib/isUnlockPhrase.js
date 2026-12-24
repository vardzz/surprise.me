// Accepts "What is this?" in any case, with extra spaces or without the "?".
export function isUnlockPhrase(text) {
  return /^\s*what\s+is\s+this\s*\?*\s*$/i.test(text)
}
