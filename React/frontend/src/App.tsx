import { useRef } from 'react'

import './App.css'

function App() {
  const textArea = useRef<HTMLTextAreaElement | null>(null)

  function submitPrompt(prompt: String) {
    if (prompt === '') return;


  }


  return (
    <div id='app'>
      <header>
        <h1>Magic The Gathering Deck Builder</h1>
      </header>
      <main>
        <div id='prompt'>
          <p>How would you like to build your deck?</p>
          <textarea ref={textArea}></textarea>
          <div>
          <button>Upload document</button>
          <button onClick={() => {
            submitPrompt(textArea.current?.value ?? '');
          }}>Submit</button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
