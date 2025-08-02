import React from "react";
import CategoryExerciseList from "./CategoryExersicesList/CategoryExerciseList";
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../../Component/Hero/Hero";
import { heroImages } from "../../Component/Assets/assets";
const CategoryExesices=()=>{
const navigate =useNavigate()
const category=useParams()
 return(
    <div>
        <Hero 
        title={'body exercises'}
        paragraph={'here you will find all exercise for every mouscle in body'}
        image={heroImages.hero4}
        />
        <CategoryExerciseList category={category}/>
    </div>
 )
}
export default CategoryExesices