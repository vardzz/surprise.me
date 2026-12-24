import { describe, expect, it } from 'vitest'
import { isUnlockPhrase } from './isUnlockPhrase.js'

describe('isUnlockPhrase', () => {
  it.each([
    'What is this?',
    'what is this',
    'WHAT IS THIS?',
    '  what   is\tthis ?  ',
    'What is this??',
  ])('accepts %j', (text) => {
    expect(isUnlockPhrase(text)).toBe(true)
  })

  it.each(['', '   ', '?', 'hello', 'what is that?', 'whatisthis', 'so what is this?'])(
    'rejects %j',
    (text) => {
      expect(isUnlockPhrase(text)).toBe(false)
    },
  )
})
