import './SportStatics.css'
import '../../../../Component/sectionTitle/SectionTitle'
import SectionTitle from '../../../../Component/sectionTitle/SectionTitle'
import { useState } from 'react'
import { FaWeight } from "react-icons/fa";
import { GiArm, GiFat, GiMuscularTorso } from "react-icons/gi";
import { GiMuscleUp } from "react-icons/gi";
import EditMetrics from '../EditMetrics/EditMetrics';
const SportStatics = () => {
    const [isEditMetricsVisible,setIsEditMetricsVisible]=useState(false)
    const intialValue = {
        'weight': {
            value: 78,
            icon: <FaWeight />,
            unit: 'kg'
        },
        'bodyFat': {
            value: 18,
            icon: <GiFat />,
            unit: '%'
        },
        'muscles': {
            value: 62,
            icon: <GiMuscleUp />,
            unit: 'kg'
        },
        'chest': {
            value: 105,
            icon: <GiMuscularTorso />,
            unit: 'cm'
        },
        'arms': {
            value: 38,
            icon: <GiArm />,
            unit: 'cm'
        },
    }
    const [metrics, setMetrics] = useState(intialValue)
    return (
        <div className='sport-statics'>
            <div className='section-content'>
                <SectionTitle h1={'metrics'} />
                <div className='metrics'>
                    <div className='metrics-wrapper'>
                        <div className='metrecs-cards'>
                            {Object.entries(metrics).map(([key, value]) => (
                                <div className='card'>
                                    <div className='icon'>
                                        {value.icon}
                                    </div>
                                    <div className='details'>
                                        <h3>{key}</h3>
                                        <p>{value.value} {value.unit}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {new Date().getDay()}
                    <button className='btn' onClick={()=>setIsEditMetricsVisible(true)}>edit</button>
                </div>
                {isEditMetricsVisible && <EditMetrics setIsEditMetricsVisible={setIsEditMetricsVisible} metrics={metrics}/>}
            </div>
        </div>
    )
}
export default SportStatics