import { useState } from 'react';
import './EditMetrics.css'
import { IoMdClose } from "react-icons/io";
const EditMetrics = ({ setIsEditMetricsVisible, metrics }) => {
    const [updateData, setUpdateData] = useState({
        weight: metrics['weight'].value,
        fats: metrics['bodyFat'].value,
        muscles: metrics['muscles'].value,
        chest: metrics['chest'].value,
        arms: metrics['arms'].value,
    })
    const [errors, setErrors] = useState({})
    const validate = () => {
        const newError = {}
        if (!updateData.weight) {
            newError['weight'] = 'weight field must not be empty'
        } else if (isNaN(updateData.weight)) {
            newError['weight'] = 'weight field value must be number'
        }
        else if (updateData.weight<=0) {
            newError['weight'] = 'weight field value must be more than 0'
        }

        if (!updateData.fats) {
            newError['fats'] = 'fats field must not be empty'
        } else if (isNaN(updateData.fats)) {
            newError['fats'] = 'fats field must be number'
        }
        else if (updateData.fats<=0) {
            newError['fats'] = 'fats field value must be more than 0'
        }

        if (!updateData.muscles) {
            newError['muscles'] = 'musles field must not be empty'
        } else if (isNaN(updateData.muscles)) {
            newError['muscles'] = 'musles field must be number'
        }
        else if (updateData.muscles<=0) {
            newError['muscles'] = 'muscles field value must be more than 0'
        }


        if (!updateData.chest) {
            newError['chest'] = 'chest field must not be empty'
        } else if (isNaN(updateData.chest)) {
            newError['chest'] = 'chest field must be number'
        }
        else if (updateData.chest<=0) {
            newError['chest'] = 'chest field value must be more than 0'
        }


        if (!updateData.arms) {
            newError['arms'] = 'weight field must not be empty'
        } else if (isNaN(updateData.arms)) {
            newError['arms'] = 'arms field must be number'
        }
        else if (updateData.arms<=0) {
            newError['arms'] = 'arms field value must be more than 0'
        }

        setErrors(newError)
        return Object.keys(newError).length===0
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUpdateData(prev => ({ ...prev, [name]: value }))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if (validate())
          alert('done')
       }
    return (
        <div className='edit-metrics'>
            <button type="" className='close-btn' onClick={() => setIsEditMetricsVisible(false)}><IoMdClose /></button>
            <div className='content'>
                <div className='header'>
                    <h3>Edit Metrics</h3>
                    <button type="" className='header-btn' onClick={() => setIsEditMetricsVisible(false)}><IoMdClose /></button>
                </div>
                <hr />
                <form className='edit-metrics-form' onSubmit={handleSubmit}>
                    <div className='field'>
                        <label for="">body weight</label>
                        <input type="" name="weight" value={updateData.weight} onChange={(e) => handleChange(e)} />
                        {errors.weight && <p className='error'>{errors.weight}</p>}
                    </div>
                    <div className='field'>
                        <label for="">body fats</label>
                        <input type="" name="fats" value={updateData.fats} onChange={(e) => handleChange(e)} />
                        {errors.fats && <p className='error'>{errors.fats}</p>}

                    </div>
                    <div className='field'>
                        <label for="">musles mass</label>
                        <input type="" name="muscles" value={updateData.muscles} onChange={(e) => handleChange(e)} />
                        {errors.muscles && <p className='error'>{errors.muscles}</p>}

                     </div>
                    <div className='field'>
                        <label for="">chest measurement</label>
                        <input type="" name="chest" value={updateData.chest} onChange={(e) => handleChange(e)} />
                        {errors.chest && <p className='error'>{errors.chest}</p>}

                    </div>
                    <div className='field'>
                        <label for="">arms measurement</label>
                        <input type="" name="arms" value={updateData.arms} onChange={(e) => handleChange(e)} />
                        {errors.arms && <p className='error'>{errors.arms}</p>}

                    </div>
                    <button type="submit" className='btn'>update metrics</button>
                </form>
            </div>
        </div>
    )
}
export default EditMetrics