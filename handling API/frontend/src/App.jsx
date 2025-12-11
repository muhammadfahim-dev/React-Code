import { use, useActionState, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios"

function App() {

  const [products, setProducts] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")

  useEffect(() => {
    const controller = new AbortController()
      ; (async () => {
        try {
          setError(false)
          setLoading(true)

          const response = await axios.get("/api/products?search=" + search, {
            signal: controller.signal
          })
          setProducts(response.data)

          setLoading(false)

        } catch (error) {
          if (axios.isCancel(error)) {
            console.log("request cancle", error.message)
            return
          }
          setError(true)
          setLoading(false)
        }
      })()

    return () => {
      controller.abort()
    }
  }, [search])

  // const [products, error, loading] = customQuary("/api/products")

  if (error) {
    return <h3>something went wrong while fetching the data</h3>
  }

  if (loading) {
    return <h3>loading ....</h3>
  }

  return (
    <>
      <h1>Hello from React</h1>
      <input
        type="text"
        placeholder='search here'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <h3>Products : {products.length}</h3>
    </>
  )
}

export default App


const customQuary = (URL) => {

}