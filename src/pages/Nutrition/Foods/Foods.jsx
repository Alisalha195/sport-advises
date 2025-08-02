import React from "react";
import './Foods.css'
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../../../Component/Hero/Hero";
import { Nutrition_Sources } from "../../../Component/Assets/assets";
const Foods = () => {
    const { name, id } = useParams()
    const navigate = useNavigate()
    const foods = Nutrition_Sources[name][id]['food']
    return (
        <div>
            <Hero title={'foods'} paragraph={'will find every thind about food'} />
            <div className="foods section">
                <div className="section-container">
                    <div className="section-content">
                        <div className="section-header">
                            <button type="" className="btn" onClick={() => navigate(-1)}>Back</button>
                        </div>
                        <div className="table-wrapper">
                            <h1>{id}</h1>
                            <table>
                                <thead>
                                    <th>name</th>
                                    <th>protein per(100g)</th>
                                    <th>fat per(100g)</th>
                                    <th>carb per(100g)</th>
                                    <th>calories per(100g)</th>
                                    <th>notes</th>
                                </thead>
                                <tbody>
                                   {foods.map(item=>(
                                     <tr>
                                        <td>{item.name}</td>
                                        <td>{item.protein}g</td>
                                        <td>{item.fat}g</td>
                                        <td>{item.carb}g</td>
                                        <td>{item.calories}cal</td>
                                        <td>{item.notes}</td>
                                     </tr>
                                   ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Foods