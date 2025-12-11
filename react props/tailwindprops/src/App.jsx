import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'


function App() {

  return{
    author : "fahim",
    year : 2025
  }

  function authorDetails(){
    return{
      location : "Hangu",
      education : "BS-CS",
      living :"Peshawar"
    }
  }

  return (
   <>
      <h1 className='bg-gray-700 p-4 rounded-xl hover:bg-black cursor-pointer mb-4'>Hello from react and Tailwind</h1>

    <Card title = "Top Books" imgURL = "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg" details = {{author : "fahim khan", year : 2025}} onClick={authorDetails}/>

   </>
  )
}

export default App
