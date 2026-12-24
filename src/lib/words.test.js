import { describe, expect, it } from 'vitest'
import plan from '../../PLAN.md?raw'
import { message } from '../content/message.js'
import { pauseAfter, splitWords } from './words.js'

describe('the message', () => {
  it('matches the wording in PLAN.md exactly', () => {
    const quoted = plan.split('## Message')[1].match(/^> (.*)$/m)[1].trimEnd()
    expect(message).toBe(quoted)
  })

  it('survives being split into words', () => {
    expect(splitWords(message).join('')).toBe(message)
  })

  it('takes roughly a minute to reveal', () => {
    const total = splitWords(message).reduce((ms, w) => ms + pauseAfter(w), 0)
    expect(total).toBeGreaterThan(50_000)
    expect(total).toBeLessThan(70_000)
  })
})

describe('pauseAfter', () => {
  it('waits longest after a full stop, then a comma', () => {
    expect(pauseAfter('mommy ')).toBe(180)
    expect(pauseAfter('mommy, ')).toBeGreaterThan(pauseAfter('mommy '))
    expect(pauseAfter('mommy. ')).toBeGreaterThan(pauseAfter('mommy, '))
  })
})
