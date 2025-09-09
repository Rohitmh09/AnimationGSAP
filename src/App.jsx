import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AnimateItem from './Components/AnimateItem'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        Jay Shree Rma
        <AnimateItem/>
      </div>
    </>
  )
}

export default App
