import { useState } from 'react'
import SectionTitle from '../../../../Component/sectionTitle/SectionTitle'
import './ExercisesPlan.css'
import { team, users } from '../../../../Component/Assets/assets'
import { FiEdit } from "react-icons/fi";
import EditExerciseDetails from '../EditExerciseDetails/EditExerciseDetails';
const ExercisesPlan = () => {
    const [daysCount, setDaysCount] = useState('single day')
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const user = users[0]
    const plan = user['my exercise plan']
    const [filtteredPlanByDay, setFiltteredPlanByDay] = useState(plan.days)
    const changeTableContent = () => {
        if (daysCount === 'single day') {
            setDaysCount('all day');
            setFiltteredPlanByDay(plan.days.filter(item => item.day == days[new Date().getDay()]))

        }
        else {
            setDaysCount('single day');
            setFiltteredPlanByDay(plan.days)
        }
    }
    const [editBoxVisible,  setEditBoxVisible={setEditBoxVisible}] = useState(false)
    const [exercise, setExercise] = useState(null)
    const toggleEditBoxVisible=(exercise)=>{
        setEditBoxVisible(true)
        setExercise(exercise)

    }
    return (
        <div className='my-exercise-plan'>
            <div className='section-content'>
                <SectionTitle h1={'my exercise plan'} />
                <div className='my-exercise-plan-table'>
                    <button type="" className='btn' onClick={() => { changeTableContent() }}>{daysCount === 'single day' ? 'show this day exercises' : 'show all days exercises'}</button>
                    {editBoxVisible&& <EditExerciseDetails exercise={exercise} setEditBoxVisible={setEditBoxVisible}/>}
                    <table className='table'>
                        <thead>
                            <th>day</th>
                            <th>mucsles</th>
                            <th>exersices</th>
                        </thead>
                        <tbody>
                            {
                                filtteredPlanByDay.map(plan => (
                                    <tr>
                                        <td>{plan.day}</td>
                                        <td>{plan['targe muscles']}</td>
                                        <td style={{ padding: '5px' }}>
                                            <table>
                                                <thead>
                                                    <th style={{ width: '50%' }}>exercise</th>
                                                    <th style={{ width: '25%' }}>sets</th>
                                                    <th style={{ width: '25%' }}>reps</th>
                                                    <th style={{ width: '25%' }}>maxWeight</th>
                                                    <th style={{ width: '25%' }}>edit</th>
                                                </thead>
                                                <tbody>
                                                    {
                                                        plan['exercises'].map(exercise => (
                                                            <tr>
                                                                <td className='sub-td'>{exercise.exercise}</td>
                                                                <td className='sub-td'>{exercise.sets} sets</td>
                                                                <td className='sub-td'>{exercise.rep} reps</td>
                                                                <td className='sub-td'>{exercise.maxWeight}/{exercise.unit}</td>
                                                                <td className='sub-td'><button type="" className='edit-btn' onClick={()=>toggleEditBoxVisible(exercise)}><FiEdit /></button></td>
                                                            </tr>
                                                        ))
                                                    }
                                                </tbody>
                                            </table>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                    <div className='notes'>
                         <p>
                           <b style={{textTransform:'capitalize',fontSize:'16px'}}>notes about plan:</b>
                           <br/>
                            {plan.notes}
                            </p>
                         <p className='writenBy'>
                            <b>writen by coutch:</b> {team.find(item=>item.id==plan.coutchId).name}
                         </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ExercisesPlan