import './BodyWeightStatistics.css'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useState } from 'react';
import { users } from '../../../../Component/Assets/assets';
import '../../../../Component/sectionTitle/SectionTitle'
import SectionTitle from '../../../../Component/sectionTitle/SectionTitle';
const BodyWeightStatistics = ({id}) => {
    const user = users.find(user => user.id === id)
    const [bodyWeight, setBodyWeight] = useState(user['body weight statistic'])
    const [activeChart, setActiveChart] = useState({
        dataKey: 'weight',
        name: 'weight(kg)',
        stroke: '#128505'
    })
    const changeActiveChart = (dataKey, name, stroke) => {
        setActiveChart({
            dataKey: dataKey,
            name: name,
            stroke: stroke
        })
    }
    const intialValues = {
        weight: bodyWeight[0].weight,
        fat: bodyWeight[0].bodyFat,
        muscle: bodyWeight[0].muscleMass,
    }
    const CurrentValues = {
        weight: bodyWeight[bodyWeight.length - 1].weight,
        fat: bodyWeight[bodyWeight.length - 1].bodyFat,
        muscle: bodyWeight[bodyWeight.length - 1].muscleMass,
    }
    const differenceValues = {
        weight: { value: CurrentValues.weight - intialValues.weight, progress: CurrentValues.weight - intialValues.weight > 0 ? 'nigative' : 'positive' },
        fat: { value: CurrentValues.fat - intialValues.fat, progress: CurrentValues.fat - intialValues.fat > 0 ? 'nigative' : 'positive' },
        muscle: { value: CurrentValues.muscle - intialValues.muscle, progress: CurrentValues.muscle - intialValues.muscle < 0 ? 'nigative' : 'positive' },
    }
    return (
        <div className="body-weight-satistic">
            <SectionTitle h1={'body weight statistics'} />
            <div className="bodyWeight-statisticts-cards">
                <div className={differenceValues.weight.progress + ' card'}>
                    <div className="header">
                        <h1>weight</h1>
                        <span className={differenceValues.weight.progress}>{differenceValues.weight.progress} progress</span>
                    </div>
                    <p>intial weight : {intialValues.weight}kg</p>
                    <p>current weight : {CurrentValues.weight}kg</p>
                    <p> weight difference : {differenceValues.weight.value}kg</p>

                </div>

                <div className='card'>
                    <div className="header">
                        <h1>fats</h1>
                        <span className={differenceValues.fat.progress}>{differenceValues.fat.progress} progress</span>
                    </div>
                    <p>intial fats : {intialValues.fat}%</p>
                    <p>current fats : {CurrentValues.fat}%</p>
                    <p> fats difference : {differenceValues.fat.value}%</p>
                </div>

                <div className={differenceValues.weight.progress + ' card'}>
                    <div className="header">
                        <h1>muscles</h1>
                        <span className={differenceValues.muscle.progress}>{differenceValues.muscle.progress} progress</span>
                    </div>
                    <p>intial muscle : {intialValues.muscle}kg</p>
                    <p>current muscle : {CurrentValues.muscle}kg</p>
                    <p> muscle difference : {differenceValues.muscle.value}kg</p>
                </div>

            </div>
            <div className='bodyWeight-chart-wrapper'>
                <div className="bodyWeight-chart-content">
                    <ResponsiveContainer>
                        <LineChart
                            data={bodyWeight}
                        >
                            <CartesianGrid strokeDasharray='3 3' />
                            <XAxis dataKey='date' />
                            <YAxis yAxisId='left' orientation='left' stroke='#8884d8' />
                            <YAxis yAxisId='right' orientation='right' stroke='#8884d8' />
                            <Tooltip />
                            <Legend />
                            <Line yAxisId='left' type='monotone' dataKey={activeChart.dataKey} stroke={activeChart.stroke} name={activeChart.name} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
               
            </div>

            <div className='chart-btns'>
                    <button type="" className={activeChart.dataKey === 'weight' ? 'btn active' : 'btn'} onClick={() => changeActiveChart('weight', "weight(kg)", '#128505')}>body weight</button>
                    <button type="" className={activeChart.dataKey === 'bodyFat' ? 'active btn' : 'btn'} onClick={() => changeActiveChart('bodyFat', "body fata(%)", '#128505')}>body fats</button>
                    <button type="" className={activeChart.dataKey === 'muscleMass' ? 'active btn' : 'btn'} onClick={() => changeActiveChart('muscleMass', "body mucsles mass(%)", '#128505')}>body muscles mass</button>
                </div>
        </div>
    )

}
export default BodyWeightStatistics