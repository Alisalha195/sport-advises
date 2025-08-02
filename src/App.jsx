import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layouts from './Component/Layouts';
import Home from './pages/Home/Home';
import Exersices from './pages/Exersices/Exercises';
import CategoryExesices from './pages/Exersices/CategoryExesices';
import Exercise from './pages/Exersices/Exercise';
import Plan from './pages/WorkoutPlans/plan';
import Plans from './pages/WorkoutPlans/Plans';
import Nutrition from './pages/Nutrition/Nutrition';
import NutritionSystem from './pages/Nutrition/NutritionSystems/NutritionSystem';
import NutritionSource from './pages/Nutrition/NutritionSource/NutritionSource';
import Foods from './pages/Nutrition/Foods/Foods';
import ContactUs from './pages/ContactUs/ContactUs';
import UserProfile from './pages/User/UserProfile/UserProfile';
import UserNutritionSystem from './pages/User/UserNutritionSystem/UserNutritionSystem';
import UserExercisesSystem from './pages/User/UserExercisesSystem/UserExercisesSystem';

import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
function App() {
  const queryClient = new QueryClient();
  return (
    <div>
      <QueryClientProvider client={queryClient}>
         <BrowserRouter>
           <Routes>
             <Route path='/' element={<Layouts />}>
               <Route index element={<Home />} />
               <Route path='exersices' element={<Exersices />} />
               <Route path='exersices/:category' element={<CategoryExesices />} />
               <Route path='exersices/:category/:id' element={<Exercise />} />
               <Route path='workout-plans' element={<Plans/>}/>
               <Route path='workout-plans/:id' element={<Plan/>}/>
               <Route path='nutrition' element={<Nutrition/>}/>
               <Route path='nutrition/nutrition-systems/:name' element={<NutritionSystem/>}/>
               <Route path='nutrition/nutrition-sources/:name' element={<NutritionSource/>}/>
               <Route path='nutrition/nutrition-sources/:name/:id' element={<Foods/>}/>
               <Route path='contact-us' element={<ContactUs/>}/>
               <Route path='my-profile' element={<UserProfile/>}/>
               <Route path='my-nutrition-system' element={<UserNutritionSystem/>}/>
               <Route path='my-exercises-system' element={<UserExercisesSystem/>}/>
             </Route>
           </Routes>
         </BrowserRouter>
      </QueryClientProvider>
    </div>

  );
}

export default App;
