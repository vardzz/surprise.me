import Composer from './components/Composer.jsx'
import Greeting from './components/Greeting.jsx'

export default function App() {
  return (
    <main className="app">
      <Greeting />
      <Composer onSend={() => {}} />
    </main>
  )
}
