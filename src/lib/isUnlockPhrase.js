// Accepts "Hello" in any case, with extra spaces or optional trailing "!".
export function isUnlockPhrase(text) {
  return /^\s*hello\s*!*\s*$/i.test(text)
}
