import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import SectionTitle from '../../../../Component/sectionTitle/SectionTitle'
import './WeightEvolution.css'
import { useState } from 'react'
import { users } from '../../../../Component/Assets/assets'
const WeightEvolution = () => {
    const user=users[0]
    const [data,setData] = useState(user['weightEvolution'])
    const [activeScheme, setActiveScheme] = useState({
        dataKey: 'squat',
        stroke: '#8884d8',
        name: 'squat',
        btn: 'squat'
    })
    return (
        <div className='weight-evolution'>
            <div className='section-content'>
                <SectionTitle h1={'weight evolution'} />
                <div className='weight-evolutiob-scheme'>
                    <div className='scheme'>
                        <ResponsiveContainer width='100%' height={300}>
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray='3 3' />
                                <XAxis dataKey='month' />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type='monotoneX' dataKey={activeScheme.dataKey} stroke={activeScheme.stroke} name={activeScheme.name} />
                            </LineChart>
                        </ResponsiveContainer>
                        <div className='scheme-btns-wrapper'>
                            <div className='btns'>
                                <button type="" className={activeScheme.btn === 'squat' ? 'btn active' : 'btn'} onClick={() => setActiveScheme({ dataKey: 'squat', stroke: '#8884d8', name: 'squat', btn: 'squat' })}>squat</button>
                                <button type="" className={activeScheme.btn === 'bench' ? 'btn active' : 'btn'} onClick={() => setActiveScheme({ dataKey: 'bench', stroke: '#82222d', name: 'Bench press', btn: 'bench' })}>bench</button>
                                <button type="" className={activeScheme.btn === 'deadLift' ? 'btn active' : 'btn'} onClick={() => setActiveScheme({ dataKey: 'deadLift', stroke: '#cdc111', name: 'DeadLift', btn: 'deadLift' })}>deadLift</button>
                                <button type="" className={activeScheme.btn === 'shoulderPress' ? 'btn active' : 'btn'} onClick={() => setActiveScheme({ dataKey: 'shoulderPress', stroke: '#c00058', name: 'Shoulder Press', btn: 'shoulderPress' })}>shoulderPress</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default WeightEvolution