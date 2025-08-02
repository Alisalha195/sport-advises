import './Team.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';
import { coutchsImages, team } from '../../../Component/Assets/assets';
import { FaFacebookF } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import SectionTitle from '../../../Component/sectionTitle/SectionTitle';
const Team = () => {
    return (
        <div className='team'>
            <div className='team-container'>
                <div className='team-content'>
                    <SectionTitle
                        h1={'our team'}
                        p={'experts help you to get your dream body'}
                    />
                    <div className='team-wrapper'>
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
                                576: {
                                    slidesPerView: 1.5,
                                    spaceBetween: 35
                                },
                                768: {
                                    slidesPerView: 2,
                                    spaceBetween: 35
                                },
                                993: {
                                    slidesPerView: 2.5,
                                    spaceBetween: 35
                                },
                                1200: {
                                    slidesPerView: 3,
                                    spaceBetween: 35
                                },


                            }}
                        >
                            {
                                team.map(coutch => (
                                    <div>
                                        <SwiperSlide>
                                            <div className='coutch'>
                                                <div className='coutch-content'>
                                                    <div className='coutch-image'>
                                                        <img src={coutch.image} alt="" />
                                                    </div>
                                                    <div className='coutch-information'>
                                                        <h1 className='coutch-name'>coutch : {coutch.name}</h1>
                                                        <p className='coutch-experience'>{coutch.experience} years experience</p>
                                                        <div className='social-icons'>
                                                            <a href={coutch.facebook} className='icon facebook'><FaFacebookF /></a>
                                                            <a href={coutch.instagram} className='icon insta'><FaSquareInstagram /></a>
                                                            <a href={coutch.facebook} className='icon whatsApp'><FaWhatsapp /></a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    </div>
                                ))
                            }
                            <div className='swiper-button-next'>
                            </div>
                            <div className='swiper-button-prev'>

                            </div>
                        </Swiper>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Team