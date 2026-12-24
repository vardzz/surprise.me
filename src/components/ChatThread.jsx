import TypingIndicator from './TypingIndicator.jsx'
import './ChatThread.css'

export default function ChatThread({ question, words, typing, complete }) {
  return (
    <div className="thread">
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
      </div>
    </div>
  )
}
