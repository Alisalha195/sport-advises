import React from "react";
import './ExersiceDetails.css'
import { useNavigate } from "react-router-dom";
import { exercisesList } from "../../../Component/Assets/assets";
const ExersiceDetails = ({ id,category}) => {
    const navigate = useNavigate()
    const exercise = exercisesList[category].exercises.find(item=>item.id==id)
    return (
        <div className="exersice-details">
            <div className="exersice-details-container">
                <div className="exersice-details-content">
                    <div className="content-header">
                        <button type="" className="nagitive-btn" onClick={() => { navigate(-1) }}>back</button>
                        <button type="" className="nagitive-btn" onClick={() => { navigate('/exersices') }}>exercises</button>
                    </div>
                    <div className="exercise-wrapper">
                        <div className="exercise-image">
                            <img src={exercise.image} alt={exercise.name} />
                        </div>
                        <div className="details">
                            <div className="detail">
                                <h1>exercise name :</h1>
                                <p>{exercise.name}</p>
                            </div>
                            <hr/>
                            <div className="detail">
                                <h1>target Muscles :</h1>
                                <p>{exercise.targetMuscles}</p>
                            </div>
                            <hr/>
                            <div className="detail">
                                <h1>synergistic Muscles :</h1>
                                <p>{exercise.synergisticMuscles}</p>
                            </div>
                            <hr/>
                            <div className="detail">
                                <h1>description :</h1>
                                <p>{exercise.desc}</p>
                            </div>
                            <hr/>
                            <div className="detail">
                                <h1>Advices :</h1>
                                <p>{exercise.advice}</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
export default ExersiceDetails