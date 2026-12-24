import { describe, expect, it } from 'vitest'
import { isUnlockPhrase } from './isUnlockPhrase.js'

describe('isUnlockPhrase', () => {
  it.each([
    'Hello',
    'hello',
    'HELLO',
    '  hello  ',
    'Hello!',
  ])('accepts %j', (text) => {
    expect(isUnlockPhrase(text)).toBe(true)
  })

  it.each(['', '   ', '!', 'hi', 'hello there', 'what is this?', 'hell'])(
    'rejects %j',
    (text) => {
      expect(isUnlockPhrase(text)).toBe(false)
    },
  )
})
