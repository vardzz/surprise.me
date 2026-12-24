import Composer from './components/Composer.jsx'
import Greeting from './components/Greeting.jsx'
import './App.css'

export default function App() {
  return (
    <main className="app">
      <div className="stage">
        <Greeting />
      </div>
      <div className="dock">
        <Composer onSend={() => {}} />
      </div>
      <div className="below" />
    </main>
  )
}
