import { useState } from 'react';
import './EditExercisesProgress.css';
import { IoClose } from "react-icons/io5";
const EditExercisesProgress = ({ data, setIsEditBoxVisible, setData }) => {
    const [EditData, setEditData] = useState({
        currentBenchPress: data['bench Press'].current,
        targetBenchPress: data['bench Press'].target,

        currentSquat: data['squat'].current,
        targetSquat: data['squat'].target,

        currentDeadlift: data['deadlift'].current,
        targetDeadlift: data['deadlift'].target,

        currentOverHeadPress: data['over Head Press'].current,
        targetOverHeadPress: data['over Head Press'].target,


        currentPullups: data['pullups'].current,
        targetPullups: data['pullups'].target,



        currentDeeps: data['deeps'].current,
        targetDeeps: data['deeps'].target,


    })
    const [errors, setErrors] = useState({})
    const handleChange = (event) => {
        const { name, value } = event.target
        setEditData(prev => ({ ...prev, [name]: value }))
    }
    const validation = () => {
        const newError = {}
        Object.entries(EditData).map(([key, value]) => {
            if (isNaN(value))
                newError[key] = 'field value must be number'
            else if (value <= 0)
                newError[key] = 'field value must be more than 0'
        })

        setErrors(prev => newError)
        return Object.keys(newError).length === 0

    }

    const hanleSubmit = (e) => {
        e.preventDefault();
        if (validation()) {
            setData({
                'bench Press': { current: EditData.currentBenchPress, target: EditData.targetBenchPress, unit: 'kg' },
                'squat': { current: EditData.currentSquat, target: EditData.targetSquat, unit: 'kg' },
                'deadlift': { current: EditData.currentDeadlift, target: EditData.targetDeadlift, unit: 'kg' },
                'over Head Press': { current: EditData.currentOverHeadPress, target: EditData.targetOverHeadPress, unit: 'kg' },
                'pullups': { current: EditData.currentPullups, target: EditData.targetPullups, unit: 'per' },
                'deeps': { current: EditData.currentDeeps, target: EditData.targetDeeps, unit: 'per' },
            })
            alert('done')
        }

    }
    return (
        <div className='edit-exercisesP-progress'>
            <button className='close-btn' onClick={() => setIsEditBoxVisible(false)}><IoClose /></button>
                        <div className='edit-exercisesP-progress-box'>
                <div className='header'>
                    <h3>Edit Data</h3>
                    <button className='header-btn' onClick={() => setIsEditBoxVisible(false)}><IoClose /></button>
                </div>
                <hr />
                <form className='edit-exercisesP-progress-form' onSubmit={hanleSubmit}>
                    <div className='field'>
                        <label for="">current bench press</label>
                        <input type="" className={errors.currentBenchPress ? 'error' : ''} name="currentBenchPress" value={EditData.currentBenchPress} onChange={(e) => handleChange(e)} />
                        {errors.currentBenchPress && <p className='error'>{errors.currentBenchPress}</p>}
                    </div>
                    <div className='field'>
                        <label for="">target bench press</label>
                        <input type="" className={errors.targetBenchPress ? 'error' : ''} name="targetBenchPress" value={EditData.targetBenchPress} onChange={(e) => handleChange(e)} />
                        {errors.targetBenchPress && <p className='error'>{errors.targetBenchPress}</p>}

                    </div>

                    <div className='field'>
                        <label for="">current squat</label>
                        <input type="" className={errors.currentSquat ? 'error' : ''} name="currentSquat" value={EditData.currentSquat} />
                        {errors.currentSquat && <p className='error'>{errors.currentSquat}</p>}
                    </div>
                    <div className='field'>
                        <label for="">target squat</label>
                        <input type="" name="targetSquat" value={EditData.targetSquat} onChange={(e) => handleChange(e)} />
                        {errors.targetSquat && <p className='error'>{errors.targetSquat}</p>}
                    </div>

                    <div className='field'>
                        <label for="">current deadLift</label>
                        <input type="" className={errors.currentDeadlift ? 'error' : ''} name="currentDeadlift" value={EditData.currentDeadlift} onChange={(e) => handleChange(e)} />
                        {errors.currentDeadlift && <p className='error'>{errors.currentDeadlift}</p>}

                    </div>
                    <div className='field'>
                        <label for="">target deadLift</label>
                        <input type="" className={errors.targetDeadlift ? 'error' : ''} name="targetDeadlift" value={EditData.targetDeadlift} onChange={(e) => handleChange(e)} />
                        {errors.targetDeadlift && <p className='error'>{errors.targetDeadlift}</p>}
                    </div>

                    <div className='field'>
                        <label for="">current over Head Press</label>
                        <input type="" className={errors.currentOverHeadPress ? 'error' : ''} name="currentOverHeadPress" value={EditData.currentOverHeadPress} onChange={(e) => handleChange(e)} />
                        {errors.currentOverHeadPress && <p className='error'>{errors.currentOverHeadPress}</p>}

                    </div>
                    <div className='field'>
                        <label for="">target over Head Press</label>
                        <input type="" name="targetOverHeadPress" value={EditData.targetOverHeadPress} onChange={(e) => handleChange(e)} />
                        {errors.targetOverHeadPress && <p className='error'>{errors.targetOverHeadPress}</p>}
                    </div>

                    <div className='field'>
                        <label for=""> current pullups</label>
                        <input type="" className={errors.currentPullups ? 'error' : ''} name="currentPullups" value={EditData.currentPullups} onChange={(e) => handleChange(e)} />
                        {errors.currentPullups && <p className='error'>{errors.currentPullups}</p>}

                    </div>
                    <div className='field'>
                        <label for="">target pullups</label>
                        <input type="" className={errors.targetPullups ? 'error' : ''} name="targetPullups" value={EditData.targetPullups} onChange={(e) => handleChange(e)} />
                        {errors.targetPullups && <p className='error'>{errors.targetPullups}</p>}

                    </div>

                    <div className='field'>
                        <label for="">current deeps</label>
                        <input type="" className={errors.currentDeeps ? 'error' : ''} name="currentDeeps" value={EditData.currentDeeps} onChange={(e) => handleChange(e)} />
                        {errors.currentDeeps && <p className='error'>{errors.currentDeeps}</p>}

                    </div>
                    <div className='field'>
                        <label for="">target deeps</label>
                        <input type="" className={errors.targetDeeps ? 'error' : ''} name="targetDeeps" value={EditData.targetDeeps} onChange={(e) => handleChange(e)} />
                        {errors.targetDeeps && <p className='error'>{errors.targetDeeps}</p>}

                    </div>

                    <button type="" className='btn whole-space'>save</button>
                </form>
            </div>
           </div>
    )
}
export default EditExercisesProgress