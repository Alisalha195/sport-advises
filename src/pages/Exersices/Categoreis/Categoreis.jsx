import React, { useEffect, useState } from "react";
import './Categoreis.css';
import { exercisesList } from "../../../Component/Assets/assets";
import { Link, useNavigate } from "react-router-dom";
const Categoreis = () => {
    const[categoryActive,setCategoryActive]=useState('')
    const categories=Object.entries(exercisesList)
    const navigate=useNavigate()
    return (
        <div className="exercises-categories">
            <div className="exercises-categories-container">
                <div className="exercises-categories-content">
                    {
                        categories.map(([category,content])=>(
                           <div className="exercises-category">
                             <div className="wrapper">
                                <div className="content">
                                    <div className="image">
                                        <img src={content.image} alt={category}/>
                                    </div>
                                    <div className="details">
                                        <h3 className="name">{category}</h3>
                                        <button type="" className="btn" onClick={()=>navigate(`/exersices/${category}`)}>show exercises</button>
                                    </div>
                                </div>
                             </div>
                           </div>
                        ))
                    }
                
             
                </div>
            </div>
        </div>
    )
}
export default Categoreis