import { useState } from 'react';
import './AddMeal.css'
import { IoMdClose } from "react-icons/io";
import { Nutrition_Sources } from '../../../../Component/Assets/assets';
const AddMeal = ({ setIsAddMealAreaVisible }) => {
    const foods = Object.values(Nutrition_Sources).flat()
    const intialValue = {
        quantity: 100,
        food: null,
        time: 'breafast'
    }
    const macronCalculate = (macron, quantity) => {
        return Math.round(macron * quantity / 100)
    }
    const [meal, setMeal] = useState(intialValue)
    const handleChange = (event) => {
        const { name, value } = event.target;
        setMeal(prev => ({ ...prev, [name]: name === 'food' ? JSON.parse(value) : value }))
    }
    const handleSubmit = (event) => {
        event.preventDefault()
        //اضافة الابجيكت الى قاعة البياات
        setMeal(prev => intialValue)

    }
    return (
        <div className='add-meal'>
            <button type="" className='add-meal-close' onClick={() => setIsAddMealAreaVisible(prev => false)}><IoMdClose /></button>
            <div className='add-meal-box'>
                <div className='header'>
                    <h2>Add Meal</h2>
                    <button type="" onClick={() => setIsAddMealAreaVisible(prev => false)}><IoMdClose /></button>
                </div>
                <hr />
                <form className='add-meal-form' onSubmit={handleSubmit}>
                    <div className='field whole-space'>
                        <label for="">meal name :</label>
                        <select name='food' className='input' onChange={handleChange}>
                            {
                                foods.map(item => (
                                    Object.values(item).flat().map(item => (
                                        item.food.map(food => (
                                            <option value={JSON.stringify({
                                                protein: food.protein,
                                                carbs: food.carbs,
                                                fats: food.fats,
                                                calories: food.calories,
                                            })}>
                                                {food.name}
                                            </option>
                                        ))
                                    ))
                                ))
                            }
                        </select>
                    </div>
                    <div className='field whole-space'>
                        <label for="">meal quantity(g):</label>
                        <input type="" name="quantity" value={meal.quantity} className='input' onChange={handleChange} />
                    </div>
                    <div className='field whole-space'>
                        <label for="">meal time :</label>
                        <select className='input' name='time' value={meal.time} onChange={handleChange}>
                            <option value="breafast">breafast</option>
                            <option value="lunch">lunch</option>
                            <option value="dinner">dinner</option>
                            <option value="snack">snack</option>
                            <option value="afterworkout">after workout</option>
                            <option value="beforeworkout">before workout</option>
                        </select>
                    </div>
                    <div className='field'>
                        <label for="">protein :</label>
                        <input type="" name="protein" value={meal.food && macronCalculate(meal.food.protein, meal.quantity)} readOnly className='input' />
                    </div>
                    <div className='field'>
                        <label for="">carb :</label>
                        <input type="" name="carb" value={meal.food && macronCalculate(meal.food.carbs, meal.quantity)} readOnly className='input' />
                    </div>
                    <div className='field'>
                        <label for="">fats :</label>
                        <input type="" name="fats" value={meal.food && macronCalculate(meal.food.fats, meal.quantity)} readOnly className='input' />
                    </div>
                    <div className='field'>
                        <label for="">calories :</label>
                        <input type="" name="calories" value={meal.food && macronCalculate(meal.food.calories, meal.quantity)} readOnly className='input' />
                    </div>
                    <button type="submit">save meal</button>
                </form>
            </div>
        </div>
    )
}
export default AddMeal