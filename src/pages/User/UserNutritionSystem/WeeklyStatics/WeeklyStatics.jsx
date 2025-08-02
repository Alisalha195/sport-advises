import { useState } from 'react';
import SectionTitle from '../../../../Component/sectionTitle/SectionTitle'
import './WeeklyStatics.css';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { users } from '../../../../Component/Assets/assets';
const WeeklyStatics = () => {

    const data = users[0]['weekly statics']
    const prepareechartData = (data) => {
        return data.days.map((day, index) => ({
            day: day,
            cosumedProtein: data.dataSets.protein.cosumed.data[index],
            targetProtein: data.dataSets.protein.target.data[index],
            cosumedCarbs: data.dataSets.carbs.cosumed.data[index],
            targetCarbs: data.dataSets.carbs.target.data[index],
            cosumedFats: data.dataSets.fats.cosumed.data[index],
            targetFats: data.dataSets.fats.target.data[index],
            cosumedCalories: data.dataSets.calories.cosumed.data[index],
            targetCalories: data.dataSets.calories.target.data[index],
            targetColor: '#ff7355',
        }))
    }
    const rechartsData = prepareechartData(data)
    const average = (data) => {
        return data.reduce((macrons, item) => {
            macrons.protien += item.cosumedProtein;
            macrons.carbs += item.cosumedCarbs;
            macrons.fats += item.cosumedFats;
            macrons.calories += item.cosumedCalories;
            return macrons
        }, { protien: 0, carbs: 0, fats: 0, calories: 0, })
    }
    const [activeChart, setActiveChart] = useState({
        cosumed: 'cosumedProtein',
        target: 'targetProtein',
        cosumedColor: '#8e2e2e',
        targetColor: '#b92756',
        btn: 'protien',
        average: Math.round(average(rechartsData)['protien'] / 7)
    })
    const changeActiveChart = (cosumed, target, cosumedColor, targetColor, btn, macron) => {
        setActiveChart({
            cosumed: cosumed,
            target: target,
            cosumedColor: cosumedColor,
            targetColor: targetColor,
            btn: btn,
            average: Math.round(average(rechartsData)[macron] / 7)
        })
    }
    return (
        <div className='weekly-stastics'>
            <div className='section-content'>
                <SectionTitle h1={'weekly stastics'} />
                <div className='recharts-section'>
                    <ResponsiveContainer >
                        <LineChart
                            data={rechartsData}
                            margin={{
                                left: 10,
                                right: 10,
                                top: 10
                            }}

                        >
                            <CartesianGrid strokeDasharray='3 3' />
                            <XAxis dataKey='day' />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line dataKey={activeChart.cosumed} stroke={activeChart.cosumedColor} name='cosumed' />
                            <Line dataKey={activeChart.target} stroke={activeChart.targetColor} name='traget' />
                        </LineChart>
                    </ResponsiveContainer>
                    <div className='recharts-footer'>
                        <div className='recharts-btns'>
                            <button type="" className={activeChart.btn === 'protien' ? 'btn active' : 'btn'} onClick={() => { changeActiveChart('cosumedProtein', 'targetProtein', '#8e2e2e', '#b92756', 'protien', 'protien') }}>protein</button>
                            <button type="" className={activeChart.btn === 'carbs' ? 'btn active' : 'btn'} onClick={() => { changeActiveChart('cosumedCarbs', 'targetCarbs', '#8060b6', '#6d3c3c', 'carbs', 'carbs') }}>carbs</button>
                            <button type="" className={activeChart.btn === 'fats' ? 'btn active' : 'btn'} onClick={() => { changeActiveChart('cosumedFats', 'targetFats', '#8060b6', '#b92756', 'fats', 'fats') }}>fats</button>
                            <button type="" className={activeChart.btn === 'calories' ? 'btn active' : 'btn'} onClick={() => { changeActiveChart('cosumedCalories', 'targetCalories', '#6d3c3c', '#8060b6', 'calories', 'calories') }}>calories</button>
                        </div>
                        <span className='macron-average'>{activeChart.btn} average: {activeChart.average}g</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default WeeklyStatics