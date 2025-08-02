import React from "react";
import './NutritionSystems.css'
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
import { Nutrition_Systems } from "../../../Component/Assets/assets";
import { useNavigate } from "react-router-dom";
const NutritionSystems = () => {
    const navigate=useNavigate()
    return (
        <div className="nutrition-systems">
            <div className="nutrition-systems-container">
                <div className="nutrition-systems-content">
                    <SectionTitle h1={'nutrition systems'} p={'5 suitable  sytems for all goals'} />
                    <div className="nutrition-systems-wrapper">
                        {
                            Nutrition_Systems.map(system => (
                                <div className="system">
                                    <div className="wrapper">
                                        <div className="content">
                                            <h1>{system.name}</h1>
                                            <p>{system.goal}</p>
                                            <button type="" className="btn" onClick={()=>{navigate(`nutrition-systems/${system.name}`)}}>lern more</button>
                                        </div>
                                    </div>
                                </div>
                            ))

                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NutritionSystems