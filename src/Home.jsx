import React from 'react'
import { Button } from '@sabirameen/component-library'

function App() {
  return (
    <div className="glass-card">
      <h1>Hello with Patched Library</h1>
      <Button onClick={() => alert('Clicked!')}>
        Click Me
      </Button>
    </div>
  )
}

export default App
