import { useState } from 'react'
import './Composer.css'

export default function Composer({ onSend, locked }) {
  const [value, setValue] = useState('')

  // A form gives Enter to send, including the phone keyboard's send key.
  function handleSubmit(event) {
    event.preventDefault()
    if (locked || !value.trim()) return
    onSend(value)
    setValue('')
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        disabled={locked}
        placeholder={locked ? '' : 'Ask: What is this?'}
        aria-label="Your message"
        autoComplete="off"
        enterKeyHint="send"
      />
      <button type="submit" aria-label="Send" disabled={locked || !value.trim()}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
        </svg>
      </button>
    </form>
  )
}
