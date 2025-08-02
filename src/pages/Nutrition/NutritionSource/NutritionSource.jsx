import React from "react";
import './NutritionSource.css';
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../../../Component/Hero/Hero";
import { Nutrition_Sources } from "../../../Component/Assets/assets";
const NutritionSource = () => {
    const navigate = useNavigate()
    const { name } = useParams()
    const categories = Object.entries(Nutrition_Sources[name])
    return (
        <div>
            <Hero
                title={'nutrition source'}
                paragraph={'your comprehensive guide in the nutrition world'}
            />
            <div className="nutrition-source section">
                <div className="section-container">
                    <div className="section-content">
                        <div className="section-header">
                           <button type="" className="btn" onClick={()=>{navigate(-1)}}>back</button>
                        </div>
                        <div className="nutrition-source-wrapper">
                        {categories.map(([category, value]) => (
                                <div className="category" onClick={() => navigate(`/nutrition/nutrition-sources/${name}/${category}`)}>
                                    <div className="image">
                                        <img src={value.image} alt={category} />
                                    </div>
                                    <h1>{category}</h1>
                                </div>
                            ))}
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}
export default NutritionSource