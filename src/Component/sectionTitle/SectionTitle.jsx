import React from "react";
import './SectionTitle.css'
const SectionTitle=({h1,p})=>{
 return(
    <div className="title">
    <h1>{h1}</h1>
    <p>{p}</p>
  </div>
 )
}
export default SectionTitle