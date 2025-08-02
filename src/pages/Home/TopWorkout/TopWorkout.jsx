import React from "react";
import './TopWorkout.css'
// import { workoutImages } from "../../../Component/Assets/assets";
import { Link } from "react-router-dom";
import { workoutImages } from "../../../Component/Assets/assets";
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
const TopWorkout = () => {
    const workouts = [
        {
            id: 1,
            title: 'dead Left exercise',
            image: workoutImages.deadLeft,
            desc: 'It is fundamental strength exersice that involves lifting a loaded barbell from the ground to hip level enganing the back glutes and legs'
        },
        {
            id: 2,
            title: 'bench press exercise',
            image: workoutImages.flatBarBellBenchPress,
            desc: 'Bench press exercise is fundamental strength exersice that targeting the chest muscles (upper and lower) as well as shoulders and triceps'
        },
        {
            id: 3,
            title: 'shoulder press exercise',
            image: workoutImages.shoulderPress,
            desc: 'the squat fundamental strength-buildind exercise that primarily targets the leg muscles (quadriceps,hamstrings,glutes) with  lower back and core'
        },

        {
            id: 4,
            title: 'biceps exercise',
            image: workoutImages.biceps,
            desc: 'It is fundamental strength exersice that involves lifting a loaded barbell from the ground to hip level enganing the back glutes and legs'
        },
        {
            id: 5,
            title: 'bench press exercise',
            image: workoutImages.deadLeft,
            desc: 'Bench press exercise is fundamental strength exersice that targeting the chest muscles (upper and lower) as well as shoulders and triceps'
        },
        {
            id: 6,
            title: 'squat exercise',
            image: workoutImages.squat,
            desc: 'the squat fundamental strength-buildind exercise that primarily targets the leg muscles (quadriceps,hamstrings,glutes) with  lower back and core'
        },

    ]
    return (
        <div className="top-workouts">
            <div className="top-workouts-container">
                <div className="top-workouts-content">
                    <SectionTitle h1={'top workouts'} p={'explore best workouts for your body'}/>
                    <div className="exersices-wrapper">
                        {
                            workouts.map((exersice, index) => (
                                <div className="exersice">
                                    <div className="wrapper">
                                        <div className="container">
                                            <div className="image">
                                                <img src={exersice.image} alt={exersice.title} />
                                            </div>
                                            <div className="content">
                                                <h1 className="title">{exersice.title} :</h1>
                                                <p className="desc">{exersice.desc}</p>
                                                <button className="exercise-btn"> learn more...</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }

                    </div>
                    <Link to='exersices' className="btn">explore all exersices</Link>
                </div>
            </div>
        </div>
    )
}
export default TopWorkout;