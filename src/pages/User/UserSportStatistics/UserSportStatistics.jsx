import React, { useState } from "react";
import './UserSportStatistics.css'
import BodyWeightStatistics from "./BodyWeightStatistics/BodyWeightStatistics";
import ExercisesWeightStatistic from "./ExercisesWeightStatistic/ExercisesWeightStatistic";
import Macrons from "./Macrons/Macrons";
const UserSportStatistics = () => {
    return (

        <div className="user-sport-statistics section">
            <div className="section-container">
                <div className="section-content">
                    <BodyWeightStatistics  id={1}/>
                    <ExercisesWeightStatistic id={1}/>
                    <Macrons id={1}/>
                </div>
            </div>
        </div>
    )
}
export default UserSportStatistics