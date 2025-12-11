import React from "react";
import { useState } from "react";

function Card(props) {
    
    const {title, imgURL, details, onClick} = props
    const {author, year} = details

    let [authorInfo, setAuthorInfo] = useState(null)


    function handleButton(){
        let info = onClick()
        setAuthorInfo(info)
    }

    return(
        

      <div className="max-w-xs p-6 rounded-md shadow-md bg-black mt-4">
        <img
          src={imgURL}
          alt=""
          className="object-cover object-center w-full rounded-md h-72 bg-gray-500 hover:scale-105 duration-300 cursor-pointer"
        />
        <div className="mt-6 mb-2">
          <span className="block text-sm font-medium font-mono tracking-widest uppercase text-indigo-400">
            Title
          </span>
          <h2 className="text-xl font-semibold tracking-wide">{title}</h2>
        </div>
        <p className="text-gray-300">
        </p>

         <h2>author {author}</h2>
         <h3>Year {year}</h3>

        <button onClick={handleButton}>view details</button>
        
 {/* Render details when available */}
      {authorInfo && (
        <div className="mt-4">
          <p>Location: {authorInfo.location}</p>
          <p>Education: {authorInfo.education}</p>
          <p>Living: {authorInfo.living}</p>
        </div>
      )}

      </div>
    )
}

export default Card