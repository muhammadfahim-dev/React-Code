import React, { useContext, useState } from 'react'
import themeContext from "./Theme.js"

function ThemeProvider({ children }) {

    const [theme, setTheme] = useState("light")
    const [textColor, setTextColor] = useState("black")


    function toggleTheme() {
        setTheme(prev => prev === "light" ? "dark" : "light")
        setTextColor(prev => prev === "black" ? "white" : "black")
    }

    return (
        <themeContext.Provider value={{ theme, textColor, toggleTheme }}>
            {children}
        </themeContext.Provider>
    )
}

export default ThemeProvider

export const useTheme = () => useContext(themeContext)