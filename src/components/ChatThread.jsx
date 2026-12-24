import { useLayoutEffect, useRef } from 'react'
import TypingIndicator from './TypingIndicator.jsx'
import './ChatThread.css'

export default function ChatThread({ question, words, typing, complete }) {
  const threadRef = useRef(null)
  const followRef = useRef(true)

  useLayoutEffect(() => {
    const thread = threadRef.current
    if (followRef.current) thread.scrollTop = thread.scrollHeight
  }, [words.length, complete])

  // Stop following while she scrolls up to reread; resume near the end.
  function handleScroll() {
    const thread = threadRef.current
    const remaining =
      thread.scrollHeight - thread.scrollTop - thread.clientHeight
    followRef.current = remaining < 60
  }

  return (
    <div className="thread" ref={threadRef} onScroll={handleScroll}>
      <div className="thread-column">
        <p className="question">{question}</p>
        <div className="reply" aria-live="polite" aria-busy={!complete}>
          <p className="reply-name">Jeje</p>
          {typing ? (
            <TypingIndicator />
          ) : (
            <p className="reply-text">
              {words.map((word, index) => (
                <span key={index}>{word}</span>
              ))}
            </p>
          )}
        </div>
        {complete && (
          <p className="signoff">Merry Christmas, from Jeje and Daddy Echo</p>
        )}
      </div>
    </div>
  )
}
