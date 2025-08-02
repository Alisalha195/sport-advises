import React, { useState } from "react";
import './DelayMealsDetails.css'
import SectionTitle from "../../../../Component/sectionTitle/SectionTitle";
import { FaEdit, FaTrash } from "react-icons/fa";
import { users } from "../../../../Component/Assets/assets";
import AddMeal from "../AddMeal/AddMeal";
const DelayMealsDetails = () => {
    const [meals, setMeals] = useState(users[0]['delay meals'])
    const calculateMealTotal = (mealtems) => {
        return mealtems.reduce((total, item) => {
            total.protein += item.protein;
            total.carbs += item.carbs;
            total.fats += item.fats;
            total.calories += item.calories;
            return total
        }, { protein: 0, carbs: 0, fats: 0, calories: 0 })

    }
    const [isAddMealAreaVisible, setIsAddMealAreaVisible] = useState(false)
    return (
        <div className="today-meals-details">

            <div className="section-content">
                <SectionTitle h1={'today meals details'} p={'you can sea today meals statistics'} />

                <div className="meal">
                    <div className="table-wrapper">
                        <table className="table">
                            <thead>
                                <th>meal</th>
                                <th>quantity</th>
                                <th>food</th>
                                <th>protein</th>
                                <th>carb</th>
                                <th>fat</th>
                                <th>cal</th>
                                <th>edit</th>
                                <th>delete</th>
                                <th>total protein</th>
                                <th>total carb</th>
                                <th>total fat</th>
                                <th>total cal</th>

                            </thead>
                            <tbody>
                                { Object.entries(meals).map(([name, meal]) => (
                                        meal.map((item, index) => (
                                            <tr>
                                                {index == 0 ? <td rowSpan={meal.length}>{name}</td> : ''}
                                                <td>{item.quantity}</td>
                                                <td>{item.name}</td>
                                                <td>{item.protein}</td>
                                                <td>{item.carbs}</td>
                                                <td>{item.fats}</td>
                                                <td>{item.calories}</td>
                                                <td><button type="" className="btn success"><FaEdit /></button></td>
                                                <td><button type="" className="btn danger"><FaTrash /></button></td>
                                                {index == 0 ? <td rowSpan={meal.length}>{calculateMealTotal(meal).protein}</td> : ''}

                                                {index == 0 ? <td rowSpan={meal.length}>{calculateMealTotal(meal).carbs}</td> : ''}

                                                {index == 0 ? <td rowSpan={meal.length}>{calculateMealTotal(meal).fats}</td> : ''}

                                                {index == 0 ? <td rowSpan={meal.length}>{calculateMealTotal(meal).calories}</td> : ''}

                                            </tr>
                                        ))
                                    ))
                                }
                            </tbody>

                        </table>
                    </div>
                    <button type="" className="add-meal-btn" onClick={()=>setIsAddMealAreaVisible(prev=>true)}>add meal +</button>
                </div>
            </div>

            {isAddMealAreaVisible&& <AddMeal setIsAddMealAreaVisible={setIsAddMealAreaVisible}/>}
        </div>

    )
}
export default DelayMealsDetails