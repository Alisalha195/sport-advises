import { useState } from 'react'
import './DelayStatics.css'
import '../../../../Component/sectionTitle/SectionTitle'
import { TbMeat } from "react-icons/tb";
import { FaFire } from "react-icons/fa"; import SectionTitle from '../../../../Component/sectionTitle/SectionTitle'
import { FaBowlRice } from "react-icons/fa6";
import { GiAvocado } from "react-icons/gi";
import { CiGlass } from "react-icons/ci";
import { users } from '../../../../Component/Assets/assets';
const DelayStatics = () => {
    const user=users[0]
    const meals=Object.values(user['delay meals']).flat();
    const calculateMealTotal = (mealtems) => {
        return mealtems.reduce((total, item) => {
            total.protein += item.protein;
            total.carbs += item.carbs;
            total.fats += item.fats;
            total.calories += item.calories;
            return total
        }, { protein: 0, carbs: 0, fats: 0, calories: 0 })
    }
    const [nutritionData, setNutritionData] = useState({
        calories: { consumed: calculateMealTotal(meals).calories, target: user['body needs of macrons'].calories, icon: <FaFire />, unit: 'cal' },
        protein: { consumed:  calculateMealTotal(meals).protein, target:  user['body needs of macrons'].protein, icon: <TbMeat />, unit: 'g' },
        carbs: { consumed:  calculateMealTotal(meals).carbs, target:  user['body needs of macrons'].carbs, icon: <FaBowlRice />, unit: 'g' },
        fats: { consumed:  calculateMealTotal(meals).fats, target:  user['body needs of macrons'].fats, icon: <GiAvocado />, unit: 'g' },
        water: { consumed:  calculateMealTotal(meals).water, target:  user['body needs of macrons'].water, icon: <CiGlass />, unit: 'cups' },
    })
    const calculateProgres = (consumed, target) => {
        return Math.min(Math.round((consumed / target) * 100),100)
    }
    return (
        <div className='delay-statics'>
            <div className='section-content'>
                <SectionTitle h1={'toDay statics'} />
                <div className='delay-statics-wrapper'>
                    <div className='delay-statics-items'>
                        {
                            Object.entries(nutritionData).map(([key, value]) => (
                                <div className='item'>
                                    <div className='icon'>
                                        {value.icon}
                                    </div>
                                    <div className='details'>
                                        <h1 className='name'>{key}</h1>
                                        <p className='value'>value : <span>{value.consumed}/{value.target} {value.unit} </span></p>
                                        <div className='progress'>
                                            <span className='progress-value'>{calculateProgres(value.consumed, value.target)}%</span>
                                            <div className='total-bar'>
                                                <div className='progress-bar' style={{ width: `${calculateProgres(value.consumed, value.target)}%` }}></div>
                                            </div>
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
export default DelayStatics