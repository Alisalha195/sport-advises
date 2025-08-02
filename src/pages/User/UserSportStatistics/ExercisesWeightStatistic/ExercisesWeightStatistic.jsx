import React from "react";
import './ExercisesWeightStatistic.css'
import { users } from "../../../../Component/Assets/assets";
import SectionTitle from "../../../../Component/sectionTitle/SectionTitle";
const ExercisesWeightStatistic = ({ id }) => {
    const user = users.find(user => user.id === id)
    const ExercisesWeights = user['ExercisesWeights statistic']
    const progressCalculate = (current, target) => {
        return Math.min(Math.round((current / target) * 100), 100)
    }
    return (
        <div className="exercises-weights-statistic">
            <div className="section-content">
                <SectionTitle h1={'exercises weights statistic'} />
                <div className="exercises-weights-statistic-table">
                    <table className="table">
                        <thead>
                            <th className="th-20">exercise name</th>
                            <th className="th-20">current value</th>
                            <th className="th-20">target value</th>
                            <th className="th-20">progress</th>
                        </thead>
                        <tbody>
                            {ExercisesWeights.map(exersice => (
                                <tr>
                                    <td>{exersice.name}</td>
                                    <td>{exersice.value}</td>
                                    <td>{exersice.target}</td>
                                    <td>
                                        <div className="progress">
                                            {progressCalculate(exersice.value, exersice.target)}%
                                            <div className="bar">
                                                 <div className="progress-bar" style={{width:`${progressCalculate(exersice.value, exersice.target)}%`}}>
                                                 </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ExercisesWeightStatistic