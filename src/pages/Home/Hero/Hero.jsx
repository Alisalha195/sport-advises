import React from "react";
import './Hero.css'
import { heroImages } from "../../../Component/Assets/assets";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/autoplay';
const Hero = () => {
    return (
        <Swiper
            modules={[Autoplay]}
            effect="fade"
            loop={true}
            slidesPerView={1}
            autoplay={{
                delay: 3000
            }}
        >
            <SwiperSlide>
                <div className="home-hero">
                    <div className="slide">
                        <div className="image">
                            <img src={heroImages.hero1} alt="" />
                        </div>
                        <div className="text-wrapper">
                            <div className="text">
                                <h1>enjoy an agile and healthy body</h1>
                                <p>you can get everything you want in the world of sport and fitness
                                    by visitting our website and follwing our advices and guidelines, you will be adle to use our website as a reference to get a body as long as you dreamed..let us to body of dreams</p>
                                <a href="" className="btn">let's start</a>
                            </div>
                        </div>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="home-hero">
                    <div className="slide">
                        <div className="image">
                            <img src={heroImages.hero2} alt="" />
                        </div>
                        <div className="text-wrapper">
                            <div className="text">
                                <h1>make your healthy life style by your self</h1>
                                <p>
                                    you can create a healthy,vibrant lifestyle full of energy and actitvity,
                                    ensuring comfort and happiness troughout the day,bu follwoing the tips we provide on our website ,the
                                    greatly help you acheive your goals.
                                </p>
                                <a href="" className="btn">let's start</a>
                            </div>
                        </div>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="home-hero">
                    <div className="slide">
                        <div className="image">
                            <img src={heroImages.hero3} alt="" />
                        </div>
                        <div className="text-wrapper">
                            <div className="text">
                                <h1>your food is your helath and your power</h1>
                                <p>
                                    quality and quantity of your food you eat have a significant impact on your daily actitvities and your
                                    energy reserves,you should choose a right food for your body,Don't worry..you will find everything
                                    explained in detail on our website
                                </p>
                                <a href="" className="btn">let's start</a>
                            </div>
                        </div>
                    </div>
                </div>
            </SwiperSlide>
        </Swiper>
    )
}
export default Hero