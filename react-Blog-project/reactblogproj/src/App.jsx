import { useState, useEffect, use } from 'react'
import { useDispatch } from "react-redux"
import authService from './appwrite/auth.service.js'
import { login, logout } from "./store/authSlice.js"
import './App.css'
import { Footer, Header } from "./components"

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()


  useEffect(() => {

    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData))

        } else {
          dispatch(logout())

        }
      })
      .finally(() => {
        setLoading(false)
      })
  },
    [])

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className="w-full block">
        <Header />
        {/* outlit */}
        <Footer />
      </div>
    </div>
  ) : null
}

export default App
