import React from "react";
import "./NutritionSources.css";
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
import { GiChickenLeg } from "react-icons/gi";
import { FaBowlRice } from "react-icons/fa6";
import { GiCoconuts } from "react-icons/gi";
import { GiCabbage } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
const NutritionSources = () => {
    const sources = [
        {
            name: 'protein',
            desc: 'basic to build muscles an restoration of muscle tissue',
            sources: ['meat', 'eggs','milk','fish','bean'],
            quantity: '1.6g - 2.2g for every kg of body weight',
            icon:<GiChickenLeg />
        },
        {
            name: 'carbs',
            desc: 'basic to provide body enough energy help to do exercises and build muscles',
            sources: ['rice', 'ptato','pasta','oats','fruit'],
            quantity: '4g - 5g for every kg of body weight',
            icon: <FaBowlRice />
        },
        {
            name: 'fats',
            desc: 'it is essintial for producing hermons and absorption of vitamins',
            sources: ['nuts', 'olive oil'],
            quantity: '0.5g - 1g for every kg of body weight',
            icon: <GiCoconuts />
        },
        {
            name: 'fibers',
            desc: 'delays digestion of carb and organizes blood sugar level',
            sources: ['vegetales'],
            quantity: '1.6 - 2.2 g for every kg of body weight',
            icon: <GiCabbage />
        },
    ]
    const navigate=useNavigate()
    return (
        <div className="nutrition-sources">
            <div className="nutrition-sources-container">
                <div className="nutrition-sources-content">
                    <SectionTitle
                        h1={'nutrition sources'}
                        p={'basic components needed to build muscles'}
                    />
                    <div className="sources-wrapper">
                        {
                            sources.map(source =>
                                (
                                <div className="source">
                                    <div className="icon">
                                        {source.icon}
                                    </div>
                                    <div className="details">
                                        <h1 className="name">{source.name}</h1>
                                        <p className="desc"><b>description : </b>{source.desc}</p>
                                        <p className="r"><b>most common resourses : </b>{source.sources.join(' , ')}</p>
                                        <p className="quantity"><b>quantity : </b> {source.quantity}</p>
                                        <button type="" className="btn" onClick={()=>navigate(`/nutrition/nutrition-sources/${source.name}`)}>learn more</button>
                                    </div>
                                </div>
                                )
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}
export default NutritionSources