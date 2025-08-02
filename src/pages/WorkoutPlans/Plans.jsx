import React from "react";
import PlansContent from "./PlansContent/PlansContent";
import Hero from "../../Component/Hero/Hero";
import CommonQuestions from "../../Component/CommonQuestions/CommonQuestions";
const Plans = () => {
    return (
        <div>
            <Hero
                title={'Workout Plans'}
                paragraph={'suitable workout plans help you acheive your goal'}
                image={''}
            />
            <PlansContent />
            <CommonQuestions goal={'support and cunsolt'}/>
        </div>
    )
}
export default Plans