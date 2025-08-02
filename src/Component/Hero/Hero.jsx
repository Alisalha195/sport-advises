import React from "react";
import './Hero.css'
const Hero = ({ title, paragraph, image }) => {
   return (
      <div className="hero">

         <div className="hero-image">
            <img src={image} alt="" />
         </div>
         <div className="hero-content">
            <h1>{title}</h1>
            <p>{paragraph}</p>
         </div>

      </div>
   )
}
export default Hero