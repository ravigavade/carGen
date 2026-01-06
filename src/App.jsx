import { useState } from 'react'
import './App.css'
import Scene from './components/Scene'

const COLORS = {
  Blue: '#1e4cff',
  Black: '#0a0a0a',
  White: '#f5f5f5',
  Gray: '#7a7a7a',
}

export default function App() {
  const [bodyColor, setBodyColor] = useState(COLORS.Blue)

  return (
    <>
      <Scene bodyColor={bodyColor} />

      <div className="ui">
        <h3>Body Color</h3>
        {Object.entries(COLORS).map(([name, value]) => (
          <button
            key={name}
            onClick={() => setBodyColor(value)}
            className={bodyColor === value ? 'active' : ''}
          >
            {name}
          </button>
        ))}
      </div>
    </>
  )
}
