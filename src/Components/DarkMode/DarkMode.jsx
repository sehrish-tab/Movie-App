import React from 'react'
import "./DarkMode.css"
import { Sun, Moon } from "lucide-react";

const DarkMode = () => {

    const setDarkTheme = () => {
        document.querySelector("body").setAttribute("data-theme", "dark");
        localStorage.setItem("selectedTheme", "dark")
    };

     const setLightTheme = () => {
        document.querySelector("body").setAttribute("data-theme", "light")
        localStorage.setItem("selectedTheme", "light")

    };

    const selectedTheme = localStorage.getItem("selectedTheme")
    if(selectedTheme === "light") {
        setLightTheme()
       
    } else {
        setDarkTheme()
    }

    const toggleTheme = e => {
        if(e.target.checked) {
            setDarkTheme()
        } else {
            setLightTheme()
        }
    }

  return (
    <div className="dark_mode">
        <input 
        className="dark_mode_input"
        type="checkbox"
        id="darkmode_toggle"
        onChange={toggleTheme}
        defaultChecked={selectedTheme !== "light"}
        />
        <label className="dark_mode_label"
        htmlFor="darkmode_toggle">
           <Sun />
           <Moon />
            </label>
      
    </div>
  )
}

export default DarkMode
