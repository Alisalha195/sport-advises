import React from "react";
import { useState } from "react";
import './ContactBox.css'
const ContactBox=()=>{
    const intial = {
        name: '',
        email: '',
        goal: '',
        msg: ''
    }
    const goals=[
        'exercises','traning plans','nutrition','support and cunsolt'
    ]
    const [errors, setErrors] = useState({})
    const [formData, setFormData] = useState(intial)
    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }
    const validation = () => {
        const error = {}
        if (formData.name.length < 2) {
            error['name'] = 'name falied must be more than 2'
        }
        if (formData.email.length < 2) {
            error['email'] = 'email falied must be more than 2'
        }
        if (formData.msg.length < 2) {
            error['msg'] = 'message falied must be more than 2'
        }
        setErrors(error)
        return Object.keys(error).length === 0
    }
    const handleSubmit = (event) => {
        event.preventDefault()
        if (validation()) {
            alert('DONE')
            setFormData(intial)
        }

    }

 return(
    <form className="contact-form" onSubmit={handleSubmit}>
    <div className="field">
        <label for="">name</label>
        <input name="name" value={formData.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}
    </div>
    <div className="field">
        <label for="">email</label>
        <input name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}

    </div>
    <div className="field">
        <label for="">goal</label>
        <select name="goal" value={formData.goal} onChange={handleChange}>
            {goals.map(goal=>(
                <option value={goal}>{goal}</option>
            ))}
        </select>
    </div>
    <div className="field whole-space">
        <label for="">message</label>
        <textarea name="msg" onChange={handleChange} value={formData.msg}></textarea>
        {errors.msg && <p className="error">{errors.msg}</p>}

    </div>
    <button type="submit" className="btn">send message</button>
</form>
 )
}

export default ContactBox