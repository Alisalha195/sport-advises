import React from "react";
import './NutritionSystem.css'
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../../../Component/Hero/Hero";
import { Nutrition_Systems } from "../../../Component/Assets/assets";
const NutritionSystem = () => {
    const { name } = useParams()
    const system = Nutrition_Systems.find(item => (item.name == name))
    const navigate = useNavigate()
    return (
        <div>
            <Hero
                title={'nutrition systems'}
                paragraph={'suitable nutrition systems for all gaols'}
            />
            <div className="nutrition-system">
                <div className="nutrition-system-container">
                    <div className="nutrition-system-content">
                        <div className="content-header">
                            <button type="button" className="btn" onClick={() => { navigate(-1) }}>back</button>
                        </div>
                        <div className="nutrition-system-details">
                            <div className="detail">
                                <h1>system name :</h1>
                                <p>{system.name}</p>
                            </div>
                            <div className="detail">
                                <h1>system goal :</h1>
                                <p>{system.goal}</p>
                            </div>
                            <div className="detail">
                                <h1>system calories :</h1>
                                <p>{system.calories}</p>
                            </div>
                            <div className="detail">
                                <h1> protein quantity:</h1>
                                <p>{system.protein} gram</p>
                            </div>
                            <div className="detail">
                                <h1> carb quantity:</h1>
                                <p>{system.carb} gram</p>
                            </div>
                            <div className="detail">
                                <h1> fats quantity:</h1>
                                <p>{system.fats} gram</p>
                            </div>
                            <div className="table">
                            <table>
                                <thead>
                                    <th>time</th>
                                    <th>meal</th>
                                    <th>foods</th>
                                    <th>calories</th>
                                </thead>
                                <tbody>
                                    {
                                        system.mealPlan.map(item => (
                                            <tr>
                                                <td>{item.time}</td>
                                                <td>{item.Meal}</td>
                                                <td>{item.foods.map(food => (
                                                    <p>{food}</p>
                                                ))}</td>
                                                <td>{item.calories} calories</td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                            </div>
                          
                        </div>

                    </div>
                </div>
            </div>
        </div>

    )
}
export default NutritionSystem