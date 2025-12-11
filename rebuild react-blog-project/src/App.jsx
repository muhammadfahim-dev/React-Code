import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { Header, Container, Button, Login, Signup, PostForm, } from "./components"
import Post from './pages/Post.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Provider store={store}>
        <Header />
        <h1>Hello from react</h1>
        <Post />
      </Provider>
    </>
  )
}

export default App
