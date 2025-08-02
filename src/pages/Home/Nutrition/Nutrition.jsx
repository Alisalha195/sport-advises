import React from "react";
import './Nutrition.css'
import { foodImages } from "../../../Component/Assets/assets";
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
const Nutrition = () => {
    const nutritionResurce = [
        [
            { id: 1, title: 'eggs', category: 'protein', protein: 11, fat: 10, carb: 10, calories: 100, image: foodImages.eggs },
            { id: 2, title: 'fish', category: 'protein', protein: 25, fat: 10, carb: 10, calories: 100, image: foodImages.fish },
            { id: 1, title: 'mail', category: 'protein', protein: 23, fat: 10, carb: 10, calories: 100, image: foodImages.mail },
            { id: 1, title: 'milk', category: 'protein', protein: 10, fat: 10, carb: 10, calories: 100, image: foodImages.milk },
        ],
        [
            { id: 1, title: 'eggs', category: 'protein', protein: 11, fat: 10, carb: 10, calories: 100, image: foodImages.eggs },
            { id: 2, title: 'fish', category: 'protein', protein: 25, fat: 10, carb: 10, calories: 100, image: foodImages.fish },
            { id: 1, title: 'mail', category: 'protein', protein: 23, fat: 10, carb: 10, calories: 100, image: foodImages.mail },
            { id: 1, title: 'milk', category: 'protein', protein: 10, fat: 10, carb: 10, calories: 100, image: foodImages.milk },
        ],
        [
            { id: 1, title: 'eggs', category: 'protein', protein: 11, fat: 10, carb: 10, calories: 100, image: foodImages.pasta },
            { id: 2, title: 'fish', category: 'protein', protein: 25, fat: 10, carb: 10, calories: 100, image: foodImages.fish },
            { id: 1, title: 'mail', category: 'protein', protein: 23, fat: 10, carb: 10, calories: 100, image: foodImages.mail },
            { id: 1, title: 'milk', category: 'protein', protein: 10, fat: 10, carb: 10, calories: 100, image: foodImages.milk },
        ],
        [
            { id: 1, title: 'eggs', category: 'protein', protein: 11, fat: 10, carb: 10, calories: 100, image: foodImages.eggs },
            { id: 2, title: 'fish', category: 'protein', protein: 25, fat: 10, carb: 10, calories: 100, image: foodImages.fish },
            { id: 1, title: 'mail', category: 'protein', protein: 23, fat: 10, carb: 10, calories: 100, image: foodImages.mail },
            { id: 1, title: 'milk', category: 'protein', protein: 10, fat: 10, carb: 10, calories: 100, image: foodImages.milk },
        ],
    ]
    return (
        <div className="nutrition">
            <div className="nutrition-container">
                <div className="nutrition-content">
                    <SectionTitle h1={'nutrition'} p={'your muscles built in kitchen not gym'}/>
                    <div className="nutrition-wrapper">
                        {nutritionResurce.map(
                            (resource, index) => (
                                <div className="nutrition-resource" key={index}>
                                    {resource.map((item, index) => (
                                        <div className="food" key={index}>
                                            <div className="food-image">
                                                <img src={item.image} alt="" />
                                            </div>
                                            <div className={index % 2 === 0 ? 'food-details left' : 'food-details right'} >
                                                <div>
                                                    <h1>name:</h1>
                                                    <p>{item.title}</p>
                                                </div>
                                                <hr />
                                                <div style={{display:'flex',justifyContent:'space-between'}}>
                                                    <div>
                                                        <h1>protein quantity</h1>
                                                        <p>{item.protein}g in 100g</p>
                                                    </div>
                                                    <div>
                                                        <h1>carb quantity</h1>
                                                        <p>{item.carb}g in 100g</p>
                                                    </div>
                                                </div>
                                                <hr />

                                                <div style={{display:'flex',justifyContent:'space-between'}}>
                                                    <div>
                                                        <h1>fat quantity</h1>
                                                        <p>{item.fat}g in 100g</p>
                                                    </div>
                                                    <div>
                                                        <h1>calories quantity</h1>
                                                        <p>{item.calories}g in 100g</p>
                                                    </div>
                                                </div>
                                                <hr />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Nutrition