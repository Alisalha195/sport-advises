import React, { useState } from "react";
import './NutritionCalculation.css'
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
const NutritionCalculation = () => {
    const intial={
        gender: 'male',
        weight: 1,
        height: 1,
        activity: 'moderate',
        age: 1,
        goal: 'maintain'
    }
    const [input, setInput] = useState(intial)
    const [errors, setErrors] = useState({})
    const [quantities, setQuantities] = useState({
        calories: 0,
        protein: 0,
        carb: 0,
        fats: 0,
    })

    const genderFactor = {
        male: 5,
        vemale: -161
    }
    const activityFactor = {
        sendetary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        veryActive: 1.9
    }
    const goalFactor = {
        loss: -500,
        gain: 500,
        maintain: 0
    }
    const handleChange = (event) => {
        const { name, value } = event.target
        setInput(input => ({ ...input, [name]: value }))
    }
    const reset = () => {
        setInput(intial)
    }
    const validation = () => {
        const newErrors = {}
        if (!input.age) {
            newErrors['age'] = 'Age field is required'
        }
        else if(!Number(input.age)){
            newErrors['age'] = 'Age field value must be number'
        }
        else if (input.age <= 0) {
            newErrors['age'] = 'Age field value must be more than 0'
        }
        if (!input.weight) {
            newErrors['weight'] = 'Weight field is required'
        }
        else if(!Number(input.weight)){
            newErrors['weight'] = 'Weight field value must be number'
        }
        else if (input.weight <= 0) {
            newErrors['weight'] = 'Weight field value must be more than 0'
        }
        if (!input.height) {
            newErrors['height'] = 'Height field is required'
        }
        else if(!Number(input.height)){
            newErrors['height'] = 'Height field value must be number'
        }
        else if (input.height <= 0) {
            newErrors['height'] = 'Height field value must be more than 0'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length===0
    }
    const handleSubmit = (event) => {
        event.preventDefault()
        if(validation())
        {const calories = Math.round(((10 * input.weight) + (6.25 * input.height) - (5 * input.age) + genderFactor[input.gender]) * activityFactor[input.activity]) + goalFactor[input.goal]
        const protein = Math.round(input.weight * 2.2)
        const fats = Math.round((calories * 0.25) / 9)
        const carb = Math.round((calories - fats * 9 - protein * 4) / 4)
        setQuantities(prev => ({ calories: calories, protein: protein, fats: fats, carb: carb }))}
    }

    return (
        <div className="nutrition-calculation">
            <div className="nutrition-calculation-container">
                <div className="nutrition-calculation-content">
                    <SectionTitle
                        h1={'nutrition calculation'}
                        p={'simple way to calculation your needed calories'}
                    />
                    <div className="calculation-box">
                        <div className="calculation-box-header">
                            <div className="item">
                                <h1> needed calories :</h1>
                                <p>{quantities.calories} calories</p>
                            </div>
                            <div className="item">
                                <h1> needed protein :</h1>
                                <p> {quantities.protein}g</p>
                            </div>
                            <div className="item">
                                <h1> needed carb :</h1>
                                <p> {quantities.carb}g</p>
                            </div>
                            <div className="item">
                                <h1>needed fats :</h1>
                                <p>{quantities.fats}g</p>
                            </div>

                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="field">
                                <label for="">Gender</label>
                                <select name="gender" value={input.gender} onChange={handleChange}>
                                    <option value="male">male</option>
                                    <option value="vemale">vemale</option>
                                </select>
                            </div>
                            <div className="field">
                                <label for="">activity level</label>
                                <select name="activity" value={input.activity} onChange={handleChange}>
                                    <option value="sendetary">No workout</option>
                                    <option value="light">Light(workout 1-3days in week)</option>
                                    <option value="moderate">Moderate(workout 3-5days in week)</option>
                                    <option value="active">Active(workout 6-7days in week)</option>
                                    <option value="veryActive">Very active(hard workout)</option>
                                </select>
                            </div>
                            <div className="field">
                                <label for="">goal</label>
                                <select name="goal" value={input.goal} onChange={handleChange}>
                                    <option value="loss">loss</option>
                                    <option value="maintain">maintain</option>
                                    <option value="gain">gain</option>

                                </select>

                            </div>
                            <div className="field">
                                <label for="">weight(kg)</label>
                                <input  name="weight"  value={input.weight} onChange={handleChange} />
                                {errors.weight && <p className="error">{errors.weight}</p>}
                            </div>
                            <div className="field">
                                <label for="">height(CM)</label>
                                <input  name="height" sources value={input.height} onChange={handleChange} />
                                {errors.height && <p className="error">{errors.height}</p>}

                            </div>
                            <div className="field">
                                <label for="">age(years)</label>
                                <input  name="age"  value={input.age} onChange={handleChange} />
                                {errors.age && <p className="error">{errors.age}</p>}

                            </div>
                            <div className="btns">
                                <button type="submit" className="btn">calculation</button>
                                <button type="rset" className="btn" onClick={reset}>reset</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default NutritionCalculation