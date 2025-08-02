import React from "react";
import Categoreis from "./Categoreis/Categoreis";
import Hero from "../../Component/Hero/Hero";
import { heroImages } from "../../Component/Assets/assets";
const Exersices = () => {
  return (
    <div>
      <Hero
        title={'body exercises'}
        paragraph={'here you will find all exercise for every mouscle in body'}
        image={heroImages.hero4}
      />
      <Categoreis />
    </div>
  )
}
export default Exersices