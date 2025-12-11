import { useState } from "react"


function ColorChanger(){
    let [color, setColor] = useState("black")

    let colors = [
        {name :"Red", value : "red", textColor :"white"},
        {name :"Blue", value : "blue", textColor :"white"},
        {name :"white", value : "white", textColor :"black"},
        {name :"black", value : "black", textColor :"white"},
    ]

    return(
         <div className="w-full h-screen " style={{backgroundColor : color}}>
      <div className="fixed justify-center items-center flex flex-wrap gap-3 p-2 rounded-xl bottom-12 w-full">
        <div className="flex justify-center items-center bg-white rounded-xl flex-wrap p-2 gap-3"> 

        {colors.map((c => (
            <button className="px-4 py-2 rounded-2xl" style={{backgroundColor: c.value, color: c.textColor}} onClick={() => setColor(c.value)}>{c.name}</button>
        )))}

        </div>
      </div>
    </div>
    )
}

export default ColorChanger