import { useCallback, useEffect, useRef, useState } from 'react'
import ChatThread from './components/ChatThread.jsx'
import Composer from './components/Composer.jsx'
import Finale from './components/Finale.jsx'
import Greeting from './components/Greeting.jsx'
import SnowCanvas from './components/SnowCanvas.jsx'
import { message } from './content/message.js'
import { useWordStream } from './hooks/useWordStream.js'
import { isUnlockPhrase } from './lib/isUnlockPhrase.js'
import './App.css'

// Long enough for the finale to fade in fully over the chat.
const FADE_MS = 2000

// idle → typing → replying → holding → finale
const TIMED_STATES = {
  typing: { next: 'replying', after: 1500 },
  holding: { next: 'finale', after: 1000 },
}

export default function App() {
  const [state, setState] = useState('idle')
  const [question, setQuestion] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [chatGone, setChatGone] = useState(false)
  const ledgeRef = useRef(null)

  const startHolding = useCallback(() => setState('holding'), [])
  const words = useWordStream(message, state === 'replying', startHolding)

  useEffect(() => {
    const timed = TIMED_STATES[state]
    if (!timed) return
    const timer = setTimeout(() => setState(timed.next), timed.after)
    return () => clearTimeout(timer)
  }, [state])

  useEffect(() => {
    if (state !== 'finale') return
    const timer = setTimeout(() => setChatGone(true), FADE_MS)
    return () => clearTimeout(timer)
  }, [state])

  function handleSend(text) {
    if (state !== 'idle') return
    if (!isUnlockPhrase(text)) {
      setShowHint(true)
      return
    }
    setShowHint(false)
    document.activeElement?.blur() // closes the phone keyboard
    setQuestion(text.trim())
    setState('typing')
  }

  const idle = state === 'idle'
  const finale = state === 'finale'

  return (
    <>
      {!chatGone && (
        <main className={idle ? 'app' : 'app app-chatting'} inert={finale}>
          <SnowCanvas ledgeRef={ledgeRef} faint={!idle} />
          <div className="stage">
            {idle ? (
              <Greeting />
            ) : (
              <ChatThread
                question={question}
                words={words}
                typing={state === 'typing'}
                complete={state === 'holding' || finale}
              />
            )}
          </div>
          <div className="dock">
            <div ref={ledgeRef}>
              <Composer onSend={handleSend} locked={!idle} />
            </div>
          </div>
          <div className="below" role="status">
            {showHint && <p className="hint">Try asking: What is this?</p>}
          </div>
        </main>
      )}
      {finale && <Finale />}
    </>
  )
}
