import DelayMealsDetails from "./DelayMealsDetails/DelayMealsDetails"
import DelayStatics from "./DelayStatics/DelayStatics"
import './UserNutritionSystem.css'
import WeeklyStatics from "./WeeklyStatics/WeeklyStatics"
const UserNutritionSystem = () => {
    return (
        <div className="user-nutrition-system section">
            <div className="section-container">
            <div className="section-content">
                <DelayStatics />
                <DelayMealsDetails />
                <WeeklyStatics />
            </div>
            </div>
        </div>


    )
}
export default UserNutritionSystem