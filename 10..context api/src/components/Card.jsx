import React from "react";
import { useTheme } from "../context/ThemeProvider";

function Card() {
  const { theme, textColor, toggleTheme } = useTheme();

  return (
    <div className="w-full h-screen bg-gray-500">
      <div
        className={`
          ${theme === "light" ? "bg-white text-black" : "bg-black text-white"}
          w-[500px] h-[300px] absolute top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2 rounded overflow-hidden
        `}
        // style={{ color: textColor }} // Optional if you want dynamic color
      >
        <div className="flex overflow-hidden gap-3 p-4">
          <div>
            <img src="/1760543402756.jpg" alt="" className="w-40" />
            <h1 className="text-xl font-bold">Muhammad Fahim</h1>
            <p className="text-sm">Instructor at Xplore Learning Academy</p>
          </div>

          <div className="w-[250px]">
            <h1 className="text-xl font-bold pt-2">Experience</h1>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis quas esse
              exercitationem maiores totam ullam odit omnis, quia distinctio corporis animi harum.
            </p>

            <button
              onClick={toggleTheme}
              className="mt-3 border border-gray-300 cursor-pointer px-3 py-2 rounded-xl bg-black text-white"
            >
              Change Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
