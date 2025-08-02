import React from "react";
import Hero from "../../Component/Hero/Hero";
import NutritionSources from "./NutritionSources/NutritionSources";
import NutritionSystems from "./NutritionSystems/NutritionSystems";
import NutritionCalculation from "./NutritionCalculation/NutritionCalculation";
import CommonQuestions from "../../Component/CommonQuestions/CommonQuestions";
const Nutrition = () => {
    return (
        <div>
            <Hero title={'nutrition'} paragraph={'your body will build in kitchen not in gym'} image={''}/>
            <NutritionSources/>
            <NutritionSystems/>
            <NutritionCalculation/>
            <CommonQuestions goal={'nutrition'}/>
        </div>
    )
}
export default Nutrition