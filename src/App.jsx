import { useRef } from 'react'
import Composer from './components/Composer.jsx'
import Greeting from './components/Greeting.jsx'
import SnowCanvas from './components/SnowCanvas.jsx'
import './App.css'

export default function App() {
  const ledgeRef = useRef(null)

  return (
    <main className="app">
      <SnowCanvas ledgeRef={ledgeRef} />
      <div className="stage">
        <Greeting />
      </div>
      <div className="dock">
        <div ref={ledgeRef}>
          <Composer onSend={() => {}} />
        </div>
      </div>
      <div className="below" />
    </main>
  )
}
