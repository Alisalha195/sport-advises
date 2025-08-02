import React, { useEffect, useState } from "react";
import './CategoryExerciseList.css'
import { exercisesList } from "../../../Component/Assets/assets";
import { Link, useNavigate } from "react-router-dom";
const CategoryExerciseList = ({ category }) => {
    const navigate = useNavigate()
    let list = exercisesList[category.category].exercises
    const [filter, setFilter] = useState('')
    const [filteredList, setFilteredList] = useState(list)
    useEffect(() => {
        setFilteredList(list.filter(item => item.name.toLocaleLowerCase().includes(filter.trim().toLocaleLowerCase())))
    }, [filter])
    return (
        <div className="exercises-list">
            <div className="exercises-list-container">
                <div className="exercises-list-content">
                    <div className="header-content">
                        <input type="text" name="filter" placeholder="search by exersice name..." value={filter} onChange={(e) => { setFilter(filter => e.target.value) }} />
                        <button type="" className="back-btn" onClick={() => { navigate('/exersices') }}>back</button>
                    </div>

                    {filteredList.length > 0 ? <div className="exercises-list-wrapper">
                        {filteredList.map(
                            exercise => (
                                <div className="single-exersice">
                                    <div className="wrapper">
                                        <div className="container">
                                            <div className="image">
                                                <img src={exercise.image} alt={exercise.name} />
                                            </div>
                                            <div className="content">
                                                <button type="" className="btn" onClick={()=>{navigate(`/exersices/${exercise.category}/${exercise.id}`)}}>learn more</button>
                                            </div>
                                        </div>
                                    </div>
                                    <h1 className="name">{exercise.name}</h1>

                                </div>
                            )
                        )}
                    </div> : <p className="no-result-found" >no result found</p>}
                </div>
            </div>
        </div>
    )
}

export default CategoryExerciseList