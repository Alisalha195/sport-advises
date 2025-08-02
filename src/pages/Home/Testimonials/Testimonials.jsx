import React from "react";
import './Testimonials.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import { costumersImage } from "../../../Component/Assets/assets";
import SectionTitle from "../../../Component/sectionTitle/SectionTitle";
const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: "shefa alaji",
            text: 'congratulations, it is great website and contain the visual attraction and scientific value,helped me get information and plans changed my lifestyle when in need any thing i back to your site,i became more happy and active',
            image: costumersImage.costumer1,
            time: '10:09:00 pm',
            date: '1/2/2025'
        },
        {
            id: 2,
            name: "soha mansour",
            text: 'congratulations, it is great website and contain the visual attraction and scientific value,helped me get information and plans changed my lifestyle when in need any thing i back to your site,i became more happy and active',
            image: costumersImage.costumer2,
            time: '10:09:00 pm',
            date: '1/2/2025'
        },
        {
            id: 3,
            name: "salah jasem",
            text: 'congratulations, it is great website and contain the visual attraction and scientific value,helped me get information and plans changed my lifestyle when in need any thing i back to your site,i became more happy and active',
            image: costumersImage.costumer3,
            time: '10:09:00 pm',
            date: '1/2/2025'
        },
        {
            id: 4,
            name: "majd shareef",
            text: 'congratulations, it is great website and contain the visual attraction and scientific value,helped me get information and plans changed my lifestyle when in need any thing i back to your site,i became more happy and active',
            image: costumersImage.costumer4,
            time: '10:09:00 pm',
            date: '1/2/2025'
        },
        {
            id: 4,
            name: "shaza moaaz",
            text: 'congratulations, it is great website and contain the visual attraction and scientific value,helped me get information and plans changed my lifestyle when in need any thing i back to your site,i became more happy and active',
            image: costumersImage.costumer5,
            time: '10:09:00 pm',
            date: '1/2/2025'
        },

    ]
    return (
        <div className="testimonials">
            <div className="testimonials-container">
                <div className="testimonials-content">
                  <SectionTitle
                  h1={'testimonials'}
                  p={'what our site visitors say'}
                  />
                    <div className="testimonials-wrapper">
                        <Swiper
                            loop={true}
                            slidesPerView={1}
                            spaceBetween={35}
                            modules={[Navigation]}
                            navigation={{
                                nextEl: '.swiper-button-next',
                                prevEl: '.swiper-button-prev'
                            }}
                            breakpoints={{
                                768: {
                                    slidesPerView: 2,
                                    spaceBetween: 35
                                },
                                1200: {
                                    slidesPerView: 3,
                                    spaceBetween: 35
                                },
                            }}
                        >
                            {
                                testimonials.map((testimonial, index) => (
                                    <SwiperSlide>
                                        <div className="testimonial" >
                                            <div className="costumer-image">
                                                <img src={testimonial.image} alt="" />
                                            </div>
                                            <div className="testimonial-content">
                                                <h1 className="costumer-name">{testimonial.name}</h1>
                                                <p className="testimonial-text">{testimonial.text}</p>
                                                <p className="testimonial-date">{testimonial.date} {testimonial.time}</p>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))
                            }
                            <div className="swiper-button-next"></div>
                            <div className="swiper-button-prev"></div>
                        </Swiper>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Testimonials;