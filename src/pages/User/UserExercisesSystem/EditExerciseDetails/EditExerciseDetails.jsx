import { useState } from 'react';
import { users } from '../../../../Component/Assets/assets';
import './EditExerciseDetails.css'
import { IoMdClose } from "react-icons/io";
const EditExerciseDetails=({exercise,setEditBoxVisible})=>{
    const intialValue={
        sets:exercise.sets,
        reps:exercise.rep,
        weight:exercise.maxWeight,
    }
   const[input,setInput]=useState(intialValue)
   const[errors,setErrors]=useState({})
   const validation=()=>{
    const newError={}
    if(!input.sets){
      newError['sets']='sete field value must be not empty'
    }
    else if(isNaN(input.sets)){
      newError['sets']='sets field value must be number'
    }

    if(!input.weight){
      newError['weight']='weight field value must be not empty'
    }
    else if(isNaN(input.weight)){
      newError['weight']='weight field value must be number'
    }else if(input.weight<=0){
      newError['weight']='weight field value must be more than 0'
    }

    if(!input.reps){
      newError['reps']='reps field value must be not empty'
    }
    
    setErrors(newError)
    return Object.keys(newError).length===0
   }
   const handleChange=(event)=>{
    const{name,value}=event.target
    setInput(prev=>({...prev,[name]:value}))
   }
   const handleSubmit=(event)=>{
    event.preventDefault();
     if(validation()){
      alert('done')
     }
   }
   return(
    <div className='edit-exercise-details'>
        <button type="" onClick={()=>setEditBoxVisible(false)} className='close-btn'><IoMdClose/></button>
        <div className='edit-exercise-details-box'>
            <div className='header'>
                <h3>edit exercise details</h3>
                <button type="" onClick={()=>setEditBoxVisible(false)} className='header-btn'><IoMdClose/></button>
            </div>
            <hr/>
            <form className='edit-exercise-details-form' onSubmit={handleSubmit}>
            <div className='field'>
                  <label for="">exercise sets</label>  
                  <input type="" name="sets" value={input.sets} onChange={handleChange}/>
                  {errors.sets&&<p className='error'>{errors.sets}</p>}
                </div>
                <div className='field'>
                  <label for="">exercise reps</label>  
                  <input type="" name="reps" value={input.reps} onChange={handleChange}/>
                  {errors.reps&&<p className='error'>{errors.reps}</p>}
                </div>
                <div className='field'>
                  <label for="">max weight</label>  
                  <input type="" name="weight" value={input.weight} onChange={handleChange}/>
                  {errors.weight&&<p className='error'>{errors.weight}</p>}
                </div>
                <button type="submit">update</button>
            </form>
        </div>
    </div>
   ) 
}
export default EditExerciseDetails