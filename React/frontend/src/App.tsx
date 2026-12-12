import { useState } from 'react'

import './App.css'

function App() {


  return (
    <div id='app'>
      <header>
        <h1>Magic The Gathering Deck Builder</h1>
      </header>
      <main>
        <div id='prompt'>
          <p>Enter a prompt</p>
          <textarea></textarea>
          <button>Submit</button>
        </div>
      </main>
    </div>
  )
}

export default App
