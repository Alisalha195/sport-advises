import { useState } from 'react'
import { users } from '../../../../Component/Assets/assets'
import './ExercisesWeightProgress.css'
import SectionTitle from '../../../../Component/sectionTitle/SectionTitle'
import { isVisible } from '@testing-library/user-event/dist/utils'
import EditExercisesProgress from '../EditExercisesProgress/EditExercisesProgress'
const ExercisesWeightProgress = () => {
    const user = users[0]
    const [data, setData] = useState(user['ExercisesWeights statistic'])
    const progress = (current, target) => {
        return Math.min(Math.round((current / target) * 100, 100))
    }
    const[isEditBoxVisible,setIsEditBoxVisible]=useState(false)
    return (
        <div className='exercises-weight-progress'>
            <div className='section-content'>
                <SectionTitle h1={'exercise progress'} />
                <div className='exercises-weight-progress-wrapper'>
                    <div className='exercises-weight-progress-cards'>
                        {
                            Object.entries(data).map(([key, value]) => (
                                <div key={key} className='card'>
                                    <h3>{key}</h3>
                                    <div className='progress'>
                                        <label for="">{progress(value.current, value.target)}%</label>
                                        <div className='bar'>
                                            <div className='progress-bar' style={{ width: `${progress(value.current, value.target)}%` }}>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <button type="" className='btn' onClick={()=>{setIsEditBoxVisible(true)}}>Edit Exercise progress</button>
            </div>
         {isEditBoxVisible && <EditExercisesProgress data={data} setData={setData} setIsEditBoxVisible={setIsEditBoxVisible}/>}
        </div>
    )
}
export default ExercisesWeightProgress