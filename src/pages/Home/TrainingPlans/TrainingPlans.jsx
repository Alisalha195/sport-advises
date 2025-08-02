import React from "react";
import './TrainingPlans.css'
import 'swiper/css';
import { plans } from "../../../Component/Assets/assets";
import { Link, useNavigate } from "react-router-dom";
import Plan from "../../../Component/Plan/Plan";
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
const TrainingPlans = () => {
    const navigate = useNavigate()
    const plansGroup = plans.slice(0, 3)
    return (
        <div className="training-plans">
            <div className="training-plans-container">
                <div className="training-plans-content">
                    <SectionTitle 
                        h1={'training plans'}
                        p={'set plans help to scheive your goal'}
                    />
                    <div className="plans-wrapper">
                        {
                            plansGroup.map(plan => (
                                <Plan id={plan.id} name={plan.name} image={plan.Image} />
                            ))
                        }
                    </div>
                    <button className="view-all-btn" onClick={() => { navigate('/workout-plans') }}>view all plans</button>
                </div>
            </div>
        </div>
    )
}
export default TrainingPlans