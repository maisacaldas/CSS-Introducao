import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center"
      style={{ backgroundColor: count >= 10 ? 'lightgreen' : 'undefined' }}>
        <div>
          <h1>Comece agora</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Contagem {count}
        </button>
      </section>

      <div className="ticks"></div>

    </>
  )
}

export default App
