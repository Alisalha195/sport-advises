import React from "react";
import PlansContent from "./PlansContent/PlansContent";
import PlanContent from "./PlanContent/PlanContent";
import { useParams } from "react-router-dom";
import Hero from "../../Component/Hero/Hero";
const Plan = () => {
  const id = useParams()
  return (
    <div>
      <Hero
        title={'Workout Plans'}
        paragraph={'suitable workout plans help you acheive your goal'}
        image={''}
      />     
       <PlanContent id={id} />
    </div>
  )
}
export default Plan