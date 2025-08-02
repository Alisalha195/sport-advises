import React from "react";
import './Plan.css'
import { useNavigate } from "react-router-dom";
const Plan=({id,image,name})=>{
    const navigate=useNavigate()
 return(
    <div className="single-plan" key={id}>
    <div className="wrapper">
        <div className="container">
            <div className="image">
                <img src={image} alt={name} />
            </div>
            <div className="contnet">
                <h1>{name} level</h1>
                <button className="btn" onClick={() => navigate(`/workout-plans/${id}`)}>view plan</button>
            </div>
        </div>
    </div>
</div>
 )
}
export default Plan