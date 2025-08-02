import React, { useEffect, useState } from "react";
import './PlansContent.css'
import { Link, useNavigate } from "react-router-dom";
import { plans } from "../../../Component/Assets/assets";
import Plan from "../../../Component/Plan/Plan";
const PlansContent = () => {
    const navigate = useNavigate()
    const [filter, setFilter] = useState({
        name: "",
        level: 'all',
        duration: 'all'
    })
    const [filteredPlans, setFilteredPlans] = useState(plans)
    const handleChange = (event) => {
        const { name, value } = event.target
        setFilter({ ...filter, [name]: value })
    }
    useEffect(() => {
        if (filter.level === 'all') {
            setFilteredPlans(plans)
        }
        else {
            setFilteredPlans(plans.filter(item => item.id == filter.level))
        }
    }, [filter.level])
    return (
        <div className="plans">
            <div className="plans-container">
                <div className="plans-content">
                    <div className="introduction">
                        Having a clear training plan is the way that will lead you to your goal.
                        without a plan will inevitably fail. through this section you will have a compreshensive view of the different training plans and you may become able to develop a plan that is suitable for your body by your self.let us move together towards a fit and healthy
                    </div>
                    <div className="plans-filter">

                        <div className="fiter-field">
                            <label for="">level</label>
                            <select name="level" value={filter.level} onChange={handleChange}>
                                <option value='all'>all</option>
                                {
                                    plans.map(item =>
                                        <option value={item.id}>{item.name}</option>
                                    )
                                }
                            </select>
                        </div>

                    </div>
                    <div className="training-plans-wrapper">
                        {
                            filteredPlans.map((plan, index) => (
                                <Plan id={plan.id} name={plan.name} image={plan.Image} />
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )

}
export default PlansContent