import { useCallback, useEffect, useState, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [NumberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const generatePassword = useCallback(() => {

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (NumberAllowed) str += "0123456789"
    if (charAllowed) str += "~!@#$%^&*()_-+=`?/"

    for (let i = 1; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)

      pass += str.charAt(char)
    }

    setPassword(pass)
  },
    [length, NumberAllowed, charAllowed, setPassword])

  const passwordReference = useRef(null)

  const copyPasswordToClipBoard = useCallback(() => {
    passwordReference.current?.select()
    passwordReference.current?.setSelectionRange(0, length)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    generatePassword()
  },
    [length, charAllowed, NumberAllowed, generatePassword])

  return (
    <>
      <div className="bg-gray-700 rounded-lg p-5 w-full max-w-lg mx-auto mt-10">
        <h1 className='text-xl font-bold text-center '>Password Generator</h1>

        <div className="w-full bg-white rounded-lg overflow-hidden my-5 flex">
          <input
            type="text"
            value={password}
            placeholder='Password'
            readOnly
            ref={passwordReference}
            className='w-full px-2 py-3 border-none outline-none text-black'
          />
          <button className='outline-none border-none py-3 px-2 bg-blue-700 text-white cursor-pointer' onClick={copyPasswordToClipBoard}>copy</button>
        </div>

        <div className="flex w-full">
          <div>
            <input
              type="range"
              name="range"
              id="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className='cursor-pointer mr-2'
            />
            <label htmlFor="range">Length {length}</label>
          </div>

          <div className="mx-4">
            <input
              type="checkbox"
              id="number"
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            <label htmlFor="number" className='cursor-pointer select-none'>Number</label>
          </div>


          <div className="mx-4">
            <input
              type="checkbox"
              id="char"
              onChange={() => setCharAllowed((prev) => !prev)}
            />
            <label htmlFor="char" className='cursor-pointer select-none'>Charectors</label>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
