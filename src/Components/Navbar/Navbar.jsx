import React from 'react'
import './Navbar.css';
import DarkMode from "../DarkMode/DarkMode"
// import hero from "../../../public/Assets/hero.jpg";
// import star from "../..Assets/glowing-star.png";
// import party from "../..Assets/party-face.png";


const Navbar = () => {
  return (
      <nav className="navbar">
        <h1>Cine Scope</h1>
        
        <div className="navbar_links">
           <DarkMode />
            <a href="#popular">Popular {" "} <img src="/Assets/fire.jpeg"  
            alt="hero emoji" className="navbar_emoji" /></a>
             <a href="#top_rated">Top Rated {" "} <img src="/Assets/star.jpeg"  
            alt="hero emoji" className="navbar_emoji" /></a>
             <a href="#upcoming">Upcoming {" "} <img src="/Assets/party.jpeg"  
            alt="hero emoji" className="navbar_emoji" /></a>

        </div>
      </nav>

    
  )
}

export default Navbar
