import { useState } from 'react'
import TaskList from './components/TaskList/TaskList'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TaskList />
    </>
  )
}

export default App
