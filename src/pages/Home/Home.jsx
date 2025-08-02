import React from "react";
import Hero from "./Hero/Hero";
import Features from "./Features/Features";
import TopWorkout from "./TopWorkout/TopWorkout";
import TrainingPlans from "./TrainingPlans/TrainingPlans";
import Nutrition from "./Nutrition/Nutrition";
import Team from "./Team/Team";
import Testimonials from "./Testimonials/Testimonials";
import {useQuery } from '@tanstack/react-query';
import {useMutation } from '@tanstack/react-query';
const Home = () => {
   
   const {data , error} = useQuery({ 
      queryKey: ['coatches'], 
      queryFn: () => fetch("http://localhost:4000/users").then(res =>  res.json()),
         refetchInterval : 5000,
         keepPreviousData: true ,
         staleTime : 30000,
   });
   
   const saveUser = useMutation({
      mutationFn : (username) => fetch("http://localhost:4000/users/create",{method:'POST', headers: {'Content-Type' : 'application/json'}, body : JSON.stringify({username:username})}).then(res => res.json()) ,
      
      onError : (error) => {
         console.log("error occured ! :",error)
      },
      onSuccess: (response) => {
         if(response.status == 404 || response.status == 400){
            alert("something went wrong!");
            // toast.error("somethng went wrong")
         } else if(response.status == 200) {
            alert("success!!");
            // navigate(-1)
            // setTimeout(() => {
            //    toast.success('Business Owner Added Successfuly !');
            // }, 500);
         }
      },
   })
   
   console.log("coatches :",data)
    return (
        <div className="home">
        {/* <button onClick={()=>saveUser.mutate("alisalhaaa")} style={{padding:"3px", backgroundColor:"#00f"}}>
            saveuser
         </button> */}
            <Hero />
            <Features />
            <TopWorkout />
            <TrainingPlans />
            <Nutrition />
            <Team />
            <Testimonials />
        </div>
    )
}
export default Home