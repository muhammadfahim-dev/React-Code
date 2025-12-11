import { useState } from "react"

function App() {
  let [color, setColor] = useState("black")


  return (
    <div className="w-full h-screen " style={{backgroundColor : color}}>
      <div className="fixed justify-center items-center flex flex-wrap gap-3 p-2 rounded-xl bottom-12 w-full">
        <div className="flex justify-center items-center bg-white rounded-xl flex-wrap p-2 gap-3"> 

        <button className="px-4 py-2 rounded-2xl text-white" style={{backgroundColor: "red"}} onClick={() => setColor("red")}>Red</button>

        <button className="px-4 py-2 rounded-2xl text-white" style={{backgroundColor: "blue"}} onClick={() => setColor("blue")}>blue</button>

        <button className="px-4 py-2 rounded-2xl text-black" style={{backgroundColor: "white"}}onClick={() => setColor("white")}>white</button>

        <button className="px-4 py-2 rounded-2xl text-white" style={{backgroundColor: "black"}} onClick={() => setColor("black")}>black</button>
        </div>
      </div>
    </div>
  )
}

export default App
