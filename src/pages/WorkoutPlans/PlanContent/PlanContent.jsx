import React from "react";
import './PlanContent.css'
import { useNavigate } from "react-router-dom";
import { plans } from "../../../Component/Assets/assets";
const PlanContent = ({ id }) => {
    const navigate = useNavigate()
    const plan = plans.find(item => item.id == id.id)
    return (
        <div className="plan-details">
            <div className="plan-details-container">
                <div className="plan-details-content">
                    <div className="content-header">
                        <button type="button" className="btn" onClick={() => { navigate(-1) }}>back</button>
                    </div>
                    <div className="details">
                        <div className="detail">
                            <h1>plan level:</h1>
                            <h1>{plan.name}</h1>
                        </div>
                        <div className="detail">
                            <h1>plan duration:</h1>
                            <h1>{plan.duration}</h1>
                        </div>
                        <div className="detail">
                            <h1>plan description:</h1>
                            <h1>{plan.description}</h1>
                        </div>
                        <div className="plan-table">
                            <table>
                                <thead>
                                    <th>day</th>
                                    <th>muscels</th>
                                    <th>exercises</th>
                                </thead>
                                <tbody>
                                    {plan.programs.map((item, index) => (
                                        <tr>
                                            <td>{item.day}</td>
                                            <td>{item.muscles}</td>
                                            <td>{item.exercises ? item.exercises.map((item, index) => (
                                                <div style={{ paddingTop: '5px' }}>
                                                    ({index + 1}) {item}
                                                </div>
                                            )) : ''}</td>
                                        </tr>
                                    )

                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default PlanContent