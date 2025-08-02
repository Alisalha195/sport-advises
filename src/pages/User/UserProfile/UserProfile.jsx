import React, { useState } from "react";
import './UserProfile.css'
import { users } from "../../../Component/Assets/assets";
const UserProfile = () => {
    const user = users.find(user => user.id === 1)
    const [userInfo, setUserInfo] = useState({
        name: user.name,
        email: user.email,
        age: user.age,
        height: user.height,
        weight: user.weight,
        level: user.level,
        image: user.image,
        gender: user.gender,
    })
    const handleChange = (event) => {
        const { name, value } = event.target
        setUserInfo(prev => ({ ...prev, [name]: value }))
    }
    return (
        <div className="my-profile section">
            <div className="section-container">
                <div className="section-content">
                    <div className="my-image">
                        <img src={userInfo.image} alt={userInfo.name} onChange={handleChange} />
                    </div>
                    <div className="my-name">
                        <h1>{userInfo.name}</h1>
                        <p>{userInfo.email}</p>
                    </div>
                    <from className="my-info">
                        <div className="info-box">
                            <div className="field">
                                <label for="">my name</label>
                                <input type="text" className='input' name="name" value={userInfo.name} onChange={handleChange} />
                            </div>
                            <div className="field">
                                <label for="">my age</label>
                                <input type="text" className='input' name="age" value={userInfo.age} onChange={handleChange} />
                            </div>
                            <div className="field">
                                <label for="">my gender</label>
                                <select name="gender" className='input' value={userInfo.gender} onChange={handleChange}>
                                    <option value="mail">mail</option>
                                    <option value="vemail">vemail</option>
                                </select>
                            </div>
                            <div className="field">
                                <label for="">my weight</label>
                                <input type="text" className='input' name="weight" value={userInfo.weight} onChange={handleChange} />
                            </div>
                            <div className="field">
                                <label for="">my height</label>
                                <input type="text" className='input' name="height" value={userInfo.height} onChange={handleChange} />
                            </div>
                            <div className="field">
                                <label for="">my level</label>
                                <select name="level" className='input' value={userInfo.level} onChange={handleChange}>
                                    <option value="biginner">biginner</option>
                                    <option value="mediulate">mediulate</option>
                                    <option value="advanced">advanced</option>
                                    <option value="profession">profession</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit">update my info</button>
                    </from>
                </div>
            </div>
        </div>
    )
}
export default UserProfile