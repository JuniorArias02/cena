import { useState } from 'react'
import './App.css'
import FlowerBackground from './FlowerBackground'

function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <FlowerBackground />

      {isOpen ? (
        <div className="card-container">
          <div className="glass-card modal-card">
            <button className="close-button" onClick={() => setIsOpen(false)}>×</button>
            <p className="card-text">
              te invito unos sándwich con chocolate caliente, ¿te animas? <br />
              <span className="highlight">I wanna talk to you</span>
            </p>
          </div>
        </div>
      ) : (
        <button className="reopen-button" onClick={() => setIsOpen(true)}>
          💌
        </button>
      )}
    </>
  )
}

export default App
