import { useState } from 'react';
import './App.css'
import { useElevenLabsTextToSpeech } from './hooks/elevenlabsHooks'

function App() {
  const [ text, setText ] = useState('');
  const { generateSpeech, playCurrentAudio, isGenerating } = useElevenLabsTextToSpeech();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '20px' }}>
      <label htmlFor='text-input'>Enter text to convert to speech:</label>
      <input type='text' onChange={(e) => setText(e.target.value)} />
      <button onClick={() => generateSpeech(text, 'JBFqnCBsd6RMkjVDRZzb')}>Generate Speech</button>
      <button onClick={() => playCurrentAudio()} disabled={isGenerating}>Play Speech</button>
      {isGenerating && <p>Generating speech...</p>}
    </div>
  )
}

export default App
