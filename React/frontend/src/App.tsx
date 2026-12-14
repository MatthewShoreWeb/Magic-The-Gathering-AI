import { useRef, useState } from 'react'

import './App.css'

const nodeEndpoint = 'http://localhost:3000';

function App() {
  const textArea = useRef<HTMLTextAreaElement | null>(null);
  const [response, updateResponse] = useState('');

  async function submitPrompt(prompt: string): Promise<string | undefined> {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    try {
      const response = await fetch(`${nodeEndpoint}/deck-advice`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const data = await response.json();
      updateResponse(data.advice);

      if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      return data.advice;
    } catch (error) {
      console.error('Failed to get deck advice:', error);
    }
  }

  const handleFileUpload = async(event: any) => {
    const file = event.target.files?.[0];
    if (!file) return;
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
            <input type="file" onChange={handleFileUpload} />
            <button onClick={() => {
              submitPrompt(textArea.current?.value ?? '');
            }}>Submit</button>
          </div>
        </div>
        <div id='prompt'>
          <p>Response</p>
          <p>{response}</p>
        </div>
      </main>
    </div>
  )
}

export default App
