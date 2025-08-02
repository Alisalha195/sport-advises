import React from "react";
import './Features.css'
// import { featuresImages } from "../../../Component/Assets/assets";
import { BiDumbbell } from "react-icons/bi";
import { FaClipboardList } from "react-icons/fa";
import { FaUtensils } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
const features = [
    {
        icon: <BiDumbbell />,
        title: 'specialists experts',
        desc: 'Team of professional trainers with more than 10 years in bodybuilding'
    },
    {
        icon: <FaClipboardList />,
        title: 'miscelaneous programs',
        desc: 'Studied training programs suitable all beginners and professional trainers'
    },
    {
        icon: <FaUtensils />,
        title: 'food support',
        desc: 'An integrated diet to increase muscle mass and reduce fat ratio in your body'
    },
    {
        icon: <FaUsers />,
        title: 'active society',
        desc: 'You will get psychological support and expereinces by communicating with thousands of successful people in this domain'
    },
]
const Features = () => {
    return (
        <div className="features">
            <div className="features-container">
                <div className="features-content">
                    <SectionTitle
                        h1={'why choose us'}
                        p={'factors make us the best option'}
                    />
                    <div className="features-wrapper">
                        {
                            features.map((feature, index) => (
                                <div key={index} className="single-feature">
                                    <div className="icon">
                                        {feature.icon}
                                    </div>
                                    <h1 className="title">{feature.title}</h1>
                                    <p className="desc">{feature.desc}</p>
                                </div>
                            ))
                        }

                    </div>
                </div>
            </div>
        </div>
    )
}
export default Features