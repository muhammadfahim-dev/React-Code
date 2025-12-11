import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    fetch("/api/jokes")
      .then((response) => response.json())
      .then((data) => setJokes(data))
  }, [])

  return (
    <>
      <h1>Hello from frontend React</h1>
      <h2>JOKES : {jokes.length}</h2>

      {
        jokes.map(joke => (
          <div key={joke.id}>
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
