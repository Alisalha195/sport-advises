import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import ExersiceDetails from "./ExesiceDetails/ExersiceDetails";
import Hero from "../../Component/Hero/Hero";
import { heroImages } from "../../Component/Assets/assets";
import CommonQuestions from "../../Component/CommonQuestions/CommonQuestions";
const Exercise=()=>{
    const param=useParams()
    const navigate=useNavigate()
return(
    <div>
        <Hero 
        title={'body exercises'}
        paragraph={'here you will find all exercise for every mouscle in body'}
        image={heroImages.hero4}
        />
        <ExersiceDetails id={param.id} category={param.category}/>
        <CommonQuestions goal={'exercises'}/>
    </div>
)
}
export default Exercise