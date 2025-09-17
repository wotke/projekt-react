import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserProfile from './UserProfile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Pierwsza apka z react</h1>
      <UserProfile name="Tommy" description="uczen"/>
      <UserProfile name="Zbysiu" description="tak"/>
    </div>
  )
}

export default App
