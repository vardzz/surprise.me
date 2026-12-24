import { useEffect, useMemo, useState } from 'react'
import { pauseAfter, splitWords } from '../lib/words.js'

// Reveals `text` one word at a time while `active`, then calls `onDone` once.
export function useWordStream(text, active, onDone) {
  const words = useMemo(() => splitWords(text), [text])
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active || count >= words.length) return
    const wait = count === 0 ? 0 : pauseAfter(words[count - 1])
    const timer = setTimeout(() => {
      setCount(count + 1)
      if (count + 1 === words.length) onDone()
    }, wait)
    return () => clearTimeout(timer)
  }, [active, count, words, onDone])

  return words.slice(0, count)
}
