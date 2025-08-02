import { useState } from 'react'
import ExercisesPlan from './ExercisesPlan/ExercisesPlan'
import ExercisesWeightProgress from './ExercisesWeightProgress/ExercisesWeightProgress'
import SportStatics from './SportStatics/SportStatics'
import './UserExercisesSystem.css'
import WeightEvolution from './WeightsEvolution/WeightEvolution'
const UserExercisesSystem = () => {
    return (
        <div className="user-exercises-system" >
            <div className="section-container">
                <div className="section-content">
                      <SportStatics/>
                      <WeightEvolution/>
                      <ExercisesWeightProgress/>
                      <ExercisesPlan/>
                </div>
            </div>
        </div>
    )
}
export default UserExercisesSystem